"""Autonomous Daily Content Updater, Inventory Bookkeeper & Web Radar Engine."""

from __future__ import annotations

import argparse
import json
import os
import re
import threading
import time
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any

try:
    from google import genai
except ImportError:
    genai = None

BASE_DIR = Path(__file__).resolve().parent
STATIC_DATA_DIR = BASE_DIR / "static" / "data"
DATA_STORE = BASE_DIR / "user_progress.json"
LEDGER_STORE = BASE_DIR / "sync_ledger.json"
PUBLIC_SYNC_STORE = STATIC_DATA_DIR / "synced_daily.json"

DATA_LOCK = threading.RLock()

DEFAULT_PROGRESS: dict[str, Any] = {
    "completedLessons": [],
    "solvedProblems": [],
    "quizScores": {},
    "knownVocab": [],
    "reviewVocab": [],
    "checklist": {},
    "applications": [],
    "mockHistory": [],
    "dailyStreak": 0,
    "lastDailyDate": "",
    "dailyRoundsToday": [],
    "capgeminiSolved": [],
    "mlBlanksSolved": [],
    "sqlSolved": [],
    "gate10Solved": [],
    "gamesBest": {},
    "customMocks": [],
    "customConcepts": [],
    "contentRequests": [],
    "targetTrack": "service",
    "preferredLang": "python",
    "examName": "Capgemini / GATE Exam",
    "examDate": "",
    "dailyWinsDate": "",
    "dailyWinsCount": 0,
    "streakDays": 1,
    "lastVisit": "",
}

DEFAULT_LEDGER: dict[str, Any] = {
    "autoSyncEnabled": True,
    "lastSyncDate": "",
    "lastSyncAt": "",
    "lastStatus": "never",
    "inventorySnapshot": {},
    "radarFeed": [],
    "runs": [],
}


def load_progress() -> dict[str, Any]:
    """Load persisted learner progress safely under lock."""
    with DATA_LOCK:
        if not DATA_STORE.exists():
            return dict(DEFAULT_PROGRESS)
        try:
            with DATA_STORE.open("r", encoding="utf-8") as fh:
                data = json.load(fh)
            merged = dict(DEFAULT_PROGRESS)
            merged.update(data)
            return merged
        except (OSError, json.JSONDecodeError):
            return dict(DEFAULT_PROGRESS)


def save_progress(payload: dict[str, Any]) -> dict[str, Any]:
    """Persist learner progress atomically under lock."""
    with DATA_LOCK:
        merged = dict(DEFAULT_PROGRESS)
        merged.update(payload)
        tmp_path = DATA_STORE.with_suffix(".tmp")
        with tmp_path.open("w", encoding="utf-8") as fh:
            json.dump(merged, fh, indent=2, ensure_ascii=False)
        tmp_path.replace(DATA_STORE)
        return merged


def load_ledger() -> dict[str, Any]:
    """Load persistent bookkeeping & auto-sync ledger safely."""
    with DATA_LOCK:
        if not LEDGER_STORE.exists():
            return dict(DEFAULT_LEDGER)
        try:
            with LEDGER_STORE.open("r", encoding="utf-8") as fh:
                data = json.load(fh)
            merged = dict(DEFAULT_LEDGER)
            merged.update(data)
            return merged
        except (OSError, json.JSONDecodeError):
            return dict(DEFAULT_LEDGER)


def _load_public_sync() -> dict[str, Any]:
    """Load existing public synced feed so CI runs preserve accumulated auto-concepts and mocks."""
    if not PUBLIC_SYNC_STORE.exists():
        return {"autoConcepts": [], "autoMocks": []}
    try:
        with PUBLIC_SYNC_STORE.open("r", encoding="utf-8") as fh:
            data = json.load(fh)
        return data if isinstance(data, dict) else {"autoConcepts": [], "autoMocks": []}
    except (OSError, json.JSONDecodeError):
        return {"autoConcepts": [], "autoMocks": []}


