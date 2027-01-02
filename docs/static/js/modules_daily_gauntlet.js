import {
  ADVANCED_MATH_QUIZ,
  CN_QUIZ,
  DBMS_QUIZ,
  ML_FILL_BLANKS,
  OS_QUIZ,
} from "../data/aiml_advmath_cs.js?v=1798886400";
import { APTITUDE_QUIZ, REASONING_QUIZ } from "../data/aptitude_reasoning.js?v=1798886400";
import { CAPGEMINI_AI_LITERACY_QUIZ, CAPGEMINI_TECH_QUIZ } from "../data/capgemini_exceller.js?v=1798886400";
import { AI_ARCHITECTURE_QUIZ } from "../data/ai_concepts_atlas.js?v=1798886400";
import { GATE_25LPA_QUIZ } from "../data/gate_25lpa.js?v=1798886400";
import { PRODESK_TECH_QUIZ } from "../data/prodesk_it.js?v=1798886400";
import { PSEUDOCODE_QUIZ } from "../data/coding_cs.js?v=1798886400";
import { DI_CURRICULUM } from "../data/mock_papers.js?v=1798886400";
import { VERBAL_QUIZ } from "../data/verbal_gd_comm.js?v=1798886400";
import { APP_STATE, escapeHtml, registerTabCleanup, saveProgress, showToast, switchTab } from "./app.js?v=1798886400";
import { getTwisterDailyStats } from "./modules_tongue_twisters.js?v=1798886400";
import { bindConfidenceBar, formatPriorityMissBanner, mountDueReviewQueue, mountFoundationQuickCard, renderConfidenceBarHtml } from "./applied_learning.js?v=1798886400";
import { bindOptionAutopsyHandlers, getDueSrsStats, recordWrongAttemptToSRS, renderOptionAutopsy } from "./option_autopsy_ui.js?v=1798886400";
import { bindPrereqHandlers, renderQuestionPrereqBar } from "./prerequisite_engine.js?v=1798886400";

function sampleItems(arr, count) {
  return [...arr].sort(() => Math.random() - 0.5).slice(0, Math.min(count, arr.length));
}

