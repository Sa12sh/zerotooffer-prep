import {
  ADVANCED_MATH_QUIZ,
  CN_QUIZ,
  DBMS_QUIZ,
  OS_QUIZ,
} from "../data/aiml_advmath_cs.js?v=1798628360";
import { APTITUDE_QUIZ, REASONING_QUIZ } from "../data/aptitude_reasoning.js?v=1798628360";
import { CAPGEMINI_10YR_PYQS } from "../data/capgemini_10yr_academy.js?v=1798628360";
import { CAPGEMINI_AI_LITERACY_QUIZ, CAPGEMINI_STAGE1_ENGLISH, CAPGEMINI_TECH_QUIZ } from "../data/capgemini_exceller.js?v=1798628360";
import { ENGLISH_MASTERY_QUIZ } from "../data/english_mastery.js?v=1798628360";
import { GATE_25LPA_QUIZ } from "../data/gate_25lpa.js?v=1798628360";
import { GATE_10YR_PYQS } from "../data/gate_10yr_pyqs.js?v=1798628360";
import { EXAM_CHEAT_VAULT, MOCK_PAPERS } from "../data/mock_papers.js?v=1798628360";
import { FULL_PAPERS_CATALOG } from "../data/papers_catalog.js?v=1798628360";
import { ALL_PINNABLE_SHORT_NOTES, COMPLETE_SHORT_NOTES_CATALOG } from "../data/study_notes_bank.js?v=1798628360";
import { APP_STATE, escapeHtml, formatRichText, isLessonDone, registerTabCleanup, saveProgress, setSessionGeminiKey, showToast, switchTab, toggleLessonDone } from "./app.js?v=1798628360";
import { mountFullPapersVault } from "./full_papers_engine.js?v=1798628360";
import { bindOptionAutopsyHandlers, recordWrongAttemptToSRS, renderOptionAutopsy } from "./option_autopsy_ui.js?v=1798628360";
import { bindPrereqHandlers, renderQuestionPrereqBar, renderTopicPrereqGateHTML } from "./prerequisite_engine.js?v=1798628360";
import { geminiStatusSmart, generateMockSmart, submitContentRequestSmart } from "./runtime_client.js?v=1798628360";

const MOCK_LADDER_ORDER = [
  { id: "tcs-nqt-pyq", stage: "Stage 1 • Warmup Foundation", goal: "Build baseline comfort with Quant, Reasoning & Verbal without panic." },
  { id: "infosys-pyq", stage: "Stage 2 • Logic & Puzzles", goal: "Step up into Infosys reasoning, cryptarithmetic, and SE/DSE coding patterns." },
  { id: "accenture-pyq", stage: "Stage 3 • Cognitive & Grammar Speed", goal: "Master rapid Round-1 elimination filters under strict clock discipline." },
  { id: "wipro-cognizant-capgemini-pyq", stage: "Stage 4 • IT Services Mixed Screening", goal: "Handle mixed Pseudocode, English, SQL & Aptitude in one test." },
  { id: "deloitte-nla-2026", stage: "Stage 5 • Deloitte NLA Screening", goal: "Sharpen business Quant, Syllogisms, Formal English & SQL/Cloud rigor." },
  { id: "cognizant-genc-next", stage: "Stage 6 • Cognizant GenC & GenC Next", goal: "Clear Automata Debug, Core Java OOPs, SQL & AWS basics." },
  { id: "ibm-hcl-techm", stage: "Stage 7 • IBM / HCL / Tech Mahindra", goal: "Master C pointers, Linux permissions, Virtual Memory & Enterprise DBMS." },
  { id: "amcat-cocubes-cs-pyq", stage: "Stage 8 • AMCAT / CoCubes Core CS", goal: "Strengthen OS, DBMS, CN, OOPs & technical debugging depth." },
  { id: "capgemini-exceller-2026", stage: "Stage 9 • Capgemini Exceller 2026", goal: "Full 5-stage simulation incl. AI Literacy, Debugging & Prompt quality." },
  { id: "prodesk-fullstack-26lpa", stage: "Stage 10 • Prodesk IT 11–26 LPA", goal: "Step into higher packages: REST/gRPC, Redis/Postgres, React & Agentic AI." },
  { id: "product-oa-25lpa", stage: "Stage 11 • Tier-1 Product OA (25+ LPA)", goal: "Amazon/Flipkart/Atlassian bar: Sliding Window, DP, Locks, Caching & AI Scale." },
  { id: "gate-cse-da-25lpa", stage: "Stage 12 • Elite GATE CS/DA & 25+ LPA", goal: "Final boss: COA, TOC, Compiler, Prob/Linear Algebra, ML, A* & System Design." },
];

function getOrderedLadderPapers() {
  const byId = new Map(MOCK_PAPERS.map((p) => [p.id, p]));
  const ordered = [];
  MOCK_LADDER_ORDER.forEach((meta, i) => {
    const p = byId.get(meta.id);
    if (p) ordered.push({ ...p, ladderStep: i + 1, stageLabel: meta.stage, stageGoal: meta.goal });
  });
  MOCK_PAPERS.forEach((p) => {
    if (!MOCK_LADDER_ORDER.some((m) => m.id === p.id)) {
      ordered.push({ ...p, ladderStep: ordered.length + 1, stageLabel: `Stage ${ordered.length + 1}`, stageGoal: p.description });
    }
  });
  return ordered;
}

function computeSafeExpression(expr) {
  // Parse simple binary/chained left-to-right or standard arithmetic safely without eval()
  const tokens = expr.match(/\d+(?:\.\d+)?|[+\-*/%]/g);
  if (!tokens || tokens.length === 0) return "";
  const nums = [];
  const ops = [];
  const prec = { "+": 1, "-": 1, "*": 2, "/": 2, "%": 2 };

  function applyOp() {
    if (nums.length < 2 || ops.length < 1) return;
    const b = nums.pop();
    const a = nums.pop();
    const op = ops.pop();
    if (op === "+") nums.push(a + b);
    else if (op === "-") nums.push(a - b);
    else if (op === "*") nums.push(a * b);
    else if (op === "/") nums.push(b === 0 ? NaN : a / b);
    else if (op === "%") nums.push(b === 0 ? NaN : a % b);
  }

  for (const t of tokens) {
    if (/^[+\-*/%]$/.test(t)) {
      while (ops.length && prec[ops[ops.length - 1]] >= prec[t]) applyOp();
      ops.push(t);
    } else {
      nums.push(parseFloat(t));
    }
  }
  while (ops.length) applyOp();
  const out = nums[0];
  if (Number.isNaN(out) || !Number.isFinite(out)) return "Error";
  return String(Number(out.toFixed(6)));
}

function dedupeShuffle(list, maxCount) {
  const seen = new Set();
  const unique = [];
  for (const q of list) {
    const k = (q.question || "").trim();
    if (!k || seen.has(k) || !Array.isArray(q.options) || typeof q.answerIndex !== "number") continue;
    seen.add(k);
    unique.push(q);
  }
  return [...unique].sort(() => Math.random() - 0.5).slice(0, maxCount);
}

function buildMixedPaper() {
  const pool = MOCK_PAPERS.flatMap((p) =>
    p.questions.map((q) => ({ ...q, section: `${p.company.split("(")[0].trim()} • ${q.section}` }))
  );
  return {
    id: "mixed-mega-pyq",
    company: "All-India 60-Q Multi-Company Survival Marathon",
    badge: "60 Shuffled Qs • 12 Companies",
    durationMinutes: 60,
    negativeMarking: 0,
    cutoffPercent: 65,
    description: "60 shuffled questions drawn evenly across all 12 Company & Product placement papers (TCS, Infosys, Accenture, Deloitte, Cognizant, Capgemini, IBM, Prodesk, Product OA & GATE).",
    questions: dedupeShuffle(pool, 60),
  };
}

function buildFullGateMarathon() {
  const gateMockQs = (MOCK_PAPERS.find((p) => p.id === "gate-cse-da-25lpa")?.questions || []).map((q) => ({ ...q, section: q.section }));
  const pyqMcqs = GATE_10YR_PYQS.filter((q) => q.type === "MCQ").map((q) => ({
    id: q.id,
    section: `GATE ${q.year} ${q.stream} • ${q.subject}`,
    question: q.question,
    options: q.options,
    answerIndex: q.answerIndex,
    explanation: `${q.shortNote} ${(q.stepByStep || []).join(" ")}`,
  }));
  const corePool = [
    ...gateMockQs,
    ...pyqMcqs,
    ...GATE_25LPA_QUIZ.map((q) => ({ ...q, section: `GATE 25 LPA • ${q.topic}` })),
    ...ADVANCED_MATH_QUIZ.map((q) => ({ ...q, section: `GATE Math • ${q.topic}` })),
    ...OS_QUIZ.map((q) => ({ ...q, section: `GATE OS • ${q.topic}` })),
    ...CN_QUIZ.map((q) => ({ ...q, section: `GATE CN • ${q.topic}` })),
    ...DBMS_QUIZ.map((q) => ({ ...q, section: `GATE DBMS • ${q.topic}` })),
    ...APTITUDE_QUIZ.slice(0, 15).map((q) => ({ ...q, section: `GATE General Aptitude • ${q.topic}` })),
  ];
  return {
    id: "marathon-gate-65",
    company: "Full 65-Question GATE CS / DS+AI Marathon Blueprint",
    badge: "65 Qs • 180 Mins • Calculator Included",
    durationMinutes: 180,
    negativeMarking: 0.33,
    cutoffPercent: 60,
    description: "True full-paper 65-question endurance mock combining 10-Yr GATE CS/DA PYQs, Gen Aptitude, Engg Math, OS, DBMS, CN, Algos, TOC, Compilers, ML & AI.",
    questions: dedupeShuffle(corePool, 65),
  };
}