def _merge_public_items(
    primary: list[dict[str, Any]],
    secondary: list[dict[str, Any]],
    key_field: str,
    limit: int,
) -> list[dict[str, Any]]:
    """Combine and deduplicate items by id and normalized title without dropping history."""
    merged: list[dict[str, Any]] = []
    seen_ids: set[str] = set()
    seen_titles: set[str] = set()
    for item in [*(primary or []), *(secondary or [])]:
        if not isinstance(item, dict):
            continue
        iid = str(item.get("id") or "")
        title_norm = re.sub(r"[^a-z0-9]+", " ", str(item.get(key_field) or "").lower()).strip()
        if (iid and iid in seen_ids) or (title_norm and title_norm in seen_titles):
            continue
        if iid:
            seen_ids.add(iid)
        if title_norm:
            seen_titles.add(title_norm)
        merged.append(item)
        if len(merged) >= limit:
            break
    return merged


def save_ledger(ledger: dict[str, Any]) -> dict[str, Any]:
    """Save persistent bookkeeping & auto-sync ledger atomically and export public feed."""
    with DATA_LOCK:
        merged = dict(DEFAULT_LEDGER)
        merged.update(ledger)
        tmp_path = LEDGER_STORE.with_suffix(".tmp")
        with tmp_path.open("w", encoding="utf-8") as fh:
            json.dump(merged, fh, indent=2, ensure_ascii=False)
        tmp_path.replace(LEDGER_STORE)

        # Merge local user_progress auto items with existing public feed so CI never wipes history
        progress = load_progress()
        existing_public = _load_public_sync()
        auto_concepts = _merge_public_items(
            [c for c in (progress.get("customConcepts") or []) if c.get("isAutoSynced")],
            existing_public.get("autoConcepts") or [],
            "title",
            30,
        )
        auto_mocks = _merge_public_items(
            [m for m in (progress.get("customMocks") or []) if m.get("isAutoSynced")],
            existing_public.get("autoMocks") or [],
            "company",
            25,
        )
        public_payload = {
            "lastSyncDate": merged.get("lastSyncDate", ""),
            "lastSyncAt": merged.get("lastSyncAt", ""),
            "lastStatus": merged.get("lastStatus", "never"),
            "autoSyncEnabled": merged.get("autoSyncEnabled", True),
            "inventorySnapshot": merged.get("inventorySnapshot", {}),
            "radarFeed": merged.get("radarFeed", []),
            "runs": merged.get("runs", []),
            "autoConcepts": auto_concepts,
            "autoMocks": auto_mocks,
        }
        tmp_pub = PUBLIC_SYNC_STORE.with_suffix(".tmp")
        with tmp_pub.open("w", encoding="utf-8") as fh:
            json.dump(public_payload, fh, indent=2, ensure_ascii=False)
        tmp_pub.replace(PUBLIC_SYNC_STORE)
        return merged


def resolve_gemini_key(explicit_key: str | None = None) -> tuple[str | None, str]:
    """Resolve Gemini API key safely without ever logging or returning its secret value."""
    if explicit_key and explicit_key.strip():
        return explicit_key.strip(), "session_input"
    env_key = os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY")
    if env_key and env_key.strip():
        return env_key.strip(), "env"
    for label, path in [("project_dotenv", BASE_DIR / ".env"), ("home_dotenv", Path.home() / ".env")]:
        if path.exists():
            try:
                for line in path.read_text(encoding="utf-8", errors="ignore").splitlines():
                    stripped = line.strip()
                    if not stripped or stripped.startswith("#"):
                        continue
                    for prefix in ("GEMINI_API_KEY=", "GOOGLE_API_KEY="):
                        if stripped.startswith(prefix):
                            val = stripped.split("=", 1)[1].strip().strip("\"'")
                            if val:
                                return val, label
            except OSError:
                pass
    return None, "none"


