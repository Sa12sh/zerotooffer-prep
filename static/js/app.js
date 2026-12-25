import { COMPANY_PATTERNS, THIRTY_DAY_PLAN } from "../data/github_resources.js";
import { renderAptitudeModule, renderReasoningModule } from "./modules_quant_reason.js";
import { renderVerbalModule, renderGDModule, renderPresentationModule } from "./modules_verbal_comm.js";
import { renderCodingModule, renderInterviewResumeModule } from "./modules_coding_interview.js";
import { renderJobsHubModule } from "./modules_jobs_resources.js";
import { renderCheatVaultModule, renderMockExamModule } from "./modules_mock_exam.js";
import { renderCapgeminiModule } from "./modules_capgemini.js";
import { renderDailyGauntletModule } from "./modules_daily_gauntlet.js";
import { renderAIMLModule, renderAdvMathCSModule } from "./modules_aiml_math.js";
import { renderAIAtlasModule } from "./modules_ai_atlas.js";
import { renderProdeskModule } from "./modules_prodesk.js";
import { renderGate25LpaModule } from "./modules_gate_25lpa.js";
import { renderAutoSyncModule } from "./modules_autosync.js";
import {
  BACKEND_STATE,
  detectBackend,
  getGeminiHeaders,
  loadProgressSmart,
  saveProgressSmart,
  setSessionGeminiKey,
} from "./runtime_client.js";

export { getGeminiHeaders, setSessionGeminiKey };

let tabCleanups = [];
let toastTimer = null;

export function registerTabCleanup(fn) {
  if (typeof fn === "function") tabCleanups.push(fn);
}

function runTabCleanups() {
  while (tabCleanups.length) {
    const fn = tabCleanups.pop();
    try {
      fn();
    } catch {
      // Ignore cleanup errors on stale tab DOM
    }
  }
}

export function showToast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

export function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function formatRichText(text) {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\n/g, "<br>");
}

export const APP_STATE = {
  activeTab: "dashboard",
  runtimes: { python: { available: false }, javascript: { available: false }, cpp: { available: false } },
  progress: {
    completedLessons: [],
    solvedProblems: [],
    quizScores: {},
    knownVocab: [],
    reviewVocab: [],
    checklist: {},
    applications: [],
    mockHistory: [],
    dailyStreak: 0,
    lastDailyDate: "",
    dailyRoundsToday: [],
    mlBlanksSolved: [],
    sqlSolved: [],
    gamesBest: {},
    customMocks: [],
    customConcepts: [],
    contentRequests: [],
    targetTrack: "service",
    preferredLang: "python",
  },
};

export async function saveProgress() {
  updateTopbarMetrics();
  await saveProgressSmart(APP_STATE.progress);
}

export function toggleLessonDone(lessonId) {
  const set = new Set(APP_STATE.progress.completedLessons);
  if (set.has(lessonId)) set.delete(lessonId);
  else set.add(lessonId);
  APP_STATE.progress.completedLessons = Array.from(set);
  saveProgress();
}

export function isLessonDone(lessonId) {
  return APP_STATE.progress.completedLessons.includes(lessonId);
}

export function updateTopbarMetrics() {
  document.getElementById("stat-lessons").textContent = String(APP_STATE.progress.completedLessons.length);
  document.getElementById("stat-code").textContent = `${APP_STATE.progress.solvedProblems.length}/26`;
  document.getElementById("stat-vocab").textContent = `${APP_STATE.progress.knownVocab.length}/30`;
  document.getElementById("stat-jobs").textContent = String(APP_STATE.progress.applications.length);
}

