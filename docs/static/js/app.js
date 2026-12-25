import { AI_CONCEPTS_ATLAS } from "../data/ai_concepts_atlas.js";
import { CODING_PROBLEMS } from "../data/coding_cs.js";
import { GATE_CSE_SUBJECTS, GATE_DA_SUBJECTS } from "../data/gate_25lpa.js";
import { COMPANY_PATTERNS, THIRTY_DAY_PLAN } from "../data/github_resources.js";
import { MOCK_PAPERS } from "../data/mock_papers.js";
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
  const streak = APP_STATE.progress.dailyStreak || APP_STATE.progress.streakDays || 1;
  const mocksCount = (APP_STATE.progress.mockHistory || []).length;
  const sqlCount = (APP_STATE.progress.sqlSolved || []).length;
  const lessonsCount = (APP_STATE.progress.completedLessons || []).length;

  const ringRadius = 48;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - Math.min(100, Math.max(0, pct)) / 100);

  const visibleModules =
    dashFilter === "all"
      ? DASHBOARD_MODULES
      : dashFilter === "recommended"
      ? DASHBOARD_MODULES.filter((m) => m.highlight || m.targets.includes(selectedTrack)).slice(0, 6)
      : DASHBOARD_MODULES.filter((m) => m.step === dashFilter);

  root.innerHTML = `
    <div class="hero-banner hero-studio">
      <div class="hero-grid">
        <div class="hero-main">
          <div class="row-wrap" style="gap:8px; margin-bottom:10px;">
            <span class="badge badge-glow">✨ 2027 PLACEMENT &amp; GATE AI OS • LIVE CLOUD EDITION</span>
            <span class="badge green">🔥 ${streak}-Day Streak</span>
          </div>
          <h2>From Absolute Zero to <span class="gradient-text">25+ LPA &amp; GATE Mastery</span></h2>
          <p class="muted" style="margin:0 0 18px; max-width:660px; font-size:0.96rem;">
            Every module, coding lab, AI concept atlas, SQL sandbox, and mock exam is interactive and ready in one click — just follow <strong>Step 1 → Step 4</strong> at your own pace.
          </p>

          <div class="row-wrap" style="margin-bottom:18px;">
            <button type="button" class="btn-primary quick-jump" data-jump="daily">🔥 Start Today's 15m Gauntlet →</button>
            <button type="button" class="btn-secondary quick-jump" data-jump="aiatlas">🧬 Explore AI &amp; GenAI Atlas</button>
            <button type="button" class="btn-secondary" id="hero-cmdk-btn">🔍 Quick Search (Ctrl+K)</button>
          </div>

          <div class="hero-kpis">
            <div class="kpi-pill">
              <span class="kpi-label">Lessons Completed</span>
              <strong>${lessonsCount}</strong>
            </div>
            <div class="kpi-pill">
              <span class="kpi-label">Mocks Attempted</span>
              <strong>${mocksCount}</strong>
            </div>
            <div class="kpi-pill">
              <span class="kpi-label">SQL Queries Passed</span>
              <strong>${sqlCount}/8</strong>
            </div>
            <div class="kpi-pill">
              <span class="kpi-label">Auto-Synced Additions</span>
              <strong>${(APP_STATE.progress.customConcepts || []).length + (APP_STATE.progress.customMocks || []).length} live</strong>
            </div>
          </div>
        </div>

        <div class="hero-gauge-card">
          <svg class="readiness-ring" viewBox="0 0 120 120" width="124" height="124" aria-label="Readiness Percentage">
            <defs>
              <linearGradient id="zto-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#6366f1" />
                <stop offset="50%" stop-color="#06b6d4" />
                <stop offset="100%" stop-color="#10b981" />
              </linearGradient>
            </defs>
            <circle class="ring-track" cx="60" cy="60" r="${ringRadius}" />
            <circle
              class="ring-progress"
              cx="60"
              cy="60"
              r="${ringRadius}"
              stroke="url(#zto-ring-grad)"
              stroke-dasharray="${ringCircumference.toFixed(2)}"
              stroke-dashoffset="${ringOffset.toFixed(2)}"
            />
            <text x="60" y="56" text-anchor="middle" class="ring-pct">${pct}%</text>
            <text x="60" y="73" text-anchor="middle" class="ring-sub">READY</text>
          </svg>
          <div style="text-align:center;">
            <div style="font-weight:700; font-size:0.95rem;">30-Day Blueprint</div>
            <div class="muted" style="font-size:0.8rem;">${doneChecklist} of ${totalChecklist} milestones ticked</div>
          </div>
        </div>
      </div>

      <div class="step-cards-row">
        <button type="button" class="action-card step-card tone-indigo quick-jump" data-jump="aptitude">
          <div>
            <div class="step-card-top">
              <span class="step-num">01</span>
              <span class="badge">STEP 1 • ZERO BASICS</span>
            </div>
            <h3 style="margin:10px 0 4px; font-size:1rem;">Learn From Scratch</h3>
            <div class="muted" style="font-size:0.82rem;">Quant, Reasoning, Coding From Zero, Core CS, Math &amp; AI Atlas.</div>
          </div>
          <span class="action-card-cta">Start Step 1 →</span>
        </button>
        <button type="button" class="action-card step-card tone-emerald quick-jump" data-jump="daily">
          <div>
            <div class="step-card-top">
              <span class="step-num">02</span>
              <span class="badge green">STEP 2 • 15 MIN / DAY</span>
            </div>
            <h3 style="margin:10px 0 4px; font-size:1rem;">Daily Exposure Gauntlet</h3>
            <div class="muted" style="font-size:0.82rem;">Repeat short reshuffled drills until test anxiety disappears forever.</div>
          </div>
          <span class="action-card-cta">Open Daily Drill →</span>
        </button>
        <button type="button" class="action-card step-card tone-violet quick-jump" data-jump="gate25">
          <div>
            <div class="step-card-top">
              <span class="step-num">03</span>
              <span class="badge">STEP 3 • TARGET &amp; GATE</span>
            </div>
            <h3 style="margin:10px 0 4px; font-size:1rem;">GATE (CS/DA), Prodesk &amp; Mocks</h3>
            <div class="muted" style="font-size:0.82rem;">GATE NAT/MSQ drills, 25+ LPA System Design, Capgemini &amp; PYQ mocks.</div>
          </div>
          <span class="action-card-cta">Open GATE &amp; 25+ LPA →</span>
        </button>
        <button type="button" class="action-card step-card tone-amber quick-jump" data-jump="interview">
          <div>
            <div class="step-card-top">
              <span class="step-num">04</span>
              <span class="badge amber">STEP 4 • SPEAK &amp; APPLY</span>
            </div>
            <h3 style="margin:10px 0 4px; font-size:1rem;">GD, Resume &amp; Auto-Apply</h3>
            <div class="muted" style="font-size:0.82rem;">Upgrade ATS bullets, rehearse GD/JAM speaking &amp; apply smartly.</div>
          </div>
          <span class="action-card-cta">Finish Step 4 →</span>
        </button>
      </div>
    </div>

    <div class="decoder-grid" style="margin-bottom:22px;">
      <div class="card">
        <span class="badge">STEP 0 • CHOOSE TARGET</span>
        <h3 style="margin:8px 0 4px;">Decode Your Target Round 1</h3>
        <p class="muted" style="font-size:0.84rem; margin-top:0;">Pick your goal track to preview exact selection rounds and jump straight to weak spots.</p>
        <div class="stack-sm">
          ${COMPANY_PATTERNS.map((c) => `
            <button type="button" class="track-pill track-btn ${c.id === selectedTrack ? "active" : ""}" data-track="${c.id}">
              <span class="track-ico">${c.id === "service" ? "🏢" : c.id === "product" ? "🚀" : c.id === "gate_25lpa" ? "🎓" : "📊"}</span>
              <span>${escapeHtml(c.name.split("(")[0].trim())}</span>
            </button>
          `).join("")}
        </div>
      </div>

      <div class="card">
        <div class="row-wrap" style="justify-content:space-between; margin-bottom:10px;">
          <div>
            <span class="badge amber">COMPANY SELECTION TIMELINE</span>
            <h3 style="margin:6px 0 0;">${escapeHtml(trackObj.name)}</h3>
          </div>
        </div>

        <div class="rounds-timeline">
          <div class="round-node">
            <span class="round-badge">Round 1</span>
            <div style="font-size:0.86rem; line-height:1.45;">${escapeHtml(trackObj.round1)}</div>
          </div>
          <div class="round-node">
            <span class="round-badge">Round 2</span>
            <div style="font-size:0.86rem; line-height:1.45;">${escapeHtml(trackObj.round2)}</div>
          </div>
          <div class="round-node">
            <span class="round-badge">Round 3</span>
            <div style="font-size:0.86rem; line-height:1.45;">${escapeHtml(trackObj.round3)}</div>
          </div>
        </div>

        <div class="callout bad" style="margin-top:14px;">
          <strong>Top Round-1 Rejection Traps to Avoid:</strong>
          <ul style="margin:6px 0 0; padding-left:18px; font-size:0.86rem;">
            ${trackObj.killers.map((k) => `<li>${escapeHtml(k)}</li>`).join("")}
          </ul>
        </div>
        <div class="row-wrap" style="margin-top:12px;">
          <span class="muted" style="font-size:0.82rem; font-weight:600;">Recommended Focus:</span>
          ${trackObj.focus
            .map((f) => {
              const targetTab = FOCUS_TO_TAB[f] || "daily";
              return `<button type="button" class="chip-btn quick-jump" data-jump="${targetTab}" title="Open ${escapeHtml(f)}">${escapeHtml(f)} →</button>`;
            })
            .join("")}
        </div>
      </div>
    </div>

    <div class="card" style="margin-bottom:22px;">
      <div class="row-wrap" style="justify-content:space-between; margin-bottom:16px;">
        <div>
          <h3 style="margin:0;">Interactive Studio Modules</h3>
          <p class="muted" style="margin:3px 0 0; font-size:0.85rem;">Showing ${visibleModules.length} curated tools — switch filter or open All 18 Tools.</p>
        </div>
        <div class="row-wrap">
          <button type="button" class="btn-sm ${dashFilter === "recommended" ? "btn-primary" : "btn-secondary"} df-btn" data-df="recommended">Recommended</button>
          <button type="button" class="btn-sm ${dashFilter === "step1" ? "btn-primary" : "btn-secondary"} df-btn" data-df="step1">Step 1: Basics &amp; AI</button>
          <button type="button" class="btn-sm ${dashFilter === "step2" ? "btn-primary" : "btn-secondary"} df-btn" data-df="step2">Step 2: Daily</button>
          <button type="button" class="btn-sm ${dashFilter === "step3" ? "btn-primary" : "btn-secondary"} df-btn" data-df="step3">Step 3: Mocks</button>
          <button type="button" class="btn-sm ${dashFilter === "step4" ? "btn-primary" : "btn-secondary"} df-btn" data-df="step4">Step 4: Speak</button>
          <button type="button" class="btn-sm ${dashFilter === "all" ? "btn-primary" : "btn-secondary"} df-btn" data-df="all">All 18 Tools</button>
        </div>
      </div>
      <div class="grid-3">
        ${visibleModules
          .map(
            (m) => `
          <button type="button" class="action-card bento-card quick-jump ${m.highlight ? "bento-featured" : ""}" data-jump="${m.tab}">
            <div>
              <div class="row-wrap" style="justify-content:space-between; margin-bottom:10px;">
                <span class="tool-icon-box">${m.icon}</span>
                <span class="badge ${m.highlight ? "green" : ""}">${escapeHtml(m.badge)}</span>
              </div>
              <strong style="display:block; margin-bottom:5px; font-size:0.97rem;">${escapeHtml(m.title)}</strong>
              <div class="muted" style="font-size:0.83rem; line-height:1.45;">${escapeHtml(m.desc)}</div>
            </div>
            <span class="action-card-cta">Open Module →</span>
          </button>
        `
          )
          .join("")}
      </div>
    </div>

    <div class="card">
      <div class="row-wrap" style="justify-content:space-between; margin-bottom:10px;">
        <div>
          <h3 style="margin:0;">Zero-to-Job-Ready 30-Day Checklist</h3>
          <p class="muted" style="margin:3px 0 0; font-size:0.85rem;">Saved automatically to this browser with export/import backup inside Auto-Sync.</p>
        </div>
        <span class="badge">${doneChecklist} / ${totalChecklist} Completed</span>
      </div>
      <div class="grid-2">
        ${THIRTY_DAY_PLAN.map((w, wi) => `
          <div class="checklist-week-card">
            <div style="font-weight:700; font-size:0.96rem;">${escapeHtml(w.week)}</div>
            <div class="muted" style="font-size:0.8rem; margin-bottom:10px;">${escapeHtml(w.goal)}</div>
            <div class="stack-sm">
              ${w.tasks.map((t, ti) => {
                const key = `w${wi}_t${ti}`;
                const checked = Boolean(APP_STATE.progress.checklist?.[key]);
                return `
                  <label class="checklist-row ${checked ? "done" : ""}">
                    <input type="checkbox" class="plan-check" data-key="${key}" ${checked ? "checked" : ""} style="width:auto; margin-top:3px;" />
                    <span>${escapeHtml(t)}</span>
                  </label>
                `;
              }).join("")}
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;

  root.querySelector("#hero-cmdk-btn")?.addEventListener("click", openCommandPalette);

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