function buildFullCapgeminiMarathon() {
  const cgMockQs = MOCK_PAPERS.find((p) => p.id === "capgemini-exceller-2026")?.questions || [];
  const pool = [
    ...cgMockQs,
    ...CAPGEMINI_10YR_PYQS.map((q) => ({
      id: q.id,
      section: `${q.era} • ${q.category}`,
      question: q.question,
      options: q.options,
      answerIndex: q.answerIndex,
      explanation: `${q.shortNote} ${(q.stepByStep || []).join(" ")}`,
    })),
    ...CAPGEMINI_TECH_QUIZ.map((q) => ({ ...q, section: `Stage 2B Tech • ${q.topic}` })),
    ...CAPGEMINI_AI_LITERACY_QUIZ.map((q) => ({ ...q, section: `Stage 2A AI • ${q.topic}` })),
    ...CAPGEMINI_STAGE1_ENGLISH.englishQuiz.map((q) => ({ ...q, section: `Stage 1 English • ${q.topic}` })),
    ...ENGLISH_MASTERY_QUIZ.slice(0, 10).map((q) => ({ ...q, section: `Verbal Pro • ${q.topic}` })),
    ...REASONING_QUIZ.slice(0, 6).map((q) => ({ ...q, section: `Reasoning • ${q.topic}` })),
  ];
  return {
    id: "marathon-capgemini-55",
    company: "Full 55-Question Capgemini 10-Yr & Exceller Marathon",
    badge: "55 Qs • 75 Mins • All Rounds",
    durationMinutes: 75,
    negativeMarking: 0,
    cutoffPercent: 70,
    description: "Comprehensive 55-question Capgemini simulation across Pseudocode, Core CS/Cloud/SQL, AI Literacy, English Grammar, and Quant/Reasoning.",
    questions: dedupeShuffle(pool, 55),
  };
}