const TAB_META = {
  dashboard: {
    title: "Start Here & Placement Roadmap",
    subtitle: "Zero-prerequisite training for every Round 1, GD, Interview & Job Application",
  },
  prodesk: {
    title: "Prodesk IT War Room (JD-3: 11–26 LPA + JD-1/2/4)",
    subtitle: "5 Selection Rounds, System Design (REST/gRPC/Redis/Postgres/Docker), Agentic AI & Live Machine Coding",
  },
  gate25: {
    title: "GATE CSE / GATE DA (AI-ML) & 25+ LPA Mastery Hub",
    subtitle: "Official GATE syllabi & weightages, NAT/MSQ simulator, 25+ LPA System Design/DSA/AI playbook & curated web resources",
  },
  daily: {
    title: "Daily Placement Exposure Gauntlet",
    subtitle: "Short daily multi-round sprints — repeat any round endlessly until it feels effortless",
  },
  autosync: {
    title: "Autonomous Daily Bookkeeping & Web Tech Radar",
    subtitle: "Gemini audits your inventory, searches live web trends, and auto-adds fresh tests & new tech every day",
  },
  capgemini: {
    title: "Capgemini Exceller Hub (5-Stage Prep + PYQs)",
    subtitle: "English Comm, AI Literacy, Tech MCQs, Debugging, AI-Assisted Prompt Coach & 5 Playable Games",
  },
  aiatlas: {
    title: "AI, ML & GenAI Concepts Atlas (Zero to Production)",
    subtitle: "14 complete concepts (RAG, Agentic AI, LoRA, MCP, Eval) — What It Does, Workflow, What Changes/Knobs & Use Cases",
  },
  aiml: {
    title: "AI/ML Engineer Lab & Missing-Line Fill-in-Blanks",
    subtitle: "ML from zero + 18 NumPy/Pandas/Sklearn/PyTorch code blanks + live runnable Python ML",
  },
  advmathcs: {
    title: "Advanced Math, OS, Computer Networks & Live SQL",
    subtitle: "Linear Algebra, Calculus, Probability, OS Scheduling/Memory, Subnetting & Live SQLite Sandbox",
  },
  mocks: {
    title: "Previous Years' Papers & Mock Exam Simulator",
    subtitle: "Authentic TCS NQT, Infosys, Accenture, Wipro/Cognizant/Capgemini & AMCAT/CoCubes PYQ papers",
  },
  cheats: {
    title: "Exam Shortcut & Formula Cheat Vault",
    subtitle: "Searchable last-minute formulas, reasoning rules, grammar traps & SQL/Big-O sheets",
  },
  aptitude: {
    title: "Quantitative Aptitude (From Zero)",
    subtitle: "Fraction shortcuts, LCM Chocolate Method, step-by-step concepts & timed drills",
  },
  reasoning: {
    title: "Logical Reasoning & Puzzles",
    subtitle: "Series, Blood Relations trees, Syllogisms Venn circles, Seating & Brainteasers",
  },
  verbal: {
    title: "Vocabulary, Grammar & Verbal Ability",
    subtitle: "Root-word memory hacks, spaced-repetition flashcards & Round-1 error spotting",
  },
  coding: {
    title: "Coding From Absolute Zero + Live Lab",
    subtitle: "Dry-run tables, Pseudo-code tracing, Core CS/SQL & real Python/JS/C++ runner",
  },
  gd: {
    title: "Group Discussion (GD) Studio",
    subtitle: "SPELT framework, polite executive phrases, topic bank & live voice practice",
  },
  presentation: {
    title: "Presentation & Extempore (JAM) Lab",
    subtitle: "1-minute project pitch builder, JAM prompts, delivery checklist & timer",
  },
  interview: {
    title: "HR, Technical Interview & ATS Resume",
    subtitle: "Winning fresher HR scripts, Core CS analogies & XYZ bullet analyzer",
  },
  jobs: {
    title: "GitHub Auto-Apply Hub & Job Tracker",
    subtitle: "Verified GitHub bots, safety rules, YAML generator, free resources & tracker",
  },
};

const TAB_FLOW_STAGE = {
  dashboard: "home",
  aptitude: "step1",
  reasoning: "step1",
  verbal: "step1",
  coding: "step1",
  advmathcs: "step1",
  aiml: "step1",
  aiatlas: "step1",
  daily: "step2",
  autosync: "step2",
  cheats: "step2",
  prodesk: "step3",
  gate25: "step3",
  capgemini: "step3",
  mocks: "step3",
  gd: "step4",
  presentation: "step4",
  interview: "step4",
  jobs: "step4",
};

function closeMobileSidebar() {
  document.getElementById("sidebar")?.classList.remove("open");
  document.getElementById("sidebar-backdrop")?.classList.remove("open");
}

