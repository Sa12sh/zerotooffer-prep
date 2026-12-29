import {
  CONFUSION_PAIR_DRILLS,
  EDTECH_APP_AUDIT,
  PSYCHOLOGY_STUDY_RULES,
  VOCAB_MASTERY_DECK,
} from "../data/vocab_mastery_system.js?v=1798529461";
import { APP_STATE, burstCelebration, escapeHtml, formatRichText, saveProgress, showToast, switchTab } from "./app.js?v=1798529461";
import {
  applySm2Rating,
  bindOptionAutopsyHandlers,
  ensureSrsDeck,
  getDueSrsStats,
  renderOptionAutopsy,
  todayIsoDate,
} from "./option_autopsy_ui.js?v=1798529461";

function buildForgettingCurveSvg(reviewSessions = 4) {
  // Visualizes Ebbinghaus forgetting decay vs SM-2 spaced repetition re-consolidation
  const cramPath = "M 36,36 C 90,108 145,148 220,164 C 295,174 360,178 440,180";
  let spacedPath = "M 36,36 C 62,82 82,92 98,36";
  const markers = [{ x: 98, label: "Day 1 (+1d)" }];
  if (reviewSessions >= 2) {
    spacedPath += " C 132,68 158,76 184,36";
    markers.push({ x: 184, label: "Day 3 (+4d)" });
  } else {
    spacedPath += " C 145,98 240,142 440,166";
  }
  if (reviewSessions >= 3) {
    spacedPath += " C 232,56 266,62 302,36";
    markers.push({ x: 302, label: "Day 7" });
  } else if (reviewSessions === 2) {
    spacedPath += " C 250,86 350,126 440,148";
  }
  if (reviewSessions >= 4) {
    spacedPath += " C 362,48 400,50 440,42";
    markers.push({ x: 438, label: "Day 15+" });
  } else if (reviewSessions === 3) {
    spacedPath += " C 350,70 400,88 440,102";
  }

  return `
    <svg viewBox="0 0 470 210" width="100%" style="max-width:520px; display:block;" role="img" aria-label="Forgetting curve comparison">
      <rect x="30" y="18" width="420" height="168" rx="10" fill="rgba(15,23,42,0.35)" stroke="rgba(148,163,184,0.22)" />
      <line x1="30" y1="62" x2="450" y2="62" stroke="rgba(16,185,129,0.25)" stroke-dasharray="4 4" />
      <text x="36" y="57" fill="#34d399" font-size="9.5" font-weight="700">85% Exam Recall Safe Zone</text>
      <text x="4" y="42" fill="#94a3b8" font-size="9">100%</text>
      <text x="8" y="184" fill="#94a3b8" font-size="9">15%</text>
      <path d="${cramPath}" fill="none" stroke="#f87171" stroke-width="2.5" stroke-dasharray="6 4" />
      <path d="${spacedPath}" fill="none" stroke="#34d399" stroke-width="3" stroke-linecap="round" />
      ${markers
        .map(
          (m) => `
        <circle cx="${m.x}" cy="36" r="4.5" fill="#10b981" stroke="#fff" stroke-width="1.4" />
        <text x="${m.x - 18}" y="200" fill="#cbd5e1" font-size="9" font-weight="600">${m.label}</text>
      `
        )
        .join("")}
      <text x="275" y="156" fill="#f87171" font-size="9.5" font-weight="600">Passive Cramming (~18%)</text>
      <text x="285" y="30" fill="#6ee7b7" font-size="9.5" font-weight="700">SM-2 Spaced Recall (~88%+)</text>
    </svg>
  `;
}

function speakWord(text) {
  if (!("speechSynthesis" in window)) {
    showToast("Browser speech synthesis unavailable here.", { skipWinCount: true });
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text || "").replace(/_______/g, "blank"));
    u.rate = 0.9;
    u.lang = "en-US";
    window.speechSynthesis.speak(u);
  } catch {
    // ignore speech synth errors
  }
}

function getAllVocabularyItems() {
  const custom = (APP_STATE.progress.customVocabCards || []).map((c) => ({ ...c, isCustom: true }));
  return [...custom, ...VOCAB_MASTERY_DECK];
}

