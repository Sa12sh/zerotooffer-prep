import { AI_CONCEPTS_ATLAS } from "../data/ai_concepts_atlas.js?v=1798803080";
import { CAPGEMINI_10YR_PYQS } from "../data/capgemini_10yr_academy.js?v=1798803080";
import { CODING_PROBLEMS } from "../data/coding_cs.js?v=1798803080";
import { ENGLISH_MASTERY_CONCEPTS } from "../data/english_mastery.js?v=1798803080";
import { GATE_CSE_SUBJECTS, GATE_DA_SUBJECTS } from "../data/gate_25lpa.js?v=1798803080";
import { GATE_10YR_PYQS } from "../data/gate_10yr_pyqs.js?v=1798803080";
import { COMPANY_PATTERNS, THIRTY_DAY_PLAN } from "../data/github_resources.js?v=1798803080";
import { MOCK_PAPERS } from "../data/mock_papers.js?v=1798803080";
import { FULL_PAPERS_CATALOG } from "../data/papers_catalog.js?v=1798803080";
import { COMPLETE_SHORT_NOTES_CATALOG } from "../data/study_notes_bank.js?v=1798803080";
import { renderAptitudeModule, renderReasoningModule } from "./modules_quant_reason.js?v=1798803080";
import { renderVerbalModule, renderGDModule, renderPresentationModule } from "./modules_verbal_comm.js?v=1798803080";
import { renderEnglishMasteryModule } from "./modules_english.js?v=1798803080";
import { renderCodingModule, renderInterviewResumeModule } from "./modules_coding_interview.js?v=1798803080";
import { renderJobsHubModule } from "./modules_jobs_resources.js?v=1798803080";
import { renderCheatVaultModule, renderMockExamModule } from "./modules_mock_exam.js?v=1798803080";
import { renderFullPapersModule } from "./full_papers_engine.js?v=1798803080";
import { renderGrind169Module } from "./modules_grind169.js?v=1798803080";
import { renderCapgeminiModule } from "./modules_capgemini.js?v=1798803080";
import { renderDailyGauntletModule } from "./modules_daily_gauntlet.js?v=1798803080";
import { renderAIMLModule, renderAdvMathCSModule } from "./modules_aiml_math.js?v=1798803080";
import { renderSqlProModule } from "./modules_sql_pro.js?v=1798803080";
import { PREREQ_NODES } from "../data/prerequisite_graph.js?v=1798803080";
import { UNIVERSAL_DEEP_TOPICS } from "../data/universal_topics.js?v=1798803080";
import { CONFUSION_PAIR_DRILLS, VOCAB_MASTERY_DECK } from "../data/vocab_mastery_system.js?v=1798803080";
import { getDueSrsStats } from "./option_autopsy_ui.js?v=1798803080";
import { getPrereqGraphStats } from "./prerequisite_engine.js?v=1798803080";
import { mountFoundationQuickCard } from "./applied_learning.js?v=1798803080";
import { renderAIAtlasModule } from "./modules_ai_atlas.js?v=1798803080";
import { renderProdeskModule } from "./modules_prodesk.js?v=1798803080";
import { renderGate25LpaModule } from "./modules_gate_25lpa.js?v=1798803080";
import { renderAutoSyncModule } from "./modules_autosync.js?v=1798803080";
import { renderApiKeysModule } from "./modules_api_keys.js?v=1798803080";
import {
  BACKEND_STATE,
  detectBackend,
  getGeminiHeaders,
  loadProgressSmart,
  saveProgressSmart,
  setSessionGeminiKey,
} from "./runtime_client.js?v=1798803080";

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

export function burstCelebration(originX = window.innerWidth * 0.5, originY = window.innerHeight * 0.28) {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:260;";
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  const colors = ["#818cf8", "#22d3ee", "#34d399", "#fbbf24", "#f472b6"];
  const parts = Array.from({ length: 38 }, (_, i) => {
    const ang = (Math.PI * 2 * i) / 38 + (Math.random() - 0.5) * 0.35;
    const spd = 3.2 + Math.random() * 5.8;
    return {
      x: originX,
      y: originY,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 2.6,
      size: 4 + Math.random() * 4,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.25,
      color: colors[i % colors.length],
      alpha: 1,
    };
  });
  let frame = 0;
  function tick() {
    frame += 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    for (const p of parts) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.18;
      p.vx *= 0.985;
      p.rot += p.vr;
      p.alpha = Math.max(0, 1 - frame / 52);
      if (p.alpha > 0.02) alive = true;
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      ctx.restore();
    }
    if (alive && frame < 60) requestAnimationFrame(tick);
    else canvas.remove();
  }
  requestAnimationFrame(tick);
}

export function playChime(kind = "success") {
  if (localStorage.getItem("zerotooffer_sound") === "off") return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!window.__ztoAudioCtx) window.__ztoAudioCtx = new AudioCtx();
    const ctx = window.__ztoAudioCtx;
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    const notes = kind === "fanfare" ? [523.25, 659.25, 783.99, 1046.5] : kind === "click" ? [440] : [523.25, 659.25, 783.99];
    const stepDur = kind === "fanfare" ? 0.085 : 0.065;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * stepDur);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + i * stepDur);
      gain.gain.exponentialRampToValueAtTime(kind === "click" ? 0.025 : 0.055, ctx.currentTime + i * stepDur + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * stepDur + (kind === "click" ? 0.07 : 0.24));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * stepDur);
      osc.stop(ctx.currentTime + i * stepDur + 0.26);
    });
  } catch {
    // Audio playback optional when blocked by browser autoplay policy
  }
}

export function recordDailyWin() {
  const today = new Date().toISOString().slice(0, 10);
  if (APP_STATE.progress.dailyWinsDate !== today) {
    APP_STATE.progress.dailyWinsDate = today;
    APP_STATE.progress.dailyWinsCount = 0;
  }
  const next = (APP_STATE.progress.dailyWinsCount || 0) + 1;
  APP_STATE.progress.dailyWinsCount = next;
  saveProgress();
  if (next === 5) {
    playChime("fanfare");
    burstCelebration(window.innerWidth * 0.5, window.innerHeight * 0.22);
    showToast("5/5 Daily Micro-Wins Goal Smashed! Keep the momentum going!", { skipWinCount: true });
  }
}