export function switchTab(tabId) {
  APP_STATE.activeTab = tabId;
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabId);
  });
  const activeStage = TAB_FLOW_STAGE[tabId] || "home";
  document.querySelectorAll(".flow-step").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.flow === activeStage);
  });
  const meta = TAB_META[tabId] || TAB_META.dashboard;
  document.getElementById("page-title").textContent = meta.title;
  document.getElementById("page-subtitle").textContent = meta.subtitle;
  closeMobileSidebar();
  renderActiveTab();
}

const FOCUS_TO_TAB = {
  "GATE CS/DA & 25+ LPA Hub": "gate25",
  "AI & GenAI Concepts Atlas": "aiatlas",
  "Adv Math, OS, CN & SQL": "advmathcs",
  "Coding & DSA Lab": "coding",
  "Quant Mental Math & Formulas": "aptitude",
  "Reasoning & Syllogisms": "reasoning",
  "Verbal Error Spotting": "verbal",
  "Pseudo-code & Level 0-2 Coding": "coding",
  "HashMaps, Two Pointers, Sliding Window": "coding",
  "Stacks, Binary Search, DP Basics": "coding",
  "Big-O Constraints": "cheats",
  "SQL & Core CS": "advmathcs",
  "GD Studio & Frameworks": "gd",
  "Extempore / Presentation Lab": "presentation",
  "Data Interpretation & Ratios": "aptitude",
  "SQL Joins & Aggregations": "advmathcs",
};

const DASHBOARD_MODULES = [
  { tab: "aptitude", step: "step1", icon: "🧮", title: "1. Quantitative Aptitude", desc: "Fraction shortcuts, LCM Chocolate Method & timed Round-1 sprints.", badge: "Step 1 • Base", targets: ["service", "analyst"] },
  { tab: "reasoning", step: "step1", icon: "🧩", title: "2. Logical Reasoning", desc: "Visual family trees, syllogisms, series & seating logic.", badge: "Step 1 • Base", targets: ["service"] },
  { tab: "verbal", step: "step1", icon: "📚", title: "3. Vocab & Verbal", desc: "12 roots -> 100+ words, 30 flashcards & grammar traps.", badge: "Step 1 • Base", targets: ["service", "analyst"] },
  { tab: "coding", step: "step1", icon: "💻", title: "4. Coding From Zero + Lab", desc: "Variables/loops from zero + live Python/JS/C++ runner.", badge: "Step 1 • Base", targets: ["service", "product", "gate_25lpa"] },
  { tab: "advmathcs", step: "step1", icon: "📐", title: "5. Adv Math, OS, CN & SQL", desc: "Eigenvalues/Bayes, OS Paging, Subnetting & Live SQLite sandbox.", badge: "Step 1 • Core CS", targets: ["product", "analyst", "gate_25lpa"] },
  { tab: "aiml", step: "step1", icon: "🧠", title: "6. AI/ML & Fill-in-Blanks", desc: "18 NumPy/Pandas/Sklearn/PyTorch blanks + live Python ML tests.", badge: "Step 1 • AI/ML", targets: ["product", "gate_25lpa"] },
  { tab: "aiatlas", step: "step1", icon: "🧬", title: "7. AI & GenAI Concepts Atlas", desc: "14 concepts (RAG, Agentic AI, LoRA, MCP, Eval) + What-If knob simulator.", badge: "Step 1 • GenAI", highlight: true, targets: ["product", "service", "gate_25lpa"] },
  { tab: "daily", step: "step2", icon: "🔥", title: "Daily Exposure Gauntlet", desc: "Short 5–20m daily drills across all rounds — repeat endlessly.", badge: "Step 2 • Daily Habit", highlight: true, targets: ["service", "product", "analyst", "gate_25lpa"] },
  { tab: "autosync", step: "step2", icon: "🛰️", title: "Auto-Sync & Tech Radar", desc: "Gemini tracks inventory, searches web trends & adds fresh daily tests/tech.", badge: "Step 2 • Auto-Update", highlight: true, targets: ["product", "gate_25lpa"] },
  { tab: "cheats", step: "step2", icon: "⚡", title: "Exam Shortcut Vault", desc: "Searchable last-minute Quant, GATE, System Design & SQL formulas.", badge: "Step 2 • Speed", targets: ["service", "product", "gate_25lpa"] },
  { tab: "gate25", step: "step3", icon: "🎓", title: "GATE CS/DA & 25+ LPA Hub", desc: "GATE CSE & DA syllabi, NAT/MSQ drills, Striver/Karpathy/NPTEL/GateOverflow links.", badge: "Step 3 • GATE + 25 LPA", highlight: true, targets: ["product", "gate_25lpa"] },
  { tab: "prodesk", step: "step3", icon: "🚀", title: "Prodesk IT (11–26 LPA Target)", desc: "JD-1 to JD-4, 5-Round plan, System Design, Machine Coding & Accordion Lab.", badge: "Step 3 • Company War Room", highlight: true, targets: ["product", "service", "gate_25lpa"] },
  { tab: "capgemini", step: "step3", icon: "💠", title: "Capgemini Exceller Hub", desc: "5 stages, AI Literacy, Debugging, AI Prompt Coach & 5 Cognitive Games.", badge: "Step 3 • Company War Room", targets: ["service"] },
  { tab: "mocks", step: "step3", icon: "🏆", title: "Previous Papers & Mocks", desc: "Timed GATE/25LPA, Prodesk, Capgemini, TCS, Infosys & AMCAT mocks.", badge: "Step 3 • Full Simulation", highlight: true, targets: ["service", "product", "analyst", "gate_25lpa"] },
  { tab: "gd", step: "step4", icon: "🗣️", title: "Group Discussion (GD)", desc: "SPELT structure, polite entry scripts & mic practice timer.", badge: "Step 4 • Speaking", targets: ["analyst", "service"] },
  { tab: "presentation", step: "step4", icon: "🎤", title: "Presentation & JAM Lab", desc: "60-second project pitch builder & Extempore speaking timer.", badge: "Step 4 • Speaking", targets: ["analyst"] },
  { tab: "interview", step: "step4", icon: "🤝", title: "HR, CS & ATS Resume", desc: "14 HR scripts, CS analogies & interactive XYZ resume rewriter.", badge: "Step 4 • Interview", targets: ["service", "product", "analyst", "gate_25lpa"] },
  { tab: "jobs", step: "step4", icon: "🤖", title: "Auto-Apply & Job Tracker", desc: "Verified GitHub auto-apply setup, YAML config & Round-1 outcome log.", badge: "Step 4 • Apply", targets: ["service", "product", "analyst", "gate_25lpa"] },
];

