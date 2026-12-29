import { FULL_PAPERS_CATALOG, PAPERS_TRACK_META } from "../data/papers_catalog.js?v=1798552472";
import { APP_STATE, burstCelebration, escapeHtml, formatRichText, saveProgress, showToast } from "./app.js?v=1798552472";
import { bindOptionAutopsyHandlers, recordWrongAttemptToSRS, renderOptionAutopsy } from "./option_autopsy_ui.js?v=1798552472";
import { bindPrereqHandlers, renderQuestionPrereqBar } from "./prerequisite_engine.js?v=1798552472";
import { generateConceptSmart } from "./runtime_client.js?v=1798552472";

const PAPER_CACHE = new Map();
const BUILD_QUERY = (() => {
  try {
    return new URL(import.meta.url).search || "";
  } catch {
    return "";
  }
})();

export async function loadFullPaperById(paperId) {
  if (PAPER_CACHE.has(paperId)) return PAPER_CACHE.get(paperId);
  const url = `./static/data/papers/${encodeURIComponent(paperId)}.json${BUILD_QUERY}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to load paper ${paperId} (HTTP ${res.status})`);
  const data = await res.json();
  PAPER_CACHE.set(paperId, data);
  return data;
}

function renderLatexInto(el) {
  if (!el || typeof window.renderMathInElement !== "function") return;
  try {
    window.renderMathInElement(el, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false },
        { left: "\\(", right: "\\)", display: false },
        { left: "\\[", right: "\\]", display: true },
      ],
      throwOnError: false,
      strict: false,
    });
  } catch {
    // Graceful fallback leaves raw text legible if formula malformed
  }
}

function ensurePaperProgressStore() {
  if (!APP_STATE.progress.paperScores) APP_STATE.progress.paperScores = {};
  if (!APP_STATE.progress.pinnedPaperNotes) APP_STATE.progress.pinnedPaperNotes = [];
}

function pinPaperConceptToNotes(paper, q) {
  ensurePaperProgressStore();
  const list = APP_STATE.progress.pinnedPaperNotes;
  if (list.some((x) => x.id === q.id)) {
    showToast("Already pinned in Short Notes & Formulas! 📌", { skipWinCount: true });
    return;
  }
  const summaryLines = [
    `Source: ${paper.title} • Q#${q.num} (${q.topic})`,
    `Official Key: ${q.officialKey || (Array.isArray(q.options) && typeof q.answerIndex === "number" ? q.options[q.answerIndex] : "")}`,
  ];
  const rawExp = (q.explanation || "").replace(/\s+/g, " ").trim();
  if (rawExp) summaryLines.push(rawExp.slice(0, 260) + (rawExp.length > 260 ? "..." : ""));
  list.unshift({
    id: q.id,
    topic: `${q.section || paper.company}: ${q.topic || paper.title}`,
    badge: paper.company,
    shortNotes: summaryLines,
    questionSnippet: (q.question || "").slice(0, 200),
    pinnedAt: new Date().toISOString().slice(0, 10),
  });
  APP_STATE.progress.pinnedPaperNotes = list.slice(0, 80);
  saveProgress();
  showToast("Concept pinned to Short Notes Notebook! 📌");
}

function isQuestionAnswered(q, resp) {
  if (resp === undefined || resp === null) return false;
  if (q.type === "MCQ") return typeof resp === "number";
  if (q.type === "MSQ") return Array.isArray(resp) && resp.length > 0;
  return String(resp).trim().length > 0;
}

function gradeQuestion(q, resp, paperNegMarking) {
  const neg = paperNegMarking && q.type === "MCQ" ? Number(q.negMarks || 0) : 0;
  const maxMarks = Number(q.marks || 1);

  if (!isQuestionAnswered(q, resp)) {
    return { attempted: false, correct: false, marksDelta: 0 };
  }

  if (q.type === "MCQ") {
    const ok = Number(resp) === Number(q.answerIndex);
    return { attempted: true, correct: ok, marksDelta: ok ? maxMarks : -neg };
  }
  if (q.type === "MSQ") {
    const chosen = [...(Array.isArray(resp) ? resp : [])].map(Number).sort((a, b) => a - b);
    const key = [...(q.answerIndices || [])].map(Number).sort((a, b) => a - b);
    const ok = chosen.length === key.length && chosen.every((v, i) => v === key[i]);
    return { attempted: true, correct: ok, marksDelta: ok ? maxMarks : 0 };
  }
  if (q.type === "NAT") {
    if (String(q.natAnswer || "").includes("MTA")) {
      return { attempted: true, correct: true, marksDelta: maxMarks };
    }
    const raw = String(resp).trim().replace(/,/g, "");
    const num = Number(raw);
    const ok = Number.isFinite(num) && num >= Number(q.natMin) && num <= Number(q.natMax);
    return { attempted: true, correct: ok, marksDelta: ok ? maxMarks : 0 };
  }
  // CONCEPT_QA: supports explicit self-eval ("__self_pass" / "__self_fail") OR exact string match
  if (resp === "__self_pass") return { attempted: true, correct: true, marksDelta: maxMarks };
  if (resp === "__self_fail") return { attempted: true, correct: false, marksDelta: 0 };
  const normResp = String(resp).trim().toLowerCase().replace(/[^a-z0-9.\-]/g, "");
  const normKey = String(q.officialKey || "").trim().toLowerCase().replace(/[^a-z0-9.\-]/g, "");
  const ok = Boolean(normResp && normKey && (normResp === normKey || (normResp.length >= 2 && normKey.includes(normResp))));
  return { attempted: true, correct: ok, marksDelta: ok ? maxMarks : 0 };
}