export function showToast(message, opts = {}) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  if (!opts.skipWinCount && /passed|mastered|generated|saved|complete|cleared|🎉|exact nat|exact msq|pinned/i.test(message)) {
    playChime("success");
    burstCelebration();
    recordDailyWin();
  }
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2700);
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
    sqlProLessons: [],
    sqlProSolved: [],
    sqlProDrafts: {},
    gate10Solved: [],
    learnEnglishSolved: [],
    gamesBest: {},
    customMocks: [],
    customConcepts: [],
    contentRequests: [],
    targetTrack: "service",
    preferredLang: "python",
    examName: "Capgemini / GATE Exam",
    examDate: "",
    dailyWinsDate: "",
    dailyWinsCount: 0,
    paperScores: {},
    pinnedPaperNotes: [],
    srsDeck: {},
    customVocabCards: [],
    masteredPrereqs: {},
    skippedGates: [],
    universalDone: [],
    customUniversalTopics: [],
    tongueTwisters: { streak: 0, lastCompletedDate: "", daily: {}, bestAcc: {}, totalRepsEver: 0, accent: "en-US" },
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
    title: "10-Year GATE CSE & DS+AI Papers + 25+ LPA Hub",
    subtitle: "2017–2026 solved GATE CS & GATE DA papers (MCQ/MSQ/NAT + short notes), syllabi, 25+ LPA roadmap & curated web resources",
  },
  daily: {
    title: "Daily Practice, Due Review & Foundations",
    subtitle: "Clear today's missed questions & vocab reviews first, check prerequisites, then run mixed exposure rounds",
  },
  autosync: {
    title: "Autonomous Daily Bookkeeping & Web Tech Radar",
    subtitle: "Gemini audits your inventory, searches live web trends, and auto-adds fresh tests & new tech every day",
  },
  apikeys: {
    title: "API Keys & AI Setup (Single Control Center)",
    subtitle: "Paste, save, live-test & troubleshoot your Gemini API key once for all AI features across ZeroToOffer",
  },
  capgemini: {
    title: "Capgemini 10-Year Academy & Exceller Hub (2017–2026)",
    subtitle: "Learn every concept from zero (auto-saved to Short Notes), 2017–2026 Capgemini PYQs, runnable Coding lab, Debugging & 5 Games",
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
  sqlpro: {
    title: "SQL & Database Engineering Pro (Zero → Principal)",
    subtitle: "4 enterprise schemas, ERD diagrams, 12 deep lessons, 32 live-graded SQL challenges, EXPLAIN Lab, Indexing & ACID simulator",
  },
  mocks: {
    title: "Previous Years' Papers & Mock Exam Simulator",
    subtitle: "Authentic TCS NQT, Infosys, Accenture, Wipro/Cognizant/Capgemini & AMCAT/CoCubes PYQ papers",
  },
  papers: {
    title: "Complete 10-Year Full Question Paper Vault (105 Papers · 6,637 Qs)",
    subtitle: "Official GATE CSE (2016–2026), GATE DA (2024–2026), 10-Yr Capgemini (2016–2026 + 6-Sec Comm), 11 TCS NQT & Multi-Company Papers",
  },
  grind169: {
    title: "Grind 169 Complete DSA Workbench (26 Weeks / 40 Hrs)",
    subtitle: "All 169 exact Grind 75 questions in one tab with full statements, exact constraints/conditions, timers, live Python runner & solutions",
  },
  cheats: {
    title: "Short Notes Library & Formula Cheat Vault",
    subtitle: "Detailed concepts, 2-minute revision short notes, worked examples, reasoning rules, grammar traps & SQL/Big-O sheets",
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
    title: "Vocabulary, Learn English With Examples & Verbal Ability",
    subtitle: "Zero-background English rules, video-style fill-in-the-blanks with 4 near-option examples, 12 roots & 30 flashcards",
  },
  english: {
    title: "English Mastery (Zero to Pro) & Daily Tongue Twisters",
    subtitle: "Parts of Speech, All 12 Tenses, Conditionals, Daily Tongue Twisters (5×/quote), Spoken Audio & 30 Quizzes",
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
  learnstudio: "step1",
  aptitude: "step1",
  reasoning: "step1",
  verbal: "step1",
  english: "step1",
  coding: "step1",
  advmathcs: "step1",
  sqlpro: "step1",
  aiml: "step1",
  aiatlas: "step1",
  memory: "step2",
  daily: "step2",
  autosync: "step2",
  apikeys: "step2",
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

const VEC = {
  calc: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="3"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="8" y1="13" x2="10" y2="13"/><line x1="14" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="10" y2="17"/><line x1="14" y1="17" x2="16" y2="17"/></svg>`,
  logic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3m0 12v3M3 12h3m12 0h3"/><rect x="7" y="7" width="10" height="10" rx="2"/></svg>`,
  book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="8 7 3 12 8 17"/><polyline points="16 7 21 12 16 17"/><line x1="14" y1="4" x2="10" y2="20"/></svg>`,
  db: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>`,
  nn: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8.2 7.2L10.8 15.8M15.8 7.2L13.2 15.8M8.5 6h7"/></svg>`,
  hex: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L20 7v10l-8 5-8-5V7l8-5z"/><path d="M12 22V12M20 7l-8 5-8-5"/></svg>`,
  bolt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  radar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"/></svg>`,
  doc: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>`,
  grad: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 2.5 9 2.5 12 0v-5"/></svg>`,
  rocket: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/></svg>`,
  gem: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 22 12 12 22 2 12 12 2"/><circle cx="12" cy="12" r="3"/></svg>`,
  trophy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
  chat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  mic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  briefcase: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
  building: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="9" y1="6" x2="9" y2="6.01"/><line x1="15" y1="6" x2="15" y2="6.01"/><line x1="9" y1="10" x2="9" y2="10.01"/><line x1="15" y1="10" x2="15" y2="10.01"/><line x1="9" y1="14" x2="9" y2="14.01"/><line x1="15" y1="14" x2="15" y2="14.01"/></svg>`,
  chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
};

const DASHBOARD_MODULES = [
  { tab: "aptitude", step: "step1", icon: VEC.calc, title: "1. Quantitative Aptitude", desc: "Fraction shortcuts, 4-step guided lessons & timed Round-1 sprints.", badge: "Step 1 • Base", targets: ["service", "analyst"] },
  { tab: "reasoning", step: "step1", icon: VEC.logic, title: "2. Logical Reasoning", desc: "Visual family trees, syllogisms, series & seating logic.", badge: "Step 1 • Base", targets: ["service"] },
  { tab: "verbal", step: "step1", icon: VEC.book, title: "3. Vocab, Review & Grammar", desc: "24 near-option examples, SM-2 vocab cards, confusable pairs & 12 roots.", badge: "Step 1 • Learn From Zero", highlight: true, targets: ["service", "analyst", "gate_25lpa"] },
  { tab: "english", step: "step1", icon: VEC.book, title: "3B. English (Zero → Pro)", desc: "Parts of speech, 12 tenses, voice, conditionals, idioms & spoken audio.", badge: "Step 1 • Zero to C1", highlight: true, targets: ["service", "analyst", "product", "gate_25lpa"] },
  { tab: "coding", step: "step1", icon: VEC.code, title: "4. Coding From Zero + Lab", desc: "Variables/loops from zero, Big-O/DP 4-step guides & Python/JS/C++ runner.", badge: "Step 1 • Base", targets: ["service", "product", "gate_25lpa"] },
  { tab: "advmathcs", step: "step1", icon: VEC.db, title: "5. Adv Math, OS, CN & SQL", desc: "Eigenvalues/Bayes, OS Paging, Subnetting & Live SQLite sandbox.", badge: "Step 1 • Core CS", targets: ["product", "analyst", "gate_25lpa"] },
  { tab: "aiml", step: "step1", icon: VEC.nn, title: "6. AI/ML & Fill-in-Blanks", desc: "Transformers/RAG 4-step guides + 18 Python/PyTorch code blanks.", badge: "Step 1 • AI/ML", targets: ["product", "gate_25lpa"] },
  { tab: "aiatlas", step: "step1", icon: VEC.hex, title: "7. AI & GenAI Concepts Atlas", desc: "Interactive concepts (RAG, Agentic AI, LoRA, MCP) + What-If simulator.", badge: "Step 1 • GenAI", highlight: true, targets: ["product", "service", "gate_25lpa"] },
  { tab: "daily", step: "step2", icon: VEC.bolt, title: "Daily Practice & Due Review", desc: "Spaced missed-question recovery + 5 interleaved mixed rounds every day.", badge: "Step 2 • Daily Habit", highlight: true, targets: ["service", "product", "analyst", "gate_25lpa"] },
  { tab: "autosync", step: "step2", icon: VEC.radar, title: "Auto-Sync & Tech Radar", desc: "Gemini tracks inventory, searches web trends & adds fresh daily tests.", badge: "Step 2 • Auto-Update", highlight: true, targets: ["product", "gate_25lpa"] },
  { tab: "apikeys", step: "step2", icon: VEC.bolt, title: "🔑 API Keys & AI Setup", desc: "Single place to paste, save, live-test & manage your Gemini API key.", badge: "Setup • AI Keys", highlight: true, targets: ["service", "product", "analyst", "gate_25lpa"] },
  { tab: "cheats", step: "step2", icon: VEC.doc, title: "Short Notes & Formula Vault", desc: "Detailed explanations, 2-min short notes & Quant/GATE/CS cheat sheets.", badge: "Step 2 • Study + Speed", highlight: true, targets: ["service", "product", "gate_25lpa"] },
  { tab: "gate25", step: "step3", icon: VEC.grad, title: "10-Yr GATE CS/DA & 25+ LPA Hub", desc: "2017–2026 GATE CS & DA papers with step-by-step keys & short notes.", badge: "Step 3 • 10-Yr GATE", highlight: true, targets: ["product", "gate_25lpa"] },
  { tab: "prodesk", step: "step3", icon: VEC.rocket, title: "Prodesk IT (11–26 LPA Target)", desc: "JD-1 to JD-4, 5-Round plan, System Design & Machine Coding.", badge: "Step 3 • War Room", highlight: true, targets: ["product", "service", "gate_25lpa"] },
  { tab: "capgemini", step: "step3", icon: VEC.gem, title: "Capgemini 10-Yr Academy", desc: "2017–2026 PYQs, Zero-to-Hero lessons auto-synced to Short Notes & 5 Games.", badge: "Step 3 • War Room", highlight: true, targets: ["service"] },
  { tab: "mocks", step: "step3", icon: VEC.trophy, title: "Previous Papers & Mocks", desc: "Timed GATE/25LPA, Prodesk, Capgemini, TCS, Infosys & AMCAT mocks.", badge: "Step 3 • Simulation", highlight: true, targets: ["service", "product", "analyst", "gate_25lpa"] },
  { tab: "papers", step: "step3", icon: VEC.book, title: "Full PYQ Vault (105 Papers)", desc: "6,637 solved questions: 17 GATE CSE + 10 GATE DA + 26 Capgemini (2016–2026) + 11 TCS NQT + AMCAT.", badge: "Step 3 • 6,637 Real Qs", highlight: true, targets: ["service", "product", "analyst", "gate_25lpa"] },
  { tab: "grind169", step: "step3", icon: VEC.code, title: "Grind 169 (All DSA Problems)", desc: "Exact 169 Tech Interview Handbook questions w/ statements, constraints, timers & live runner.", badge: "Step 3 • 169 LeetCode", highlight: true, targets: ["product", "gate_25lpa", "service"] },
  { tab: "gd", step: "step4", icon: VEC.chat, title: "Group Discussion (GD)", desc: "SPELT structure, polite entry scripts & mic practice timer.", badge: "Step 4 • Speaking", targets: ["analyst", "service"] },
  { tab: "presentation", step: "step4", icon: VEC.mic, title: "Presentation & JAM Lab", desc: "60-second project pitch builder & Extempore speaking timer.", badge: "Step 4 • Speaking", targets: ["analyst"] },
  { tab: "interview", step: "step4", icon: VEC.users, title: "HR, CS & ATS Resume", desc: "14 HR scripts, CS analogies & interactive XYZ resume rewriter.", badge: "Step 4 • Interview", targets: ["service", "product", "analyst", "gate_25lpa"] },
  { tab: "jobs", step: "step4", icon: VEC.briefcase, title: "Auto-Apply & Job Tracker", desc: "Verified GitHub auto-apply setup, YAML config & outcome log.", badge: "Step 4 • Apply", targets: ["service", "product", "analyst", "gate_25lpa"] },
];

let dashFilter = "recommended";

function getTimeGreeting() {
  const hr = new Date().getHours();
  if (hr < 12) return "Good morning, Builder";
  if (hr < 17) return "Good afternoon, Builder";
  return "Good evening, Builder";
}

function buildSkillRadarSvg(axes) {
  const cx = 132;
  const cy = 104;
  const rMax = 58;
  const n = axes.length;
  const pointAt = (idx, ratio) => {
    const angle = (-Math.PI / 2) + (idx * 2 * Math.PI) / n;
    return [cx + Math.cos(angle) * rMax * ratio, cy + Math.sin(angle) * rMax * ratio];
  };

  const rings = [0.33, 0.66, 1.0].map((lvl) => {
    const pts = axes.map((_, i) => pointAt(i, lvl).map((v) => v.toFixed(1)).join(",")).join(" ");
    return `<polygon class="radar-grid-ring" points="${pts}" />`;
  }).join("");

  const spokes = axes.map((_, i) => {
    const [x, y] = pointAt(i, 1.0);
    return `<line class="radar-spoke" x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" />`;
  }).join("");

  const polyPts = axes.map((a, i) => pointAt(i, Math.max(0.18, Math.min(1, a.val))).map((v) => v.toFixed(1)).join(",")).join(" ");

  const vertices = axes.map((a, i) => {
    const [x, y] = pointAt(i, Math.max(0.18, Math.min(1, a.val)));
    const [lx, ly] = pointAt(i, 1.24);
    const anchor = lx < cx - 10 ? "end" : lx > cx + 10 ? "start" : "middle";
    return `
      <circle class="radar-vertex" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.6" />
      <text class="radar-label" x="${lx.toFixed(1)}" y="${(ly + 3).toFixed(1)}" text-anchor="${anchor}">${escapeHtml(a.label)}</text>
    `;
  }).join("");

  return `
    <svg class="radar-svg" viewBox="0 0 264 206" width="246" height="192" aria-label="5-Axis Skill Mastery Radar">
      <defs>
        <linearGradient id="zto-radar-fill" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="rgba(99, 102, 241, 0.55)" />
          <stop offset="100%" stop-color="rgba(34, 211, 238, 0.45)" />
        </linearGradient>
      </defs>
      ${rings}
      ${spokes}
      <polygon class="radar-area" points="${polyPts}" fill="url(#zto-radar-fill)" />
      ${vertices}
    </svg>
  `;
}