let dashFilter = "recommended";

function renderDashboard(root) {
  const totalChecklist = THIRTY_DAY_PLAN.reduce((acc, w) => acc + w.tasks.length, 0);
  const doneChecklist = Object.values(APP_STATE.progress.checklist || {}).filter(Boolean).length;
  const pct = Math.round((doneChecklist / totalChecklist) * 100);
  const selectedTrack = APP_STATE.progress.targetTrack || "service";
  const trackObj = COMPANY_PATTERNS.find((c) => c.id === selectedTrack) || COMPANY_PATTERNS[0];

  const visibleModules =
    dashFilter === "all"
      ? DASHBOARD_MODULES
      : dashFilter === "recommended"
      ? DASHBOARD_MODULES.filter((m) => m.highlight || m.targets.includes(selectedTrack)).slice(0, 6)
      : DASHBOARD_MODULES.filter((m) => m.step === dashFilter);

  root.innerHTML = `
    <div class="hero-banner">
      <div class="row-wrap" style="justify-content:space-between; margin-bottom:14px;">
        <div>
          <span class="badge">START HERE • FOLLOW IN ORDER: STEP 1 → STEP 4</span>
          <h2 style="margin-top:8px;">How to Use ZeroToOffer (No Guessing, No Clutter)</h2>
          <p class="muted" style="margin:0; max-width:760px;">
            Everything in this app is clickable. Follow the 4 steps below (or left sidebar top-to-bottom): build zero-fear basics, warm up daily, conquer target company mocks, then ace GD/HR and apply!
          </p>
        </div>
        <div style="min-width:215px;">
          <div style="font-size:0.82rem;" class="muted">30-Day Readiness Progress</div>
          <div style="font-size:1.5rem; font-weight:800; margin:2px 0 6px;">${doneChecklist} / ${totalChecklist} tasks (${pct}%)</div>
          <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
        </div>
      </div>

      <div class="grid-3" style="grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:12px;">
        <button type="button" class="action-card quick-jump" data-jump="aptitude">
          <div>
            <span class="badge">STEP 1 • ZERO BASICS</span>
            <h3 style="margin:8px 0 4px; font-size:1rem;">Learn From Scratch</h3>
            <div class="muted" style="font-size:0.83rem;">Start with Quant, Reasoning, Coding From Zero, or AI/GenAI Concepts Atlas.</div>
          </div>
          <span class="action-card-cta">Start Step 1 →</span>
        </button>
        <button type="button" class="action-card quick-jump" data-jump="daily" style="border-color:rgba(16,185,129,0.5);">
          <div>
            <span class="badge green">STEP 2 • 15 MIN / DAY</span>
            <h3 style="margin:8px 0 4px; font-size:1rem;">Daily Exposure Gauntlet</h3>
            <div class="muted" style="font-size:0.83rem;">Repeat short reshuffled micro-tests every day until test panic disappears.</div>
          </div>
          <span class="action-card-cta">Open Daily Drill →</span>
        </button>
        <button type="button" class="action-card quick-jump" data-jump="gate25" style="border-color:rgba(99,102,241,0.55);">
          <div>
            <span class="badge">STEP 3 • TARGET DRIVES &amp; GATE</span>
            <h3 style="margin:8px 0 4px; font-size:1rem;">GATE (CS/DA), Prodesk &amp; Mocks</h3>
            <div class="muted" style="font-size:0.83rem;">GATE CSE/DA syllabi &amp; NAT/MSQ drills, 25+ LPA System Design, Prodesk &amp; timed mocks.</div>
          </div>
          <span class="action-card-cta">Open GATE &amp; 25+ LPA Hub →</span>
        </button>
        <button type="button" class="action-card quick-jump" data-jump="interview">
          <div>
            <span class="badge amber">STEP 4 • INTERVIEWS &amp; APPLY</span>
            <h3 style="margin:8px 0 4px; font-size:1rem;">GD, Resume &amp; Auto-Apply</h3>
            <div class="muted" style="font-size:0.83rem;">Fix ATS bullets, practice GD/JAM speaking &amp; run targeted applications.</div>
          </div>
          <span class="action-card-cta">Finish Step 4 →</span>
        </button>
      </div>
    </div>

    <div class="grid-3" style="margin-bottom:20px;">
      <div class="card">
        <h3>Decode Your Target Round 1</h3>
        <p class="muted" style="font-size:0.86rem;">Pick the company type you are aiming at to see exact elimination traps &amp; clickable shortcuts.</p>
        <div class="stack-sm">
          ${COMPANY_PATTERNS.map((c) => `
            <button type="button" class="btn-secondary full-width track-btn" data-track="${c.id}" style="justify-content:flex-start; text-align:left; ${c.id === selectedTrack ? "border-color: var(--accent); background: var(--accent-soft);" : ""}">
              ${c.id === "service" ? "🏢" : c.id === "product" ? "🚀" : c.id === "gate_25lpa" ? "🎓" : "📊"} ${escapeHtml(c.name.split("(")[0].trim())}
            </button>
          `).join("")}
        </div>
      </div>

      <div class="card" style="grid-column: span 2;">
        <span class="badge amber">COMPANY ROUND DECODER</span>
        <h3 style="margin-top:8px;">${escapeHtml(trackObj.name)}</h3>
        <div class="stack-sm" style="font-size:0.9rem;">
          <div><strong>Round 1:</strong> ${escapeHtml(trackObj.round1)}</div>
          <div><strong>Round 2:</strong> ${escapeHtml(trackObj.round2)}</div>
          <div><strong>Round 3:</strong> ${escapeHtml(trackObj.round3)}</div>
          <div class="callout bad">
            <strong>Top Round-1 Rejection Traps:</strong>
            <ul style="margin:6px 0 0; padding-left:18px;">
              ${trackObj.killers.map((k) => `<li>${escapeHtml(k)}</li>`).join("")}
            </ul>
          </div>
          <div class="row-wrap">
            <span class="muted" style="font-size:0.84rem;">Click to open recommended modules:</span>
            ${trackObj.focus
              .map((f) => {
                const targetTab = FOCUS_TO_TAB[f] || "daily";
                return `<button type="button" class="chip-btn quick-jump" data-jump="${targetTab}" title="Open ${escapeHtml(f)}">${escapeHtml(f)} →</button>`;
              })
              .join("")}
          </div>
        </div>
      </div>
    </div>

    <div class="card" style="margin-bottom:20px;">
      <div class="row-wrap" style="justify-content:space-between; margin-bottom:14px;">
        <div>
          <h3 style="margin:0;">Browse Tools By Step</h3>
          <p class="muted" style="margin:2px 0 0; font-size:0.86rem;">Showing ${visibleModules.length} focused modules — filter by flow step or click "All 16 Tools".</p>
        </div>
        <div class="row-wrap">
          <button type="button" class="btn-sm ${dashFilter === "recommended" ? "btn-primary" : "btn-secondary"} df-btn" data-df="recommended">Recommended Next</button>
          <button type="button" class="btn-sm ${dashFilter === "step1" ? "btn-primary" : "btn-secondary"} df-btn" data-df="step1">Step 1: Basics &amp; AI</button>
          <button type="button" class="btn-sm ${dashFilter === "step2" ? "btn-primary" : "btn-secondary"} df-btn" data-df="step2">Step 2: Daily &amp; Vault</button>
          <button type="button" class="btn-sm ${dashFilter === "step3" ? "btn-primary" : "btn-secondary"} df-btn" data-df="step3">Step 3: Companies &amp; Mocks</button>
          <button type="button" class="btn-sm ${dashFilter === "step4" ? "btn-primary" : "btn-secondary"} df-btn" data-df="step4">Step 4: Speak &amp; Apply</button>
          <button type="button" class="btn-sm ${dashFilter === "all" ? "btn-primary" : "btn-secondary"} df-btn" data-df="all">All 18 Tools</button>
        </div>
      </div>
      <div class="grid-3">
        ${visibleModules
          .map(
            (m) => `
          <button type="button" class="action-card quick-jump" data-jump="${m.tab}" style="${m.highlight ? "border-color:rgba(16,185,129,0.5);" : ""}">
            <div>
              <div class="row-wrap" style="justify-content:space-between; margin-bottom:6px;">
                <span style="font-size:1.35rem;">${m.icon}</span>
                <span class="badge">${escapeHtml(m.badge)}</span>
              </div>
              <strong style="display:block; margin-bottom:4px;">${escapeHtml(m.title)}</strong>
              <div class="muted" style="font-size:0.84rem;">${escapeHtml(m.desc)}</div>
            </div>
            <span class="action-card-cta">Open Module →</span>
          </button>
        `
          )
          .join("")}
      </div>
    </div>

    <div class="card">
      <h3>Zero-to-Job-Ready 30-Day Checklist</h3>
      <p class="muted" style="font-size:0.88rem;">Tick tasks off as you complete them — saved automatically on your machine.</p>
      <div class="grid-2">
        ${THIRTY_DAY_PLAN.map((w, wi) => `
          <div style="border:1px solid var(--border); border-radius:10px; padding:14px; background:var(--bg);">
            <div style="font-weight:700;">${escapeHtml(w.week)}</div>
            <div class="muted" style="font-size:0.82rem; margin-bottom:10px;">${escapeHtml(w.goal)}</div>
            <div class="stack-sm">
              ${w.tasks.map((t, ti) => {
                const key = `w${wi}_t${ti}`;
                const checked = Boolean(APP_STATE.progress.checklist?.[key]);
                return `
                  <label style="display:flex; gap:8px; align-items:flex-start; font-size:0.86rem; cursor:pointer;">
                    <input type="checkbox" class="plan-check" data-key="${key}" ${checked ? "checked" : ""} style="width:auto; margin-top:3px;" />
                    <span style="${checked ? "text-decoration:line-through; opacity:0.65;" : ""}">${escapeHtml(t)}</span>
                  </label>
                `;
              }).join("")}
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;

  root.querySelectorAll(".df-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      dashFilter = btn.dataset.df;
      renderDashboard(root);
    });
  });

  root.querySelectorAll(".track-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      APP_STATE.progress.targetTrack = btn.dataset.track;
      saveProgress();
      renderDashboard(root);
    });
  });

  root.querySelectorAll(".quick-jump").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.jump));
  });

  root.querySelectorAll(".plan-check").forEach((cb) => {
    cb.addEventListener("change", () => {
      APP_STATE.progress.checklist = APP_STATE.progress.checklist || {};
      APP_STATE.progress.checklist[cb.dataset.key] = cb.checked;
      saveProgress();
      renderDashboard(root);
    });
  });
}

