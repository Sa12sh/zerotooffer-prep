"""ZeroToOffer Placement Prep Studio — Local Flask Server & Code Runner."""

from __future__ import annotations

import json
import os
import re
import sqlite3
import subprocess
import tempfile
import time
from pathlib import Path
from typing import Any

from flask import Flask, jsonify, request, send_from_directory

from auto_updater import (
    BASE_DIR,
    call_gemini_structured,
    genai,
    load_ledger,
    load_progress,
    resolve_gemini_key,
    run_daily_sync,
    save_ledger,
    save_progress,
    scan_app_inventory,
    start_daily_sync_scheduler,
)

STATIC_DIR = BASE_DIR / "static"

app = Flask(__name__, static_folder=str(STATIC_DIR), static_url_path="/static")


def normalize_output(text: str) -> str:
    """Normalize line endings and trailing whitespace for clean test comparison."""
    lines = [line.rstrip() for line in text.replace("\r\n", "\n").split("\n")]
    while lines and lines[-1] == "":
        lines.pop()
    return "\n".join(lines)


def run_process(cmd: list[str], stdin_data: str, cwd: str, timeout: float = 5.0) -> tuple[int, str, str, float]:
    """Execute a command with stdin and return (returncode, stdout, stderr, elapsed_ms)."""
    start = time.perf_counter()
    try:
        proc = subprocess.run(
            cmd,
            input=stdin_data,
            capture_output=True,
            text=True,
            cwd=cwd,
            timeout=timeout,
            encoding="utf-8",
            errors="replace",
        )
        elapsed_ms = round((time.perf_counter() - start) * 1000, 1)
        return proc.returncode, proc.stdout, proc.stderr, elapsed_ms
    except subprocess.TimeoutExpired:
        elapsed_ms = round((time.perf_counter() - start) * 1000, 1)
        return -1, "", f"Time Limit Exceeded ({timeout}s). Check for infinite loops!", elapsed_ms
    except FileNotFoundError as exc:
        return -2, "", f"Runtime not found: {exc}", 0.0


@app.route("/")
def index():
    """Serve the single-page studio interface."""
    return send_from_directory(str(STATIC_DIR), "index.html")


@app.route("/favicon.ico")
def favicon():
    """Return empty 204 to avoid noisy browser console 404s."""
    return ("", 204)


@app.route("/api/health")
def health():
    """Return runtime capability status for Python, Node.js, and g++."""
    capabilities = {}
    for name, cmd in [("python", ["python", "--version"]), ("javascript", ["node", "--version"]), ("cpp", ["g++", "--version"])]:
        code, out, err, _ = run_process(cmd, "", str(BASE_DIR), timeout=3.0)
        capabilities[name] = {
            "available": code == 0,
            "version": (out or err).splitlines()[0] if (out or err) else "",
        }
    return jsonify({"status": "ok", "runtimes": capabilities})


@app.route("/api/progress", methods=["GET", "POST"])
def progress():
    """Get or update persisted learner progress and job tracker."""
    if request.method == "GET":
        return jsonify(load_progress())
    payload = request.get_json(silent=True) or {}
    saved = save_progress(payload)
    return jsonify({"status": "saved", "progress": saved})