function formatUserResponseText(q, resp) {
  if (!isQuestionAnswered(q, resp)) return "Skipped";
  if (q.type === "MCQ") return `${String.fromCharCode(65 + Number(resp))}. ${q.options?.[Number(resp)] || ""}`;
  if (q.type === "MSQ") return (resp || []).map((i) => String.fromCharCode(65 + Number(i))).sort().join(", ");
  if (resp === "__self_pass") return "Self-Verified Correct";
  if (resp === "__self_fail") return "Marked for Concept Revision";
  return String(resp);
}

function formatOfficialKeyText(q) {
  if (q.type === "MCQ" && Array.isArray(q.options) && typeof q.answerIndex === "number") {
    return `${String.fromCharCode(65 + q.answerIndex)}. ${q.options[q.answerIndex] || ""}`;
  }
  if (q.type === "MSQ" && Array.isArray(q.answerIndices)) {
    return q.answerIndices.map((i) => `${String.fromCharCode(65 + i)}`).join(", ");
  }
  return String(q.officialKey || q.natAnswer || "See solution");
}

function formatDuration(sec) {
  const s = Math.max(0, Math.floor(sec));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  if (hrs > 0) return `${hrs}:${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

export function mountFullPapersVault(container, opts = {}) {
  ensurePaperProgressStore();
  const allowedTracks = Array.isArray(opts.tracks) && opts.tracks.length ? opts.tracks : Object.keys(PAPERS_TRACK_META);
  let activeTrack = opts.defaultTrack && allowedTracks.includes(opts.defaultTrack) ? opts.defaultTrack : "all";
  let yearFilter = "all";
  let searchFilter = "";

  // Active exam/practice session state
  let activePaper = null;
  let activeMode = "practice"; // "practice" | "exam"
  let qIdx = 0;
  let responses = {};
  let checkedSet = new Set(); // practice mode revealed questions
  let reviewSet = new Set();
  let revealCropSet = new Set();
  let examFinished = false;
  let resultFilter = "all"; // "all" | "wrong" | "skipped" | "correct"
  let timerLeft = 0;
  let timerHandle = null;
  let showCalc = false;
  let showPad = false;
  let scratchPadText = "";
  let loadingPaperId = "";

  function stopTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function startTimer() {
    stopTimer();
    if (activeMode !== "exam" || examFinished) return;
    timerHandle = setInterval(() => {
      if (!document.body.contains(container)) {
        stopTimer();
        return;
      }
      timerLeft -= 1;
      const clock = container.querySelector("#fp-clock");
      if (clock) clock.textContent = formatDuration(timerLeft);
      if (timerLeft <= 0) {
        stopTimer();
        submitExamPaper();
      }
    }, 1000);
  }

  function computeFullEvaluation() {
    let scored = 0;
    let maxScore = 0;
    let correctCnt = 0;
    let wrongCnt = 0;
    let skippedCnt = 0;
    const byTopic = {};

    const perQ = activePaper.questions.map((q) => {
      const maxM = Number(q.marks || 1);
      maxScore += maxM;
      const res = gradeQuestion(q, responses[q.id], activePaper.negativeMarking);
      scored += res.marksDelta;
      if (!res.attempted) skippedCnt += 1;
      else if (res.correct) correctCnt += 1;
      else wrongCnt += 1;

      const bucketKey = q.topic || q.section || "General";
      if (!byTopic[bucketKey]) byTopic[bucketKey] = { topic: bucketKey, total: 0, correct: 0, wrong: 0, skipped: 0, marks: 0, maxMarks: 0 };
      const b = byTopic[bucketKey];
      b.total += 1;
      b.maxMarks += maxM;
      b.marks += res.marksDelta;
      if (!res.attempted) b.skipped += 1;
      else if (res.correct) b.correct += 1;
      else b.wrong += 1;

      return { q, res };
    });

    return {
      scored: Math.round(scored * 100) / 100,
      maxScore: Math.round(maxScore * 100) / 100,
      pct: maxScore > 0 ? Math.max(0, Math.round((scored / maxScore) * 100)) : 0,
      correctCnt,
      wrongCnt,
      skippedCnt,
      byTopic: Object.values(byTopic),
      perQ,
    };
  }

  function submitExamPaper() {
    stopTimer();
    examFinished = true;
    const evalData = computeFullEvaluation();
    APP_STATE.progress.paperScores[activePaper.id] = {
      bestPct: Math.max(evalData.pct, APP_STATE.progress.paperScores[activePaper.id]?.bestPct || 0),
      lastPct: evalData.pct,
      scored: evalData.scored,
      maxScore: evalData.maxScore,
      correctCnt: evalData.correctCnt,
      total: activePaper.questions.length,
      date: new Date().toISOString().slice(0, 10),
    };
    saveProgress();
    if (evalData.pct >= 60) burstCelebration();
    showToast(`Evaluated ${activePaper.title}: ${evalData.scored}/${evalData.maxScore} (${evalData.pct}%)`);
    render();
  }

  async function launchPaper(paperId, mode) {
    loadingPaperId = paperId;
    render();
    try {
      const paper = await loadFullPaperById(paperId);
      activePaper = paper;
      activeMode = mode;
      qIdx = 0;
      responses = {};
      checkedSet = new Set();
      reviewSet = new Set();
      revealCropSet = new Set();
      examFinished = false;
      resultFilter = "all";
      timerLeft = (paper.durationMinutes || 60) * 60;
      loadingPaperId = "";
      render();
      if (mode === "exam") startTimer();
    } catch (err) {
      loadingPaperId = "";
      showToast(err.message || "Could not load paper JSON.", { skipWinCount: true });
      render();
    }
  }

  function renderLobby() {
    stopTimer();
    const visibleCatalog = FULL_PAPERS_CATALOG.filter((p) => {
      if (!allowedTracks.includes(p.track)) return false;
      if (activeTrack !== "all" && p.track !== activeTrack) return false;
      if (yearFilter !== "all" && !String(p.year || "").includes(yearFilter)) return false;
      if (searchFilter.trim()) {
        const needle = searchFilter.trim().toLowerCase();
        const hay = `${p.title} ${p.subtitle} ${p.company} ${p.year} ${(p.tags || []).join(" ")}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });

    const scopeTotalQs = FULL_PAPERS_CATALOG.filter((p) => allowedTracks.includes(p.track)).reduce((a, p) => a + p.questionCount, 0);
    const scopePaperCount = FULL_PAPERS_CATALOG.filter((p) => allowedTracks.includes(p.track)).length;
    const years = Array.from(
      new Set(
        FULL_PAPERS_CATALOG.filter((p) => allowedTracks.includes(p.track) && (activeTrack === "all" || p.track === activeTrack)).map((p) => p.year)
      )
    );

    const completedPapers = Object.keys(APP_STATE.progress.paperScores || {}).length;

    container.innerHTML = `
      <div class="card fp-vault-header" style="margin-bottom:16px; border-color: rgba(99,102,241,0.38);">
        <div class="row-wrap" style="justify-content:space-between; gap:12px;">
          <div>
            <span class="badge green">FULL ORIGINAL PAPERS &amp; VERIFIED QUESTION BANKS • ${scopePaperCount} PAPERS • ${scopeTotalQs.toLocaleString()} QUESTIONS</span>
            <h2 style="margin:8px 0 4px;">${escapeHtml(opts.heading || "Complete 10-Year PYQ Papers & Evaluation Studio")}</h2>
            <p class="muted" style="margin:0; font-size:0.86rem; max-width:860px;">
              Pick any complete paper below and choose <strong>Concept Practice Mode</strong> (check each answer + step-by-step derivation immediately) or <strong>Timed Exam Mode</strong> (real exam clock, palette, negative marking &amp; post-exam subject breakdown).
            </p>
          </div>
          <div style="text-align:right;">
            <span class="badge amber" style="font-size:0.86rem;">Papers Evaluated: ${completedPapers}/${FULL_PAPERS_CATALOG.length}</span>
          </div>
        </div>

        ${
          allowedTracks.length > 1
            ? `
          <div class="row-wrap" style="margin-top:14px; gap:6px;">
            <button type="button" class="btn-sm ${activeTrack === "all" ? "btn-primary" : "btn-secondary"} fp-trk-btn" data-trk="all">All Tracks (${scopePaperCount} Papers)</button>
            ${allowedTracks
              .map((tk) => {
                const meta = PAPERS_TRACK_META[tk];
                const cnt = FULL_PAPERS_CATALOG.filter((p) => p.track === tk).length;
                return `<button type="button" class="btn-sm ${activeTrack === tk ? "btn-primary" : "btn-secondary"} fp-trk-btn" data-trk="${tk}">${meta.icon} ${escapeHtml(meta.label)} (${cnt})</button>`;
              })
              .join("")}
          </div>
        `
            : ""
        }

        <div class="row-wrap" style="margin-top:12px; justify-content:space-between; gap:10px;">
          <div class="row-wrap" style="gap:6px;">
            <span class="muted" style="font-size:0.78rem; font-weight:700;">YEAR / ERA:</span>
            <button type="button" class="btn-sm ${yearFilter === "all" ? "btn-primary" : "btn-secondary"} fp-yr-btn" data-yr="all">All</button>
            ${years.slice(0, 14).map((y) => `<button type="button" class="btn-sm ${yearFilter === y ? "btn-primary" : "btn-secondary"} fp-yr-btn" data-yr="${escapeHtml(y)}">${escapeHtml(y)}</button>`).join("")}
          </div>
          <input type="text" id="fp-search" style="max-width:300px;" value="${escapeHtml(searchFilter)}" placeholder="Filter paper, year, company, topic..." />
        </div>
        ${
          allowedTracks.length > 1 && activeTrack === "all"
            ? `<div class="row-wrap" style="margin-top:10px; gap:8px;">
                <button type="button" class="btn-primary btn-sm" id="fp-quick-cg-comm">💎 Filter Capgemini 6-Sec Comm (Sets A/B/C) &amp; 2016–2026 PDFs (26 Papers)</button>
                <button type="button" class="btn-secondary btn-sm" id="fp-quick-gate-cs">🎯 Filter GATE CSE 10-Yr (17 Papers)</button>
              </div>`
            : ""
        }
      </div>

      ${
        loadingPaperId
          ? `<div class="card"><strong>Loading ${escapeHtml(loadingPaperId)}...</strong> Fetching full question bank cleanly.</div>`
          : visibleCatalog.length
            ? `
          <div class="fp-vault-grid">
            ${visibleCatalog
              .map((p) => {
                const sc = APP_STATE.progress.paperScores?.[p.id];
                const meta = PAPERS_TRACK_META[p.track] || { icon: "📄", label: p.company };
                return `
                <div class="card fp-paper-card stack-sm" style="${sc ? "border-color: rgba(16,185,129,0.48);" : ""}">
                  <div class="row-wrap" style="justify-content:space-between; gap:6px;">
                    <span class="badge">${meta.icon} ${escapeHtml(p.company)} • ${escapeHtml(p.year)}</span>
                    ${
                      sc
                        ? `<span class="badge green">Best: ${sc.bestPct}% (${sc.correctCnt}/${sc.total})</span>`
                        : `<span class="badge amber">${p.questionCount} Qs • ${p.durationMinutes}m</span>`
                    }
                  </div>
                  <h4 style="margin:2px 0;">${escapeHtml(p.title)}</h4>
                  <div class="muted" style="font-size:0.81rem; line-height:1.4;">${escapeHtml(p.subtitle)}</div>
                  <div class="row-wrap" style="gap:4px;">
                    <span class="badge" style="font-size:0.7rem;">${p.negativeMarking ? "GATE Neg Marking" : "Zero Negative"}</span>
                    ${(p.tags || []).slice(0, 2).map((tg) => `<span class="badge" style="font-size:0.7rem;">${escapeHtml(tg)}</span>`).join("")}
                  </div>
                  <div class="row-wrap" style="margin-top:auto; padding-top:6px;">
                    <button type="button" class="btn-primary btn-sm fp-start-btn" data-pid="${escapeHtml(p.id)}" data-mode="practice">📖 Practice &amp; Concept Check</button>
                    <button type="button" class="btn-secondary btn-sm fp-start-btn" data-pid="${escapeHtml(p.id)}" data-mode="exam">⏱️ Timed Exam</button>
                  </div>
                </div>
              `;
              })
              .join("")}
          </div>
        `
            : `<div class="card"><p class="muted" style="margin:0;">No papers match this filter. Click All Years / clear search.</p></div>`
      }
    `;

    container.querySelectorAll(".fp-trk-btn").forEach((b) => {
      b.addEventListener("click", () => {
        activeTrack = b.dataset.trk;
        yearFilter = "all";
        renderLobby();
      });
    });
    container.querySelectorAll(".fp-yr-btn").forEach((b) => {
      b.addEventListener("click", () => {
        yearFilter = b.dataset.yr;
        renderLobby();
      });
    });
    container.querySelector("#fp-search")?.addEventListener("input", (e) => {
      searchFilter = e.target.value;
      renderLobby();
      const el = container.querySelector("#fp-search");
      if (el) {
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      }
    });
    container.querySelectorAll(".fp-start-btn").forEach((b) => {
      b.addEventListener("click", () => launchPaper(b.dataset.pid, b.dataset.mode));
    });
    container.querySelector("#fp-quick-cg-comm")?.addEventListener("click", () => {
      activeTrack = "capgemini";
      yearFilter = "all";
      renderLobby();
    });
    container.querySelector("#fp-quick-gate-cs")?.addEventListener("click", () => {
      activeTrack = "gate_cse";
      yearFilter = "all";
      renderLobby();
    });
  }

  function renderResultView() {
    const evalData = computeFullEvaluation();
    const filteredList = evalData.perQ.filter(({ res }) => {
      if (resultFilter === "wrong") return res.attempted && !res.correct;
      if (resultFilter === "skipped") return !res.attempted;
      if (resultFilter === "correct") return res.correct;
      return true;
    });

    container.innerHTML = `
      <div class="card stack-md" style="margin-bottom:16px; border-color: rgba(16,185,129,0.45);">
        <div class="row-wrap" style="justify-content:space-between;">
          <div>
            <span class="badge ${evalData.pct >= 60 ? "green" : "amber"}">FULL PAPER EVALUATION REPORT</span>
            <h2 style="margin:6px 0 4px;">${escapeHtml(activePaper.title)}</h2>
            <p class="muted" style="margin:0; font-size:0.86rem;">Source: ${escapeHtml(activePaper.source)}</p>
          </div>
          <div class="row-wrap">
            <button type="button" class="btn-secondary btn-sm" id="fp-res-practice">🔁 Re-Attempt (Practice)</button>
            <button type="button" class="btn-primary btn-sm" id="fp-res-back">← Back to Papers</button>
          </div>
        </div>

        <div class="kpi-grid">
          <div class="kpi-card"><div class="kpi-label">Score</div><div class="kpi-val">${evalData.scored} / ${evalData.maxScore}</div></div>
          <div class="kpi-card"><div class="kpi-label">Percentage</div><div class="kpi-val">${evalData.pct}%</div></div>
          <div class="kpi-card"><div class="kpi-label">Correct</div><div class="kpi-val" style="color:var(--green);">${evalData.correctCnt}</div></div>
          <div class="kpi-card"><div class="kpi-label">Wrong</div><div class="kpi-val" style="color:var(--rose);">${evalData.wrongCnt}</div></div>
          <div class="kpi-card"><div class="kpi-label">Unattempted</div><div class="kpi-val">${evalData.skippedCnt}</div></div>
        </div>

        <div>
          <h4 style="margin:4px 0 8px;">Topic / Subject Concept Mastery Breakdown</h4>
          <table class="data-table fp-topic-table">
            <thead><tr><th>Section / Subject</th><th>Correct</th><th>Wrong</th><th>Skipped</th><th>Score</th></tr></thead>
            <tbody>
              ${evalData.byTopic
                .map(
                  (t) => `
                <tr>
                  <td><strong>${escapeHtml(t.topic)}</strong></td>
                  <td style="color:var(--green);">${t.correct}</td>
                  <td style="color:var(--rose);">${t.wrong}</td>
                  <td>${t.skipped}</td>
                  <td>${Math.round(t.marks * 100) / 100} / ${t.maxMarks}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card" style="margin-bottom:14px;">
        <div class="row-wrap" style="justify-content:space-between;">
          <strong>Question-by-Question Official Answer &amp; Concept Audit (${filteredList.length} shown)</strong>
          <div class="row-wrap">
            <button type="button" class="btn-sm ${resultFilter === "all" ? "btn-primary" : "btn-secondary"} fp-rf-btn" data-rf="all">All (${evalData.perQ.length})</button>
            <button type="button" class="btn-sm ${resultFilter === "wrong" ? "btn-primary" : "btn-secondary"} fp-rf-btn" data-rf="wrong">Wrong (${evalData.wrongCnt})</button>
            <button type="button" class="btn-sm ${resultFilter === "skipped" ? "btn-primary" : "btn-secondary"} fp-rf-btn" data-rf="skipped">Skipped (${evalData.skippedCnt})</button>
            <button type="button" class="btn-sm ${resultFilter === "correct" ? "btn-primary" : "btn-secondary"} fp-rf-btn" data-rf="correct">Correct (${evalData.correctCnt})</button>
          </div>
        </div>
      </div>

      <div class="stack-md" id="fp-review-list">
        ${filteredList
          .map(({ q, res }) => {
            const resp = responses[q.id];
            const statusCls = !res.attempted ? "amber" : res.correct ? "green" : "red";
            const statusLbl = !res.attempted ? "Skipped" : res.correct ? `✅ +${q.marks} Marks` : `❌ Wrong (${res.marksDelta})`;
            return `
            <div class="card stack-sm" style="border-color:${res.correct ? "rgba(16,185,129,0.45)" : res.attempted ? "rgba(244,63,94,0.45)" : "var(--border)"};">
              <div class="row-wrap" style="justify-content:space-between;">
                <div class="row-wrap">
                  <span class="badge">Q#${q.num} • ${escapeHtml(q.type)} • ${q.marks}M</span>
                  <span class="badge">${escapeHtml(q.topic)}</span>
                </div>
                <div class="row-wrap">
                  <span class="badge ${statusCls}">${statusLbl}</span>
                  <button type="button" class="btn-secondary btn-sm fp-pin-q" data-qid="${escapeHtml(q.id)}">📌 Pin Short Note</button>
                </div>
              </div>
              ${q.passage ? `<div class="callout" style="font-size:0.84rem; margin:0;">${formatRichText(q.passage)}</div>` : ""}
              <div class="fp-q-body" style="font-size:0.94rem; line-height:1.55;">${formatRichText(q.question)}</div>
              ${q.codeBlock ? `<pre class="code-block">${escapeHtml(q.codeBlock)}</pre>` : ""}
              ${
                (q.images || []).length
                  ? `<div class="fp-img-wrap">${q.images.map((src) => `<img loading="lazy" src="${escapeHtml(src)}" alt="Exam Question ${q.num}" class="fp-q-crop" />`).join("")}</div>`
                  : ""
              }
              <div class="row-wrap" style="font-size:0.85rem;">
                <span><strong>Your Answer:</strong> ${escapeHtml(formatUserResponseText(q, resp))}</span>
                <span style="color:var(--green);"><strong>Official Key:</strong> ${escapeHtml(formatOfficialKeyText(q))}</span>
              </div>
              <div class="callout ${res.correct ? "good" : "warn"}" style="margin:0; font-size:0.86rem;">
                <strong>Concept &amp; Solution:</strong>
                <div class="fp-exp-body" style="margin-top:4px;">${formatRichText(q.explanation || "")}</div>
                ${
                  q.sourceUrl
                    ? `<div style="margin-top:6px;"><a href="${escapeHtml(q.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="muted" style="font-size:0.78rem;">Official Exam PDF ↗</a></div>`
                    : ""
                }
              </div>
            </div>
          `;
          })
          .join("")}
      </div>
    `;

    renderLatexInto(container);
    container.querySelector("#fp-res-back")?.addEventListener("click", () => {
      activePaper = null;
      renderLobby();
    });
    container.querySelector("#fp-res-practice")?.addEventListener("click", () => launchPaper(activePaper.id, "practice"));
    container.querySelectorAll(".fp-rf-btn").forEach((b) => {
      b.addEventListener("click", () => {
        resultFilter = b.dataset.rf;
        renderResultView();
      });
    });
    container.querySelectorAll(".fp-pin-q").forEach((b) => {
      b.addEventListener("click", () => {
        const q = activePaper.questions.find((x) => x.id === b.dataset.qid);
        if (q) pinPaperConceptToNotes(activePaper, q);
      });
    });
  }

  function renderSimulator() {
    if (examFinished) {
      renderResultView();
      return;
    }

    const q = activePaper.questions[qIdx];
    const resp = responses[q.id];
    const isChecked = activeMode === "practice" && checkedSet.has(q.id);
    const evalQ = isChecked ? gradeQuestion(q, resp, activePaper.negativeMarking) : null;
    const answeredCount = activePaper.questions.filter((item) => isQuestionAnswered(item, responses[item.id])).length;
    const showImgNow = (q.images || []).length > 0 && (q.autoShowImage || revealCropSet.has(q.id) || isChecked);

    container.innerHTML = `
      <div class="card fp-sim-topbar" style="margin-bottom:14px;">
        <div class="row-wrap" style="justify-content:space-between; gap:10px;">
          <div>
            <div class="row-wrap" style="gap:6px;">
              <span class="badge ${activeMode === "exam" ? "amber" : "green"}">${activeMode === "exam" ? "⏱️ TIMED EXAM MODE" : "📖 PRACTICE + CONCEPT VERIFY"}</span>
              <span class="badge">${escapeHtml(activePaper.company)} • ${escapeHtml(activePaper.year)}</span>
              <span class="badge">Solved: ${answeredCount}/${activePaper.questions.length}</span>
            </div>
            <h3 style="margin:6px 0 0;">${escapeHtml(activePaper.title)}</h3>
          </div>
          <div class="row-wrap" style="gap:6px;">
            ${activeMode === "exam" ? `<span class="badge amber" style="font-size:0.95rem; font-family:var(--font-mono);" id="fp-clock">${formatDuration(timerLeft)}</span>` : ""}
            <button type="button" class="btn-secondary btn-sm" id="fp-toggle-mode">${activeMode === "exam" ? "Switch to Practice" : "Switch to Timed Exam"}</button>
            <button type="button" class="btn-secondary btn-sm" id="fp-toggle-calc">🧮 Calc</button>
            <button type="button" class="btn-secondary btn-sm" id="fp-toggle-pad">📝 Pad</button>
            <button type="button" class="btn-primary btn-sm" id="fp-submit-all">Submit &amp; Evaluate</button>
            <button type="button" class="btn-danger btn-sm" id="fp-exit-sim">Exit</button>
          </div>
        </div>
      </div>

      ${
        showCalc || showPad
          ? `
        <div class="grid-2" style="margin-bottom:14px;">
          ${
            showCalc
              ? `<div class="card stack-sm">
                  <div class="row-wrap" style="justify-content:space-between;"><strong>GATE Scientific Expression Evaluator</strong><span class="muted" style="font-size:0.78rem;">e.g. Math.log2(64), Math.pow(1.08, 2)</span></div>
                  <div class="row-wrap">
                    <input type="text" id="fp-calc-in" placeholder="(15 * 0.25) + Math.sqrt(144)" style="font-family:var(--font-mono);" />
                    <button type="button" class="btn-primary btn-sm" id="fp-calc-eval">=</button>
                  </div>
                  <div id="fp-calc-out" style="font-family:var(--font-mono); color:var(--green); font-size:0.9rem;"></div>
                </div>`
              : ""
          }
          ${
            showPad
              ? `<div class="card stack-sm">
                  <strong>Rough Calculation Pad</strong>
                  <textarea id="fp-pad-area" rows="3" placeholder="Jot intermediate traces, matrices, or recursion trees here...">${escapeHtml(scratchPadText)}</textarea>
                </div>`
              : ""
          }
        </div>
      `
          : ""
      }

      <div class="fp-sim-layout">
        <div class="card stack-md" id="fp-q-stage">
          <div class="row-wrap" style="justify-content:space-between;">
            <div class="row-wrap">
              <span class="badge green">Question ${qIdx + 1} of ${activePaper.questions.length} (Paper Q#${q.num})</span>
              <span class="badge">${escapeHtml(q.section)}</span>
              <span class="badge amber">${escapeHtml(q.type)} • +${q.marks}${q.negMarks && activePaper.negativeMarking ? ` / -${q.negMarks}` : ""}</span>
            </div>
            <div class="row-wrap">
              <button type="button" class="btn-sm ${reviewSet.has(q.id) ? "btn-primary" : "btn-secondary"}" id="fp-mark-rev">${reviewSet.has(q.id) ? "🔖 Marked" : "Mark Review"}</button>
              <button type="button" class="btn-sm btn-secondary" id="fp-pin-cur">📌 Pin Note</button>
            </div>
          </div>

          <div class="muted" style="font-size:0.8rem;"><strong>Topic:</strong> ${escapeHtml(q.topic)} • <strong>Source:</strong> ${escapeHtml(activePaper.source)}</div>

          ${q.passage ? `<div class="callout" style="margin:0; font-size:0.88rem;"><strong>Passage / Data:</strong><br>${formatRichText(q.passage)}</div>` : ""}
          <div class="fp-q-body" id="fp-q-text" style="font-size:0.98rem; line-height:1.6;">${formatRichText(q.question)}</div>
          ${q.codeBlock ? `<pre class="code-block">${escapeHtml(q.codeBlock)}</pre>` : ""}

          ${
            (q.images || []).length
              ? `
            <div>
              ${
                showImgNow
                  ? `<div class="fp-img-wrap">
                      ${q.images.map((src) => `<img src="${escapeHtml(src)}" alt="Official Question ${q.num}" class="fp-q-crop" />`).join("")}
                      ${!q.autoShowImage ? `<button type="button" class="btn-secondary btn-sm" id="fp-hide-img" style="margin-top:6px;">Hide Official Paper Crop</button>` : ""}
                    </div>`
                  : `<button type="button" class="btn-secondary btn-sm" id="fp-show-img">📄 View Original IIT Exam Scan Crop</button>`
              }
            </div>
          `
              : ""
          }

          ${q.hint ? `<details style="font-size:0.85rem;"><summary style="cursor:pointer; color:var(--cyan);">💡 Show Concept Hint</summary><div class="callout" style="margin-top:6px;">${formatRichText(q.hint)}</div></details>` : ""}
          ${activeMode === "practice" ? renderQuestionPrereqBar(q, activePaper.title, `fp_${q.id}`) : ""}

          <div id="fp-answer-controls">
            ${
              q.type === "MCQ"
                ? `
              <div class="stack-sm">
                ${(q.options || [])
                  .map((opt, oi) => {
                    const isSel = Number(resp) === oi;
                    let cls = "quiz-option fp-opt-btn";
                    if (isChecked) {
                      if (oi === q.answerIndex) cls += " correct";
                      else if (isSel) cls += " wrong";
                    } else if (isSel) {
                      cls += " selected";
                    }
                    return `<button type="button" class="${cls}" data-oi="${oi}" style="${isSel && !isChecked ? "border-color: var(--accent); background: rgba(99,102,241,0.16);" : ""}"><strong>${String.fromCharCode(65 + oi)}.</strong> <span class="fp-opt-lbl">${formatRichText(opt)}</span></button>`;
                  })
                  .join("")}
              </div>
            `
                : q.type === "MSQ"
                  ? `
              <div class="stack-sm">
                <div class="muted" style="font-size:0.8rem;">Select ALL correct options (Multiple Select Question):</div>
                ${(q.options || [])
                  .map((opt, oi) => {
                    const checked = Array.isArray(resp) && resp.includes(oi);
                    const isRight = (q.answerIndices || []).includes(oi);
                    const styleExtra = isChecked
                      ? isRight
                        ? "border-color:var(--green); background:var(--green-soft);"
                        : checked
                          ? "border-color:var(--rose); background:var(--rose-soft);"
                          : ""
                      : checked
                        ? "border-color:var(--accent);"
                        : "";
                    return `
                      <label class="quiz-option" style="display:flex; gap:10px; align-items:flex-start; cursor:pointer; ${styleExtra}">
                        <input type="checkbox" class="fp-msq-cb" value="${oi}" ${checked ? "checked" : ""} style="width:auto; margin-top:4px;" />
                        <span><strong>${String.fromCharCode(65 + oi)}.</strong> ${formatRichText(opt)}</span>
                      </label>
                    `;
                  })
                  .join("")}
              </div>
            `
                  : q.type === "NAT"
                    ? `
              <div class="row-wrap">
                <input type="text" id="fp-nat-in" value="${escapeHtml(resp || "")}" placeholder="Enter numerical answer (e.g. 42 or 0.125)" style="max-width:280px; font-family:var(--font-mono);" />
                ${String(q.natAnswer || "").includes("MTA") ? `<span class="badge green">Marks To All (Official Bonus Question)</span>` : ""}
              </div>
            `
                    : `
              <div class="stack-sm">
                <div class="row-wrap">
                  <input type="text" id="fp-qa-in" value="${escapeHtml(resp && !String(resp).startsWith("__self") ? resp : "")}" placeholder="Type your solved answer or formula before checking..." style="max-width:420px;" />
                </div>
                ${
                  isChecked
                    ? `<div class="row-wrap">
                        <button type="button" class="btn-sm ${resp === "__self_pass" ? "btn-success" : "btn-secondary"} fp-self-btn" data-val="__self_pass">✅ I Got It Right</button>
                        <button type="button" class="btn-sm ${resp === "__self_fail" ? "btn-danger" : "btn-secondary"} fp-self-btn" data-val="__self_fail">🔁 Need Concept Revision</button>
                      </div>`
                    : ""
                }
              </div>
            `
            }
          </div>

          <div class="row-wrap" style="justify-content:space-between; padding-top:8px; border-top:1px solid var(--border);">
            <div class="row-wrap">
              <button type="button" class="btn-secondary btn-sm" id="fp-prev" ${qIdx === 0 ? "disabled" : ""}>← Prev</button>
              <button type="button" class="btn-secondary btn-sm" id="fp-clear-q">Clear</button>
              ${activeMode === "practice" ? `<button type="button" class="btn-primary btn-sm" id="fp-verify-q">${isChecked ? "✓ Answer Verified" : "✓ Verify Answer & Concept"}</button>` : ""}
            </div>
            <div class="row-wrap">
              ${qIdx < activePaper.questions.length - 1 ? `<button type="button" class="btn-primary btn-sm" id="fp-next">Save &amp; Next →</button>` : `<button type="button" class="btn-primary btn-sm" id="fp-finish-q">Finish &amp; Evaluate Exam →</button>`}
            </div>
          </div>

          ${
            isChecked
              ? `
            <div class="callout ${evalQ.correct ? "good" : "warn"}" id="fp-eval-box" style="margin:0;">
              <div class="row-wrap" style="justify-content:space-between; margin-bottom:6px;">
                <strong>${evalQ.correct ? `✅ Correct! (+${q.marks} Mark${q.marks > 1 ? "s" : ""})` : evalQ.attempted ? `❌ Incorrect (${evalQ.marksDelta} Marks)` : "📘 Concept Reveal"}</strong>
                <span class="badge green">Official Key: ${escapeHtml(formatOfficialKeyText(q))}</span>
              </div>
              ${
                q.type === "MCQ" && Array.isArray(q.options) && q.options.length
                  ? `<div id="fp-mcq-autopsy" style="margin-top:8px;">${renderOptionAutopsy(q, typeof resp === "number" ? resp : undefined, { uid: q.id, source: activePaper.title })}</div>`
                  : `<div class="fp-exp-body" style="font-size:0.9rem; line-height:1.58;">${formatRichText(q.explanation || "")}</div>`
              }
              <div class="row-wrap" style="margin-top:10px;">
                <button type="button" class="btn-secondary btn-sm" id="fp-ai-explain">✨ Deep Concept Breakdown (Gemini)</button>
                ${q.sourceUrl ? `<a href="${escapeHtml(q.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-sm" style="text-decoration:none;">Official Paper PDF ↗</a>` : ""}
                ${q.keyUrl && q.keyUrl !== q.sourceUrl ? `<a href="${escapeHtml(q.keyUrl)}" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-sm" style="text-decoration:none;">Official Key PDF ↗</a>` : ""}
              </div>
              <div id="fp-ai-box" style="margin-top:8px;"></div>
            </div>
          `
              : ""
          }
        </div>

        <div class="card fp-palette-card stack-sm">
          <div class="row-wrap" style="justify-content:space-between;">
            <strong>Question Palette</strong>
            <span class="muted" style="font-size:0.78rem;">${answeredCount}/${activePaper.questions.length}</span>
          </div>
          <div class="fp-palette-grid">
            ${activePaper.questions
              .map((item, i) => {
                const ans = isQuestionAnswered(item, responses[item.id]);
                const rev = reviewSet.has(item.id);
                const cur = i === qIdx;
                let cls = "btn-secondary";
                if (cur) cls = "btn-primary";
                else if (rev) cls = "btn-warning";
                else if (ans) cls = "btn-success";
                return `<button type="button" class="btn-sm ${cls} fp-pal-btn" data-i="${i}" style="padding:4px 0; font-size:0.76rem; ${rev && !cur ? "background:rgba(245,158,11,0.22); border-color:var(--amber); color:var(--amber);" : ""}">${i + 1}</button>`;
              })
              .join("")}
          </div>
          <div class="muted" style="font-size:0.74rem; line-height:1.45;">
            Blue = Current · Green = Answered · Amber = Marked Review
          </div>
        </div>
      </div>
    `;

    renderLatexInto(container);

    container.querySelector("#fp-exit-sim")?.addEventListener("click", () => {
      activePaper = null;
      renderLobby();
    });
    container.querySelector("#fp-submit-all")?.addEventListener("click", submitExamPaper);
    container.querySelector("#fp-finish-q")?.addEventListener("click", submitExamPaper);
    container.querySelector("#fp-toggle-mode")?.addEventListener("click", () => {
      activeMode = activeMode === "exam" ? "practice" : "exam";
      if (activeMode === "exam") startTimer();
      else stopTimer();
      renderSimulator();
    });
    container.querySelector("#fp-toggle-calc")?.addEventListener("click", () => { showCalc = !showCalc; renderSimulator(); });
    container.querySelector("#fp-toggle-pad")?.addEventListener("click", () => { showPad = !showPad; renderSimulator(); });
    container.querySelector("#fp-pad-area")?.addEventListener("input", (e) => { scratchPadText = e.target.value; });
    container.querySelector("#fp-calc-eval")?.addEventListener("click", () => {
      const expr = container.querySelector("#fp-calc-in")?.value || "";
      const out = container.querySelector("#fp-calc-out");
      try {
        if (!/^[0-9+\-*/().,\sA-Za-z_]+$/.test(expr)) throw new Error("Allowed: numbers, +-*/(), Math.*");
        const val = Function(`"use strict"; const {log,log2,log10,sqrt,pow,abs,sin,cos,tan,exp,floor,ceil,PI,E} = Math; return (${expr});`)();
        out.textContent = `= ${val}`;
      } catch (err) {
        out.textContent = `Error: ${err.message}`;
      }
    });

    container.querySelector("#fp-mark-rev")?.addEventListener("click", () => {
      if (reviewSet.has(q.id)) reviewSet.delete(q.id);
      else reviewSet.add(q.id);
      renderSimulator();
    });
    container.querySelector("#fp-pin-cur")?.addEventListener("click", () => pinPaperConceptToNotes(activePaper, q));
    container.querySelector("#fp-show-img")?.addEventListener("click", () => { revealCropSet.add(q.id); renderSimulator(); });
    container.querySelector("#fp-hide-img")?.addEventListener("click", () => { revealCropSet.delete(q.id); renderSimulator(); });

    if (activeMode === "practice") {
      bindPrereqHandlers(container, null);
    }
    container.querySelectorAll(".fp-opt-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const oi = Number(b.dataset.oi);
        responses[q.id] = oi;
        if (activeMode === "practice") {
          checkedSet.add(q.id);
          if (oi !== q.answerIndex) recordWrongAttemptToSRS(q, oi, { source: activePaper.title, kind: "mistake" });
        }
        renderSimulator();
      });
    });

    if (isChecked && q.type === "MCQ") {
      bindOptionAutopsyHandlers(container.querySelector("#fp-mcq-autopsy"), q, {
        chosenIndex: typeof resp === "number" ? resp : undefined,
        source: activePaper.title,
      });
    }
    container.querySelectorAll(".fp-msq-cb").forEach((cb) => {
      cb.addEventListener("change", () => {
        const vals = Array.from(container.querySelectorAll(".fp-msq-cb:checked")).map((el) => Number(el.value));
        responses[q.id] = vals;
      });
    });
    container.querySelector("#fp-nat-in")?.addEventListener("input", (e) => {
      responses[q.id] = e.target.value;
    });
    container.querySelector("#fp-qa-in")?.addEventListener("input", (e) => {
      responses[q.id] = e.target.value;
    });
    container.querySelectorAll(".fp-self-btn").forEach((b) => {
      b.addEventListener("click", () => {
        responses[q.id] = b.dataset.val;
        renderSimulator();
      });
    });

    container.querySelector("#fp-verify-q")?.addEventListener("click", () => {
      checkedSet.add(q.id);
      renderSimulator();
    });
    container.querySelector("#fp-clear-q")?.addEventListener("click", () => {
      delete responses[q.id];
      checkedSet.delete(q.id);
      renderSimulator();
    });
    container.querySelector("#fp-prev")?.addEventListener("click", () => {
      if (qIdx > 0) { qIdx -= 1; renderSimulator(); }
    });
    container.querySelector("#fp-next")?.addEventListener("click", () => {
      if (qIdx < activePaper.questions.length - 1) { qIdx += 1; renderSimulator(); }
    });
    container.querySelectorAll(".fp-pal-btn").forEach((b) => {
      b.addEventListener("click", () => {
        qIdx = Number(b.dataset.i);
        renderSimulator();
      });
    });

    container.querySelector("#fp-ai-explain")?.addEventListener("click", async () => {
      const box = container.querySelector("#fp-ai-box");
      if (!box) return;
      box.innerHTML = `<span class="muted">Generating step-by-step concept intuition via Gemini...</span>`;
      try {
        const res = await generateConceptSmart({
          topic: `${q.topic || activePaper.title}: ${String(q.question || "").slice(0, 140)} (Key: ${formatOfficialKeyText(q)})`,
          mode: "concept",
        });
        if (!res?.ok || !res.concept) throw new Error(res?.error || "Gemini response unavailable");
        const c = res.concept;
        const steps = (c.workflow || []).map((s, i) => `${i + 1}. ${s}`).join("\n");
        box.innerHTML = `<div class="callout good" style="margin:0; font-size:0.86rem;"><strong>✨ ${escapeHtml(c.title || "Concept Breakdown")}:</strong><div style="margin-top:4px;">${formatRichText(c.whatItDoes || "")}</div>${steps ? `<div style="margin-top:6px;">${formatRichText(steps)}</div>` : ""}${c.vsAndTraps ? `<div style="margin-top:6px;"><strong>Exam Trap:</strong> ${formatRichText(c.vsAndTraps)}</div>` : ""}</div>`;
        renderLatexInto(box);
      } catch (err) {
        box.innerHTML = `<div class="callout warn" style="margin:0; font-size:0.82rem;">Paste a Gemini API key under PYQs & Mock Exams → Gemini Generator to enable live AI breakdowns (${escapeHtml(err.message)}).</div>`;
      }
    });
  }

  function render() {
    if (!activePaper) renderLobby();
    else renderSimulator();
  }

  render();
}

export function renderFullPapersModule(root) {
  mountFullPapersVault(root, {
    heading: "Complete 10-Year PYQ Papers & Multi-Company Archive (105 Papers • 6,637 Questions)",
  });
}