export function renderDailyGauntletModule(root) {
  const todayStr = new Date().toISOString().slice(0, 10);
  if (APP_STATE.progress.lastDailyDate !== todayStr) {
    APP_STATE.progress.lastDailyDate = todayStr;
    APP_STATE.progress.dailyRoundsToday = [];
    saveProgress();
  }

  const DAILY_ROUNDS = [
    {
      id: "dr-quant",
      name: "Round 1: Quant + DI + Advanced Math",
      desc: "5 freshly sampled Aptitude, DI & Engineering Math questions under a live timer.",
      minutes: 6,
      buildQuestions: () => [
        ...sampleItems(APTITUDE_QUIZ, 3).map((q) => ({ ...q, kind: "mcq", tag: `Quant • ${q.topic}` })),
        ...sampleItems(DI_CURRICULUM.diQuiz, 1).map((q) => ({ ...q, kind: "mcq", tag: "DI" })),
        ...sampleItems(ADVANCED_MATH_QUIZ, 2).map((q) => ({ ...q, kind: "mcq", tag: `Adv Math • ${q.topic}` })),
      ],
    },
    {
      id: "dr-logic",
      name: "Round 2: Reasoning & Puzzle Exposure",
      desc: "5 logical reasoning & brainteaser questions to sharpen speed and reduce test fear.",
      minutes: 5,
      buildQuestions: () =>
        sampleItems(REASONING_QUIZ, 5).map((q) => ({ ...q, kind: "mcq", tag: `Reasoning • ${q.topic}` })),
    },
    {
      id: "dr-verbal",
      name: "Round 3: Verbal, Grammar & Vocab",
      desc: "5 Error-Spotting, Synonym, Para-Jumble & Comprehension questions.",
      minutes: 4,
      buildQuestions: () =>
        sampleItems(VERBAL_QUIZ, 5).map((q) => ({ ...q, kind: "mcq", tag: `Verbal • ${q.topic}` })),
    },
    {
      id: "dr-corecs",
      name: "Round 4: OS, DBMS, CN, GATE CS/DA & Full-Stack / AI",
      desc: "9 technical CS questions spanning OS, SQL/DBMS, Networking, GATE COA/TOC/Algo, GenAI/RAG & System Design.",
      minutes: 7,
      buildQuestions: () => [
        ...sampleItems(OS_QUIZ, 2).map((q) => ({ ...q, kind: "mcq", tag: `OS • ${q.topic}` })),
        ...sampleItems(DBMS_QUIZ, 1).map((q) => ({ ...q, kind: "mcq", tag: `DBMS • ${q.topic}` })),
        ...sampleItems(CN_QUIZ, 1).map((q) => ({ ...q, kind: "mcq", tag: `CN • ${q.topic}` })),
        ...sampleItems(CAPGEMINI_AI_LITERACY_QUIZ, 1).map((q) => ({ ...q, kind: "mcq", tag: `AI Literacy • ${q.topic}` })),
        ...sampleItems(CAPGEMINI_TECH_QUIZ, 1).map((q) => ({ ...q, kind: "mcq", tag: `Capgemini Tech • ${q.topic}` })),
        ...sampleItems(PRODESK_TECH_QUIZ, 1).map((q) => ({ ...q, kind: "mcq", tag: `Prodesk Full Stack • ${q.topic}` })),
        ...sampleItems(AI_ARCHITECTURE_QUIZ, 1).map((q) => ({ ...q, kind: "mcq", tag: `AI/GenAI Atlas • ${q.topic}` })),
        ...sampleItems(GATE_25LPA_QUIZ, 1).map((q) => ({ ...q, kind: "mcq", tag: `GATE / 25 LPA • ${q.topic}` })),
      ],
    },
    {
      id: "dr-code-ml",
      name: "Round 5: Pseudocode, Debug & AI/ML Blanks",
      desc: "3 trace/debug MCQs + 3 AI/ML missing-line code blanks (NumPy/Pandas/Sklearn/PyTorch).",
      minutes: 6,
      buildQuestions: () => [
        ...sampleItems(PSEUDOCODE_QUIZ, 3).map((q) => ({ ...q, kind: "mcq", tag: q.topic })),
        ...sampleItems(ML_FILL_BLANKS, 3).map((m) => ({ ...m, kind: "blank", tag: `AI/ML Blank • ${m.category}` })),
      ],
    },
  ];

  const ALL_ROUND_GAUNTLET = {
    id: "dr-full-gauntlet",
    name: "Full Combined Multi-Round Gauntlet (All Subjects)",
    desc: "21 questions blending Quant, Adv Math, Reasoning, Verbal, OS, DBMS, CN, GATE CS/DA, AI/RAG Architecture, System Design, Pseudocode & ML Missing Lines!",
    minutes: 20,
    buildQuestions: () => [
      ...sampleItems(APTITUDE_QUIZ, 3).map((q) => ({ ...q, kind: "mcq", tag: `Quant • ${q.topic}` })),
      ...sampleItems(ADVANCED_MATH_QUIZ, 2).map((q) => ({ ...q, kind: "mcq", tag: `Adv Math • ${q.topic}` })),
      ...sampleItems(REASONING_QUIZ, 3).map((q) => ({ ...q, kind: "mcq", tag: `Reasoning • ${q.topic}` })),
      ...sampleItems(VERBAL_QUIZ, 2).map((q) => ({ ...q, kind: "mcq", tag: `Verbal • ${q.topic}` })),
      ...sampleItems(OS_QUIZ, 2).map((q) => ({ ...q, kind: "mcq", tag: `OS • ${q.topic}` })),
      ...sampleItems(CN_QUIZ, 1).map((q) => ({ ...q, kind: "mcq", tag: `CN • ${q.topic}` })),
      ...sampleItems(DBMS_QUIZ, 1).map((q) => ({ ...q, kind: "mcq", tag: `DBMS • ${q.topic}` })),
      ...sampleItems(CAPGEMINI_AI_LITERACY_QUIZ, 1).map((q) => ({ ...q, kind: "mcq", tag: `AI Literacy` })),
      ...sampleItems(AI_ARCHITECTURE_QUIZ, 1).map((q) => ({ ...q, kind: "mcq", tag: `AI/RAG Architecture` })),
      ...sampleItems(PRODESK_TECH_QUIZ, 1).map((q) => ({ ...q, kind: "mcq", tag: `Full Stack / System Design` })),
      ...sampleItems(GATE_25LPA_QUIZ, 1).map((q) => ({ ...q, kind: "mcq", tag: `GATE CS/DA & 25 LPA` })),
      ...sampleItems(PSEUDOCODE_QUIZ, 1).map((q) => ({ ...q, kind: "mcq", tag: q.topic })),
      ...sampleItems(ML_FILL_BLANKS, 2).map((m) => ({ ...m, kind: "blank", tag: `AI/ML Blank • ${m.category}` })),
    ],
  };

  let activeRound = null;
  let lobbyTab = APP_STATE._dailySubtab || "drills"; // "drills" | "review" | "foundations"
  APP_STATE._dailySubtab = null;
  let items = [];
  let idx = 0;
  let score = 0;
  let secLeft = 0;
  let timer = null;

  function stopClock() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function startRound(roundDef) {
    stopClock();
    registerTabCleanup(stopClock);
    activeRound = roundDef;
    items = roundDef.buildQuestions();
    idx = 0;
    score = 0;
    secLeft = roundDef.minutes * 60;
    paintQuestion();
    timer = setInterval(() => {
      if (!root.isConnected || APP_STATE.activeTab !== "daily") {
        stopClock();
        return;
      }
      secLeft -= 1;
      const el = root.querySelector("#dg-clock");
      if (el) {
        const m = Math.floor(Math.max(0, secLeft) / 60);
        const s = Math.max(0, secLeft) % 60;
        el.textContent = `⏱ ${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
      }
      if (secLeft <= 0) {
        stopClock();
        idx = items.length;
        paintSummary();
      }
    }, 1000);
  }

  function paintLobby() {
    stopClock();
    const doneToday = new Set(APP_STATE.progress.dailyRoundsToday || []);
    const pct = Math.round((doneToday.size / DAILY_ROUNDS.length) * 100);
    const srsStats = getDueSrsStats(30);

    root.innerHTML = `
      <div class="hero-banner">
        <div class="row-wrap" style="justify-content:space-between;">
          <div>
            <span class="badge green">DAILY PRACTICE &amp; SPACED REVIEW • INTERLEAVED ACROSS ALL ROUNDS</span>
            <h2 style="margin-top:8px;">Daily Placement Practice &amp; Active Review</h2>
            <p class="muted" style="margin:0; max-width:780px;">
              Exam panic disappears when the test screen feels boringly familiar! Run mixed 4–6 minute sprints daily, review missed questions on schedule, and lock in foundations step by step.
            </p>
          </div>
          <div style="min-width:210px;">
            <div class="muted" style="font-size:0.82rem;">Today (${todayStr}) • Streak: 🔥 ${APP_STATE.progress.dailyStreak || 0} days</div>
            <div style="font-size:1.35rem; font-weight:800; margin:2px 0 6px;">${doneToday.size} / ${DAILY_ROUNDS.length} Rounds (${pct}%)</div>
            <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
          </div>
        </div>
      </div>

      <div class="subtabs" style="margin-bottom:16px;">
        <button type="button" class="subtab ${lobbyTab === "drills" ? "active" : ""} dg-ltab" data-lt="drills">⚡ Mixed Daily Rounds (${doneToday.size}/${DAILY_ROUNDS.length})</button>
        <button type="button" class="subtab ${lobbyTab === "review" ? "active" : ""} dg-ltab" data-lt="review">🔁 Due Review &amp; Mistakes (${srsStats.dueTotal})</button>
        <button type="button" class="subtab ${lobbyTab === "foundations" ? "active" : ""} dg-ltab" data-lt="foundations">🧭 Foundation Check</button>
      </div>

      <div id="dg-lobby-body"></div>
    `;

    root.querySelectorAll(".dg-ltab").forEach((b) => {
      b.addEventListener("click", () => {
        lobbyTab = b.dataset.lt;
        paintLobby();
      });
    });

    const body = root.querySelector("#dg-lobby-body");
    if (lobbyTab === "review") {
      mountDueReviewQueue(body, { heading: "Today's Spaced Review & Missed Questions" });
      return;
    }
    if (lobbyTab === "foundations") {
      mountFoundationQuickCard(body);
      return;
    }

    const twStats = getTwisterDailyStats(todayStr);
    body.innerHTML = `
      ${
        srsStats.dueTotal > 0
          ? `<div class="callout warn" style="margin-bottom:16px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
              <div><strong>🔁 ${srsStats.dueTotal} item(s) due for quick recall today</strong> (${srsStats.dueMistakesCount} past quiz mistakes). Clearing missed questions first prevents repeat exam traps.</div>
              <button type="button" class="btn-primary btn-sm" id="dg-jump-review">Start Review Queue →</button>
            </div>`
          : ""
      }
      <div class="callout ${twStats.allDone ? "good" : ""}" style="margin-bottom:16px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div><strong>🗣️ Daily Tongue Twisters (Pronunciation):</strong> ${twStats.completedQuotes}/${twStats.totalDailyQuotes} quotes • ${twStats.dailyRepsDone}/${twStats.dailyRepsGoal} reps today${twStats.streak ? ` • 🔥 ${twStats.streak}d streak` : ""}</div>
        <button type="button" class="btn-secondary btn-sm" id="dg-jump-twisters">${twStats.allDone ? "Practice Bonus Quotes →" : "Practice 5×/Quote →"}</button>
      </div>
      <div class="card" style="margin-bottom:18px; border-color:rgba(99,102,241,0.5); background:linear-gradient(145deg, var(--bg-card), var(--bg-soft));">
        <div class="row-wrap" style="justify-content:space-between;">
          <div>
            <span class="badge">FULL COMBINED SIMULATION</span>
            <h3 style="margin:6px 0 4px;">${escapeHtml(ALL_ROUND_GAUNTLET.name)}</h3>
            <p class="muted" style="margin:0; font-size:0.88rem;">${escapeHtml(ALL_ROUND_GAUNTLET.desc)}</p>
          </div>
          <button class="btn-primary" id="start-full-gauntlet">⚡ Launch Full 21-Q Gauntlet (20m)</button>
        </div>
      </div>

      <div class="grid-2">
        ${DAILY_ROUNDS.map((r) => {
          const done = doneToday.has(r.id);
          return `
            <div class="card stack-sm">
              <div class="row-wrap" style="justify-content:space-between;">
                <span class="badge">${r.minutes} Mins</span>
                <span class="badge ${done ? "green" : "amber"}">${done ? "✓ Practiced Today" : "Pending Today"}</span>
              </div>
              <h3 style="margin:4px 0;">${escapeHtml(r.name)}</h3>
              <p class="muted" style="margin:0; font-size:0.88rem;">${escapeHtml(r.desc)}</p>
              <button class="btn-primary start-dr-btn" data-id="${r.id}">${done ? "🔁 Repeat Round (New Questions)" : "▶ Start Exposure Round"}</button>
            </div>
          `;
        }).join("")}
      </div>
    `;

    body.querySelector("#dg-jump-review")?.addEventListener("click", () => {
      lobbyTab = "review";
      paintLobby();
    });
    body.querySelector("#dg-jump-twisters")?.addEventListener("click", () => {
      APP_STATE._englishSubtab = "twisters";
      switchTab("english");
    });
    body.querySelector("#start-full-gauntlet").addEventListener("click", () => startRound(ALL_ROUND_GAUNTLET));
    body.querySelectorAll(".start-dr-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const def = DAILY_ROUNDS.find((x) => x.id === b.dataset.id);
        if (def) startRound(def);
      });
    });
  }

  function paintSummary() {
    stopClock();
    const pct = Math.round((score / items.length) * 100);
    const doneSet = new Set(APP_STATE.progress.dailyRoundsToday || []);
    const hadAnyBefore = doneSet.size > 0;
    if (activeRound.id !== "dr-full-gauntlet") {
      doneSet.add(activeRound.id);
    }
    if (!hadAnyBefore && doneSet.size > 0) {
      APP_STATE.progress.dailyStreak = (APP_STATE.progress.dailyStreak || 0) + 1;
    }
    APP_STATE.progress.dailyRoundsToday = Array.from(doneSet);
    saveProgress();
    showToast(`Round recorded! (${score}/${items.length})`);

    root.innerHTML = `
      <div class="card">
        <span class="badge ${pct >= 70 ? "green" : "amber"}">EXPOSURE ROUND COMPLETE</span>
        <h2 style="margin:8px 0 4px;">${escapeHtml(activeRound.name)} — ${score} / ${items.length} (${pct}%)</h2>
        <p class="muted">${pct >= 80 ? "Awesome familiarity! Repeat once more or move to the next round." : "No stress — repetition builds speed! Repeat right now with a fresh set."}</p>
        <div class="row-wrap">
          <button class="btn-primary" id="dg-repeat">🔁 Repeat This Round (Fresh Questions)</button>
          <button class="btn-secondary" id="dg-lobby">← Back to Daily Rounds</button>
        </div>
      </div>
    `;
    root.querySelector("#dg-repeat").addEventListener("click", () => startRound(activeRound));
    root.querySelector("#dg-lobby").addEventListener("click", paintLobby);
  }

  function paintQuestion() {
    if (idx >= items.length) {
      paintSummary();
      return;
    }
    const item = items[idx];
    const m = Math.floor(Math.max(0, secLeft) / 60);
    const s = Math.max(0, secLeft) % 60;
    let locked = false;

    root.innerHTML = `
      <div class="card stack-md">
        <div class="row-wrap" style="justify-content:space-between;">
          <div class="row-wrap">
            <span class="badge">${escapeHtml(item.tag)}</span>
            <span class="muted">Item ${idx + 1} / ${items.length} • Score: ${score}</span>
          </div>
          <div class="row-wrap">
            <span class="badge amber" id="dg-clock">⏱ ${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}</span>
            <button class="btn-secondary btn-sm" id="dg-quit">Exit</button>
          </div>
        </div>

        ${
          item.kind === "mcq"
            ? `
          <pre class="code-block" style="font-family:var(--font-sans); font-size:0.96rem; white-space:pre-wrap; background:var(--bg-soft);">${escapeHtml(item.question)}</pre>
          ${renderConfidenceBarHtml(`dg_${idx}`)}
          <div>
            ${item.options
              .map((opt, oi) => `<button class="quiz-option dg-opt" data-oi="${oi}"><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`)
              .join("")}
          </div>
        `
            : `
          <div><strong>${escapeHtml(item.title)}</strong></div>
          <pre class="code-block" style="line-height:1.8;">${escapeHtml(item.codeBefore)}<input type="text" id="dg-blank-in" placeholder="${escapeHtml(item.blankPlaceholder)}" style="width:190px; display:inline-block; padding:3px 8px; font-family:var(--font-mono); border-color:var(--accent);" />${escapeHtml(item.codeAfter)}</pre>
          <div><button class="btn-primary btn-sm" id="dg-blank-chk">Check Blank</button></div>
        `
        }

        <div id="dg-fb" style="display:none;"></div>
        ${renderQuestionPrereqBar(item, `Daily Gauntlet ${item.tag || ""}`, `dg_${idx}`)}
        <div class="row-wrap" style="justify-content:flex-end;">
          <button class="btn-primary" id="dg-next">${idx + 1 === items.length ? "Finish Round" : "Next →"}</button>
        </div>
      </div>
    `;

    bindPrereqHandlers(root, null);
    const getConf = bindConfidenceBar(root, `dg_${idx}`);
    root.querySelector("#dg-quit").addEventListener("click", paintLobby);
    root.querySelector("#dg-next").addEventListener("click", () => {
      idx += 1;
      paintQuestion();
    });

    if (item.kind === "mcq") {
      root.querySelectorAll(".dg-opt").forEach((b) => {
        b.addEventListener("click", () => {
          if (locked) return;
          locked = true;
          const chosen = Number(b.dataset.oi);
          const conf = getConf();
          root.querySelectorAll(".dg-opt").forEach((btn, oi) => {
            btn.disabled = true;
            if (oi === item.answerIndex) btn.classList.add("correct");
            else if (oi === chosen) btn.classList.add("wrong");
          });
          if (chosen === item.answerIndex) score += 1;
          else recordWrongAttemptToSRS(item, chosen, { source: `Daily Gauntlet • ${item.tag}`, kind: "mistake", confidence: conf });
          const fb = root.querySelector("#dg-fb");
          fb.style.display = "block";
          fb.innerHTML = `${chosen !== item.answerIndex ? formatPriorityMissBanner(conf) : ""}${renderOptionAutopsy(item, chosen, { source: `Daily Gauntlet • ${item.tag}` })}`;
          bindOptionAutopsyHandlers(fb, item, { chosenIndex: chosen, source: `Daily Gauntlet • ${item.tag}` });
        });
      });
    } else {
      root.querySelector("#dg-blank-chk").addEventListener("click", () => {
        if (locked) return;
        locked = true;
        const val = root.querySelector("#dg-blank-in").value.trim();
        const ok = item.answers.some((a) => a.toLowerCase() === val.toLowerCase());
        if (ok) score += 1;
        const fb = root.querySelector("#dg-fb");
        fb.style.display = "block";
        fb.innerHTML = `<div class="callout ${ok ? "good" : "warn"}"><strong>${ok ? "✅ Correct!" : `❌ Expected: ${escapeHtml(item.answers[0])}`}</strong> — ${escapeHtml(item.explanation)}</div>`;
      });
    }
  }

  paintLobby();
}