function getCommandPaletteItems() {
  const modItems = DASHBOARD_MODULES.map((m) => ({
    kind: m.badge,
    icon: m.icon,
    title: m.title,
    sub: m.desc,
    tab: m.tab,
  }));
  const conceptItems = [...AI_CONCEPTS_ATLAS, ...(APP_STATE.progress.customConcepts || [])].map((c) => ({
    kind: "AI Concept",
    icon: "🧬",
    title: c.title,
    sub: c.tagline || c.category || "GenAI & ML Architecture",
    tab: "aiatlas",
  }));
  const codingItems = CODING_PROBLEMS.map((p) => ({
    kind: `Coding (${p.difficulty || "Medium"})`,
    icon: "💻",
    title: p.title,
    sub: p.pattern || p.description?.slice(0, 80) || "Live Python/JS/C++ Problem",
    tab: "coding",
  }));
  const mockItems = [...MOCK_PAPERS, ...(APP_STATE.progress.customMocks || [])].map((m) => ({
    kind: "Mock Exam",
    icon: "🏆",
    title: m.company,
    sub: `${m.badge || "Timed Paper"} • ${(m.questions || []).length} Qs`,
    tab: "mocks",
  }));
  const gateItems = [...GATE_CSE_SUBJECTS, ...GATE_DA_SUBJECTS].map((g) => ({
    kind: "GATE Syllabus",
    icon: "🎓",
    title: g.name,
    sub: g.weightage || "GATE CSE / DA Mastery Hub",
    tab: "gate25",
  }));
  return [...modItems, ...conceptItems, ...codingItems, ...mockItems, ...gateItems];
}