export function renderCheatVaultModule(root) {
  let domainFilter = "All";
  let shortOnly = false;
  let completedOnly = false;
  let recallMask = false;
  let searchText = "";

  const DOMAIN_LABELS = {
    All: "All Domains",
    capgemini: "Capgemini 10-Yr",
    english: "English (Zero→Pro)",
    aptitude: "Quant Aptitude",
    reasoning: "Logical Reasoning",
    verbal: "Verbal & RC",
    coding: "Coding, DSA & OOPs",
    advmathcs: "OS, DBMS, CN & Math",
    aiml: "AI/ML & GenAI",
    gate25: "GATE COA & TOC",
  };

  root.innerHTML = `
    <div id="my-completed-notebook" style="margin-bottom:18px;"></div>

    <div class="card" style="margin-bottom:16px;">
      <div class="row-wrap" style="justify-content:space-between; margin-bottom:12px;">
        <div>
          <span class="badge green">COMPLETE REVISION HUB • ${COMPLETE_SHORT_NOTES_CATALOG.length} DEEP GUIDES + FORMULA TABLES</span>
          <h2 style="margin:8px 0 4px;">Short Notes Library &amp; Formula Cheat Vault</h2>
          <p class="muted" style="margin:0;">Every concept you mark completed across Capgemini or any module auto-pins at the top for fast before-exam revision.</p>
        </div>
        <div class="row-wrap">
          <button type="button" class="btn-sm ${recallMask ? "btn-primary" : "btn-secondary"}" id="cv-global-recall" title="Hide bullets & formulas until you click to check your memory">${recallMask ? "👁 Reveal All Notes" : "🧠 Active Recall Mode"}</button>
          <button type="button" class="btn-sm ${!shortOnly && !completedOnly ? "btn-primary" : "btn-secondary"}" id="cv-full-btn">📖 Detailed + Short Notes</button>
          <button type="button" class="btn-sm ${shortOnly ? "btn-primary" : "btn-secondary"}" id="cv-short-btn">⚡ 2-Min Short Notes Only</button>
          <button type="button" class="btn-sm ${completedOnly ? "btn-primary" : "btn-secondary"}" id="cv-pinned-only-btn">📌 My Completed Only</button>
        </div>
      </div>
      <div class="row-wrap" style="justify-content:space-between;">
        <div class="row-wrap" id="cv-domain-pills">
          ${Object.entries(DOMAIN_LABELS)
            .map(([k, lbl]) => `<button type="button" class="btn-sm ${domainFilter === k ? "btn-primary" : "btn-secondary"} cv-dom-btn" data-dom="${k}">${escapeHtml(lbl)}</button>`)
            .join("")}
        </div>
        <input type="text" id="cheat-search" style="max-width:340px;" placeholder="Search (e.g. bitwise, XOR, LRU, Dijkstra, BCNF, Bayes)..." />
      </div>
    </div>
    <div id="cheat-study-notes" class="stack-md" style="margin-bottom:20px;"></div>
    <div id="cheat-sections" class="stack-md"></div>
  `;

  function paint() {
    const q = searchText.trim().toLowerCase();
    const notebookBox = root.querySelector("#my-completed-notebook");
    const studyBox = root.querySelector("#cheat-study-notes");
    const box = root.querySelector("#cheat-sections");
    const completedSet = new Set(APP_STATE.progress.completedLessons || []);
    const customPaperNotes = (APP_STATE.progress.pinnedPaperNotes || []).map((n) => ({
      ...n,
      domain: "gate25",
      isPaperNote: true,
    }));

    const pinnedNotes = [...customPaperNotes, ...ALL_PINNABLE_SHORT_NOTES.filter((n) => completedSet.has(n.id))];
    const pinnedBtn = root.querySelector("#cv-pinned-only-btn");
    if (pinnedBtn) pinnedBtn.textContent = `📌 My Completed Only (${pinnedNotes.length})`;

    notebookBox.innerHTML = `
      <div class="card study-deck-shell ${recallMask ? "recall-mask" : ""}" style="border-color: rgba(52, 211, 153, 0.42);">
        <div class="row-wrap" style="justify-content:space-between; margin-bottom:10px;">
          <div>
            <span class="badge green">AUTO-SYNCED PERSONAL REVISION SHEET • ${pinnedNotes.length} COMPLETED CONCEPT${pinnedNotes.length === 1 ? "" : "S"}</span>
            <h3 style="margin:6px 0 2px;">📌 My Completed Short Notes Notebook</h3>
            <p class="muted" style="margin:0; font-size:0.84rem;">Everything you finished studying lives right here in 2-minute bullet form so you never forget before the exam.</p>
          </div>
          <div class="row-wrap">
            ${
              pinnedNotes.length
                ? `<button type="button" class="btn-sm ${recallMask ? "btn-primary" : "btn-secondary"}" id="nb-recall-btn" title="Blur bullets & hover/click to test your memory!">${recallMask ? "👁 Reveal All Notes" : "🧠 Test Recall Mode"}</button>
                   <button type="button" class="btn-sm btn-secondary" id="nb-copy-all-btn">📋 Copy All (${pinnedNotes.length})</button>`
                : ""
            }
            <button type="button" class="btn-secondary btn-sm" id="nb-go-capgemini">💎 Capgemini Concepts →</button>
          </div>
        </div>
        ${
          pinnedNotes.length
            ? `<div class="grid-2">
                ${pinnedNotes
                  .map(
                    (p) => `
                  <div class="card study-guide-card recall-item-card stack-sm" style="border-color: rgba(52, 211, 153, 0.35);">
                    <div class="row-wrap" style="justify-content:space-between;">
                      <div class="row-wrap">
                        <span class="badge green">✓ Saved</span>
                        <span class="badge">${escapeHtml(DOMAIN_LABELS[p.domain] || p.domain)}</span>
                      </div>
                      <button type="button" class="btn-sm btn-secondary nb-unpin-btn" data-id="${escapeHtml(p.id)}" title="Remove from Completed">Unpin</button>
                    </div>
                    <h4 style="margin:2px 0;">${escapeHtml(p.topic)}</h4>
                    <div class="short-notes-box recall-target">
                      <ul style="margin:0; padding-left:18px; font-size:0.84rem;">
                        ${(p.shortNotes || []).map((s) => `<li style="margin-bottom:4px;">${formatRichText(s)}</li>`).join("")}
                      </ul>
                    </div>
                    ${p.workedExample ? `<div class="callout good recall-target" style="margin:0; font-size:0.82rem;"><strong>Example:</strong> ${formatRichText(p.workedExample)}</div>` : ""}
                    ${p.trap ? `<div class="callout warn recall-target" style="margin:0; font-size:0.81rem;">${formatRichText(p.trap)}</div>` : ""}
                  </div>
                `
                  )
                  .join("")}
              </div>`
            : `<div class="callout" style="margin:0;">
                <strong>Nothing completed yet!</strong> Click <strong>"✓ Mark Completed &amp; Save Short Note"</strong> on any Capgemini lesson or topic guide below, and its 2-minute revision sheet will appear right here automatically.
              </div>`
        }
      </div>
    `;

    notebookBox.querySelector("#nb-recall-btn")?.addEventListener("click", () => {
      recallMask = !recallMask;
      paint();
    });
    const globalRecallBtn = root.querySelector("#cv-global-recall");
    if (globalRecallBtn) {
      globalRecallBtn.className = `btn-sm ${recallMask ? "btn-primary" : "btn-secondary"}`;
      globalRecallBtn.textContent = recallMask ? "👁 Reveal All Notes" : "🧠 Active Recall Mode";
      globalRecallBtn.onclick = () => {
        recallMask = !recallMask;
        paint();
      };
    }
    notebookBox.querySelectorAll(".recall-item-card").forEach((cardEl) => {
      cardEl.addEventListener("click", () => {
        if (recallMask) cardEl.classList.toggle("peeked");
      });
    });
    notebookBox.querySelector("#nb-copy-all-btn")?.addEventListener("click", async () => {
      const sheet = pinnedNotes
        .map(
          (p) =>
            `=== ${p.topic} ===\n${(p.shortNotes || []).map((s) => `- ${s}`).join("\n")}\n${p.workedExample ? `Example: ${p.workedExample}\n` : ""}${p.trap || ""}`
        )
        .join("\n\n");
      try {
        await navigator.clipboard.writeText(sheet);
        showToast(`Copied all ${pinnedNotes.length} saved Short Notes to clipboard! 📋`, { skipWinCount: true });
      } catch {
        showToast("Clipboard unavailable here; use browser selection.", { skipWinCount: true });
      }
    });
    notebookBox.querySelector("#nb-go-capgemini")?.addEventListener("click", () => switchTab("capgemini"));
    notebookBox.querySelectorAll(".nb-unpin-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const pid = b.dataset.id;
        if ((APP_STATE.progress.pinnedPaperNotes || []).some((x) => x.id === pid)) {
          APP_STATE.progress.pinnedPaperNotes = (APP_STATE.progress.pinnedPaperNotes || []).filter((x) => x.id !== pid);
          saveProgress();
        } else {
          toggleLessonDone(pid);
        }
        showToast("Updated Completed Short Notes.");
        paint();
      });
    });

    const sourceList = completedOnly ? ALL_PINNABLE_SHORT_NOTES.filter((n) => completedSet.has(n.id)) : COMPLETE_SHORT_NOTES_CATALOG;
    const filteredNotes = sourceList.filter((n) => {
      const matchDom = domainFilter === "All" || n.domain === domainFilter;
      if (!matchDom) return false;
      if (!q) return true;
      const hay = [n.topic, n.badge, ...(n.shortNotes || []), ...(n.detailedConcept || []), n.workedExample || "", n.trap || ""]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    studyBox.className = `stack-md ${recallMask ? "recall-mask" : ""}`;
    studyBox.innerHTML = filteredNotes.length
      ? `
      <div class="${shortOnly ? "grid-2" : "stack-md"}">
        ${filteredNotes
          .map((g) => {
            const done = isLessonDone(g.id);
            return `
            <div class="card study-guide-card recall-item-card stack-sm" style="${done ? "border-color: rgba(52, 211, 153, 0.5);" : ""}">
              <div class="row-wrap" style="justify-content:space-between;">
                <div class="row-wrap">
                  <span class="badge">${escapeHtml(DOMAIN_LABELS[g.domain] || g.domain)}</span>
                  <span class="badge amber">${escapeHtml(g.badge)}</span>
                </div>
                <button type="button" class="btn-sm ${done ? "btn-success" : "btn-secondary"} cv-rev-btn" data-id="${escapeHtml(g.id)}">
                  ${done ? "✓ Completed • In Short Notes" : "✓ Mark Completed & Save"}
                </button>
              </div>
              <h3 style="margin:2px 0;">${escapeHtml(g.topic)}</h3>
              ${renderTopicPrereqGateHTML(g, `cv_${g.id}`, { domain: g.domain, enforceGate: false }).html}
              ${
                shortOnly
                  ? ""
                  : `
                <div class="study-deep-box">
                  <div class="study-eyebrow cyan">Detailed Study Concept</div>
                  ${(g.detailedConcept || []).map((p) => `<p style="margin:0 0 8px; font-size:0.9rem; line-height:1.58;">${formatRichText(p)}</p>`).join("")}
                  ${g.workedExample ? `<div class="callout good"><strong>Worked Example:</strong> ${formatRichText(g.workedExample)}</div>` : ""}
                </div>
              `
              }
              <div class="short-notes-box recall-target">
                <div class="study-eyebrow indigo">⚡ 2-Minute Short Notes</div>
                <ul style="margin:0; padding-left:18px; font-size:0.87rem;">
                  ${(g.shortNotes || []).map((s) => `<li style="margin-bottom:5px;">${formatRichText(s)}</li>`).join("")}
                </ul>
              </div>
              ${g.trap ? `<div class="callout warn recall-target" style="margin:0; font-size:0.85rem;">${formatRichText(g.trap)}</div>` : ""}
            </div>
          `;
          })
          .join("")}
      </div>
    `
      : `<div class="card">${completedOnly ? "No completed concepts match this filter yet — mark any topic completed above!" : `No detailed study guides match "${escapeHtml(searchText)}".`}</div>`;

    bindPrereqHandlers(studyBox, paint);
    studyBox.querySelectorAll(".cv-rev-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const wasDone = isLessonDone(b.dataset.id);
        toggleLessonDone(b.dataset.id);
        showToast(wasDone ? "Removed from Completed Short Notes." : "Completed & saved to My Short Notes! 📌");
        paint();
      });
    });

    studyBox.querySelectorAll(".recall-item-card").forEach((cardEl) => {
      cardEl.addEventListener("click", () => {
        if (recallMask) cardEl.classList.toggle("peeked");
      });
    });
    box.className = `stack-md ${recallMask ? "recall-mask" : ""}`;
    box.innerHTML =
      !completedOnly && (domainFilter === "All" || q)
        ? EXAM_CHEAT_VAULT.map((cat) => {
            const rows = cat.items.filter(
              (it) =>
                !q ||
                it.label.toLowerCase().includes(q) ||
                it.formula.toLowerCase().includes(q) ||
                cat.category.toLowerCase().includes(q)
            );
            if (!rows.length) return "";
            return `
              <div class="card">
                <h3>${escapeHtml(cat.category)}</h3>
                <table class="data-table">
                  <thead><tr><th style="width:220px;">Topic</th><th>Shortcut / Rule</th></tr></thead>
                  <tbody>
                    ${rows
                      .map(
                        (r) => `
                      <tr>
                        <td><strong>${escapeHtml(r.label)}</strong></td>
                        <td><code>${escapeHtml(r.formula)}</code></td>
                      </tr>
                    `
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>
            `;
          }).join("")
        : "";
  }

  function syncModeButtons() {
    root.querySelector("#cv-full-btn").className = `btn-sm ${!shortOnly && !completedOnly ? "btn-primary" : "btn-secondary"}`;
    root.querySelector("#cv-short-btn").className = `btn-sm ${shortOnly ? "btn-primary" : "btn-secondary"}`;
    root.querySelector("#cv-pinned-only-btn").className = `btn-sm ${completedOnly ? "btn-primary" : "btn-secondary"}`;
  }

  root.querySelector("#cv-full-btn").addEventListener("click", () => {
    shortOnly = false;
    completedOnly = false;
    syncModeButtons();
    paint();
  });
  root.querySelector("#cv-short-btn").addEventListener("click", () => {
    shortOnly = !shortOnly;
    syncModeButtons();
    paint();
  });
  root.querySelector("#cv-pinned-only-btn").addEventListener("click", () => {
    completedOnly = !completedOnly;
    syncModeButtons();
    paint();
  });
  root.querySelectorAll(".cv-dom-btn").forEach((b) => {
    b.addEventListener("click", () => {
      domainFilter = b.dataset.dom;
      root.querySelectorAll(".cv-dom-btn").forEach((x) => {
        x.className = `btn-sm ${x.dataset.dom === domainFilter ? "btn-primary" : "btn-secondary"} cv-dom-btn`;
      });
      paint();
    });
  });

  paint();
  root.querySelector("#cheat-search").addEventListener("input", (e) => {
    searchText = e.target.value;
    paint();
  });
}