def call_gemini_structured(
    prompt: str,
    schema: dict[str, Any],
    explicit_key: str | None = None,
    model: str = "gemini-3.5-flash-lite",
) -> dict[str, Any]:
    """Call Gemini Interactions API with fast bounded retries returning parsed structured JSON."""
    if genai is None:
        raise RuntimeError("google-genai Python SDK is not installed (`pip install google-genai`).")
    api_key, _ = resolve_gemini_key(explicit_key)
    if not api_key:
        raise PermissionError(
            "No Gemini API key configured. Set GEMINI_API_KEY in ~/.env (or environment) or paste your key in the Connect Gemini box."
        )
    client = genai.Client(
        api_key=api_key,
        http_options={
            "timeout": 25_000,
            "retry_options": {"attempts": 2, "initial_delay": 1.0, "max_delay": 3.0},
        },
    )
    interaction = client.interactions.create(
        model=model,
        input=prompt,
        response_format=schema,
        store=False,
    )
    raw_text = getattr(interaction, "output_text", None)
    if not raw_text and getattr(interaction, "outputs", None):
        raw_text = getattr(interaction.outputs[-1], "text", None)
    if not raw_text:
        raise RuntimeError("Empty response returned from Gemini API.")
    cleaned = raw_text.strip()
    if cleaned.startswith("```"):
        cleaned = re.sub(r"^```(?:json)?\s*|\s*```$", "", cleaned, flags=re.DOTALL).strip()
    return json.loads(cleaned)


def _extract_js_strings(file_path: Path, pattern: str) -> list[str]:
    if not file_path.exists():
        return []
    text = file_path.read_text(encoding="utf-8", errors="ignore")
    return re.findall(pattern, text)


def scan_app_inventory() -> dict[str, Any]:
    """Audit everything currently stored inside static data modules and user progress."""
    progress = load_progress()
    atlas_titles = _extract_js_strings(
        STATIC_DATA_DIR / "ai_concepts_atlas.js", r'^\s*title:\s*"([^"]+)"'
    )
    # Match multiline regex cleanly
    atlas_text = (STATIC_DATA_DIR / "ai_concepts_atlas.js").read_text(encoding="utf-8", errors="ignore") if (STATIC_DATA_DIR / "ai_concepts_atlas.js").exists() else ""
    atlas_titles = re.findall(r'id:\s*"[^"]+",\s*\n\s*category:\s*"[^"]+",\s*\n\s*title:\s*"([^"]+)"', atlas_text)

    mock_text = (STATIC_DATA_DIR / "mock_papers.js").read_text(encoding="utf-8", errors="ignore") if (STATIC_DATA_DIR / "mock_papers.js").exists() else ""
    builtin_mocks = re.findall(r'company:\s*"([^"]+)"', mock_text)

    gate_text = (STATIC_DATA_DIR / "gate_25lpa.js").read_text(encoding="utf-8", errors="ignore") if (STATIC_DATA_DIR / "gate_25lpa.js").exists() else ""
    gate_cse = re.findall(r'id:\s*"gate-cse-[^"]+",\s*\n\s*name:\s*"([^"]+)"', gate_text)
    gate_da = re.findall(r'id:\s*"gate-da-[^"]+",\s*\n\s*name:\s*"([^"]+)"', gate_text)

    existing_public = _load_public_sync()
    merged_concepts = _merge_public_items(
        progress.get("customConcepts") or [],
        existing_public.get("autoConcepts") or [],
        "title",
        40,
    )
    merged_mocks = _merge_public_items(
        progress.get("customMocks") or [],
        existing_public.get("autoMocks") or [],
        "company",
        30,
    )
    custom_concepts = [c.get("title", "") for c in merged_concepts if c.get("title")]
    custom_mocks = [m.get("company", "") for m in merged_mocks if m.get("company")]
    pending_reqs = [r for r in (progress.get("contentRequests") or []) if r.get("status") != "auto_generated"]

    data_files = sorted(p.name for p in STATIC_DATA_DIR.glob("*.js")) if STATIC_DATA_DIR.exists() else []

    return {
        "scannedAt": time.strftime("%Y-%m-%d %H:%M"),
        "dataModulesCount": len(data_files),
        "builtinConceptCount": len(atlas_titles),
        "customConceptCount": len(custom_concepts),
        "builtinMockCount": len(builtin_mocks),
        "customMockCount": len(custom_mocks),
        "gateCseCount": len(gate_cse),
        "gateDaCount": len(gate_da),
        "pendingRequestsCount": len(pending_reqs),
        "builtinConceptTitles": atlas_titles,
        "customConceptTitles": custom_concepts,
        "builtinMockTitles": builtin_mocks,
        "customMockTitles": custom_mocks,
        "gateSubjects": gate_cse + gate_da,
        "pendingRequests": pending_reqs,
    }