function setupCommandPalette() {
  const backdrop = document.getElementById("cmdk-backdrop");
  const input = document.getElementById("cmdk-input");
  const resultsEl = document.getElementById("cmdk-results");
  if (!backdrop || !input || !resultsEl) return;

  let activeIdx = 0;
  let currentMatches = [];

  function renderResults(q = "") {
    const clean = q.trim().toLowerCase();
    const all = getCommandPaletteItems();
    currentMatches = (
      clean
        ? all.filter((it) => `${it.title} ${it.sub} ${it.kind}`.toLowerCase().includes(clean))
        : all
    ).slice(0, 14);
    activeIdx = 0;

    if (!currentMatches.length) {
      resultsEl.innerHTML = `<div class="muted" style="padding:18px; text-align:center;">No matching module or topic for "${escapeHtml(q)}"</div>`;
      return;
    }

    resultsEl.innerHTML = currentMatches
      .map(
        (m, idx) => `
      <button type="button" class="cmdk-row ${idx === activeIdx ? "active" : ""}" data-ci="${idx}">
        <span class="cmdk-row-ico">${m.icon}</span>
        <span style="min-width:0; flex:1;">
          <strong style="display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(m.title)}</strong>
          <span class="muted" style="display:block; font-size:0.78rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(m.sub)}</span>
        </span>
        <span class="badge">${escapeHtml(m.kind)}</span>
      </button>
    `
      )
      .join("");

    resultsEl.querySelectorAll(".cmdk-row").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = currentMatches[Number(btn.dataset.ci)];
        if (picked) {
          closeModal();
          switchTab(picked.tab);
        }
      });
    });
  }

  function closeModal() {
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
  }

  window.openCommandPalette = function openModal() {
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    input.value = "";
    renderResults("");
    setTimeout(() => input.focus(), 20);
  };

  document.getElementById("cmdk-open-btn")?.addEventListener("click", window.openCommandPalette);
  document.getElementById("cmdk-close-btn")?.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });

  input.addEventListener("input", () => renderResults(input.value));
  input.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
    } else if (e.key === "ArrowDown" && currentMatches.length) {
      e.preventDefault();
      activeIdx = (activeIdx + 1) % currentMatches.length;
      resultsEl.querySelectorAll(".cmdk-row").forEach((r, i) => r.classList.toggle("active", i === activeIdx));
      resultsEl.querySelectorAll(".cmdk-row")[activeIdx]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "ArrowUp" && currentMatches.length) {
      e.preventDefault();
      activeIdx = (activeIdx - 1 + currentMatches.length) % currentMatches.length;
      resultsEl.querySelectorAll(".cmdk-row").forEach((r, i) => r.classList.toggle("active", i === activeIdx));
      resultsEl.querySelectorAll(".cmdk-row")[activeIdx]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter" && currentMatches[activeIdx]) {
      e.preventDefault();
      const picked = currentMatches[activeIdx];
      closeModal();
      switchTab(picked.tab);
    }
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (backdrop.classList.contains("open")) closeModal();
      else window.openCommandPalette();
    }
  });
}

function openCommandPalette() {
  if (typeof window.openCommandPalette === "function") window.openCommandPalette();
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

  setupCommandPalette();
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