function renderDashboard(root) {
  const totalChecklist = THIRTY_DAY_PLAN.reduce((acc, w) => acc + w.tasks.length, 0);
  const doneChecklist = Object.values(APP_STATE.progress.checklist || {}).filter(Boolean).length;
  const codeSolved = (APP_STATE.progress.solvedProblems || []).length;
  const mocksCount = (APP_STATE.progress.mockHistory || []).length;
  const sqlCount = (APP_STATE.progress.sqlSolved || []).length;
  const lessonsCount = (APP_STATE.progress.completedLessons || []).length;
  const vocabSolved = (APP_STATE.progress.knownVocab || []).length;
  const gate10Count = (APP_STATE.progress.gate10Solved || []).length;
  const cgCount = (APP_STATE.progress.capgeminiSolved || []).length;
  const streak = APP_STATE.progress.dailyStreak || APP_STATE.progress.streakDays || 1;
  const selectedTrack = APP_STATE.progress.targetTrack || "service";
  const trackObj = COMPANY_PATTERNS.find((c) => c.id === selectedTrack) || COMPANY_PATTERNS[0];

  const todayIso = new Date().toISOString().slice(0, 10);
  const winsToday = APP_STATE.progress.dailyWinsDate === todayIso ? APP_STATE.progress.dailyWinsCount || 0 : 0;
  const examName = APP_STATE.progress.examName || "Capgemini / GATE Exam";
  const examDate = APP_STATE.progress.examDate || "";
  const daysLeft = examDate ? Math.ceil((new Date(`${examDate}T00:00:00`) - new Date(`${todayIso}T00:00:00`)) / 86400000) : null;

  const xp =
    lessonsCount * 25 +
    codeSolved * 60 +
    sqlCount * 45 +
    vocabSolved * 15 +
    mocksCount * 100 +
    doneChecklist * 30 +
    gate10Count * 40 +
    cgCount * 30;
  const level = Math.floor(xp / 250) + 1;
  const levelFloor = (level - 1) * 250;
  const levelPct = Math.min(100, Math.round(((xp - levelFloor) / 250) * 100));
  const rankTitle = level >= 8 ? "25+ LPA Titan" : level >= 5 ? "Interview Ready" : level >= 3 ? "Track Contender" : level >= 2 ? "Rising Builder" : "Launch Initiate";

  const badges = [
    { ico: "⚡", name: "First Note Saved", ok: lessonsCount >= 1 },
    { ico: "💎", name: "Capgemini Ready", ok: cgCount >= 3 || (APP_STATE.progress.completedLessons || []).filter((id) => id.startsWith("cg-")).length >= 3 },
    { ico: "🎓", name: "GATE Scholar", ok: gate10Count >= 2 },
    { ico: "💻", name: "Bug Terminator", ok: codeSolved + sqlCount >= 2 },
    { ico: "🧠", name: "Daily Warrior", ok: winsToday >= 5 || mocksCount >= 1 },
  ];

  const cgCompletedCnt = (APP_STATE.progress.completedLessons || []).filter((id) => id.startsWith("cg-")).length;
  const srsDue = getDueSrsStats(VOCAB_MASTERY_DECK.length);
  const prqStats = getPrereqGraphStats();
  const smartReco =
    srsDue.dueTotal > 0
      ? { label: `🔁 Clear ${srsDue.dueTotal} Due Review Card(s) (${srsDue.dueMistakesCount} Missed Qs)`, tab: "daily", dailySub: "review" }
      : cgCompletedCnt < 8
        ? { label: `Continue Capgemini From Zero (${cgCompletedCnt}/8 Saved)`, tab: "capgemini" }
        : gate10Count < 5
          ? { label: `Practice 10-Yr GATE CS & DA (${gate10Count}/34 Solved)`, tab: "gate25" }
          : { label: `Review Your ${lessonsCount} Saved Short Notes`, tab: "cheats" };

  const pct = Math.min(
    100,
    Math.round(
      ((doneChecklist / Math.max(1, totalChecklist)) * 0.35 +
        Math.min(1, codeSolved / 15) * 0.22 +
        Math.min(1, sqlCount / 8) * 0.13 +
        Math.min(1, mocksCount / 4) * 0.1 +
        Math.min(1, (lessonsCount + gate10Count + cgCount) / 18) * 0.2) *
        100
    )
  );

  const radarSvg = buildSkillRadarSvg([
    { label: "DSA & Code", val: codeSolved / 12 },
    { label: "Core CS/SQL", val: (sqlCount + lessonsCount * 0.4) / 10 },
    { label: "AI & GenAI", val: Math.max(0.25, ((APP_STATE.progress.customConcepts || []).length + lessonsCount * 0.3) / 8) },
    { label: "Mocks", val: mocksCount / 4 },
    { label: "Verbal/Apt", val: (vocabSolved + doneChecklist * 0.5) / 18 },
  ]);

  const ringRadius = 46;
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
      <canvas class="hero-canvas" id="hero-constellation" aria-hidden="true"></canvas>
      <div class="hero-grid">
        <div class="hero-main">
          <div class="hero-kicker">
            <span style="display:inline-flex; align-items:center; gap:7px;"><span class="kicker-dot" aria-hidden="true"></span><span>${escapeHtml(getTimeGreeting())} • 2027 OS</span></span>
            <span class="kicker-sep">•</span>
            <span>${streak}-DAY STREAK</span>
            <span class="kicker-sep">•</span>
            <span class="focus-ticker" id="hero-focus-cycle">Round-1 Aptitude &amp; Speed</span>
          </div>
          <h2>From Absolute Zero to <span class="gradient-text">25+ LPA &amp; GATE Mastery</span></h2>
          <p class="hero-lead">
            Your end-to-end daily arena: zero-prerequisite lessons, live Python/JS/C++/SQL sandboxes, interactive AI system pipelines, and timed GATE/product mocks.
          </p>

          <div class="xp-strip">
            <div class="xp-header">
              <span class="xp-rank-pill">LV ${level} • ${escapeHtml(rankTitle)}</span>
              <span class="muted" style="font-size:0.76rem;"><strong style="color:var(--text);" data-countup="${xp}">${xp}</strong> XP • ${250 - (xp - levelFloor)} XP to Lv ${level + 1}</span>
            </div>
            <div class="xp-bar-track"><div class="xp-bar-fill" style="width:${Math.max(8, levelPct)}%"></div></div>
          </div>

          <div class="achievement-row" aria-label="Study Milestones">
            ${badges
              .map(
                (b) => `<span class="ach-pill ${b.ok ? "unlocked" : ""}" title="${b.ok ? "Unlocked!" : "Keep solving to unlock"}">${b.ico} ${escapeHtml(b.name)}</span>`
              )
              .join("")}
          </div>

          <div class="row-wrap" style="margin-bottom:18px;">
            <button type="button" class="btn-primary btn-shine" id="dash-jump-cg-real">${VEC.gem} <span>🛡️ Real Comm Exam Sim (Locked + SVAR)</span></button>
            <button type="button" class="btn-secondary" id="dash-jump-cg-today">${VEC.bolt} <span>⚡ English Rules + Vocab</span></button>
            <button type="button" class="btn-secondary" id="dash-start-review-btn">${VEC.bolt} <span>🔁 Review Queue (${srsDue.dueTotal} Due)</span></button>
            <button type="button" class="btn-secondary quick-jump" data-jump="daily">${VEC.bolt} <span>Daily Practice Rounds</span></button>
            <button type="button" class="btn-secondary quick-jump" data-jump="capgemini">${VEC.gem} <span>Capgemini 10-Yr Prep</span></button>
          </div>

          <div class="hero-mini-metrics">
            <div class="mini-stat"><span>Lessons</span><strong data-countup="${lessonsCount}">${lessonsCount}</strong></div>
            <div class="mini-stat"><span>Code Solved</span><strong><span data-countup="${codeSolved}">${codeSolved}</span>/26</strong></div>
            <div class="mini-stat"><span>SQL Passed</span><strong><span data-countup="${sqlCount}">${sqlCount}</span>/8</strong></div>
            <div class="mini-stat"><span>Mocks Taken</span><strong data-countup="${mocksCount}">${mocksCount}</strong></div>
            <div class="mini-stat"><span>Auto-Synced</span><strong><span data-countup="${(APP_STATE.progress.customConcepts || []).length + (APP_STATE.progress.customMocks || []).length}">${(APP_STATE.progress.customConcepts || []).length + (APP_STATE.progress.customMocks || []).length}</span> live</strong></div>
          </div>
        </div>

        <div class="hero-telemetry">
          <div class="hero-radar-wrap">
            ${radarSvg}
          </div>
          <div class="hero-gauge-row">
            <svg class="readiness-ring" viewBox="0 0 120 120" width="76" height="76" aria-label="Readiness Percentage">
              <defs>
                <linearGradient id="zto-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#818cf8" />
                  <stop offset="52%" stop-color="#22d3ee" />
                  <stop offset="100%" stop-color="#34d399" />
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
              <text x="60" y="57" text-anchor="middle" class="ring-pct">${pct}%</text>
              <text x="60" y="73" text-anchor="middle" class="ring-sub">READY</text>
            </svg>
            <div>
              <div style="font-weight:700; font-size:0.9rem;">Overall Readiness</div>
              <div class="muted" style="font-size:0.78rem;">${doneChecklist} / ${totalChecklist} checklist tasks</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="command-coach-strip" style="margin-bottom:18px;">
      <div class="card coach-panel stack-sm">
        <div class="row-wrap" style="justify-content:space-between;">
          <span class="badge amber">🗓 TARGET EXAM COUNTDOWN</span>
          ${
            daysLeft !== null
              ? `<span class="badge ${daysLeft <= 10 ? "red" : daysLeft <= 25 ? "amber" : "green"}">${daysLeft > 0 ? `${daysLeft} DAYS LEFT` : daysLeft === 0 ? "EXAM DAY!" : "PASSED"}</span>`
              : `<span class="badge">Set Exam Date</span>`
          }
        </div>
        <div class="row-wrap" style="gap:8px;">
          <select id="coach-exam-name" style="flex:1; padding:6px 10px; font-size:0.82rem;">
            ${["Capgemini / GATE Exam", "Capgemini Exceller Drive", "GATE CSE / DA Exam", "Prodesk IT / Campus Drive"]
              .map((opt) => `<option value="${escapeHtml(opt)}" ${examName === opt ? "selected" : ""}>${escapeHtml(opt)}</option>`)
              .join("")}
          </select>
          <input type="date" id="coach-exam-date" value="${escapeHtml(examDate)}" style="width:auto; padding:6px 9px; font-size:0.8rem;" aria-label="Target exam date" />
        </div>
        <div class="muted" style="font-size:0.77rem;">
          ${daysLeft !== null && daysLeft <= 14 ? "Tight runway mode: prioritize 10-Yr PYQs + Completed Short Notes daily." : "Set your upcoming test date to pace daily short notes & mock reviews."}
        </div>
      </div>

      <div class="card coach-panel stack-sm">
        <div class="row-wrap" style="justify-content:space-between;">
          <span class="badge green">🎯 TODAY'S 5-WIN GOAL</span>
          <strong style="font-size:0.84rem; color:${winsToday >= 5 ? "var(--green)" : "var(--accent-hover)"};">${Math.min(5, winsToday)} / 5 Wins</strong>
        </div>
        <div class="win-pips-row" aria-label="Today's 5 micro-wins">
          ${[1, 2, 3, 4, 5].map((n) => `<div class="win-pip ${winsToday >= n ? "done" : ""}"></div>`).join("")}
        </div>
        <div class="muted" style="font-size:0.78rem;">
          ${winsToday >= 5 ? `🎉 Goal crushed today (${winsToday} total wins)! Lock it in via Short Notes.` : `Complete any ${Math.max(1, 5 - winsToday)} more concept, PYQ, or coding task today!`}
        </div>
      </div>

      <div class="card coach-panel stack-sm">
        <span class="badge">🚀 RECOMMENDED NEXT CLICK</span>
        <div style="font-weight:700; font-size:0.93rem;">${escapeHtml(smartReco.label)}</div>
        <div class="row-wrap">
          <button type="button" class="btn-primary btn-sm" id="dash-reco-btn">Launch Now →</button>
          <button type="button" class="btn-secondary btn-sm quick-jump" data-jump="cheats">📌 Pin Sheet (${lessonsCount})</button>
        </div>
      </div>
    </div>

    <div id="dash-foundation-slot" style="margin-bottom:18px;"></div>

    <div class="marquee-shell" aria-label="Platform Live Capabilities Ticker">
      <div class="marquee-track">
        ${[0, 1]
          .map(
            () => `
          <div class="marquee-group">
            <button type="button" class="marquee-chip quick-jump" data-jump="aiatlas"><span class="m-dot cyan"></span>${14 + (APP_STATE.progress.customConcepts || []).length} Interactive AI &amp; GenAI Pipelines</button>
            <button type="button" class="marquee-chip quick-jump" data-jump="coding"><span class="m-dot indigo"></span>26 Live Coding Sandboxes (Pyodide • JS • C++)</button>
            <button type="button" class="marquee-chip quick-jump" data-jump="advmathcs"><span class="m-dot emerald"></span>In-Browser SQLite Engine &amp; Core CS</button>
            <button type="button" class="marquee-chip quick-jump" data-jump="gate25"><span class="m-dot amber"></span>17 GATE CSE + 3 GATE DA Full Papers (2016–2026)</button>
            <button type="button" class="marquee-chip quick-jump" data-jump="cheats"><span class="m-dot indigo"></span>Detailed Guides &amp; 2-Min Short Notes</button>
            <button type="button" class="marquee-chip quick-jump" data-jump="autosync"><span class="m-dot green"></span>Daily 9:00 AM IST Autonomous Gemini Sync</button>
            <button type="button" class="marquee-chip quick-jump" data-jump="papers"><span class="m-dot cyan"></span>105 Full Papers • 6,637 Verified PYQs (GATE + 10-Yr Capgemini + TCS + AMCAT)</button>
            <button type="button" class="marquee-chip quick-jump" data-jump="mocks"><span class="m-dot indigo"></span>${12 + (APP_STATE.progress.customMocks || []).length} Company Mocks + 65-Q GATE Marathon</button>
          </div>
        `
          )
          .join("")}
      </div>
    </div>

    <div class="step-cards-row stagger-grid" style="margin-bottom:22px;">
      <button type="button" class="action-card shine-card step-card tone-indigo quick-jump" style="--stagger:0;" data-jump="aptitude">
        <div>
          <div class="step-card-top">
            <span class="step-pill">STEP 01</span>
            <span class="step-tag">Foundations</span>
          </div>
          <h3 style="margin:10px 0 4px; font-size:0.98rem;">Learn From Scratch</h3>
          <div class="muted" style="font-size:0.82rem;">Quant, Reasoning, Coding From Zero, Core CS, Math &amp; AI Atlas.</div>
        </div>
        <span class="action-card-cta">Start Step 1 →</span>
      </button>
      <button type="button" class="action-card shine-card step-card tone-emerald quick-jump" style="--stagger:1;" data-jump="daily">
        <div>
          <div class="step-card-top">
            <span class="step-pill">STEP 02</span>
            <span class="step-tag">15m / Day</span>
          </div>
          <h3 style="margin:10px 0 4px; font-size:0.98rem;">Daily Exposure Gauntlet</h3>
          <div class="muted" style="font-size:0.82rem;">Short reshuffled sprints every day until test panic vanishes.</div>
        </div>
        <span class="action-card-cta">Open Daily Drill →</span>
      </button>
      <button type="button" class="action-card shine-card step-card tone-violet quick-jump" style="--stagger:2;" data-jump="gate25">
        <div>
          <div class="step-card-top">
            <span class="step-pill">STEP 03</span>
            <span class="step-tag">Target Drives</span>
          </div>
          <h3 style="margin:10px 0 4px; font-size:0.98rem;">GATE, Prodesk &amp; Mocks</h3>
          <div class="muted" style="font-size:0.82rem;">GATE NAT/MSQ, 25+ LPA System Design, Capgemini &amp; PYQs.</div>
        </div>
        <span class="action-card-cta">Open Hub →</span>
      </button>
      <button type="button" class="action-card shine-card step-card tone-amber quick-jump" style="--stagger:3;" data-jump="interview">
        <div>
          <div class="step-card-top">
            <span class="step-pill">STEP 04</span>
            <span class="step-tag">Finish Strong</span>
          </div>
          <h3 style="margin:10px 0 4px; font-size:0.98rem;">GD, Resume &amp; Apply</h3>
          <div class="muted" style="font-size:0.82rem;">ATS bullets, GD/JAM voice timers &amp; smart auto-apply tools.</div>
        </div>
        <span class="action-card-cta">Finish Step 4 →</span>
      </button>
    </div>

    <div class="decoder-grid" style="margin-bottom:22px;">
      <div class="card">
        <span class="badge">STEP 0 • CHOOSE TARGET</span>
        <h3 style="margin:8px 0 4px;">Decode Your Target Round 1</h3>
        <p class="muted" style="font-size:0.84rem; margin-top:0;">Pick your goal track to preview exact selection rounds and jump straight to weak spots.</p>
        <div class="stack-sm">
          ${COMPANY_PATTERNS.map((c) => `
            <button type="button" class="track-pill track-btn ${c.id === selectedTrack ? "active" : ""}" data-track="${c.id}">
              <span class="track-ico">${c.id === "service" ? VEC.building : c.id === "product" ? VEC.rocket : c.id === "gate_25lpa" ? VEC.grad : VEC.chart}</span>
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
          <p class="muted" style="margin:3px 0 0; font-size:0.85rem;">Showing ${visibleModules.length} curated tools — switch filter or open All ${DASHBOARD_MODULES.length} Tools.</p>
        </div>
        <div class="row-wrap">
          <button type="button" class="btn-sm ${dashFilter === "recommended" ? "btn-primary" : "btn-secondary"} df-btn" data-df="recommended">Recommended</button>
          <button type="button" class="btn-sm ${dashFilter === "step1" ? "btn-primary" : "btn-secondary"} df-btn" data-df="step1">Step 1: Basics &amp; AI</button>
          <button type="button" class="btn-sm ${dashFilter === "step2" ? "btn-primary" : "btn-secondary"} df-btn" data-df="step2">Step 2: Daily</button>
          <button type="button" class="btn-sm ${dashFilter === "step3" ? "btn-primary" : "btn-secondary"} df-btn" data-df="step3">Step 3: Mocks</button>
          <button type="button" class="btn-sm ${dashFilter === "step4" ? "btn-primary" : "btn-secondary"} df-btn" data-df="step4">Step 4: Speak</button>
          <button type="button" class="btn-sm ${dashFilter === "all" ? "btn-primary" : "btn-secondary"} df-btn" data-df="all">All ${DASHBOARD_MODULES.length} Tools</button>
        </div>
      </div>
      <div class="grid-3 stagger-grid">
        ${visibleModules
          .map(
            (m, mi) => `
          <button type="button" class="action-card shine-card bento-card quick-jump ${m.highlight ? "bento-featured" : ""}" style="--stagger:${Math.min(mi, 10)};" data-jump="${m.tab}">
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
  root.querySelector("#dash-start-review-btn")?.addEventListener("click", () => {
    APP_STATE._dailySubtab = "review";
    switchTab("daily");
  });
  root.querySelector("#dash-jump-cg-real")?.addEventListener("click", () => {
    APP_STATE._cgSubtab = "real_sim";
    switchTab("capgemini");
  });
  root.querySelector("#dash-jump-cg-today")?.addEventListener("click", () => {
    APP_STATE._cgSubtab = "today_eng";
    switchTab("capgemini");
  });
  root.querySelector("#dash-reco-btn")?.addEventListener("click", () => {
    if (smartReco.dailySub) APP_STATE._dailySubtab = smartReco.dailySub;
    switchTab(smartReco.tab);
  });
  const dashPrqSlot = root.querySelector("#dash-foundation-slot");
  if (dashPrqSlot) mountFoundationQuickCard(dashPrqSlot);

  root.querySelector("#coach-exam-name")?.addEventListener("change", (e) => {
    APP_STATE.progress.examName = e.target.value;
    saveProgress();
    renderDashboard(root);
  });
  root.querySelector("#coach-exam-date")?.addEventListener("change", (e) => {
    APP_STATE.progress.examDate = e.target.value;
    saveProgress();
    showToast("Exam countdown updated!", { skipWinCount: true });
    renderDashboard(root);
  });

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
      if (cb.checked) {
        const rect = cb.getBoundingClientRect();
        burstCelebration(rect.left + 8, rect.top + 8);
      }
      renderDashboard(root);
    });
  });

  // Animated count-up on numeric hero stats
  if (!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    root.querySelectorAll("[data-countup]").forEach((el) => {
      const target = Number(el.dataset.countup || 0);
      if (target <= 0) return;
      const start = performance.now();
      const dur = 520;
      const stepNum = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = String(Math.round(target * eased));
        if (t < 1) requestAnimationFrame(stepNum);
        else el.textContent = String(target);
      };
      requestAnimationFrame(stepNum);
    });
  }

  // Dynamic rotating Hero focus badge
  const focusCycleEl = root.querySelector("#hero-focus-cycle");
  if (focusCycleEl) {
    const topics = [
      "Round-1 Aptitude & Speed",
      "Python / JS / C++ / SQL Labs",
      "AI & GenAI Architectures",
      "GATE CS & DA (NAT / MSQ)",
      "Prodesk 11–26 LPA Prep",
    ];
    let fi = 0;
    const tid = setInterval(() => {
      fi = (fi + 1) % topics.length;
      focusCycleEl.classList.add("swap");
      setTimeout(() => {
        focusCycleEl.textContent = topics[fi];
        focusCycleEl.classList.remove("swap");
      }, 160);
    }, 3200);
    registerTabCleanup(() => clearInterval(tid));
  }

  // Interactive 60fps Neural Constellation Canvas inside Hero
  const heroCanvas = root.querySelector("#hero-constellation");
  if (heroCanvas && !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    const ctx = heroCanvas.getContext("2d");
    const heroBox = heroCanvas.parentElement;
    let rafId = 0;
    let mx = -999;
    let my = -999;
    const resize = () => {
      heroCanvas.width = heroBox.clientWidth || 900;
      heroCanvas.height = heroBox.clientHeight || 300;
    };
    resize();
    const nodes = Array.from({ length: 26 }, () => ({
      x: Math.random() * heroCanvas.width,
      y: Math.random() * heroCanvas.height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: 1.5 + Math.random() * 1.6,
    }));
    const onMove = (e) => {
      const r = heroCanvas.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    };
    const onLeave = () => {
      mx = -999;
      my = -999;
    };
    heroBox.addEventListener("pointermove", onMove);
    heroBox.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);

    const drawFrame = () => {
      ctx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
      const isLight = document.body.classList.contains("theme-light");
      const dotCol = isLight ? "rgba(79, 70, 229, 0.38)" : "rgba(129, 140, 248, 0.55)";
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > heroCanvas.width) a.vx *= -1;
        if (a.y < 0 || a.y > heroCanvas.height) a.vy *= -1;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = dotCol;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 115) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = isLight
              ? `rgba(79, 70, 229, ${(1 - d / 115) * 0.14})`
              : `rgba(34, 211, 238, ${(1 - d / 115) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
        const dm = Math.hypot(a.x - mx, a.y - my);
        if (dm < 140) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mx, my);
          ctx.strokeStyle = `rgba(99, 102, 241, ${(1 - dm / 140) * 0.35})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }
      rafId = requestAnimationFrame(drawFrame);
    };
    rafId = requestAnimationFrame(drawFrame);

    registerTabCleanup(() => {
      cancelAnimationFrame(rafId);
      heroBox.removeEventListener("pointermove", onMove);
      heroBox.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
    });
  }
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
    icon: VEC.hex,
    title: c.title,
    sub: c.tagline || c.category || "GenAI & ML Architecture",
    tab: "aiatlas",
  }));
  const codingItems = CODING_PROBLEMS.map((p) => ({
    kind: `Coding (${p.difficulty || "Medium"})`,
    icon: VEC.code,
    title: p.title,
    sub: p.pattern || p.description?.slice(0, 80) || "Live Python/JS/C++ Problem",
    tab: "coding",
  }));
  const mockItems = [...MOCK_PAPERS, ...(APP_STATE.progress.customMocks || [])].map((m) => ({
    kind: "Mock Exam",
    icon: VEC.trophy,
    title: m.company,
    sub: `${m.badge || "Timed Paper"} • ${(m.questions || []).length} Qs`,
    tab: "mocks",
  }));
  const gateItems = [...GATE_CSE_SUBJECTS, ...GATE_DA_SUBJECTS].map((g) => ({
    kind: "GATE Syllabus",
    icon: VEC.grad,
    title: g.name,
    sub: g.weightage || "GATE CSE / DA Mastery Hub",
    tab: "gate25",
  }));
  const gatePyqItems = GATE_10YR_PYQS.map((q) => ({
    kind: `GATE ${q.year} ${q.stream}`,
    icon: VEC.grad,
    title: `${q.paperTag} — ${q.subject} (${q.type})`,
    sub: q.shortNote,
    tab: "gate25",
  }));
  const shortNoteItems = COMPLETE_SHORT_NOTES_CATALOG.map((s) => ({
    kind: "Short Notes",
    icon: VEC.doc,
    title: s.topic,
    sub: s.shortNotes[0] || s.badge,
    tab: "cheats",
  }));
  const capgeminiPyqItems = CAPGEMINI_10YR_PYQS.map((c) => ({
    kind: `Capgemini ${c.era}`,
    icon: VEC.gem,
    title: `${c.yearTag} — ${c.category}`,
    sub: c.shortNote,
    tab: "capgemini",
  }));
  const englishItems = ENGLISH_MASTERY_CONCEPTS.map((e) => ({
    kind: e.badge || "English Mastery",
    icon: VEC.book,
    title: e.topic,
    sub: e.shortNotes[0] || "Basic to Advanced English Grammar & Speaking",
    tab: "english",
  }));
  const memoryItems = [
    ...VOCAB_MASTERY_DECK.map((v) => ({
      kind: "Vocab Review (SM-2)",
      icon: VEC.bolt,
      title: `${v.word} — ${v.root}`,
      sub: `${v.meaning} | Hook: ${(v.vividHook || "").slice(0, 70)}`,
      tab: "verbal",
    })),
    ...CONFUSION_PAIR_DRILLS.map((c) => ({
      kind: "Confusable Words",
      icon: VEC.bolt,
      title: c.pairTitle,
      sub: c.ruleSummary,
      tab: "verbal",
    })),
  ];
  const domainTabMap = { math: "aptitude", coding: "coding", cs: "advmathcs", ai: "aiml", english: "verbal" };
  const universalItems = UNIVERSAL_DEEP_TOPICS
    .filter((t) => t.domain !== "psychology")
    .map((t) => ({
      kind: `Guided Lesson • ${t.badge}`,
      icon: VEC.book,
      title: t.title,
      sub: t.advanceOrganizer?.everydayAnalogy || t.difficulty,
      tab: domainTabMap[t.domain] || "aptitude",
    }));
  const paperVaultItems = FULL_PAPERS_CATALOG.map((p) => ({
    kind: `${p.company} (${p.year})`,
    icon: VEC.doc,
    title: p.title,
    sub: `${p.questionCount} Qs • ${p.subtitle}`,
    tab: "papers",
  }));
  const cg6Items = [
    { kind: "Proctored Real Exam", icon: VEC.gem, title: "Real Capgemini & Versant/SVAR Exam Simulator (Locked • Audio Once • Mic)", sub: "Section-locked 28Q/60m + Read Aloud, Repeat Sentence, Jumbled, Story Retelling, Extempore", tab: "capgemini", cgSubtab: "real_sim" },
    { kind: "Exam-Day Cram • Rules", icon: VEC.bolt, title: "English Rules: WHEN / WHERE / WHY & Exceptions (has/have/had + 23 Rules)", sub: "HAS/HAVE/HAD 11 exceptions, SVA, prepositions, tenses, conditionals, subjunctive, redundancy", tab: "capgemini", cgSubtab: "today_eng", cgTodaySub: "rules" },
    { kind: "Exam-Day Cram • Vocab", icon: VEC.book, title: "Complete English Vocabulary Vault (121 Words + 25 Confusables + 42 Preps)", sub: "Synonyms, antonyms, fixed prepositions, zero-prep traps, 30 idioms, 25 one-word subs, 12 roots", tab: "capgemini", cgSubtab: "today_eng", cgTodaySub: "vocab" },
    { kind: "Exam-Day Cram • Drill", icon: VEC.trophy, title: "Capgemini English Today Rapid-Fire Practice (40 MCQs + 20s Speed Timer)", sub: "All 4 options explained + redo missed questions only", tab: "capgemini", cgSubtab: "today_eng", cgTodaySub: "drill" },
    { kind: "Exam-Day Cram • Sheet", icon: VEC.doc, title: "Capgemini English Last-Hour Cheat Sheet (HAS/HAVE + SAR + Email + Spoken)", sub: "2-minute scannable revision right before clicking Start Exam", tab: "capgemini", cgSubtab: "today_eng", cgTodaySub: "cheatsheet" },
    { kind: "Capgemini Round 1 (10 Qs)", icon: VEC.gem, title: "1. Verbal Ability / Grammar / Sentence Correction (Capgemini 28Q)", sub: "Subject-verb agreement, modifiers, subjunctive, redundancy — Sets A/B/C", tab: "capgemini", cgSubtab: "s1", cgCommSec: "verbal" },
    { kind: "Capgemini Round 1 (6 Qs)", icon: VEC.gem, title: "2. Situational Awareness and Response (SAR) (Capgemini 28Q)", sub: "Workplace ethics, Friday hotfix pressure, client comms — Sets A/B/C", tab: "capgemini", cgSubtab: "s1", cgCommSec: "sar" },
    { kind: "Capgemini Round 1 (4 Qs)", icon: VEC.gem, title: "3. Reading Comprehension (Capgemini 28Q)", sub: "Enterprise passages with main idea, detail, inference & vocab — Sets A/B/C", tab: "capgemini", cgSubtab: "s1", cgCommSec: "rc" },
    { kind: "Capgemini Round 1 (4 Qs)", icon: VEC.gem, title: "4. Listening Comprehension (Audio + 2-Play Capgemini 28Q)", sub: "Interactive audio player with transcript reveal & note-taking — Sets A/B/C", tab: "capgemini", cgSubtab: "s1", cgCommSec: "listening" },
    { kind: "Capgemini Round 1 (2 Tasks)", icon: VEC.gem, title: "5. Business Communication / Email Writing (Capgemini 28Q)", sub: "Live corporate email grader checking subject, salutation, SLA & tone", tab: "capgemini", cgSubtab: "s1", cgCommSec: "writing" },
    { kind: "Capgemini Round 1 (2 Prompts)", icon: VEC.gem, title: "6. Spoken Communication (100+ Word Mic Counter • Capgemini)", sub: "45s prep timer, mic recorder & 100-word speech counter", tab: "capgemini", cgSubtab: "s1", cgCommSec: "spoken" },
    { kind: "Capgemini GitHub PDFs", icon: VEC.doc, title: "Capgemini 10-Yr Past Papers & Direct GitHub PDFs (2016–2026)", sub: "Aptitude-Test.pdf, cg-pp.pdf, cap-gemini-pp.pdf, capgemini-1..5.md & 26 Vault Papers", tab: "capgemini", cgSubtab: "pyq10" },
    { kind: "DSA All-in-One", icon: VEC.code, title: "Grind 169 Complete DSA Workbench (All 169 Grind 75 Questions)", sub: "26 weeks / 40 hrs — Easy 41, Medium 102, Hard 26 w/ constraints, timer & live Python runner", tab: "grind169" },
    { kind: "Pronunciation • 5×/day", icon: VEC.mic || VEC.bolt, title: "Daily Tongue Twisters & Pronunciation Studio (30 Quotes • 5 Reps/Day)", sub: "Fix V/W, S/SH, TH, R/L & consonant clusters w/ TTS speeds, auto-shadow & live mic scoring", tab: "english", englishSubtab: "twisters" },
    { kind: "SQL & DB Pro", icon: VEC.db, title: "SQL & Database Engineering Pro Studio (Zero → Principal)", sub: "4 enterprise schemas, SVG ERD, 12 deep lessons, 32 live SQLite challenges & 36 MCQs", tab: "sqlpro", sqlProSubtab: "roadmap" },
    { kind: "SQL Practice", icon: VEC.db, title: "32 Live SQL Challenges (Joins, Window Frames, Recursive CTEs, Gaps & Islands)", sub: "Instant SQLite WASM grader + EXPLAIN QUERY PLAN + diff viewer", tab: "sqlpro", sqlProSubtab: "arena" },
    { kind: "SQL Internals", icon: VEC.db, title: "SQL Indexing, SARGability & ACID Isolation Anomaly Lab", sub: "Composite leftmost-prefix simulator + step-by-step T1/T2 Write Skew / Phantom timelines", tab: "sqlpro", sqlProSubtab: "internals" },
  ];
  return [...modItems, ...cg6Items, ...universalItems, ...memoryItems, ...paperVaultItems, ...shortNoteItems, ...englishItems, ...capgeminiPyqItems, ...gatePyqItems, ...conceptItems, ...codingItems, ...mockItems, ...gateItems];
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
          if (picked.cgSubtab) APP_STATE._cgSubtab = picked.cgSubtab;
          if (picked.cgCommSec) APP_STATE._cgCommSec = picked.cgCommSec;
          if (picked.cgTodaySub) APP_STATE._cgTodaySub = picked.cgTodaySub;
          if (picked.englishSubtab) APP_STATE._englishSubtab = picked.englishSubtab;
          if (picked.sqlProSubtab) APP_STATE._sqlProSubtab = picked.sqlProSubtab;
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
      if (picked.cgSubtab) APP_STATE._cgSubtab = picked.cgSubtab;
      if (picked.cgCommSec) APP_STATE._cgCommSec = picked.cgCommSec;
      if (picked.cgTodaySub) APP_STATE._cgTodaySub = picked.cgTodaySub;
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
  else if (tab === "learnstudio") {
    APP_STATE.activeTab = "dashboard";
    renderDashboard(root);
  }
  else if (tab === "prodesk") renderProdeskModule(root);
  else if (tab === "gate25") renderGate25LpaModule(root);
  else if (tab === "daily") renderDailyGauntletModule(root);
  else if (tab === "memory") {
    APP_STATE._dailySubtab = "review";
    APP_STATE.activeTab = "daily";
    renderDailyGauntletModule(root);
  }
  else if (tab === "autosync") renderAutoSyncModule(root);
  else if (tab === "apikeys") renderApiKeysModule(root);
  else if (tab === "capgemini") renderCapgeminiModule(root);
  else if (tab === "aiatlas") renderAIAtlasModule(root);
  else if (tab === "aiml") renderAIMLModule(root);
  else if (tab === "advmathcs") renderAdvMathCSModule(root);
  else if (tab === "sqlpro") renderSqlProModule(root);
  else if (tab === "mocks") renderMockExamModule(root);
  else if (tab === "papers") renderFullPapersModule(root);
  else if (tab === "grind169") renderGrind169Module(root);
  else if (tab === "cheats") renderCheatVaultModule(root);
  else if (tab === "aptitude") renderAptitudeModule(root);
  else if (tab === "reasoning") renderReasoningModule(root);
  else if (tab === "verbal") renderVerbalModule(root);
  else if (tab === "english") renderEnglishMasteryModule(root);
  else if (tab === "coding") renderCodingModule(root);
  else if (tab === "gd") renderGDModule(root);
  else if (tab === "presentation") renderPresentationModule(root);
  else if (tab === "interview") renderInterviewResumeModule(root);
  else if (tab === "jobs") renderJobsHubModule(root);
}