function renderActiveTab() {
  runTabCleanups();
  const root = document.getElementById("content-viewport");
  const tab = APP_STATE.activeTab;
  if (tab === "dashboard") renderDashboard(root);
  else if (tab === "prodesk") renderProdeskModule(root);
  else if (tab === "gate25") renderGate25LpaModule(root);
  else if (tab === "daily") renderDailyGauntletModule(root);
  else if (tab === "autosync") renderAutoSyncModule(root);
  else if (tab === "capgemini") renderCapgeminiModule(root);
  else if (tab === "aiatlas") renderAIAtlasModule(root);
  else if (tab === "aiml") renderAIMLModule(root);
  else if (tab === "advmathcs") renderAdvMathCSModule(root);
  else if (tab === "mocks") renderMockExamModule(root);
  else if (tab === "cheats") renderCheatVaultModule(root);
  else if (tab === "aptitude") renderAptitudeModule(root);
  else if (tab === "reasoning") renderReasoningModule(root);
  else if (tab === "verbal") renderVerbalModule(root);
  else if (tab === "coding") renderCodingModule(root);
  else if (tab === "gd") renderGDModule(root);
  else if (tab === "presentation") renderPresentationModule(root);
  else if (tab === "interview") renderInterviewResumeModule(root);
  else if (tab === "jobs") renderJobsHubModule(root);
}