@app.route("/api/run-code", methods=["POST"])
def run_code():
    """Compile (if needed) and run user code against provided test cases."""
    data = request.get_json(silent=True) or {}
    language = (data.get("language") or "python").lower().strip()
    code = data.get("code") or ""
    test_cases = data.get("testCases") or []
    custom_input = data.get("customInput")

    if not code.strip():
        return jsonify({"ok": False, "error": "Please write some code before running."}), 400

    with tempfile.TemporaryDirectory(prefix="prep_sandbox_") as tmpdir:
        run_cmd: list[str]
        if language == "python":
            src = Path(tmpdir) / "solution.py"
            src.write_text(code, encoding="utf-8")
            run_cmd = ["python", str(src)]
        elif language in ("javascript", "js", "node"):
            src = Path(tmpdir) / "solution.js"
            src.write_text(code, encoding="utf-8")
            run_cmd = ["node", str(src)]
        elif language in ("cpp", "c++"):
            src = Path(tmpdir) / "solution.cpp"
            exe = Path(tmpdir) / ("solution.exe" if os.name == "nt" else "solution")
            src.write_text(code, encoding="utf-8")
            comp_code, comp_out, comp_err, comp_ms = run_process(
                ["g++", "-std=c++17", "-O2", str(src), "-o", str(exe)],
                "",
                tmpdir,
                timeout=10.0,
            )
            if comp_code != 0:
                return jsonify({
                    "ok": False,
                    "compileError": (comp_err or comp_out or "Compilation failed").strip(),
                    "compileTimeMs": comp_ms,
                })
            run_cmd = [str(exe)]
        else:
            return jsonify({"ok": False, "error": f"Unsupported language: {language}"}), 400

        run_timeout = 10.0 if language == "python" else 5.0

        # Custom playground mode
        if custom_input is not None:
            rc, out, err, elapsed = run_process(run_cmd, str(custom_input), tmpdir, timeout=run_timeout)
            return jsonify({
                "ok": rc == 0,
                "mode": "custom",
                "stdout": out,
                "stderr": err,
                "returnCode": rc,
                "elapsedMs": elapsed,
            })

        # Automated test-case mode
        results = []
        passed_count = 0
        for idx, tc in enumerate(test_cases, start=1):
            tc_input = str(tc.get("input", ""))
            expected = str(tc.get("expected", ""))
            rc, out, err, elapsed = run_process(run_cmd, tc_input, tmpdir, timeout=run_timeout)
            actual_norm = normalize_output(out)
            expected_norm = normalize_output(expected)
            passed = rc == 0 and actual_norm == expected_norm
            if passed:
                passed_count += 1
            results.append({
                "index": idx,
                "passed": passed,
                "input": tc_input,
                "expected": expected_norm,
                "actual": actual_norm,
                "stderr": err.strip(),
                "elapsedMs": elapsed,
            })

        return jsonify({
            "ok": True,
            "mode": "tests",
            "passedCount": passed_count,
            "totalCount": len(results),
            "allPassed": len(results) > 0 and passed_count == len(results),
            "results": results,
        })


def build_sql_sandbox_db() -> sqlite3.Connection:
    """Create a fresh in-memory SQLite database with placement-style tables."""
    conn = sqlite3.connect(":memory:")
    cur = conn.cursor()
    cur.executescript(
        """
        CREATE TABLE departments (
            dept_id INTEGER PRIMARY KEY,
            dept_name TEXT NOT NULL,
            location TEXT NOT NULL
        );
        CREATE TABLE employees (
            emp_id INTEGER PRIMARY KEY,
            name TEXT NOT NULL,
            dept_id INTEGER,
            role TEXT NOT NULL,
            salary INTEGER NOT NULL,
            hire_year INTEGER NOT NULL,
            manager_id INTEGER
        );
        CREATE TABLE projects (
            proj_id INTEGER PRIMARY KEY,
            proj_name TEXT NOT NULL,
            dept_id INTEGER,
            budget INTEGER NOT NULL
        );
        INSERT INTO departments VALUES
            (1, 'Engineering', 'Bengaluru'),
            (2, 'AI & Data', 'Hyderabad'),
            (3, 'Cloud Ops', 'Pune'),
            (4, 'HR', 'Mumbai');
        INSERT INTO employees VALUES
            (101, 'Aarav', 1, 'Senior Dev', 95000, 2022, NULL),
            (102, 'Diya', 1, 'Fresher Dev', 55000, 2025, 101),
            (103, 'Kabir', 2, 'ML Lead', 120000, 2021, NULL),
            (104, 'Meera', 2, 'ML Engineer', 80000, 2024, 103),
            (105, 'Rohan', 2, 'Data Analyst', 60000, 2025, 103),
            (106, 'Neha', 3, 'Cloud Engineer', 75000, 2023, 101),
            (107, 'Vikram', 1, 'Fresher Dev', 55000, 2026, 101),
            (108, 'Ananya', NULL, 'Intern', 30000, 2026, 103);
        INSERT INTO projects VALUES
            (201, 'GenAI Copilot', 2, 500000),
            (202, 'Payment Gateway', 1, 350000),
            (203, 'ZeroTrust Infra', 3, 250000);
        """
    )
    conn.commit()
    return conn