export function renderMemoryStudioModule(root) {
  let subtab = "srs"; // "srs" | "confusion" | "playbook" | "library"
  let queueFilter = "due"; // "due" | "mistakes" | "vocab"
  let stepReveal = false;
  let clozeChosen = null;
  let curCardIdx = 0;
  let confIdx = 0;
  let confChosen = null;
  let curveRevs = 4;
  let libSearch = "";
  let libStatus = "all"; // "all" | "new" | "learning" | "mastered"

  function buildActiveQueue() {
    const deck = ensureSrsDeck();
    const today = todayIsoDate();
    const allVocab = getAllVocabularyItems();
    const mistakeCards = Object.values(deck)
      .filter((c) => c.kind !== "vocab" && (queueFilter === "mistakes" || !c.dueDate || c.dueDate <= today))
      .map((c) => ({
        ...c,
        cardType: "mistake",
        dueNow: !c.dueDate || c.dueDate <= today,
      }));

    if (queueFilter === "mistakes") {
      return mistakeCards;
    }

    const vocabQueue = allVocab
      .map((v) => {
        const srs = deck[v.id] || null;
        const isDue = !srs || !srs.dueDate || srs.dueDate <= today;
        return {
          ...v,
          srs,
          cardType: "vocab",
          dueNow: isDue,
        };
      })
      .filter((v) => (queueFilter === "due" ? v.dueNow : true));

    if (queueFilter === "vocab") return vocabQueue;
    // Interleave Mistakes FIRST (Hypercorrection priority!), then Due Vocab!
    return [...mistakeCards, ...vocabQueue];
  }

  function render() {
    const allVocab = getAllVocabularyItems();
    const deck = ensureSrsDeck();
    const stats = getDueSrsStats(allVocab.length);
    const knownCount = (APP_STATE.progress.knownVocab || []).length;

    root.innerHTML = `
      <div class="hero-banner" style="margin-bottom:18px;">
        <div class="row-wrap" style="justify-content:space-between;">
          <div>
            <span class="badge green">PSYCHOLOGY-POWERED SM-2 STUDIO • ${stats.dueTotal} DUE TODAY</span>
            <h2 style="margin-top:8px;">Active Memory Lab, Confusion Battles &amp; Study Science</h2>
            <p class="muted" style="margin:0; max-width:780px;">
              Built on Ebbinghaus spacing, Dual Coding, Negative-Suggestion Autopsy, and Contrastive Learning—never forget words or keep falling for the same distractors twice.
            </p>
          </div>
          <div class="row-wrap" style="gap:8px;">
            <span class="badge">Vocabulary: ${knownCount}/${allVocab.length} Solid</span>
            <span class="badge ${stats.dueMistakesCount > 0 ? "amber" : "green"}">Quiz Mistakes Queued: ${stats.dueMistakesCount}</span>
          </div>
        </div>
      </div>

      <div class="subtabs">
        <button type="button" class="subtab ${subtab === "srs" ? "active" : ""}" data-st="srs">🧠 Due Review Arena (${stats.dueTotal})</button>
        <button type="button" class="subtab ${subtab === "confusion" ? "active" : ""}" data-st="confusion">⚔️ Confusion Pair Battles (${CONFUSION_PAIR_DRILLS.length})</button>
        <button type="button" class="subtab ${subtab === "playbook" ? "active" : ""}" data-st="playbook">🔬 App Audit &amp; 7 Memory Laws</button>
        <button type="button" class="subtab ${subtab === "library" ? "active" : ""}" data-st="library">🗂 All Words &amp; Add Custom (${allVocab.length})</button>
      </div>
      <div id="mem-body"></div>
    `;

    root.querySelectorAll(".subtab").forEach((b) => {
      b.addEventListener("click", () => {
        subtab = b.dataset.st;
        render();
      });
    });

    const body = root.querySelector("#mem-body");

    if (subtab === "srs") {
      renderSrsArena(body, allVocab, deck);
    } else if (subtab === "confusion") {
      renderConfusionArena(body);
    } else if (subtab === "playbook") {
      renderPsychologyPlaybook(body);
    } else {
      renderWordLibrary(body, allVocab, deck);
    }
  }

  function renderSrsArena(body) {
    const queue = buildActiveQueue();
    if (curCardIdx >= queue.length) curCardIdx = 0;

    const filterHtml = `
      <div class="row-wrap" style="justify-content:space-between; margin-bottom:14px;">
        <div class="row-wrap">
          <button type="button" class="btn-sm ${queueFilter === "due" ? "btn-primary" : "btn-secondary"} mem-qf" data-qf="due">Due Today (Smart Mix)</button>
          <button type="button" class="btn-sm ${queueFilter === "vocab" ? "btn-primary" : "btn-secondary"} mem-qf" data-qf="vocab">Vocab Cloze Ladder (${getAllVocabularyItems().length})</button>
          <button type="button" class="btn-sm ${queueFilter === "mistakes" ? "btn-primary" : "btn-secondary"} mem-qf" data-qf="mistakes">Missed Quiz Traps (${Object.values(ensureSrsDeck()).filter((c) => c.kind !== "vocab").length})</button>
        </div>
        ${queue.length ? `<span class="muted" style="font-size:0.85rem;">Item ${curCardIdx + 1} of ${queue.length}</span>` : ""}
      </div>
    `;

    if (!queue.length) {
      body.innerHTML = `
        ${filterHtml}
        <div class="card" style="text-align:center; padding:30px 20px;">
          <span class="badge green">ZERO DUE ITEMS LEFT</span>
          <h3 style="margin-top:10px;">Today's Spaced Queue Is All Caught Up!</h3>
          <p class="muted" style="max-width:560px; margin:0 auto 16px;">
            ${
              queueFilter === "mistakes"
                ? "You haven't missed (or queued) any quiz traps yet. Any wrong answer across Quizzes, Daily Gauntlet, GATE, or Mocks automatically lands here!"
                : "Your memory intervals are synced forward cleanly! Practice Confusion Pair Battles or browse all Vocab words next."
            }
          </p>
          <div class="row-wrap" style="justify-content:center;">
            <button type="button" class="btn-primary" id="mem-go-conf">⚔️ Fight Confusion Pair Battles →</button>
            <button type="button" class="btn-secondary" id="mem-browse-all">Practice All Vocab Cards</button>
          </div>
        </div>
      `;
      body.querySelectorAll(".mem-qf").forEach((b) =>
        b.addEventListener("click", () => {
          queueFilter = b.dataset.qf;
          curCardIdx = 0;
          stepReveal = false;
          clozeChosen = null;
          render();
        })
      );
      body.querySelector("#mem-go-conf")?.addEventListener("click", () => {
        subtab = "confusion";
        render();
      });
      body.querySelector("#mem-browse-all")?.addEventListener("click", () => {
        queueFilter = "vocab";
        curCardIdx = 0;
        render();
      });
      return;
    }

    const item = queue[curCardIdx];

    if (item.cardType === "mistake") {
      // Mistake Recovery Flow
      const qObj = {
        id: item.id,
        question: item.prompt,
        options: item.options,
        answerIndex: item.answerIndex,
        explanation: item.explanation,
        optionBreakdown: item.optionBreakdown,
        topic: item.title,
      };
      const doneAnswer = clozeChosen !== null;
      body.innerHTML = `
        ${filterHtml}
        <div class="card stack-md">
          <div class="row-wrap" style="justify-content:space-between;">
            <div class="row-wrap">
              <span class="badge red">PAST MISTAKE • MISSED ${item.wrongCount || 1}×</span>
              <span class="badge">${escapeHtml(item.subtitle || item.title)}</span>
            </div>
            <span class="muted" style="font-size:0.8rem;">Interval: ${item.intervalDays || 0}d • Ease: ${item.ease || 2.5}</span>
          </div>
          <pre class="code-block" style="font-family:var(--font-sans); font-size:0.97rem; white-space:pre-wrap; background:var(--bg-soft); margin:0;">${escapeHtml(item.prompt)}</pre>
          <div>
            ${(item.options || [])
              .map((opt, oi) => {
                let cls = "quiz-option";
                if (doneAnswer) {
                  if (oi === item.answerIndex) cls += " correct";
                  else if (oi === clozeChosen) cls += " wrong";
                }
                return `<button type="button" class="${cls} mem-m-opt" data-oi="${oi}" ${doneAnswer ? "disabled" : ""}><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`;
              })
              .join("")}
          </div>
          <div id="mem-m-autopsy">
            ${doneAnswer ? renderOptionAutopsy(qObj, clozeChosen, { hideSrsSave: true }) : `<div class="callout">Recall why your previous pick (${item.chosenLastIndex >= 0 ? String.fromCharCode(65 + item.chosenLastIndex) : "skipped"}) failed BEFORE clicking!</div>`}
          </div>
          ${
            doneAnswer
              ? `
            <div class="sm2-rating-bar">
              <div class="muted" style="font-size:0.8rem; margin-bottom:6px;"><strong>How fast did this come back?</strong> Schedule next review via SM-2:</div>
              <div class="row-wrap">
                <button type="button" class="btn-danger btn-sm mem-rate" data-q="1">🔁 Again (Today)</button>
                <button type="button" class="btn-secondary btn-sm mem-rate" data-q="2">😓 Hard (+1–2d)</button>
                <button type="button" class="btn-success btn-sm mem-rate" data-q="3">✅ Good (+${item.reps >= 1 ? Math.max(4, Math.round((item.intervalDays || 1) * (item.ease || 2.5))) : 1}d)</button>
                <button type="button" class="btn-primary btn-sm mem-rate" data-q="4">⚡ Easy (+${item.reps >= 1 ? 8 : 4}d+)</button>
              </div>
            </div>
          `
              : ""
          }
        </div>
      `;

      body.querySelectorAll(".mem-qf").forEach((b) =>
        b.addEventListener("click", () => {
          queueFilter = b.dataset.qf;
          curCardIdx = 0;
          clozeChosen = null;
          render();
        })
      );
      body.querySelectorAll(".mem-m-opt").forEach((b) =>
        b.addEventListener("click", () => {
          clozeChosen = Number(b.dataset.oi);
          render();
        })
      );
      if (doneAnswer) {
        bindOptionAutopsyHandlers(body.querySelector("#mem-m-autopsy"), qObj, { chosenIndex: clozeChosen });
      }
      body.querySelectorAll(".mem-rate").forEach((b) =>
        b.addEventListener("click", () => {
          const qVal = Number(b.dataset.q);
          const updated = applySm2Rating(item.id, qVal);
          if (qVal >= 3) burstCelebration();
          showToast(`Scheduled next check: ${updated.dueDate} (${updated.intervalDays === 0 ? "Same session" : `+${updated.intervalDays}d`})`);
          clozeChosen = null;
          curCardIdx = (curCardIdx + 1) % Math.max(1, queue.length);
          render();
        })
      );
      return;
    }

    // 4-Step Active Vocabulary Mastery Ladder (Dual Coding + Active Cloze + Why-Not + SM-2)
    const clozeQ = {
      id: item.id,
      question: item.clozeQuestion || `Fill the best meaning of ${item.word}`,
      options: item.options || [],
      answerIndex: item.answerIndex ?? 0,
      explanation: item.explanation || item.meaning,
      optionBreakdown: item.optionBreakdown || null,
      topic: `Vocab Context • ${item.word}`,
    };
    const hasCloze = Array.isArray(item.options) && item.options.length > 0;
    const isAnswered = clozeChosen !== null;
    const srsState = item.srs;

    body.innerHTML = `
      ${filterHtml}
      <div class="card stack-md">
        <div class="row-wrap" style="justify-content:space-between;">
          <div class="row-wrap">
            <span class="badge">${escapeHtml(item.pos || "word")} • Root: ${escapeHtml(item.root || "Custom")}</span>
            ${item.tone ? `<span class="badge green">${escapeHtml(item.tone)}</span>` : ""}
            ${srsState ? `<span class="badge amber">Rep ${srsState.reps} • Interval ${srsState.intervalDays}d</span>` : `<span class="badge">NEW WORD</span>`}
          </div>
          <div class="row-wrap" style="gap:6px;">
            <button type="button" class="btn-secondary btn-sm" id="mem-prev-card">← Prev</button>
            <button type="button" class="btn-secondary btn-sm" id="mem-next-card">Skip →</button>
          </div>
        </div>

        <!-- Step 1: Word Header + Audio + Retrieval Cue -->
        <div class="mem-word-stage">
          <div>
            <div class="mem-word-big">${escapeHtml(item.word)}</div>
            ${item.pronunciation ? `<div class="muted" style="font-size:0.86rem;">Say: <strong>/${escapeHtml(item.pronunciation)}/</strong></div>` : ""}
          </div>
          <button type="button" class="btn-primary btn-sm" id="mem-speak-word">🔊 Hear Word &amp; Hook</button>
        </div>

        ${
          !stepReveal
            ? `
          <div class="callout" style="margin:0;">
            <strong>⏱ Step 1 (4-Second Active Recall Rule):</strong> Look at root <code>${escapeHtml(item.root || "clue")}</code> and tone <code>${escapeHtml(item.tone || "meaning")}</code>. Picture a real sentence using <strong>${escapeHtml(item.word)}</strong> BEFORE revealing!
            <div style="margin-top:10px;">
              <button type="button" class="btn-primary" id="mem-reveal-hook">👁 Reveal Vivid Memory Hook + Meaning</button>
            </div>
          </div>
        `
            : `
          <!-- Step 2: Dual-Coding Visual Hook + Trap Warning -->
          <div class="mem-hook-grid">
            <div class="callout good" style="margin:0;">
              <strong>💡 Plain Meaning:</strong> ${escapeHtml(item.meaning)}
              ${item.example ? `<div style="margin-top:6px;"><strong>Real Sentence:</strong> <em>"${escapeHtml(item.example)}"</em></div>` : ""}
            </div>
            <div class="callout" style="margin:0; border-color:rgba(168,85,247,0.45); background:rgba(168,85,247,0.09);">
              <strong>🎨 Dual-Coding Mental Cartoon:</strong>
              <div style="margin-top:4px; font-size:0.9rem;">${formatRichText(item.vividHook || "Create a bold mental image connecting this root to your daily life.")}</div>
              ${item.confusableWith ? `<div style="margin-top:6px; font-size:0.84rem;"><strong>⚠️ Watch Out For Twins:</strong> ${escapeHtml(item.confusableWith)}</div>` : ""}
            </div>
          </div>

          ${
            hasCloze
              ? `
            <!-- Step 3: Active Context Cloze + Full 4-Option Why-Not Breakdown -->
            <div class="mem-cloze-box">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px; flex-wrap:wrap;">
                <strong>✍️ Step 3: Lock It In With Placement Context (Choose Best Fit)</strong>
                <button type="button" class="btn-secondary btn-sm" id="mem-speak-sent">🔊 Hear Sentence</button>
              </div>
              <p style="font-size:1.02rem; line-height:1.55; margin:0 0 10px;">${escapeHtml(item.clozeQuestion)}</p>
              <div>
                ${item.options
                  .map((opt, oi) => {
                    let cls = "quiz-option";
                    if (isAnswered) {
                      if (oi === clozeQ.answerIndex) cls += " correct";
                      else if (oi === clozeChosen) cls += " wrong";
                    }
                    return `<button type="button" class="${cls} mem-c-opt" data-oi="${oi}" ${isAnswered ? "disabled" : ""}><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`;
                  })
                  .join("")}
              </div>
              <div id="mem-c-autopsy" style="margin-top:10px;">
                ${isAnswered ? renderOptionAutopsy(clozeQ, clozeChosen, { hideSrsSave: true, speakText: item.clozeQuestion.replace(/_______/g, item.options[clozeQ.answerIndex]) }) : ""}
              </div>
            </div>
          `
              : ""
          }

          <!-- Step 4: Feynman Self-Check + SM-2 Interval Buttons -->
          <div class="sm2-rating-bar">
            <div style="font-size:0.86rem; margin-bottom:8px;">
              <strong>🧠 Step 4 (SM-2 Scheduler):</strong> Can you use <em>"${escapeHtml(item.word)}"</em> naturally in one short sentence? Rate honest recall speed:
            </div>
            <div class="row-wrap">
              <button type="button" class="btn-danger btn-sm mem-rate" data-q="1">🔁 Again (Forgot • Now)</button>
              <button type="button" class="btn-secondary btn-sm mem-rate" data-q="2">😓 Hard (+1–2 Days)</button>
              <button type="button" class="btn-success btn-sm mem-rate" data-q="3">✅ Good (+${srsState?.reps >= 1 ? Math.max(4, Math.round((srsState.intervalDays || 1) * (srsState.ease || 2.5))) : 1} Day)</button>
              <button type="button" class="btn-primary btn-sm mem-rate" data-q="4">⚡ Easy (+${srsState?.reps >= 1 ? 8 : 4} Days+)</button>
            </div>
          </div>
        `
        }
      </div>
    `;

    body.querySelectorAll(".mem-qf").forEach((b) =>
      b.addEventListener("click", () => {
        queueFilter = b.dataset.qf;
        curCardIdx = 0;
        stepReveal = false;
        clozeChosen = null;
        render();
      })
    );
    body.querySelector("#mem-speak-word")?.addEventListener("click", () => speakWord(`${item.word}. ${item.meaning || ""}`));
    body.querySelector("#mem-speak-sent")?.addEventListener("click", () => speakWord(item.clozeQuestion?.replace(/_______/g, item.word) || item.word));
    body.querySelector("#mem-reveal-hook")?.addEventListener("click", () => {
      stepReveal = true;
      render();
    });
    body.querySelector("#mem-prev-card")?.addEventListener("click", () => {
      curCardIdx = (curCardIdx - 1 + queue.length) % queue.length;
      stepReveal = false;
      clozeChosen = null;
      render();
    });
    body.querySelector("#mem-next-card")?.addEventListener("click", () => {
      curCardIdx = (curCardIdx + 1) % queue.length;
      stepReveal = false;
      clozeChosen = null;
      render();
    });
    body.querySelectorAll(".mem-c-opt").forEach((b) =>
      b.addEventListener("click", () => {
        clozeChosen = Number(b.dataset.oi);
        render();
      })
    );
    if (stepReveal && isAnswered) {
      bindOptionAutopsyHandlers(body.querySelector("#mem-c-autopsy"), clozeQ, { chosenIndex: clozeChosen });
    }
    body.querySelectorAll(".mem-rate").forEach((b) =>
      b.addEventListener("click", () => {
        const qVal = Number(b.dataset.q);
        const updated = applySm2Rating(item.id, qVal, {
          kind: "vocab",
          title: item.word,
          subtitle: item.root,
          prompt: item.clozeQuestion || item.meaning,
          options: item.options || [],
          answerIndex: item.answerIndex ?? 0,
          explanation: item.explanation || item.meaning,
          optionBreakdown: item.optionBreakdown || null,
          vividHook: item.vividHook || "",
        });
        if (qVal >= 3) burstCelebration();
        showToast(`${item.word} → Next review ${updated.intervalDays === 0 ? "staying in today's session" : `scheduled in +${updated.intervalDays} day(s) (${updated.dueDate})`}!`);
        stepReveal = false;
        clozeChosen = null;
        if (queueFilter !== "due" || qVal === 1) {
          curCardIdx = (curCardIdx + 1) % Math.max(1, queue.length);
        } else {
          curCardIdx = Math.min(curCardIdx, Math.max(0, queue.length - 2));
        }
        render();
      })
    );
  }

  function renderConfusionArena(body) {
    const item = CONFUSION_PAIR_DRILLS[confIdx % CONFUSION_PAIR_DRILLS.length];
    const done = confChosen !== null;

    body.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div class="row-wrap" style="justify-content:space-between; margin-bottom:8px;">
          <div>
            <span class="badge amber">CONTRASTIVE DISCRIMINATION • RULE OF TWINS</span>
            <h3 style="margin:6px 0 2px;">Confusable Word Battles (Know WHEN Each Twin Wins!)</h3>
          </div>
          <span class="muted" style="font-size:0.86rem;">Battle ${confIdx + 1} / ${CONFUSION_PAIR_DRILLS.length}</span>
        </div>
        <div class="row-wrap" style="gap:6px;">
          ${CONFUSION_PAIR_DRILLS.map(
            (c, i) => `<button type="button" class="btn-sm ${i === confIdx ? "btn-primary" : "btn-secondary"} conf-pick" data-ci="${i}">${i + 1}. ${escapeHtml(c.pairTitle.split(" vs ")[0] + " / " + (c.pairTitle.split(" vs ")[1] || ""))}</button>`
          ).join("")}
        </div>
      </div>

      <div class="card stack-md">
        <div class="row-wrap" style="justify-content:space-between;">
          <span class="badge green">${escapeHtml(item.pairTitle)}</span>
          <button type="button" class="btn-secondary btn-sm" id="conf-hear">🔊 Hear Question</button>
        </div>
        <div class="callout" style="margin:0;">
          <strong>⚖ Razor Rule Before Answering:</strong> ${formatRichText(item.ruleSummary)}
        </div>
        <p style="font-size:1.05rem; font-weight:600; margin:2px 0;">${escapeHtml(item.question)}</p>
        <div>
          ${item.options
            .map((opt, oi) => {
              let cls = "quiz-option";
              if (done) {
                if (oi === item.answerIndex) cls += " correct";
                else if (oi === confChosen) cls += " wrong";
              }
              return `<button type="button" class="${cls} conf-opt" data-oi="${oi}" ${done ? "disabled" : ""}><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`;
            })
            .join("")}
        </div>
        <div id="conf-autopsy">
          ${done ? renderOptionAutopsy(item, confChosen, { speakText: item.question.replace(/_______/g, item.options[item.answerIndex]) }) : ""}
        </div>
        <div class="row-wrap" style="justify-content:space-between;">
          <button type="button" class="btn-secondary btn-sm" id="conf-prev">← Prev Battle</button>
          <button type="button" class="btn-primary" id="conf-next">Next Confusion Battle →</button>
        </div>
      </div>
    `;

    body.querySelectorAll(".conf-pick").forEach((b) =>
      b.addEventListener("click", () => {
        confIdx = Number(b.dataset.ci);
        confChosen = null;
        render();
      })
    );
    body.querySelector("#conf-hear")?.addEventListener("click", () => speakWord(item.question));
    body.querySelectorAll(".conf-opt").forEach((b) =>
      b.addEventListener("click", () => {
        confChosen = Number(b.dataset.oi);
        if (confChosen === item.answerIndex) burstCelebration();
        render();
      })
    );
    if (done) {
      bindOptionAutopsyHandlers(body.querySelector("#conf-autopsy"), item, { chosenIndex: confChosen, source: `Confusion Battle • ${item.pairTitle}` });
    }
    body.querySelector("#conf-prev")?.addEventListener("click", () => {
      confIdx = (confIdx - 1 + CONFUSION_PAIR_DRILLS.length) % CONFUSION_PAIR_DRILLS.length;
      confChosen = null;
      render();
    });
    body.querySelector("#conf-next")?.addEventListener("click", () => {
      confIdx = (confIdx + 1) % CONFUSION_PAIR_DRILLS.length;
      confChosen = null;
      render();
    });
  }

  function renderPsychologyPlaybook(body) {
    body.innerHTML = `
      <div class="card" style="margin-bottom:18px;">
        <div class="row-wrap" style="justify-content:space-between; align-items:flex-start;">
          <div style="flex:1; min-width:260px;">
            <span class="badge green">LIVE MEMORY SCIENCE SIMULATOR</span>
            <h3 style="margin:6px 0;">Why Passive Studying Fades vs SM-2 Spaced Recall</h3>
            <p class="muted" style="font-size:0.9rem;">
              Without spaced retrievals and explicit wrong-option contrasts, Ebbinghaus's curve erases <strong>~70% within 48 hours</strong>. Click different review frequencies to see how timely 5-minute reviews lock concepts into long-term memory:
            </p>
            <div class="row-wrap" style="margin-top:8px;">
              ${[1, 2, 3, 4]
                .map((n) => `<button type="button" class="btn-sm ${curveRevs === n ? "btn-primary" : "btn-secondary"} crv-btn" data-n="${n}">${n === 1 ? "Only 1 Review" : `${n} Spaced Reviews`}</button>`)
                .join("")}
            </div>
          </div>
          <div style="flex:1.1; min-width:280px;">
            ${buildForgettingCurveSvg(curveRevs)}
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom:18px;">
        <span class="badge">COMPETITIVE APP AUDIT</span>
        <h3 style="margin:6px 0 12px;">What Top Learning Apps Do Best — And What We Upgraded Here</h3>
        <div style="overflow-x:auto;">
          <table class="data-table">
            <thead>
              <tr>
                <th>Benchmark App</th>
                <th>Psychological Superpower</th>
                <th>What Was Missing Earlier</th>
                <th>Now Built Inside ZeroToOffer</th>
              </tr>
            </thead>
            <tbody>
              ${EDTECH_APP_AUDIT.map(
                (r) => `
                <tr>
                  <td><strong>${escapeHtml(r.app)}</strong></td>
                  <td>${formatRichText(r.superpower)}</td>
                  <td class="muted">${formatRichText(r.whatOurAppLacked)}</td>
                  <td style="color:var(--green); font-weight:600;">${formatRichText(r.ourUpgrade)}</td>
                </tr>
              `
              ).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid-2">
        ${PSYCHOLOGY_STUDY_RULES.map(
          (rule) => `
          <div class="card stack-sm">
            <span class="badge">${escapeHtml(rule.badge)}</span>
            <h3 style="margin:4px 0;">${escapeHtml(rule.law)}</h3>
            <div style="font-size:0.88rem;"><strong>Science:</strong> ${escapeHtml(rule.science)}</div>
            <div class="callout warn" style="margin:0; font-size:0.84rem;"><strong>Why Cramming Fails:</strong> ${escapeHtml(rule.whyPassiveFails)}</div>
            <div class="callout good" style="margin:0; font-size:0.84rem;"><strong>Built-In Tool Here:</strong> ${formatRichText(rule.howOurAppAppliesIt)}</div>
            <div class="muted" style="font-size:0.8rem;"><strong>Daily Action:</strong> ${escapeHtml(rule.practiceTip)}</div>
          </div>
        `
        ).join("")}
      </div>
    `;

    body.querySelectorAll(".crv-btn").forEach((b) =>
      b.addEventListener("click", () => {
        curveRevs = Number(b.dataset.n);
        render();
      })
    );
  }

  function renderWordLibrary(body, allVocab, deck) {
    const qLower = libSearch.trim().toLowerCase();
    const filtered = allVocab.filter((v) => {
      const s = deck[v.id];
      const status = !s ? "new" : s.intervalDays >= 4 ? "mastered" : "learning";
      if (libStatus !== "all" && status !== libStatus) return false;
      if (!qLower) return true;
      return `${v.word} ${v.meaning} ${v.root} ${v.vividHook}`.toLowerCase().includes(qLower);
    });

    body.innerHTML = `
      <div class="card stack-sm" style="margin-bottom:18px;">
        <div class="row-wrap" style="justify-content:space-between;">
          <h3 style="margin:0;">Add Any Tricky Word You Encountered Today</h3>
          <span class="muted" style="font-size:0.82rem;">Saves locally + queues immediately into SM-2 Today!</span>
        </div>
        <div class="grid-2">
          <input type="text" id="cust-w" placeholder="Word (e.g., Ubiquitous)" />
          <input type="text" id="cust-m" placeholder="Simple Meaning (e.g., Found everywhere)" />
          <input type="text" id="cust-h" placeholder="Visual Mnemonic / Funny Hook (why it sticks)" />
          <input type="text" id="cust-e" placeholder="Example sentence using it" />
        </div>
        <div class="row-wrap">
          <button type="button" class="btn-primary btn-sm" id="cust-save-btn">+ Save Word Into SM-2 Deck</button>
          <button type="button" class="btn-secondary btn-sm" id="mem-go-english">Open Learn English With Examples →</button>
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="row-wrap" style="justify-content:space-between;">
          <input type="text" id="lib-search" value="${escapeHtml(libSearch)}" placeholder="Search words, roots, or visual hooks..." style="max-width:340px;" />
          <div class="row-wrap">
            ${["all", "new", "learning", "mastered"]
              .map((st) => `<button type="button" class="btn-sm ${libStatus === st ? "btn-primary" : "btn-secondary"} lib-st-btn" data-st="${st}">${st.toUpperCase()}</button>`)
              .join("")}
          </div>
        </div>
      </div>

      <div class="grid-2">
        ${filtered
          .map((v) => {
            const s = deck[v.id];
            const status = !s ? "NEW" : s.intervalDays >= 4 ? `MASTERED (${s.intervalDays}d)` : `LEARNING (${s.intervalDays || 0}d)`;
            const badgeCls = !s ? "" : s.intervalDays >= 4 ? "green" : "amber";
            return `
            <div class="card stack-sm">
              <div class="row-wrap" style="justify-content:space-between;">
                <strong style="font-size:1.12rem;">${escapeHtml(v.word)}</strong>
                <span class="badge ${badgeCls}">${escapeHtml(status)}</span>
              </div>
              <div class="muted" style="font-size:0.8rem;">${escapeHtml(v.pos || "word")} • Root: ${escapeHtml(v.root || "custom")} ${v.pronunciation ? `• /${escapeHtml(v.pronunciation)}/` : ""}</div>
              <div style="font-size:0.9rem;">${escapeHtml(v.meaning)}</div>
              <div class="callout" style="margin:0; font-size:0.82rem;"><strong>🎨 Hook:</strong> ${formatRichText(v.vividHook || "")}</div>
              <div class="row-wrap" style="justify-content:space-between;">
                <button type="button" class="btn-secondary btn-sm lib-hear" data-w="${escapeHtml(v.word)}. ${escapeHtml(v.meaning)}">🔊 Hear</button>
                <button type="button" class="btn-primary btn-sm lib-drill" data-id="${escapeHtml(v.id)}">Drill Now →</button>
              </div>
            </div>
          `;
          })
          .join("")}
      </div>
    `;

    body.querySelector("#mem-go-english")?.addEventListener("click", () => switchTab("verbal"));
    body.querySelector("#cust-save-btn")?.addEventListener("click", () => {
      const word = body.querySelector("#cust-w").value.trim();
      const meaning = body.querySelector("#cust-m").value.trim();
      const vividHook = body.querySelector("#cust-h").value.trim() || `Visualize ${word} clearly in a placement interview.`;
      const example = body.querySelector("#cust-e").value.trim() || `We used ${word} accurately in our team review.`;
      if (!word || !meaning) {
        showToast("Enter at least a word and simple meaning!", { skipWinCount: true });
        return;
      }
      const id = `vc_${Date.now()}`;
      APP_STATE.progress.customVocabCards = [
        { id, word, pos: "custom", root: "personal card", meaning, vividHook, example, tone: "Custom" },
        ...(APP_STATE.progress.customVocabCards || []),
      ];
      applySm2Rating(id, 1, { kind: "vocab", title: word, vividHook, explanation: meaning });
      saveProgress();
      showToast(`"${word}" added & queued for review today!`);
      render();
    });

    body.querySelector("#lib-search")?.addEventListener("input", (e) => {
      libSearch = e.target.value;
      render();
    });
    body.querySelectorAll(".lib-st-btn").forEach((b) =>
      b.addEventListener("click", () => {
        libStatus = b.dataset.st;
        render();
      })
    );
    body.querySelectorAll(".lib-hear").forEach((b) =>
      b.addEventListener("click", () => speakWord(b.dataset.w))
    );
    body.querySelectorAll(".lib-drill").forEach((b) =>
      b.addEventListener("click", () => {
        const targetId = b.dataset.id;
        queueFilter = "vocab";
        const all = getAllVocabularyItems();
        const foundIdx = all.findIndex((x) => x.id === targetId);
        subtab = "srs";
        curCardIdx = foundIdx >= 0 ? foundIdx : 0;
        stepReveal = false;
        clozeChosen = null;
        render();
      })
    );
  }

  render();
}