async function init() {
  // Apply theme & cached progress immediately so first paint has zero blank delay
  if (localStorage.getItem("zerotooffer_theme") === "light") {
    document.body.classList.remove("theme-dark");
    document.body.classList.add("theme-light");
  }
  const cachedProgress = localStorage.getItem("zerotooffer_progress");
  if (cachedProgress) {
    try {
      APP_STATE.progress = { ...APP_STATE.progress, ...JSON.parse(cachedProgress) };
    } catch {
      // Ignore malformed cache
    }
  }

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const isLight = document.body.classList.toggle("theme-light");
    document.body.classList.toggle("theme-dark", !isLight);
    localStorage.setItem("zerotooffer_theme", isLight ? "light" : "dark");
  });

  document.getElementById("mobile-menu-btn").addEventListener("click", () => {
    const open = document.getElementById("sidebar").classList.toggle("open");
    document.getElementById("sidebar-backdrop")?.classList.toggle("open", open);
  });

  document.getElementById("mobile-close-btn")?.addEventListener("click", closeMobileSidebar);
  document.getElementById("sidebar-backdrop")?.addEventListener("click", closeMobileSidebar);

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.jump));
  });

  updateTopbarMetrics();
  renderActiveTab();

  // Detect Flask backend or browser WASM runtimes, then merge latest server/synced data
  await detectBackend();
  APP_STATE.runtimes = BACKEND_STATE.runtimes || {};
  const beforeSnap = JSON.stringify(APP_STATE.progress);
  APP_STATE.progress = await loadProgressSmart(APP_STATE.progress);

  const active = Object.entries(APP_STATE.runtimes)
    .filter(([, v]) => v.available)
    .map(([k]) => k.toUpperCase());
  const modeLabel = BACKEND_STATE.online ? "Cloud/Local Server" : "Browser Serverless Mode";
  document.getElementById("runtime-pill").textContent =
    active.length ? `${modeLabel}: ${active.join(" • ")}` : "Browser Serverless Mode: JS • PY (WASM) • SQL";

  updateTopbarMetrics();
  if (JSON.stringify(APP_STATE.progress) !== beforeSnap && (APP_STATE.activeTab === "dashboard" || APP_STATE.activeTab === "aiatlas" || APP_STATE.activeTab === "mocks")) {
    renderActiveTab();
  }
}

init();