@app.route("/api/run-sql", methods=["POST"])
def run_sql():
    """Execute a SQL query against the in-memory SQLite sandbox and optionally grade it."""
    data = request.get_json(silent=True) or {}
    query = (data.get("query") or "").strip()
    expected_query = (data.get("expectedQuery") or "").strip()
    order_sensitive = bool(data.get("orderSensitive", False))

    if not query:
        return jsonify({"ok": False, "error": "Please enter a SQL query."}), 400

    conn = build_sql_sandbox_db()
    try:
        cur = conn.cursor()
        cur.execute(query)
        cols = [d[0] for d in (cur.description or [])]
        rows = [[("NULL" if v is None else v) for v in r] for r in cur.fetchall()]

        passed = None
        expected_cols = []
        expected_rows = []
        if expected_query:
            exp_cur = conn.cursor()
            exp_cur.execute(expected_query)
            expected_cols = [d[0] for d in (exp_cur.description or [])]
            expected_rows = [[("NULL" if v is None else v) for v in r] for r in exp_cur.fetchall()]
            if order_sensitive:
                passed = rows == expected_rows
            else:
                passed = sorted(map(str, rows)) == sorted(map(str, expected_rows))

        return jsonify({
            "ok": True,
            "columns": cols,
            "rows": rows[:50],
            "rowCount": len(rows),
            "passed": passed,
            "expectedColumns": expected_cols,
            "expectedRows": expected_rows[:20],
        })
    except sqlite3.Error as exc:
        return jsonify({"ok": False, "error": f"SQL Error: {exc}"})
    finally:
        conn.close()


@app.route("/api/gemini/status")
def gemini_status():
    """Report whether google-genai SDK and an API key are configured (never returns the key)."""
    explicit = request.headers.get("X-Gemini-Api-Key")
    key, source = resolve_gemini_key(explicit)
    return jsonify({
        "ok": True,
        "sdkInstalled": genai is not None,
        "keyConfigured": bool(key),
        "source": source,
        "model": "gemini-3.5-flash-lite",
    })