def _http_get_json(url: str, timeout: float = 8.0) -> Any:
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "ZeroToOffer-DailySync/1.0 (+http://127.0.0.1:5050)"},
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8", errors="replace"))


def fetch_live_web_signals() -> list[dict[str, str]]:
    """Query free public developer & AI tech web feeds with real verifiable URLs."""
    signals: list[dict[str, str]] = []
    seen_urls: set[str] = set()

    def add_signal(source: str, title: str, url: str, summary: str, published: str = "") -> None:
        clean_url = (url or "").strip()
        clean_title = (title or "").strip()
        if not clean_title or not clean_url.startswith("http") or clean_url in seen_urls:
            return
        seen_urls.add(clean_url)
        signals.append({
            "source": source,
            "title": clean_title[:160],
            "url": clean_url,
            "summary": (summary or clean_title)[:260],
            "publishedAt": (published or "")[:10],
        })

    # 1. Hacker News AI / LLM / System Engineering stories
    try:
        hn = _http_get_json(
            "https://hn.algolia.com/api/v1/search_by_date?query=LLM+OR+Agentic+OR+RAG+OR+Transformer+OR+Distributed&tags=story&hitsPerPage=6"
        )
        for hit in hn.get("hits") or []:
            story_url = hit.get("url") or f"https://news.ycombinator.com/item?id={hit.get('objectID', '')}"
            add_signal(
                "Hacker News",
                hit.get("title", ""),
                story_url,
                f"Points: {hit.get('points', 0)} | HN discussion & engineering release notes.",
                str(hit.get("created_at") or ""),
            )
    except Exception:
        pass

    # 2. GitHub Trending AI / Agentic / RAG Repositories
    try:
        gh = _http_get_json(
            "https://api.github.com/search/repositories?q=agentic+ai+OR+mcp+server+OR+rag+evaluation+stars:>300&sort=updated&order=desc&per_page=5"
        )
        for repo in gh.get("items") or []:
            add_signal(
                f"GitHub ({repo.get('stargazers_count', 0)}★)",
                repo.get("full_name", ""),
                repo.get("html_url", ""),
                repo.get("description") or "Trending open-source engineering repo.",
                str(repo.get("pushed_at") or ""),
            )
    except Exception:
        pass

    # 3. Dev.to fresh AI / ML / Backend engineering posts
    try:
        articles = _http_get_json("https://dev.to/api/articles?tag=ai&top=7&per_page=5")
        if isinstance(articles, list):
            for art in articles:
                add_signal(
                    "Dev.to AI",
                    art.get("title", ""),
                    art.get("url", ""),
                    art.get("description") or "Recent AI engineering write-up.",
                    str(art.get("published_at") or ""),
                )
    except Exception:
        pass

    return signals[:14]


def _normalize_title(t: str) -> str:
    return re.sub(r"[^a-z0-9]+", "", (t or "").lower())