async function init() {
  // Apply saved theme, mood accent & cached progress immediately so first paint has zero flash
  if (localStorage.getItem("zerotooffer_theme") === "light") {
    document.body.classList.remove("theme-dark");
    document.body.classList.add("theme-light");
  }
  const savedAccent = localStorage.getItem("zerotooffer_accent") || "indigo";
  document.body.dataset.accent = savedAccent;
  document.querySelectorAll(".accent-dot-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.accent === savedAccent);
  });

  document.querySelectorAll(".accent-dot-btn").forEach((b) => {
    b.addEventListener("click", () => {
      const acc = b.dataset.accent || "indigo";
      document.body.dataset.accent = acc;
      localStorage.setItem("zerotooffer_accent", acc);
      document.querySelectorAll(".accent-dot-btn").forEach((x) => x.classList.toggle("active", x === b));
    });
  });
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

  // Dedicated Topbar Shortcut -> API Keys & AI Setup tab
  document.getElementById("topbar-keys-btn")?.addEventListener("click", () => switchTab("apikeys"));

  // Sidebar Close / Toggle (desktop collapses sidebar cleanly; mobile uses drawer)
  const isDesktopViewport = () => window.innerWidth > 920;
  const zenBtn = document.getElementById("zen-toggle-btn");
  const zenLabel = document.getElementById("zen-toggle-label");
  const menuToggleBtn = document.getElementById("mobile-menu-btn");
  const syncZen = () => {
    const on = document.body.classList.contains("zen-mode");
    if (zenLabel) zenLabel.textContent = on ? "» Show Sidebar" : "« Hide Sidebar";
    if (menuToggleBtn) {
      menuToggleBtn.setAttribute("aria-expanded", String(isDesktopViewport() ? !on : document.getElementById("sidebar")?.classList.contains("open")));
      menuToggleBtn.title = on ? "Open sidebar (Alt+Z)" : "Close sidebar (Alt+Z)";
    }
  };
  const setDesktopSidebarCollapsed = (collapsed, { silent = false } = {}) => {
    document.body.classList.toggle("zen-mode", collapsed);
    localStorage.setItem("zerotooffer_zen", collapsed ? "on" : "off");
    syncZen();
    if (!silent) {
      showToast(collapsed ? "Sidebar closed — full-screen workspace active (Alt+Z or ☰ to reopen)" : "Sidebar reopened", { skipWinCount: true });
    }
  };
  if (localStorage.getItem("zerotooffer_zen") === "on") {
    document.body.classList.add("zen-mode");
  }
  syncZen();
  zenBtn?.addEventListener("click", () => {
    setDesktopSidebarCollapsed(!document.body.classList.contains("zen-mode"));
  });
  window.addEventListener("keydown", (e) => {
    if (e.altKey && (e.key === "z" || e.key === "Z")) {
      e.preventDefault();
      zenBtn?.click();
    }
  });

  // Native Browser Full Screen toggle (with graceful fallback notice)
  const fsBtn = document.getElementById("fullscreen-btn");
  const fsLabel = document.getElementById("fullscreen-label");
  const getFsElement = () => document.fullscreenElement || document.webkitFullscreenElement || null;
  const syncFs = () => {
    const active = Boolean(getFsElement());
    if (fsLabel) fsLabel.textContent = active ? "⤢ Exit Full Screen" : "⛶ Full Screen";
    fsBtn?.classList.toggle("active", active);
    fsBtn?.setAttribute("aria-pressed", String(active));
  };
  fsBtn?.addEventListener("click", async () => {
    try {
      if (getFsElement()) {
        if (document.exitFullscreen) await document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      } else {
        const el = document.documentElement;
        if (el.requestFullscreen) await el.requestFullscreen();
        else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
        else throw new Error("Fullscreen API unavailable");
      }
    } catch {
      showToast("Press F11 for browser full screen, or click ✕ on the sidebar to expand", { skipWinCount: true });
    }
  });
  document.addEventListener("fullscreenchange", syncFs);
  document.addEventListener("webkitfullscreenchange", syncFs);
  syncFs();

  const duskBtn = document.getElementById("warm-dusk-btn");
  if (localStorage.getItem("zerotooffer_dusk") === "on") {
    document.body.classList.add("theme-dusk");
  }
  duskBtn?.addEventListener("click", () => {
    const on = document.body.classList.toggle("theme-dusk");
    localStorage.setItem("zerotooffer_dusk", on ? "on" : "off");
    duskBtn.classList.toggle("active", on);
    showToast(on ? "Warm Dusk eye-comfort tint enabled" : "Default cool contrast restored", { skipWinCount: true });
  });

  const fontBtn = document.getElementById("comfort-font-btn");
  const fontModes = ["normal", "lg", "xl"];
  const applyFontMode = (mode) => {
    document.body.classList.remove("font-comfort-lg", "font-comfort-xl");
    if (mode === "lg") document.body.classList.add("font-comfort-lg");
    else if (mode === "xl") document.body.classList.add("font-comfort-xl");
    if (fontBtn) fontBtn.textContent = mode === "xl" ? "A++" : mode === "lg" ? "A+" : "A±";
  };
  applyFontMode(localStorage.getItem("zerotooffer_font") || "normal");
  fontBtn?.addEventListener("click", () => {
    const cur = localStorage.getItem("zerotooffer_font") || "normal";
    const next = fontModes[(fontModes.indexOf(cur) + 1) % fontModes.length];
    localStorage.setItem("zerotooffer_font", next);
    applyFontMode(next);
    showToast(`Reading text scale: ${next === "normal" ? "Standard" : next === "lg" ? "Comfortable Large" : "Extra Relaxed"}`, { skipWinCount: true });
  });

  // Sound toggle (soft Web Audio chimes)
  const soundBtn = document.getElementById("sound-toggle");
  if (soundBtn) {
    const syncSoundIcon = () => {
      const off = localStorage.getItem("zerotooffer_sound") === "off";
      soundBtn.textContent = off ? "🔇" : "🔊";
      soundBtn.title = off ? "Chimes muted (click to unmute)" : "Chimes enabled (click to mute)";
    };
    syncSoundIcon();
    soundBtn.addEventListener("click", () => {
      const off = localStorage.getItem("zerotooffer_sound") === "off";
      localStorage.setItem("zerotooffer_sound", off ? "on" : "off");
      syncSoundIcon();
      if (off) playChime("success");
    });
  }

  // Live Topbar 15:00 Focus Sprint Timer
  const sprintBtn = document.getElementById("sprint-timer-btn");
  const sprintLabel = document.getElementById("sprint-timer-label");
  if (sprintBtn && sprintLabel) {
    let sprintSec = 900;
    let sprintRunning = false;
    let sprintTid = null;
    const renderSprint = () => {
      const m = String(Math.floor(sprintSec / 60)).padStart(2, "0");
      const s = String(sprintSec % 60).padStart(2, "0");
      sprintLabel.textContent = sprintRunning ? `${m}:${s} • Focus` : sprintSec === 900 ? "⏱ 15:00 Sprint" : `${m}:${s} Paused`;
      sprintBtn.classList.toggle("running", sprintRunning);
    };
    sprintBtn.addEventListener("click", () => {
      playChime("click");
      if (sprintRunning) {
        clearInterval(sprintTid);
        sprintRunning = false;
      } else {
        if (sprintSec <= 0) sprintSec = 900;
        sprintRunning = true;
        sprintTid = setInterval(() => {
          sprintSec -= 1;
          if (sprintSec <= 0) {
            clearInterval(sprintTid);
            sprintRunning = false;
            sprintSec = 900;
            playChime("fanfare");
            burstCelebration(window.innerWidth * 0.5, 90);
            showToast("15-Min Focus Sprint Completed! Earned a Daily Win!");
          }
          renderSprint();
        }, 1000);
      }
      renderSprint();
    });
    sprintBtn.addEventListener("dblclick", () => {
      clearInterval(sprintTid);
      sprintRunning = false;
      sprintSec = 900;
      renderSprint();
      showToast("Focus Sprint reset to 15:00", { skipWinCount: true });
    });
  }

  // Scroll Reading Progress Bar + Back-to-Top FAB
  const readBar = document.getElementById("read-progress-fill");
  const topFab = document.getElementById("scroll-top-fab");
  let scrollRaf = false;
  window.addEventListener(
    "scroll",
    () => {
      if (scrollRaf) return;
      scrollRaf = true;
      requestAnimationFrame(() => {
        scrollRaf = false;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const pct = Math.min(100, Math.round((window.scrollY / maxScroll) * 100));
        if (readBar) readBar.style.width = `${pct}%`;
        if (topFab) topFab.classList.toggle("visible", window.scrollY > 300);
      });
    },
    { passive: true }
  );
  topFab?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  document.getElementById("mobile-menu-btn").addEventListener("click", () => {
    if (isDesktopViewport()) {
      setDesktopSidebarCollapsed(!document.body.classList.contains("zen-mode"));
      return;
    }
    const open = document.getElementById("sidebar").classList.toggle("open");
    document.getElementById("sidebar-backdrop")?.classList.toggle("open", open);
    syncZen();
  });

  document.getElementById("mobile-close-btn")?.addEventListener("click", () => {
    if (isDesktopViewport()) {
      setDesktopSidebarCollapsed(true);
      return;
    }
    closeMobileSidebar();
    syncZen();
  });
  document.getElementById("sidebar-backdrop")?.addEventListener("click", () => {
    closeMobileSidebar();
    syncZen();
  });

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.jump));
  });

  // Subtle cursor spotlight hover glow on glass cards
  const viewport = document.getElementById("content-viewport");
  viewport?.addEventListener("pointermove", (e) => {
    const target = e.target.closest?.(".hero-banner, .action-card, .card");
    if (!target) return;
    const rect = target.getBoundingClientRect();
    target.style.setProperty("--mx", `${Math.round(e.clientX - rect.left)}px`);
    target.style.setProperty("--my", `${Math.round(e.clientY - rect.top)}px`);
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