@app.route("/api/gemini/generate-mock", methods=["POST"])
def gemini_generate_mock():
    """Generate a custom progressive placement or GATE mock exam cleanly via Gemini API."""
    data = request.get_json(silent=True) or {}
    topic = (data.get("topic") or "Quantitative Aptitude, Logical Reasoning, DSA & AI/ML").strip()
    track = (data.get("track") or "25+ LPA SDE / AI-ML & GATE").strip()
    difficulty = (data.get("difficulty") or "Progressive fresher to Tier-1").strip()
    try:
        count = max(3, min(15, int(data.get("count") or 8)))
    except (TypeError, ValueError):
        count = 8
    explicit_key = request.headers.get("X-Gemini-Api-Key") or data.get("apiKey")

    schema = {
        "type": "object",
        "properties": {
            "company": {"type": "string"},
            "badge": {"type": "string"},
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
        "required": ["company", "badge", "description", "questions"],
    }

    prompt = (
        f"Create a realistic, unambiguous {count}-question mock test for a CSE / AI-ML B.Tech student targeting: {track}.\n"
        f"Focus topic(s): {topic}.\n"
        f"Difficulty progression: {difficulty}.\n"
        "Strict rules:\n"
        f"- Generate EXACTLY {count} multiple-choice questions.\n"
        "- In each item, FIRST write the verified final calculation/proof inside `explanation` (never revise problem numbers mid-explanation!), THEN write the matching `question`, 4 distinct `options`, and 0-based `answerIndex` (0..3).\n"
        "- Ensure `question`, `options[answerIndex]`, and `explanation` agree 100%.\n"
        "- Wrap any code snippets cleanly inside `question` with newlines."
    )

    try:
        parsed = call_gemini_structured(prompt, schema, explicit_key=explicit_key)
        valid_qs = []
        stamp = int(time.time() * 1000)
        for idx, q in enumerate(parsed.get("questions") or []):
            opts = [str(o) for o in (q.get("options") or [])[:4]]
            ans = q.get("answerIndex")
            if len(opts) == 4 and isinstance(ans, int) and 0 <= ans < 4 and q.get("question"):
                valid_qs.append({
                    "id": f"gemq_{stamp}_{idx}",
                    "section": str(q.get("section") or topic[:30]),
                    "question": str(q["question"]),
                    "options": opts,
                    "answerIndex": ans,
                    "explanation": str(q.get("explanation") or "Verified step-by-step solution."),
                })
        if not valid_qs:
            return jsonify({"ok": False, "error": "Gemini did not return valid 4-option MCQs; please retry."}), 502

        paper = {
            "id": f"gemini-{stamp}",
            "company": str(parsed.get("company") or f"Gemini AI Custom Mock: {topic}"),
            "badge": str(parsed.get("badge") or "Gemini Live Generated"),
            "durationMinutes": max(5, len(valid_qs) + 2),
            "negativeMarking": 0.33 if "gate" in track.lower() else 0,
            "cutoffPercent": 65,
            "description": str(parsed.get("description") or f"Live AI-generated practice set on {topic} ({track})."),
            "questions": valid_qs,
            "generatedAt": time.strftime("%Y-%m-%d %H:%M"),
            "isCustomGemini": True,
        }
        return jsonify({"ok": True, "paper": paper})
    except PermissionError as exc:
        return jsonify({"ok": False, "error": str(exc), "needsKey": True}), 401
    except Exception as exc:
        return jsonify({"ok": False, "error": f"Gemini generation error: {type(exc).__name__}: {str(exc)[:220]}"}), 500


@app.route("/api/gemini/generate-concept", methods=["POST"])
def gemini_generate_concept():
    """Generate a structured zero-to-production AI/ML concept card or GATE NAT/MSQ drill via Gemini."""
    data = request.get_json(silent=True) or {}
    topic = (data.get("topic") or "").strip()
    mode = (data.get("mode") or "concept").strip()
    explicit_key = request.headers.get("X-Gemini-Api-Key") or data.get("apiKey")
    if not topic:
        return jsonify({"ok": False, "error": "Please enter a topic or concept name."}), 400

    stamp = int(time.time() * 1000)
    try:
        if mode == "nat":
            schema = {
                "type": "object",
                "properties": {
                    "paper": {"type": "string"},
                    "marks": {"type": "integer"},
                    "explanation": {"type": "string"},
                    "question": {"type": "string"},
                    "answerValue": {"type": "number"},
                    "tolerance": {"type": "number"},
                    "unitHint": {"type": "string"},
                },
                "required": ["paper", "marks", "explanation", "question", "answerValue", "tolerance", "unitHint"],
            }
            prompt = (
                f"Create 1 authentic GATE CSE / GATE DA Numerical Answer Type (NAT) question about: {topic}.\n"
                "Rules: Pick clean numbers first so `explanation` computes an exact integer or 2-decimal answer with NO self-corrections or revised numbers, THEN write the final self-contained `question`, exact numeric `answerValue`, and small `tolerance` (0 for exact integer, 0.02 for decimals)."
            )
            parsed = call_gemini_structured(prompt, schema, explicit_key=explicit_key)
            val = float(parsed["answerValue"])
            tol = abs(float(parsed.get("tolerance") or 0.01))
            drill = {
                "id": f"gnm_gem_{stamp}",
                "kind": "NAT",
                "paper": str(parsed.get("paper") or f"Gemini GATE • {topic}"),
                "marks": 2 if int(parsed.get("marks") or 2) >= 2 else 1,
                "question": str(parsed["question"]),
                "answerMin": round(val - tol, 4),
                "answerMax": round(val + tol, 4),
                "unitHint": str(parsed.get("unitHint") or "Enter numeric answer"),
                "explanation": str(parsed["explanation"]),
            }
            return jsonify({"ok": True, "drill": drill})

        schema = {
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
                        "properties": {"change": {"type": "string"}, "effect": {"type": "string"}},
                        "required": ["change", "effect"],
                    },
                },
                "useCases": {"type": "array", "items": {"type": "string"}},
                "vsAndTraps": {"type": "string"},
            },
            "required": ["title", "category", "tagline", "whatItDoes", "workflow", "knobsAndChanges", "useCases", "vsAndTraps"],
        }
        prompt = (
            f"Teach the AI/ML, GenAI, or CS Engineering concept '{topic}' from zero to production.\n"
            "Match this exact clear teaching structure:\n"
            "- whatItDoes: plain-English intuition assuming zero prior knowledge\n"
            "- workflow: 4-6 numbered execution steps\n"
            "- knobsAndChanges: 3-4 concrete 'if you change X -> exact effect' pairs\n"
            "- useCases: 3-4 real enterprise use cases\n"
            "- vsAndTraps: key comparison + classic interview mistake."
        )
        parsed = call_gemini_structured(prompt, schema, explicit_key=explicit_key)
        concept = {
            "id": f"gemc_{stamp}",
            "category": str(parsed.get("category") or "Gemini Live Concept"),
            "title": str(parsed["title"]),
            "tagline": str(parsed["tagline"]),
            "whatItDoes": str(parsed["whatItDoes"]),
            "workflow": [str(s) for s in (parsed.get("workflow") or [])],
            "knobsAndChanges": [
                {"change": str(k.get("change", "")), "effect": str(k.get("effect", ""))}
                for k in (parsed.get("knobsAndChanges") or [])
            ],
            "useCases": [str(u) for u in (parsed.get("useCases") or [])],
            "vsAndTraps": str(parsed["vsAndTraps"]),
            "isCustomGemini": True,
        }
        return jsonify({"ok": True, "concept": concept})
    except PermissionError as exc:
        return jsonify({"ok": False, "error": str(exc), "needsKey": True}), 401
    except Exception as exc:
        return jsonify({"ok": False, "error": f"Gemini generation error: {type(exc).__name__}: {str(exc)[:220]}"}), 500