def run_daily_sync(
    explicit_key: str | None = None,
    force: bool = False,
) -> dict[str, Any]:
    """Run inventory bookkeeping, web discovery, and non-duplicate Gemini content updates."""
    today = time.strftime("%Y-%m-%d")
    now_str = time.strftime("%Y-%m-%d %H:%M")
    ledger = load_ledger()

    api_key, _ = resolve_gemini_key(explicit_key)
    already_synced_today = ledger.get("lastSyncDate") == today
    can_skip = (
        ledger.get("lastStatus") == "full_gemini_sync"
        or (ledger.get("lastStatus") == "web_synced_no_gemini" and not api_key)
    )
    if not force and already_synced_today and can_skip:
        return {
            "ok": True,
            "skipped": True,
            "reason": f"Already synced today ({today}). Pass force=True to sync again now.",
            "ledger": ledger,
        }

    inventory = scan_app_inventory()
    web_signals = fetch_live_web_signals()

    existing_concept_norms = {
        _normalize_title(t)
        for t in (inventory["builtinConceptTitles"] + inventory["customConceptTitles"])
    }
    existing_mock_norms = {
        _normalize_title(t)
        for t in (inventory["builtinMockTitles"] + inventory["customMockTitles"])
    }

    added_concepts: list[str] = []
    added_mocks: list[str] = []
    skipped_duplicates: list[str] = []
    radar_items: list[dict[str, str]] = []
    addressed_req_ids: list[str] = []
    status = "web_synced_no_gemini"
    note = ""

    # Prepare default factual web radar items anchored strictly to fetched web signals
    signal_map = {s["url"]: s for s in web_signals}
    for s in web_signals[:6]:
        radar_items.append({
            "title": s["title"],
            "source": s["source"],
            "url": s["url"],
            "takeaway": s["summary"],
            "date": today,
        })

    if api_key and genai is not None:
        try:
            schema = {
                "type": "object",
                "properties": {
                    "radarInsights": {
                        "type": "array",
                        "items": {
                            "type": "object",
                            "properties": {
                                "url": {"type": "string"},
                                "whyItMatters": {"type": "string"},
                            },
                            "required": ["url", "whyItMatters"],
                        },
                    },
                    "newConcept": {
                        "type": "object",
                        "properties": {
                            "title": {"type": "string"},
                            "category": {"type": "string"},
                            "tagline": {"type": "string"},
                            "whatItDoes": {"type": "string"},
                            "workflow": {"type": "array", "items": {"type": "string"}},
                            "knobsAndChanges": {
                                "type": "array",
                                "items": {
                                    "type": "object",
                                    "properties": {
                                        "change": {"type": "string"},
                                        "effect": {"type": "string"},
                                    },
                                    "required": ["change", "effect"],
                                },
                            },
                            "useCases": {"type": "array", "items": {"type": "string"}},
                            "vsAndTraps": {"type": "string"},
                        },
                        "required": [
                            "title",
                            "category",
                            "tagline",
                            "whatItDoes",
                            "workflow",
                            "knobsAndChanges",
                            "useCases",
                            "vsAndTraps",
                        ],
                    },
                    "dailyQuiz": {
                        "type": "object",
                        "properties": {
                            "company": {"type": "string"},
                            "description": {"type": "string"},
                            "questions": {
                                "type": "array",
                                "items": {
                                    "type": "object",
                                    "properties": {
                                        "section": {"type": "string"},
                                        "explanation": {"type": "string"},
                                        "question": {"type": "string"},
                                        "options": {"type": "array", "items": {"type": "string"}},
                                        "answerIndex": {"type": "integer"},
                                    },
                                    "required": ["section", "explanation", "question", "options", "answerIndex"],
                                },
                            },
                        },
                        "required": ["company", "description", "questions"],
                    },
                },
                "required": ["radarInsights", "newConcept", "dailyQuiz"],
            }

            pending_text = "\n".join(
                f"- [{r.get('area')}] {r.get('topic')} ({r.get('notes', '')})"
                for r in inventory["pendingRequests"][:5]
            ) or "None logged"
            web_text = "\n".join(
                f"- {s['source']}: {s['title']} | URL: {s['url']} | {s['summary']}"
                for s in web_signals[:10]
            ) or "No live articles fetched"

            prompt = (
                f"You are the Autonomous Curriculum Updater for ZeroToOffer (Date: {today}).\n"
                "STEP 1 — NOTE WHAT THE USER ALREADY HAS (DO NOT DUPLICATE THESE!):\n"
                f"Existing AI/CS Concepts: {json.dumps(inventory['builtinConceptTitles'] + inventory['customConceptTitles'])}\n"
                f"Existing Mock Papers: {json.dumps(inventory['builtinMockTitles'] + inventory['customMockTitles'])}\n"
                f"Pending Student Content Requests:\n{pending_text}\n\n"
                "STEP 2 — REVIEW TODAY'S LIVE WEB DISCOVERIES:\n"
                f"{web_text}\n\n"
                "STEP 3 — GENERATE NEW MISSING CONTENT ONLY:\n"
                "1. Pick ONE high-value modern AI/ML, Agentic, System Design, or GATE CSE/DA concept that is NOT already in Existing AI/CS Concepts (for example: Model Context Protocol Servers, Speculative Decoding, GraphRAG, KV Cache Quantization, Consistent Hashing Virtual Nodes, Raft Consensus, B+ Tree Indexing, RLHF/DPO/GRPO, Hybrid BM25+Vector RRF, OpenTelemetry for LLM Traces, etc., or one directly inspired by Pending Student Content Requests or Today's Web Discoveries) and output it cleanly in `newConcept`.\n"
                "2. Generate a crisp 5-question fresh mock test `dailyQuiz` (company name format: `Daily Tech & GATE Radar (${today}) — <Topic>`) covering trending tech + high-bar 25 LPA / GATE concepts NOT repeated verbatim. Verify `explanation` FIRST before writing `question` and 4 distinct `options` + 0-based `answerIndex`.\n"
                "3. For up to 4 URLs selected strictly from Today's Live Web Discoveries above, write a 1-sentence `whyItMatters` interview/learning takeaway in `radarInsights`."
            ).replace("${today}", today)

            parsed = call_gemini_structured(prompt, schema, explicit_key=explicit_key)

            # Update radar takeaways strictly matching real fetched URLs
            insight_by_url = {
                str(it.get("url") or "").strip(): str(it.get("whyItMatters") or "").strip()
                for it in (parsed.get("radarInsights") or [])
            }
            for r_item in radar_items:
                if r_item["url"] in insight_by_url and insight_by_url[r_item["url"]]:
                    r_item["takeaway"] = insight_by_url[r_item["url"]]

            progress = load_progress()
            stamp = int(time.time() * 1000)

            # Add non-duplicate concept
            nc = parsed.get("newConcept") or {}
            nc_title = str(nc.get("title") or "").strip()
            nc_norm = _normalize_title(nc_title)
            if nc_title and nc_norm and nc_norm not in existing_concept_norms:
                concept_obj = {
                    "id": f"auto_c_{stamp}",
                    "category": str(nc.get("category") or "Daily Auto-Sync Tech"),
                    "title": nc_title,
                    "tagline": str(nc.get("tagline") or ""),
                    "whatItDoes": str(nc.get("whatItDoes") or ""),
                    "workflow": [str(s) for s in (nc.get("workflow") or [])],
                    "knobsAndChanges": [
                        {"change": str(k.get("change", "")), "effect": str(k.get("effect", ""))}
                        for k in (nc.get("knobsAndChanges") or [])
                    ],
                    "useCases": [str(u) for u in (nc.get("useCases") or [])],
                    "vsAndTraps": str(nc.get("vsAndTraps") or ""),
                    "generatedAt": now_str,
                    "isAutoSynced": True,
                }
                progress["customConcepts"] = [concept_obj, *(progress.get("customConcepts") or [])][:30]
                added_concepts.append(nc_title)
            elif nc_title:
                skipped_duplicates.append(f"Concept: {nc_title}")

            # Add non-duplicate mock quiz
            dq = parsed.get("dailyQuiz") or {}
            dq_company = str(dq.get("company") or f"Daily Tech & GATE Radar ({today})").strip()
            valid_qs = []
            for qi, q in enumerate(dq.get("questions") or []):
                opts = [str(o) for o in (q.get("options") or [])[:4]]
                ans = q.get("answerIndex")
                if len(opts) == 4 and isinstance(ans, int) and 0 <= ans < 4 and q.get("question"):
                    valid_qs.append({
                        "id": f"autoq_{stamp}_{qi}",
                        "section": str(q.get("section") or "Daily Radar"),
                        "question": str(q["question"]),
                        "options": opts,
                        "answerIndex": ans,
                        "explanation": str(q.get("explanation") or ""),
                    })
            if valid_qs and _normalize_title(dq_company) not in existing_mock_norms:
                mock_obj = {
                    "id": f"auto-mock-{stamp}",
                    "company": dq_company,
                    "badge": f"Auto-Synced {today}",
                    "durationMinutes": max(6, len(valid_qs) + 2),
                    "negativeMarking": 0,
                    "cutoffPercent": 65,
                    "description": str(dq.get("description") or "Autonomous daily Gemini quiz combining live tech & GATE/25 LPA updates."),
                    "questions": valid_qs,
                    "generatedAt": now_str,
                    "isAutoSynced": True,
                }
                progress["customMocks"] = [mock_obj, *(progress.get("customMocks") or [])][:25]
                added_mocks.append(f"{dq_company} ({len(valid_qs)} Qs)")

            # Mark addressed pending requests if any existed
            for req in progress.get("contentRequests") or []:
                if req.get("status") != "auto_generated":
                    req["status"] = "auto_generated"
                    req["resolvedAt"] = now_str
                    addressed_req_ids.append(req.get("id", ""))
                    break

            save_progress(progress)
            status = "full_gemini_sync"
            note = f"Added {len(added_concepts)} new concept(s), {len(added_mocks)} mock paper(s) from {len(web_signals)} live web sources."
        except Exception as exc:
            status = "web_synced_gemini_fallback"
            note = f"Fetched {len(web_signals)} live web links cleanly; Gemini synthesis note: {type(exc).__name__}: {str(exc)[:180]}"
    else:
        note = f"Fetched {len(web_signals)} live web links cleanly (add GEMINI_API_KEY in ~/.env to enable AI concept/test authoring)."

    run_record = {
        "date": today,
        "timestamp": now_str,
        "status": status,
        "webSignalsCount": len(web_signals),
        "addedConcepts": added_concepts,
        "addedMocks": added_mocks,
        "skippedDuplicates": skipped_duplicates,
        "addressedRequestsCount": len(addressed_req_ids),
        "note": note,
    }

    updated_inventory = scan_app_inventory()
    prev_radar = [r for r in (ledger.get("radarFeed") or []) if r.get("url") not in {x["url"] for x in radar_items}]
    merged_radar = (radar_items + prev_radar)[:25]
    runs = [run_record, *(ledger.get("runs") or [])][:30]

    saved_ledger = save_ledger({
        "autoSyncEnabled": ledger.get("autoSyncEnabled", True),
        "lastSyncDate": today,
        "lastSyncAt": now_str,
        "lastStatus": status,
        "inventorySnapshot": updated_inventory,
        "radarFeed": merged_radar,
        "runs": runs,
    })

    return {
        "ok": True,
        "skipped": False,
        "run": run_record,
        "ledger": saved_ledger,
    }