export function renderMockExamModule(root) {
  let lobbyTab = "ladder"; // 'ladder' | 'gemini' | 'requests'
  let geminiStatus = { checked: false, keyConfigured: false, source: "none", model: "gemini-3.5-flash-lite" };
  let activePaper = null;
  let examMode = "exam"; // 'exam' | 'study'
  let currentIdx = 0;
  let answers = {}; // { [qIndex]: optionIndex }
  let marked = new Set();
  let visited = new Set([0]);
  let remainingSec = 0;
  let clockInterval = null;
  let submittedResult = null;
  let reviewFilter = "all";
  let showCalc = false;
  let showScratch = false;
  let calcDisplay = "";

  function stopClock() {
    if (clockInterval) {
      clearInterval(clockInterval);
      clockInterval = null;
    }
  }

  function startPaper(paper, mode) {
    stopClock();
    registerTabCleanup(stopClock);
    activePaper = paper;
    examMode = mode;
    currentIdx = 0;
    answers = {};
    marked = new Set();
    visited = new Set([0]);
    remainingSec = paper.durationMinutes * 60;
    submittedResult = null;
    reviewFilter = "all";
    showCalc = false;
    showScratch = false;
    renderExamScreen();
    if (mode === "exam") {
      clockInterval = setInterval(() => {
        if (!root.isConnected || APP_STATE.activeTab !== "mocks") {
          stopClock();
          return;
        }
        remainingSec -= 1;
        const el = root.querySelector("#exam-clock");
        if (el) {
          const m = Math.floor(Math.max(0, remainingSec) / 60);
          const s = Math.max(0, remainingSec) % 60;
          el.textContent = `⏱ ${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
          if (remainingSec <= 180) {
            el.classList.remove("amber");
            el.classList.add("red");
          }
        }
        if (remainingSec <= 0) {
          stopClock();
          showToast("Time's up! Auto-submitting your exam.");
          submitExam();
        }
      }, 1000);
    }
  }

  function submitExam() {
    stopClock();
    const qs = activePaper.questions;
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    const sectionMap = {};

    qs.forEach((q, idx) => {
      if (!sectionMap[q.section]) sectionMap[q.section] = { total: 0, correct: 0 };
      sectionMap[q.section].total += 1;
      const chosen = answers[idx];
      if (chosen === undefined) {
        skipped += 1;
      } else if (chosen === q.answerIndex) {
        correct += 1;
        sectionMap[q.section].correct += 1;
      } else {
        wrong += 1;
        recordWrongAttemptToSRS(q, chosen, { source: activePaper.company, kind: "mistake" });
      }
    });

    const pct = Math.round((correct / qs.length) * 100);
    const totalSecondsUsed = activePaper.durationMinutes * 60 - remainingSec;
    const passedAllSections = Object.values(sectionMap).every(
      (s) => Math.round((s.correct / s.total) * 100) >= 50
    );

    submittedResult = {
      paperId: activePaper.id,
      company: activePaper.company,
      correct,
      wrong,
      skipped,
      total: qs.length,
      pct,
      cutoffPercent: activePaper.cutoffPercent,
      passedOverall: pct >= activePaper.cutoffPercent,
      passedAllSections,
      sectionMap,
      secondsUsed: totalSecondsUsed,
      date: new Date().toISOString().slice(0, 10),
    };

    APP_STATE.progress.mockHistory = [
      {
        paperId: activePaper.id,
        company: activePaper.company,
        score: `${correct}/${qs.length}`,
        pct,
        date: submittedResult.date,
      },
      ...(APP_STATE.progress.mockHistory || []),
    ].slice(0, 30);
    saveProgress();
    renderResultScreen();
  }

  async function refreshGeminiStatus() {
    try {
      const d = await geminiStatusSmart();
      geminiStatus = { checked: true, ...d };
    } catch {
      geminiStatus = { checked: true, keyConfigured: false, source: "offline", model: "gemini-3.5-flash-lite" };
    }
  }

  function renderLobby() {
    stopClock();
    const history = APP_STATE.progress.mockHistory || [];
    const customMocks = APP_STATE.progress.customMocks || [];
    const ladder = getOrderedLadderPapers();

    const paperStats = ladder.map((p) => {
      const past = history.filter((h) => h.paperId === p.id);
      const best = past.length ? Math.max(...past.map((h) => h.pct)) : null;
      const cleared = best !== null && best >= p.cutoffPercent;
      return { ...p, best, cleared };
    });

    const clearedCount = paperStats.filter((p) => p.cleared).length;
    const nextIdx = paperStats.findIndex((p) => !p.cleared);
    const recommendedPaper = nextIdx === -1 ? paperStats[paperStats.length - 1] : paperStats[nextIdx];

    root.innerHTML = `
      <div class="subtabs">
        <button type="button" class="subtab ${lobbyTab === "vault" ? "active" : ""}" data-lt="vault">📚 Full 96-Paper Vault (${FULL_PAPERS_CATALOG.reduce((a, p) => a + p.questionCount, 0).toLocaleString()} Qs)</button>
        <button type="button" class="subtab ${lobbyTab === "ladder" ? "active" : ""}" data-lt="ladder">1. Progressive Mock Ladder (Stage 1 → 12)</button>
        <button type="button" class="subtab ${lobbyTab === "gemini" ? "active" : ""}" data-lt="gemini">2. ✨ Gemini Infinite Mock Generator</button>
        <button type="button" class="subtab ${lobbyTab === "requests" ? "active" : ""}" data-lt="requests">3. 📩 Request New Content / Update (${(APP_STATE.progress.contentRequests || []).length})</button>
      </div>
      <div id="mock-lobby-body"></div>
    `;

    root.querySelectorAll(".subtab").forEach((b) => {
      b.addEventListener("click", () => {
        lobbyTab = b.dataset.lt;
        renderLobby();
      });
    });

    const body = root.querySelector("#mock-lobby-body");

    if (lobbyTab === "vault") {
      mountFullPapersVault(body, {
        heading: "Complete 10-Year PYQ Papers & Multi-Company Question Vault (105 Papers • 6,637 Questions)",
      });
      return;
    }

    if (lobbyTab === "ladder") {
      body.innerHTML = `
        <div class="hero-banner">
          <div class="row-wrap" style="justify-content:space-between; margin-bottom:12px;">
            <div>
              <span class="badge green">FAMILIARIZE ONE BY ONE • STAGE ${recommendedPaper.ladderStep} RECOMMENDED NEXT</span>
              <h2 style="margin-top:8px;">Progressive Placement &amp; GATE Mock Ladder (${clearedCount}/${paperStats.length} Cleared)</h2>
              <p class="muted" style="margin:0; max-width:780px;">
                Instead of random difficulty spikes, climb these <strong>12 company stages in order</strong> (or jump into the <strong>55-Q / 60-Q / 65-Q Full Marathon Exams</strong> below!).
              </p>
            </div>
            <div class="row-wrap">
              <button type="button" class="btn-primary start-mock-btn" data-pid="${recommendedPaper.id}" data-mode="exam">👉 Start Stage ${recommendedPaper.ladderStep} Timed</button>
              <button type="button" class="btn-secondary start-mock-btn" data-pid="${recommendedPaper.id}" data-mode="study">Study Mode First</button>
              <button type="button" class="btn-secondary" id="open-full-96-vault-btn">📚 Full 105-Paper Vault (6,637 Qs) →</button>
            </div>
          </div>

          <div class="row-wrap" style="gap:6px;">
            ${paperStats
              .map((p, i) => {
                const isRec = p.id === recommendedPaper.id && !p.cleared;
                const cls = p.cleared ? "btn-success" : isRec ? "btn-primary" : "btn-secondary";
                return `<button type="button" class="btn-sm ${cls} start-mock-btn" data-pid="${p.id}" data-mode="study" title="${escapeHtml(p.company)}">${i + 1}. ${p.cleared ? "✓" : isRec ? "👉" : ""} ${escapeHtml(p.company.split("(")[0].split("—")[0].trim().slice(0, 14))}</button>`;
              })
              .join("")}
          </div>
        </div>

        <div class="stack-md" style="margin-bottom:20px;">
          ${paperStats
            .map((p) => {
              const isRec = p.id === recommendedPaper.id && !p.cleared;
              return `
              <div class="card" style="${isRec ? "border-color: var(--accent); box-shadow: 0 0 0 1px rgba(99,102,241,0.35), var(--shadow);" : p.cleared ? "border-color: rgba(16,185,129,0.5);" : ""}">
                <div class="row-wrap" style="justify-content:space-between; margin-bottom:6px;">
                  <div class="row-wrap">
                    <span class="badge ${isRec ? "" : p.cleared ? "green" : ""}">${escapeHtml(p.stageLabel)}</span>
                    <span class="badge">${escapeHtml(p.badge)}</span>
                    ${isRec ? `<span class="badge amber">👉 RECOMMENDED NEXT</span>` : ""}
                  </div>
                  <span class="badge ${p.cleared ? "green" : p.best !== null ? "amber" : ""}">
                    ${p.best !== null ? `Best: ${p.best}% (Cutoff ${p.cutoffPercent}%)` : `Target Cutoff: ${p.cutoffPercent}%`}
                  </span>
                </div>
                <h3 style="margin:4px 0;">${escapeHtml(p.company)}</h3>
                <div style="font-size:0.86rem; color:var(--accent-hover); margin-bottom:4px;"><strong>Goal:</strong> ${escapeHtml(p.stageGoal)}</div>
                <p class="muted" style="font-size:0.86rem; margin:0 0 10px;">${escapeHtml(p.description)}</p>
                <div class="row-wrap" style="justify-content:space-between;">
                  <div class="row-wrap" style="font-size:0.82rem; color:var(--text-muted);">
                    <span>📝 ${p.questions.length} Qs</span>
                    <span>⏱ ${p.durationMinutes} Mins</span>
                    <span>${p.negativeMarking ? `⚠️ -${p.negativeMarking} Negative` : "✅ No Negative Marking"}</span>
                  </div>
                  <div class="row-wrap">
                    <button type="button" class="btn-secondary btn-sm start-mock-btn" data-pid="${p.id}" data-mode="study">Step 1: Study Mode (Instant Answers)</button>
                    <button type="button" class="btn-primary btn-sm start-mock-btn" data-pid="${p.id}" data-mode="exam">Step 2: Timed Exam →</button>
                  </div>
                </div>
              </div>
            `;
            })
            .join("")}
        </div>

        ${
          customMocks.length
            ? `
          <div class="card" style="margin-bottom:20px; border-color:rgba(99,102,241,0.45);">
            <div class="row-wrap" style="justify-content:space-between; margin-bottom:10px;">
              <div>
                <h3 style="margin:0;">✨ Your Gemini-Generated Custom Mocks (${customMocks.length})</h3>
                <p class="muted" style="margin:2px 0 0; font-size:0.85rem;">Saved locally so you can retake or switch to Study Mode anytime.</p>
              </div>
              <button type="button" class="btn-primary btn-sm" id="jump-gen-tab">+ Generate Another</button>
            </div>
            <div class="grid-2">
              ${customMocks
                .map(
                  (cp) => `
                <div style="border:1px solid var(--border); border-radius:10px; padding:14px; background:var(--bg);">
                  <div class="row-wrap" style="justify-content:space-between;">
                    <span class="badge">${escapeHtml(cp.badge)}</span>
                    <span class="muted" style="font-size:0.78rem;">${escapeHtml(cp.generatedAt || "")}</span>
                  </div>
                  <h4 style="margin:6px 0 4px;">${escapeHtml(cp.company)}</h4>
                  <p class="muted" style="font-size:0.83rem; margin:0 0 10px;">${cp.questions.length} Qs • ${cp.durationMinutes}m • ${escapeHtml(cp.description)}</p>
                  <div class="row-wrap">
                    <button type="button" class="btn-primary btn-sm start-custom-btn" data-cid="${cp.id}" data-mode="exam">Timed Exam</button>
                    <button type="button" class="btn-secondary btn-sm start-custom-btn" data-cid="${cp.id}" data-mode="study">Study Mode</button>
                    <button type="button" class="btn-danger btn-sm del-custom-btn" data-cid="${cp.id}">Delete</button>
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        `
            : ""
        }

        <div class="grid-3" style="margin-bottom:20px;">
          <div class="card stack-sm" style="border-color: rgba(99,102,241,0.45); background: linear-gradient(145deg, var(--bg-card), var(--bg-soft));">
            <div class="row-wrap" style="justify-content:space-between;">
              <span class="badge green">GATE MARATHON</span>
              <span class="badge">65 Qs • 180 Mins</span>
            </div>
            <h3 style="margin:4px 0;">Full 65-Q GATE CS / DA Exam</h3>
            <p class="muted" style="font-size:0.84rem; margin:0;">Full-length endurance simulation drawing from 10-Yr PYQs, Engg Math, Core CS, ML/AI &amp; GA.</p>
            <div class="row-wrap" style="margin-top:auto;">
              <button type="button" class="btn-primary btn-sm" id="start-gate65-exam">Start 65-Q Timed</button>
              <button type="button" class="btn-secondary btn-sm" id="start-gate65-study">Study Mode</button>
            </div>
          </div>

          <div class="card stack-sm" style="border-color: rgba(16,185,129,0.45); background: linear-gradient(145deg, var(--bg-card), var(--green-soft));">
            <div class="row-wrap" style="justify-content:space-between;">
              <span class="badge amber">CAPGEMINI MARATHON</span>
              <span class="badge">55 Qs • 75 Mins</span>
            </div>
            <h3 style="margin:4px 0;">Full 55-Q Capgemini 10-Yr Mock</h3>
            <p class="muted" style="font-size:0.84rem; margin:0;">All Capgemini rounds combined: Pseudocode, AI Literacy, Cloud/SQL, English &amp; Logic.</p>
            <div class="row-wrap" style="margin-top:auto;">
              <button type="button" class="btn-primary btn-sm" id="start-cg55-exam">Start 55-Q Timed</button>
              <button type="button" class="btn-secondary btn-sm" id="start-cg55-study">Study Mode</button>
            </div>
          </div>

          <div class="card stack-sm" style="border-color: rgba(34,211,238,0.45); background: linear-gradient(145deg, var(--bg-card), var(--bg-soft));">
            <div class="row-wrap" style="justify-content:space-between;">
              <span class="badge">ALL-COMPANY SURVIVAL</span>
              <span class="badge">60 Qs • 60 Mins</span>
            </div>
            <h3 style="margin:4px 0;">All-India 12-Company Mega Mix</h3>
            <p class="muted" style="font-size:0.84rem; margin:0;">Draws 60 shuffled questions across TCS, Infosys, Deloitte, Cognizant, Capgemini, Product OA &amp; GATE!</p>
            <div class="row-wrap" style="margin-top:auto;">
              <button type="button" class="btn-primary btn-sm" id="start-mixed-exam">60-Q Timed Exam</button>
              <button type="button" class="btn-secondary btn-sm" id="start-mixed-study">Study Mode</button>
            </div>
          </div>
        </div>

        <div class="card">
          <h3>Recent Mock Exam History</h3>
          ${
            history.length
              ? `
            <table class="data-table">
              <thead><tr><th>Mock Paper</th><th>Score</th><th>Accuracy</th></tr></thead>
              <tbody>
                ${history
                  .slice(0, 6)
                  .map(
                    (h) => `
                  <tr>
                    <td><strong>${escapeHtml(h.company)}</strong></td>
                    <td>${escapeHtml(h.score)}</td>
                    <td><span class="badge ${h.pct >= 65 ? "green" : "amber"}">${h.pct}%</span></td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          `
              : `<p class="muted" style="margin:0;">Complete Stage 1 in Study Mode first, then Timed Exam to record your score!</p>`
          }
        </div>
      `;

      body.querySelectorAll(".start-mock-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const paper = ladder.find((p) => p.id === btn.dataset.pid);
          if (paper) startPaper(paper, btn.dataset.mode);
        });
      });
      body.querySelectorAll(".start-custom-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const paper = (APP_STATE.progress.customMocks || []).find((p) => p.id === btn.dataset.cid);
          if (paper) startPaper(paper, btn.dataset.mode);
        });
      });
      body.querySelectorAll(".del-custom-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          APP_STATE.progress.customMocks = (APP_STATE.progress.customMocks || []).filter((p) => p.id !== btn.dataset.cid);
          saveProgress();
          showToast("Removed custom mock.");
          renderLobby();
        });
      });
      body.querySelector("#jump-gen-tab")?.addEventListener("click", () => {
        lobbyTab = "gemini";
        renderLobby();
      });
      body.querySelector("#open-full-96-vault-btn")?.addEventListener("click", () => {
        lobbyTab = "vault";
        renderLobby();
      });
      body.querySelector("#start-gate65-exam")?.addEventListener("click", () => startPaper(buildFullGateMarathon(), "exam"));
      body.querySelector("#start-gate65-study")?.addEventListener("click", () => startPaper(buildFullGateMarathon(), "study"));
      body.querySelector("#start-cg55-exam")?.addEventListener("click", () => startPaper(buildFullCapgeminiMarathon(), "exam"));
      body.querySelector("#start-cg55-study")?.addEventListener("click", () => startPaper(buildFullCapgeminiMarathon(), "study"));
      body.querySelector("#start-mixed-exam").addEventListener("click", () => startPaper(buildMixedPaper(), "exam"));
      body.querySelector("#start-mixed-study").addEventListener("click", () => startPaper(buildMixedPaper(), "study"));
    } else if (lobbyTab === "gemini") {
      body.innerHTML = `
        <div class="card stack-md" style="margin-bottom:18px;">
          <div class="row-wrap" style="justify-content:space-between;">
            <div>
              <span class="badge">LIVE GEMINI API (${escapeHtml(geminiStatus.model || "auto")})</span>
              <h2 style="margin:6px 0 4px;">Infinite Fresh Mock &amp; Question Generator</h2>
              <p class="muted" style="margin:0; font-size:0.88rem;">Never run out of questions! Generate fresh company-specific, GATE CS/DA, AI/ML, or weak-topic mock papers on demand.</p>
            </div>
            <span class="badge ${geminiStatus.keyConfigured ? "green" : "amber"}" id="gem-conn-badge">
              ${geminiStatus.keyConfigured ? `🟢 Connected (${escapeHtml(geminiStatus.source)})` : "⚠️ Needs API Key"}
            </span>
          </div>

          <div style="border:1px solid var(--border); border-radius:10px; padding:12px; background:var(--bg);">
            <div class="row-wrap" style="justify-content:space-between;">
              <div style="font-size:0.86rem;">
                <strong>🔑 Manage &amp; Test Your Gemini Key in One Dedicated Tab:</strong>
                <span class="muted"> Paste, remember on browser, auto-discover models, or troubleshoot errors inside <strong>API Keys &amp; AI Setup</strong>.</span>
              </div>
              <button type="button" class="btn-primary btn-sm" id="gem-open-apikeys-tab">Open API Keys &amp; AI Setup →</button>
            </div>
          </div>

          <div class="grid-2">
            <label style="font-size:0.86rem;">Target Exam / Role Track
              <select id="gem-track">
                <option value="25+ LPA SDE & System Design (DSA, HLD, Core CS)">25+ LPA SDE &amp; System Design</option>
                <option value="Prodesk IT Full Stack + Agentic AI (11–26 LPA)">Prodesk IT Full Stack + Agentic AI (11–26 LPA)</option>
                <option value="GATE CSE (Algorithms, COA, OS, DBMS, CN, TOC, Compiler)">GATE CSE (Core 10 Subjects)</option>
                <option value="GATE DA (Probability, Linear Algebra, ML, AI Search, Python)">GATE DA (Data Science &amp; AI)</option>
                <option value="Round 1 Placement Warmup (Quant, Logical Reasoning, Verbal)">Round 1 Warmup (Quant, Reasoning, Verbal)</option>
                <option value="AI/ML & GenAI Engineer (RAG, LoRA, Agents, Eval, PyTorch)">AI/ML &amp; GenAI Engineer</option>
              </select>
            </label>
            <label style="font-size:0.86rem;">Difficulty Level
              <select id="gem-diff">
                <option value="Progressive Warmup to Easy-Medium (build confidence)">Warmup → Easy-Medium</option>
                <option value="Standard Real Placement / GATE Cutoff Level" selected>Standard Cutoff Level</option>
                <option value="Hard Tier-1 25+ LPA & 2-Mark GATE Conceptual">Hard (25+ LPA / GATE 2-Mark)</option>
              </select>
            </label>
            <label style="font-size:0.86rem;">Exact Topic Focus
              <input type="text" id="gem-topic" value="RAG Architecture, SQL Joins, OS Deadlocks & Dynamic Programming" placeholder="e.g. Cache Mapping, Bayes Theorem, React Hooks, Greedy" />
            </label>
            <label style="font-size:0.86rem;">Question Count (3–15)
              <select id="gem-count">
                <option value="5">5 Questions (Quick 7m Sprint)</option>
                <option value="8" selected>8 Questions (Focused 10m Drill)</option>
                <option value="12">12 Questions (Mini Mock 14m)</option>
                <option value="15">15 Questions (Deep Test 17m)</option>
              </select>
            </label>
          </div>

          <div class="row-wrap">
            <button type="button" class="btn-primary" id="gem-gen-exam">✨ Generate &amp; Launch Timed Mock</button>
            <button type="button" class="btn-secondary" id="gem-gen-study">✨ Generate &amp; Open in Study Mode</button>
            <button type="button" class="btn-secondary btn-sm" id="gem-gen-save">Save to Mock Library Only</button>
          </div>
          <div id="gem-gen-status"></div>
        </div>
      `;

      refreshGeminiStatus().then(() => {
        const badge = body.querySelector("#gem-conn-badge");
        if (badge) {
          badge.className = `badge ${geminiStatus.keyConfigured ? "green" : "amber"}`;
          badge.textContent = geminiStatus.keyConfigured ? `🟢 Connected (${geminiStatus.source})` : "⚠️ No Key Configured (Open API Keys Tab)";
        }
      });

      body.querySelector("#gem-open-apikeys-tab")?.addEventListener("click", () => switchTab("apikeys"));

      async function runGenerate(launchMode) {
        const st = body.querySelector("#gem-gen-status");
        const topic = body.querySelector("#gem-topic").value.trim();
        const track = body.querySelector("#gem-track").value;
        const difficulty = body.querySelector("#gem-diff").value;
        const count = Number(body.querySelector("#gem-count").value);
        st.innerHTML = `<div class="callout">Calling Gemini (${escapeHtml(geminiStatus.model || "gemini-3.5-flash-lite")}) to author verified questions + step-by-step explanations...</div>`;
        try {
          const data = await generateMockSmart({ topic, track, difficulty, count });
          if (!data.ok) {
            st.innerHTML = `<div class="callout bad">${escapeHtml(data.error)}</div>`;
            return;
          }
          APP_STATE.progress.customMocks = [data.paper, ...(APP_STATE.progress.customMocks || [])].slice(0, 20);
          saveProgress();
          showToast(`Created "${data.paper.company}" (${data.paper.questions.length} Qs)!`);
          if (launchMode === "save") {
            lobbyTab = "ladder";
            renderLobby();
          } else {
            startPaper(data.paper, launchMode);
          }
        } catch (err) {
          st.innerHTML = `<div class="callout bad">Request failed: ${escapeHtml(err.message)}</div>`;
        }
      }

      body.querySelector("#gem-gen-exam").addEventListener("click", () => runGenerate("exam"));
      body.querySelector("#gem-gen-study").addEventListener("click", () => runGenerate("study"));
      body.querySelector("#gem-gen-save").addEventListener("click", () => runGenerate("save"));
    } else {
      const reqs = APP_STATE.progress.contentRequests || [];
      body.innerHTML = `
        <div class="grid-2">
          <div class="card stack-sm">
            <span class="badge amber">CONTENT ROADMAP &amp; REQUESTS</span>
            <h3 style="margin:4px 0;">Ask for Any New Mock, Company JD, or Topic Update</h3>
            <p class="muted" style="margin:0; font-size:0.86rem;">
              Tell us what you want added next (new company recruitment drive, missing GATE subject depth, specific coding pattern, or mock style). Logged here persistently AND can be auto-generated right now via Gemini!
            </p>
            <label style="font-size:0.84rem;">Category
              <select id="req-area">
                <option value="New Company Mock Paper">New Company Mock Paper (e.g. Amazon, Google, TCS Prime, Zoho)</option>
                <option value="GATE CSE / GATE DA Depth">GATE CSE / GATE DA Subject Deep-Dive</option>
                <option value="AI/ML & GenAI Concept">AI/ML or GenAI System Concept</option>
                <option value="DSA / System Design Lab">DSA Pattern or System Design Walkthrough</option>
                <option value="UI / Study Flow Improvement">UI / Study Flow Improvement</option>
              </select>
            </label>
            <label style="font-size:0.84rem;">What new content do you need?
              <input type="text" id="req-topic" placeholder="e.g. Add Infosys SP 2027 Graph DP + GATE DA Bayes Test Series" />
            </label>
            <label style="font-size:0.84rem;">Extra details / JD link / exam date
              <textarea id="req-notes" rows="3" placeholder="Any specific syllabus, CTC bar, or round you struggled in..."></textarea>
            </label>
            <div class="row-wrap">
              <button type="button" class="btn-primary" id="req-submit-btn">Save Update Request</button>
              <button type="button" class="btn-secondary" id="req-submit-gen-btn">✨ Save &amp; Generate Starter Mock Now</button>
            </div>
            <div id="req-status"></div>
          </div>

          <div class="card stack-sm">
            <h3 style="margin:0;">Your Saved Update Requests (${reqs.length})</h3>
            ${
              reqs.length
                ? reqs
                    .map(
                      (r) => `
                  <div style="border:1px solid var(--border); border-radius:10px; padding:12px; background:var(--bg);">
                    <div class="row-wrap" style="justify-content:space-between;">
                      <span class="badge">${escapeHtml(r.area)}</span>
                      <span class="badge green">${escapeHtml(r.createdAt || "saved")}</span>
                    </div>
                    <strong style="display:block; margin:6px 0 4px;">${escapeHtml(r.topic)}</strong>
                    ${r.notes ? `<div class="muted" style="font-size:0.83rem; margin-bottom:8px;">${escapeHtml(r.notes)}</div>` : ""}
                    <button type="button" class="btn-secondary btn-sm req-gem-now" data-topic="${escapeHtml(r.topic)}" data-area="${escapeHtml(r.area)}">✨ Practice This Right Now via Gemini →</button>
                  </div>
                `
                    )
                    .join("")
                : `<p class="muted" style="margin:0;">No update requests logged yet. Tell us what content you want added for your upcoming exams!</p>`
            }
          </div>
        </div>
      `;

      async function saveRequest(thenGenerate = false) {
        const area = body.querySelector("#req-area").value;
        const topic = body.querySelector("#req-topic").value.trim();
        const notes = body.querySelector("#req-notes").value.trim();
        const st = body.querySelector("#req-status");
        if (!topic) {
          st.innerHTML = `<div class="callout warn">Describe the topic or update you need first!</div>`;
          return;
        }
        try {
          const data = await submitContentRequestSmart(APP_STATE.progress, { area, topic, notes });
          if (!data.ok) {
            st.innerHTML = `<div class="callout bad">${escapeHtml(data.error)}</div>`;
            return;
          }
          APP_STATE.progress.contentRequests = data.requests;
          showToast("Saved content update request!");
          if (thenGenerate) {
            st.innerHTML = `<div class="callout">Saved! Generating starter mock questions via Gemini...</div>`;
            const gData = await generateMockSmart({ topic, track: area, count: 6 });
            if (gData.ok) {
              APP_STATE.progress.customMocks = [gData.paper, ...(APP_STATE.progress.customMocks || [])].slice(0, 20);
              saveProgress();
              startPaper(gData.paper, "study");
              return;
            }
            st.innerHTML = `<div class="callout warn">Request saved! Note on Gemini: ${escapeHtml(gData.error)}</div>`;
          } else {
            renderLobby();
          }
        } catch (err) {
          st.innerHTML = `<div class="callout bad">${escapeHtml(err.message)}</div>`;
        }
      }

      body.querySelector("#req-submit-btn").addEventListener("click", () => saveRequest(false));
      body.querySelector("#req-submit-gen-btn").addEventListener("click", () => saveRequest(true));
      body.querySelectorAll(".req-gem-now").forEach((b) => {
        b.addEventListener("click", async () => {
          lobbyTab = "gemini";
          renderLobby();
          setTimeout(() => {
            const topEl = root.querySelector("#gem-topic");
            if (topEl) topEl.value = b.dataset.topic;
          }, 50);
        });
      });
    }
  }

  function renderExamScreen() {
    const qs = activePaper.questions;
    const q = qs[currentIdx];
    visited.add(currentIdx);
    const chosen = answers[currentIdx];
    const sections = [...new Set(qs.map((item) => item.section))];

    const m = Math.floor(Math.max(0, remainingSec) / 60);
    const s = Math.max(0, remainingSec) % 60;

    root.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div class="row-wrap" style="justify-content:space-between;">
          <div>
            <span class="badge">${escapeHtml(activePaper.badge)} • ${examMode === "exam" ? "REAL EXAM MODE" : "STUDY MODE"}</span>
            <h2 style="margin:6px 0 0;">${escapeHtml(activePaper.company)}</h2>
          </div>
          <div class="row-wrap">
            ${
              examMode === "exam"
                ? `<span class="badge ${remainingSec <= 180 ? "red" : "amber"}" id="exam-clock" style="font-size:1rem; padding:7px 14px;">⏱ ${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}</span>`
                : `<span class="badge green">Untimed Study Mode</span>`
            }
            <button class="btn-secondary btn-sm" id="toggle-calc">🧮 Calculator</button>
            <button class="btn-secondary btn-sm" id="toggle-scratch">📝 Rough Pad</button>
            <button class="btn-danger btn-sm" id="quit-exam-btn">Exit</button>
            <button class="btn-success" id="submit-exam-btn">Submit Exam</button>
          </div>
        </div>

        <div class="row-wrap" style="margin-top:12px;">
          ${sections
            .map((sec) => {
              const firstIdx = qs.findIndex((item) => item.section === sec);
              const activeSec = q.section === sec;
              return `<button class="subtab ${activeSec ? "active" : ""} jump-sec-btn" data-idx="${firstIdx}">${escapeHtml(sec)}</button>`;
            })
            .join("")}
        </div>
      </div>

      ${
        showCalc || showScratch
          ? `
        <div class="grid-2" style="margin-bottom:16px;">
          ${
            showCalc
              ? `
            <div class="card">
              <div class="row-wrap" style="justify-content:space-between; margin-bottom:8px;">
                <strong>On-Screen Calculator</strong>
                <button class="btn-secondary btn-sm" id="calc-clear">C</button>
              </div>
              <input type="text" id="calc-screen" value="${escapeHtml(calcDisplay)}" placeholder="0" readonly style="font-family:var(--font-mono); font-size:1.1rem; margin-bottom:8px; text-align:right;" />
              <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:6px;">
                ${["7", "8", "9", "/", "4", "5", "6", "*", "1", "2", "3", "-", "0", ".", "=", "+"]
                  .map((k) => `<button class="btn-secondary calc-key" data-k="${k}">${k}</button>`)
                  .join("")}
              </div>
            </div>
          `
              : ""
          }
          ${
            showScratch
              ? `
            <div class="card">
              <strong>Digital Rough Sheet (Remember: TCS iON has no physical paper!)</strong>
              <textarea id="exam-scratch" style="min-height:175px; margin-top:8px; font-family:var(--font-mono);" placeholder="Jot LCMs, dry-run variable tables, blood-relation trees..."></textarea>
            </div>
          `
              : ""
          }
        </div>
      `
          : ""
      }

      <div class="code-workspace">
        <div class="card stack-md">
          <div class="row-wrap" style="justify-content:space-between;">
            <span class="badge">${escapeHtml(q.section)}</span>
            <span class="muted">Question ${currentIdx + 1} of ${qs.length}</span>
          </div>

          <pre class="code-block" style="font-family:var(--font-sans); font-size:0.98rem; white-space:pre-wrap; background:var(--bg-soft);">${escapeHtml(q.question)}</pre>
          ${examMode === "study" ? renderQuestionPrereqBar(q, activePaper.company, `mx_${currentIdx}`) : ""}

          <div>
            ${q.options
              .map((opt, oi) => {
                let cls = "quiz-option";
                if (examMode === "study" && chosen !== undefined) {
                  if (oi === q.answerIndex) cls += " correct";
                  else if (oi === chosen) cls += " wrong";
                } else if (chosen === oi) {
                  cls += " correct";
                }
                return `
                  <button class="${cls} exam-opt" data-oi="${oi}" style="${examMode === "exam" && chosen === oi ? "border-color:var(--accent); background:var(--accent-soft);" : ""}">
                    <strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}
                  </button>
                `;
              })
              .join("")}
          </div>

          ${
            examMode === "study" && chosen !== undefined
              ? `<div id="ex-study-autopsy">${renderOptionAutopsy(q, chosen, { uid: `ex_${currentIdx}`, source: activePaper.company })}</div>`
              : ""
          }

          <div class="row-wrap" style="justify-content:space-between;">
            <div class="row-wrap">
              <button class="btn-secondary btn-sm" id="prev-ex-btn" ${currentIdx === 0 ? "disabled" : ""}>← Prev</button>
              <button class="btn-secondary btn-sm" id="clear-ans-btn">Clear</button>
              <button class="btn-secondary btn-sm" id="mark-rev-btn">${marked.has(currentIdx) ? "★ Marked" : "☆ Mark for Review"}</button>
            </div>
            <button class="btn-primary" id="next-ex-btn">
              ${currentIdx + 1 === qs.length ? "Finish &amp; Review" : "Save &amp; Next →"}
            </button>
          </div>
        </div>

        <div class="card stack-sm">
          <h3 style="margin-bottom:4px;">Question Palette</h3>
          <div class="row-wrap" style="font-size:0.76rem; gap:8px;">
            <span class="badge green">Answered: ${Object.keys(answers).length}</span>
            <span class="badge amber">Review: ${marked.size}</span>
            <span class="badge">Left: ${qs.length - Object.keys(answers).length}</span>
          </div>
          <div style="display:grid; grid-template-columns:repeat(5, 1fr); gap:8px; margin-top:8px;">
            ${qs
              .map((_, i) => {
                const isAns = answers[i] !== undefined;
                const isMark = marked.has(i);
                const isCur = i === currentIdx;
                let bg = "var(--bg)";
                let border = "var(--border)";
                if (isMark) {
                  bg = "var(--amber-soft)";
                  border = "var(--amber)";
                } else if (isAns) {
                  bg = "var(--green-soft)";
                  border = "var(--green)";
                }
                if (isCur) border = "var(--accent)";
                return `
                  <button class="palette-btn" data-qi="${i}" style="padding:8px 0; border-radius:8px; border:2px solid ${border}; background:${bg}; color:var(--text); font-weight:700; cursor:pointer;">
                    ${i + 1}${isMark ? "★" : ""}
                  </button>
                `;
              })
              .join("")}
          </div>
          <div class="callout" style="font-size:0.82rem; margin-top:8px;">
            <strong>Exam Strategy:</strong> Never spend &gt;90 seconds stuck on 1 question. Mark it for review, sweep all easy questions first, then return!
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll(".jump-sec-btn").forEach((b) => {
      b.addEventListener("click", () => {
        currentIdx = Number(b.dataset.idx);
        renderExamScreen();
      });
    });

    root.querySelectorAll(".palette-btn").forEach((b) => {
      b.addEventListener("click", () => {
        currentIdx = Number(b.dataset.qi);
        renderExamScreen();
      });
    });

    if (examMode === "study") {
      bindPrereqHandlers(root, null);
    }
    root.querySelectorAll(".exam-opt").forEach((b) => {
      b.addEventListener("click", () => {
        const oi = Number(b.dataset.oi);
        answers[currentIdx] = oi;
        if (examMode === "study" && oi !== q.answerIndex) {
          recordWrongAttemptToSRS(q, oi, { source: activePaper.company, kind: "mistake" });
        }
        renderExamScreen();
      });
    });

    if (examMode === "study" && chosen !== undefined) {
      bindOptionAutopsyHandlers(root.querySelector("#ex-study-autopsy"), q, { chosenIndex: chosen, source: activePaper.company });
    }

    root.querySelector("#prev-ex-btn").addEventListener("click", () => {
      if (currentIdx > 0) {
        currentIdx -= 1;
        renderExamScreen();
      }
    });

    root.querySelector("#next-ex-btn").addEventListener("click", () => {
      if (currentIdx + 1 < qs.length) {
        currentIdx += 1;
        renderExamScreen();
      } else {
        submitExam();
      }
    });

    root.querySelector("#clear-ans-btn").addEventListener("click", () => {
      delete answers[currentIdx];
      renderExamScreen();
    });

    root.querySelector("#mark-rev-btn").addEventListener("click", () => {
      if (marked.has(currentIdx)) marked.delete(currentIdx);
      else marked.add(currentIdx);
      renderExamScreen();
    });

    root.querySelector("#submit-exam-btn").addEventListener("click", submitExam);
    root.querySelector("#quit-exam-btn").addEventListener("click", renderLobby);

    root.querySelector("#toggle-calc").addEventListener("click", () => {
      showCalc = !showCalc;
      renderExamScreen();
    });
    root.querySelector("#toggle-scratch").addEventListener("click", () => {
      showScratch = !showScratch;
      renderExamScreen();
    });

    if (showCalc) {
      const screen = root.querySelector("#calc-screen");
      root.querySelector("#calc-clear").addEventListener("click", () => {
        calcDisplay = "";
        screen.value = "";
      });
      root.querySelectorAll(".calc-key").forEach((btn) => {
        btn.addEventListener("click", () => {
          const k = btn.dataset.k;
          if (k === "=") {
            calcDisplay = computeSafeExpression(calcDisplay);
          } else {
            calcDisplay += k;
          }
          screen.value = calcDisplay;
        });
      });
    }
  }

  function renderResultScreen() {
    const r = submittedResult;
    const qs = activePaper.questions;
    const mins = Math.floor(r.secondsUsed / 60);
    const secs = r.secondsUsed % 60;

    const filteredIndices = qs
      .map((q, i) => ({ q, i }))
      .filter(({ q, i }) => {
        if (reviewFilter === "wrong") return answers[i] !== q.answerIndex;
        if (reviewFilter === "marked") return marked.has(i);
        return true;
      });

    const ladder = getOrderedLadderPapers();
    const curIdx = ladder.findIndex((p) => p.id === activePaper.id);
    const nextLadderPaper = curIdx !== -1 && curIdx + 1 < ladder.length ? ladder[curIdx + 1] : null;
    const weakestSec = Object.entries(r.sectionMap).sort(
      (a, b) => a[1].correct / a[1].total - b[1].correct / b[1].total
    )[0]?.[0];

    root.innerHTML = `
      <div class="hero-banner">
        <div class="row-wrap" style="justify-content:space-between;">
          <div>
            <span class="badge ${r.passedOverall && r.passedAllSections ? "green" : "amber"}">
              ${r.passedOverall && r.passedAllSections ? "CLEARED OVERALL & SECTIONAL CUTOFFS!" : "GAP DIAGNOSTIC READY"}
            </span>
            <h2 style="margin-top:8px;">${escapeHtml(r.company)} — ${r.correct} / ${r.total} (${r.pct}%)</h2>
            <p class="muted" style="margin:0;">
              Time Used: ${mins}m ${secs}s • Correct: ${r.correct} • Wrong: ${r.wrong} • Skipped: ${r.skipped} • Target Cutoff: ${r.cutoffPercent}%
            </p>
          </div>
          <div class="row-wrap">
            ${nextLadderPaper ? `<button class="btn-primary" id="next-stage-btn">👉 Next: ${escapeHtml(nextLadderPaper.stageLabel)} →</button>` : ""}
            <button class="btn-secondary" id="retake-btn">Retake Paper</button>
            <button class="btn-secondary" id="back-lobby-btn">All Mock Stages</button>
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom:18px;">
        <div class="row-wrap" style="justify-content:space-between; margin-bottom:10px;">
          <h3 style="margin:0;">Sectional Cutoff Breakdown (Companies Eliminate on Weakest Section!)</h3>
          ${weakestSec ? `<button type="button" class="btn-primary btn-sm" id="drill-weakest-btn">✨ Drill "${escapeHtml(weakestSec)}" With Gemini (6 Qs)</button>` : ""}
        </div>
        <div id="weakest-gem-status" style="margin-bottom:8px;"></div>
        <div class="grid-2">
          ${Object.entries(r.sectionMap)
            .map(([secName, stat]) => {
              const secPct = Math.round((stat.correct / stat.total) * 100);
              return `
                <div style="border:1px solid var(--border); border-radius:10px; padding:12px; background:var(--bg);">
                  <div class="row-wrap" style="justify-content:space-between; margin-bottom:6px;">
                    <strong>${escapeHtml(secName)}</strong>
                    <span class="badge ${secPct >= 60 ? "green" : "red"}">${stat.correct}/${stat.total} (${secPct}%)</span>
                  </div>
                  <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${secPct}%"></div></div>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>

      <div class="card">
        <div class="row-wrap" style="justify-content:space-between; margin-bottom:12px;">
          <h3 style="margin:0;">Detailed Solution Review</h3>
          <div class="row-wrap">
            <button class="btn-sm ${reviewFilter === "all" ? "btn-primary" : "btn-secondary"} rev-f-btn" data-rf="all">All (${qs.length})</button>
            <button class="btn-sm ${reviewFilter === "wrong" ? "btn-primary" : "btn-secondary"} rev-f-btn" data-rf="wrong">Wrong / Skipped</button>
            <button class="btn-sm ${reviewFilter === "marked" ? "btn-primary" : "btn-secondary"} rev-f-btn" data-rf="marked">Marked (${marked.size})</button>
          </div>
        </div>

        <div class="stack-md">
          ${
            filteredIndices.length
              ? filteredIndices
                  .map(({ q, i }) => {
                    const chosen = answers[i];
                    const isRight = chosen === q.answerIndex;
                    return `
                  <div style="border:1px solid var(--border); border-radius:10px; padding:14px; background:var(--bg);">
                    <div class="row-wrap" style="justify-content:space-between; margin-bottom:8px;">
                      <span class="badge">${escapeHtml(q.section)} • Q${i + 1}</span>
                      <span class="badge ${isRight ? "green" : "red"}">
                        ${isRight ? "✅ Correct" : chosen === undefined ? "Skipped" : "❌ Wrong"}
                      </span>
                    </div>
                    <pre class="code-block" style="font-family:var(--font-sans); white-space:pre-wrap;">${escapeHtml(q.question)}</pre>
                    <div style="font-size:0.88rem; margin:6px 0;">
                      <strong>Your Answer:</strong> ${chosen === undefined ? "Not Answered" : `${String.fromCharCode(65 + chosen)}. ${escapeHtml(q.options[chosen])}`}
                      &nbsp;|&nbsp;
                      <strong style="color:var(--green);">Correct:</strong> ${String.fromCharCode(65 + q.answerIndex)}. ${escapeHtml(q.options[q.answerIndex])}
                    </div>
                    <div class="ex-res-autopsy" data-qi="${i}">
                      ${renderOptionAutopsy(q, chosen, { uid: `res_${i}`, source: r.company })}
                    </div>
                  </div>
                `;
                  })
                  .join("")
              : `<p class="muted">Nothing matches this filter!</p>`
          }
        </div>
      </div>
    `;

    root.querySelector("#next-stage-btn")?.addEventListener("click", () => startPaper(nextLadderPaper, "study"));
    root.querySelector("#drill-weakest-btn")?.addEventListener("click", async () => {
      const st = root.querySelector("#weakest-gem-status");
      st.innerHTML = `<div class="callout">Generating targeted 6-question drill on "${escapeHtml(weakestSec)}" via Gemini...</div>`;
      try {
        const data = await generateMockSmart({ topic: weakestSec, track: activePaper.company, count: 6 });
        if (!data.ok) {
          st.innerHTML = `<div class="callout bad">${escapeHtml(data.error)}</div>`;
          return;
        }
        APP_STATE.progress.customMocks = [data.paper, ...(APP_STATE.progress.customMocks || [])].slice(0, 20);
        saveProgress();
        startPaper(data.paper, "study");
      } catch (err) {
        st.innerHTML = `<div class="callout bad">${escapeHtml(err.message)}</div>`;
      }
    });
    root.querySelector("#retake-btn").addEventListener("click", () => startPaper(activePaper, "exam"));
    root.querySelector("#back-lobby-btn").addEventListener("click", renderLobby);
    root.querySelectorAll(".rev-f-btn").forEach((b) => {
      b.addEventListener("click", () => {
        reviewFilter = b.dataset.rf;
        renderResultScreen();
      });
    });
    root.querySelectorAll(".ex-res-autopsy").forEach((box) => {
      const qi = Number(box.dataset.qi);
      bindOptionAutopsyHandlers(box, qs[qi], { chosenIndex: answers[qi], source: r.company });
    });
  }

  renderLobby();
}