@app.route("/api/content-requests", methods=["GET", "POST"])
def content_requests():
    """List or log user requests for new topics, company JDs, or curriculum updates."""
    progress_data = load_progress()
    reqs = progress_data.get("contentRequests") or []
    if request.method == "GET":
        return jsonify({"ok": True, "requests": reqs})
    body = request.get_json(silent=True) or {}
    topic = (body.get("topic") or "").strip()
    area = (body.get("area") or "Mock Test / Topic").strip()
    notes = (body.get("notes") or "").strip()
    if not topic:
        return jsonify({"ok": False, "error": "Please describe the new content or topic you need."}), 400
    entry = {
        "id": f"req_{int(time.time() * 1000)}",
        "area": area,
        "topic": topic,
        "notes": notes,
        "status": "saved",
        "createdAt": time.strftime("%Y-%m-%d %H:%M"),
    }
    progress_data["contentRequests"] = [entry, *reqs][:50]
    save_progress(progress_data)
    return jsonify({"ok": True, "entry": entry, "requests": progress_data["contentRequests"]})


@app.route("/api/auto-sync/status")
def auto_sync_status():
    """Return persistent bookkeeping ledger and live scanned app inventory."""
    ledger = load_ledger()
    inventory = scan_app_inventory()
    explicit = request.headers.get("X-Gemini-Api-Key")
    key, key_source = resolve_gemini_key(explicit)
    return jsonify({
        "ok": True,
        "ledger": ledger,
        "inventory": inventory,
        "gemini": {
            "sdkInstalled": genai is not None,
            "keyConfigured": bool(key),
            "source": key_source,
            "model": "gemini-3.5-flash-lite",
        },
        "baseDir": str(BASE_DIR),
    })


@app.route("/api/auto-sync/config", methods=["POST"])
def auto_sync_config():
    """Toggle daily automatic sync setting persistently."""
    body = request.get_json(silent=True) or {}
    ledger = load_ledger()
    if "autoSyncEnabled" in body:
        ledger["autoSyncEnabled"] = bool(body["autoSyncEnabled"])
    saved = save_ledger(ledger)
    return jsonify({"ok": True, "ledger": saved})


@app.route("/api/auto-sync/run", methods=["POST"])
def auto_sync_run():
    """Run immediate inventory audit + live web fetch + Gemini non-duplicate content synthesis."""
    body = request.get_json(silent=True) or {}
    explicit_key = request.headers.get("X-Gemini-Api-Key") or body.get("apiKey")
    force = bool(body.get("force", True))
    result = run_daily_sync(explicit_key=explicit_key, force=force)
    result["progress"] = load_progress()
    return jsonify(result)


if __name__ == "__main__":
    start_daily_sync_scheduler()
    port = int(os.environ.get("PORT", "5050"))
    print(f"ZeroToOffer Placement Studio running at http://127.0.0.1:{port} (Daily Auto-Sync active)")
    app.run(host="127.0.0.1", port=port, debug=False)