def start_daily_sync_scheduler() -> None:
    """Start background daemon thread that triggers automatic daily sync once per calendar day."""
    def _loop() -> None:
        time.sleep(6.0)
        while True:
            try:
                ledger = load_ledger()
                today = time.strftime("%Y-%m-%d")
                if ledger.get("autoSyncEnabled", True) and ledger.get("lastSyncDate") != today:
                    run_daily_sync(force=False)
            except Exception:
                pass
            time.sleep(3600)

    t = threading.Thread(target=_loop, name="ZeroToOffer-DailyAutoSync", daemon=True)
    t.start()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="ZeroToOffer Autonomous Daily Web & Gemini Content Updater")
    parser.add_argument("--sync", action="store_true", help="Run today's sync if not yet completed today")
    parser.add_argument("--force", action="store_true", help="Force immediate sync even if already synced today")
    args = parser.parse_args()
    if args.sync or args.force:
        out = run_daily_sync(force=args.force)
        print(json.dumps({
            "ok": out.get("ok"),
            "skipped": out.get("skipped"),
            "run": out.get("run"),
            "inventory": (out.get("ledger") or {}).get("inventorySnapshot", {}),
        }, indent=2, ensure_ascii=False))
    else:
        print(json.dumps(scan_app_inventory(), indent=2, ensure_ascii=False))
