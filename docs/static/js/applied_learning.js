import { PREREQ_NODE_MAP, PREREQ_NODES } from "../data/prerequisite_graph.js?v=1798628360";
import { UNIVERSAL_DEEP_TOPICS } from "../data/universal_topics.js?v=1798628360";
import { CONFUSION_PAIR_DRILLS, VOCAB_MASTERY_DECK } from "../data/vocab_mastery_system.js?v=1798628360";
import { APP_STATE, burstCelebration, escapeHtml, formatRichText, saveProgress, showToast, switchTab, toggleLessonDone } from "./app.js?v=1798628360";
import {
  applySm2Rating,
  bindOptionAutopsyHandlers,
  ensureSrsDeck,
  getDueSrsStats,
  recordWrongAttemptToSRS,
  renderOptionAutopsy,
  todayIsoDate,
} from "./option_autopsy_ui.js?v=1798628360";
import {
  bindPrereqHandlers,
  ensurePrereqState,
  isPrereqMastered,
  markPrereqMastered,
  renderTopicPrereqGateHTML,
} from "./prerequisite_engine.js?v=1798628360";

function speakClean(text) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    showToast("Audio unavailable in this browser.", { skipWinCount: true });
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text || "").replace(/_______/g, "blank"));
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  } catch {
    // ignore
  }
}

export function renderConfidenceBarHtml(uid) {
  return `
    <div class="row-wrap conf-bar" data-conf-uid="${escapeHtml(uid)}" style="gap:6px; margin:8px 0 4px; font-size:0.78rem;">
      <span class="muted" style="font-weight:600;">Confidence before answering:</span>
      <button type="button" class="btn-secondary btn-sm conf-pick" data-conf-uid="${escapeHtml(uid)}" data-conf="sure" style="padding:3px 9px; font-size:0.74rem;">I'm Sure</button>
      <button type="button" class="btn-secondary btn-sm conf-pick" data-conf-uid="${escapeHtml(uid)}" data-conf="guess" style="padding:3px 9px; font-size:0.74rem;">Guessing</button>
    </div>
  `;
}

export function bindConfidenceBar(container, uid, onSelect) {
  let chosen = "";
  container.querySelectorAll(`.conf-pick[data-conf-uid="${uid}"]`).forEach((btn) => {
    btn.addEventListener("click", () => {
      chosen = btn.dataset.conf || "";
      container.querySelectorAll(`.conf-pick[data-conf-uid="${uid}"]`).forEach((b) => {
        b.classList.remove("btn-primary");
        b.classList.add("btn-secondary");
      });
      btn.classList.remove("btn-secondary");
      btn.classList.add("btn-primary");
      if (typeof onSelect === "function") onSelect(chosen);
    });
  });
  return () => chosen;
}

export function formatPriorityMissBanner(confidenceLevel) {
  if (confidenceLevel === "sure") {
    return `<div class="callout bad" style="margin-bottom:8px; font-size:0.84rem;"><strong>🔥 High-Priority Trap Caught:</strong> You marked <em>I'm Sure</em> and missed it — queued first in <strong>Today's Review</strong> so it won't trick you in the real exam.</div>`;
  }
  return "";
}

// ---------- Embedded Active Spaced Review Queue (Pure Action, Zero Theory Lectures) ----------
export function mountDueReviewQueue(container, opts = {}) {
  let mode = opts.defaultFilter || "due"; // "due" | "mistakes" | "vocab" | "confusion"
  let cardIdx = 0;
  let revealHook = false;
  let pickedIdx = null;
  let pairIdx = 0;
  let pairPicked = null;

  function getVocabPool() {
    const custom = (APP_STATE.progress.customVocabCards || []).map((c) => ({ ...c, isCustom: true }));
    return [...custom, ...VOCAB_MASTERY_DECK];
  }

  function buildQueue(filter) {
    const deck = ensureSrsDeck();
    const today = todayIsoDate();
    const vocabPool = getVocabPool();
    const dueMistakes = Object.values(deck)
      .filter((c) => c.kind !== "vocab" && (!c.dueDate || c.dueDate <= today))
      .sort((a, b) => (b.wrongCount || 0) - (a.wrongCount || 0));
    const dueVocabStarted = Object.values(deck)
      .filter((c) => c.kind === "vocab" && (!c.dueDate || c.dueDate <= today))
      .map((c) => vocabPool.find((v) => v.id === c.id) || c)
      .filter((x) => x && x.options);
    const unstartedVocab = vocabPool.filter((v) => !deck[v.id]).slice(0, 6);

    if (filter === "mistakes") return dueMistakes.map((m) => ({ type: "mistake", data: m }));
    if (filter === "vocab") {
      return [...dueVocabStarted, ...unstartedVocab].map((v) => ({ type: "vocab", data: v }));
    }
    // "due": prioritize past quiz mistakes first, then due/new vocab words!
    return [
      ...dueMistakes.map((m) => ({ type: "mistake", data: m })),
      ...dueVocabStarted.map((v) => ({ type: "vocab", data: v })),
      ...unstartedVocab.slice(0, 5).map((v) => ({ type: "vocab", data: v })),
    ];
  }

  function render() {
    const vocabPool = getVocabPool();
    const stats = getDueSrsStats(vocabPool.length);
    const queue = buildQueue(mode === "confusion" ? "due" : mode);
    if (cardIdx >= queue.length) cardIdx = 0;

    let bodyHtml = "";

    if (mode === "confusion") {
      const drill = CONFUSION_PAIR_DRILLS[pairIdx % CONFUSION_PAIR_DRILLS.length];
      const answered = pairPicked !== null;
      bodyHtml = `
        <div class="card stack-sm">
          <div class="row-wrap" style="justify-content:space-between;">
            <span class="badge amber">CONFUSABLE PAIR ${pairIdx + 1} / ${CONFUSION_PAIR_DRILLS.length}</span>
            <span class="badge">${escapeHtml(drill.pair || drill.topic || "Near Synonyms")}</span>
          </div>
          <pre class="code-block" style="font-family:var(--font-sans); font-size:0.98rem; white-space:pre-wrap; background:var(--bg-soft); margin:0;">${escapeHtml(drill.question)}</pre>
          <div class="stack-sm">
            ${drill.options
              .map((opt, oi) => {
                const cls = answered ? (oi === drill.answerIndex ? " correct" : oi === pairPicked ? " wrong" : "") : "";
                return `<button type="button" class="quiz-option ar-pair-opt${cls}" data-oi="${oi}" ${answered ? "disabled" : ""}><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`;
              })
              .join("")}
          </div>
          ${answered ? `<div id="ar-pair-autopsy">${renderOptionAutopsy(drill, pairPicked, { source: "Confusable Pairs" })}</div>` : ""}
          <div class="row-wrap" style="justify-content:flex-end;">
            <button type="button" class="btn-primary btn-sm" id="ar-pair-next">Next Confusable Pair →</button>
          </div>
        </div>
      `;
    } else if (!queue.length) {
      bodyHtml = `
        <div class="card stack-sm">
          <span class="badge green">ALL CAUGHT UP TODAY</span>
          <h3 style="margin:4px 0 0;">Zero ${mode === "mistakes" ? "Past Quiz Mistakes" : "Due Cards"} Left Right Now!</h3>
          <p class="muted" style="margin:0; font-size:0.86rem;">Whenever you miss a question anywhere across Aptitude, Reasoning, Verbal, Capgemini, GATE, or the 105-paper Vault, it automatically lands right here for spaced recall.</p>
          <div class="row-wrap">
            <button type="button" class="btn-primary btn-sm" id="ar-go-vocab">Practice More Vocab Cards</button>
            <button type="button" class="btn-secondary btn-sm" id="ar-go-pairs">Drill Confusable Word Pairs →</button>
          </div>
        </div>
      `;
    } else {
      const entry = queue[cardIdx];
      const item = entry.data;
      const isVocab = entry.type === "vocab";
      const answered = pickedIdx !== null;

      if (isVocab) {
        bodyHtml = `
          <div class="card stack-sm">
            <div class="row-wrap" style="justify-content:space-between;">
              <div class="row-wrap">
                <span class="badge">VOCAB RECALL • ${cardIdx + 1} / ${queue.length}</span>
                ${item.root ? `<span class="badge amber">Root: ${escapeHtml(item.root)}</span>` : ""}
              </div>
              <button type="button" class="btn-secondary btn-sm ar-speak" data-txt="${escapeHtml(item.word || item.title)}">🔊 Pronounce</button>
            </div>
            <h3 style="margin:4px 0 0; font-size:1.35rem;">${escapeHtml(item.word || item.title)}</h3>
            <p class="muted" style="margin:0; font-size:0.84rem;">Try recalling the meaning BEFORE clicking reveal — testing yourself strengthens memory far more than rereading.</p>
            ${
              !revealHook
                ? `<div><button type="button" class="btn-primary btn-sm" id="ar-reveal-hook">👁 Show Memory Hook &amp; Test Sentence</button></div>`
                : `
              <div class="callout good" style="margin:0; font-size:0.88rem;">
                <strong>Meaning:</strong> ${escapeHtml(item.meaning || item.subtitle || "")}
                ${item.vividHook ? `<div style="margin-top:4px;"><strong>Visual Cue:</strong> ${escapeHtml(item.vividHook)}</div>` : ""}
              </div>
              <div style="font-size:0.93rem; padding:10px 12px; border-radius:9px; background:var(--bg-soft); border:1px solid var(--border);">${escapeHtml(item.question || item.prompt || "")}</div>
              <div class="stack-sm">
                ${(item.options || [])
                  .map((opt, oi) => {
                    const cls = answered ? (oi === item.answerIndex ? " correct" : oi === pickedIdx ? " wrong" : "") : "";
                    return `<button type="button" class="quiz-option ar-opt${cls}" data-oi="${oi}" ${answered ? "disabled" : ""}><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`;
                  })
                  .join("")}
              </div>
              ${answered ? `<div id="ar-card-autopsy">${renderOptionAutopsy(item, pickedIdx, { source: "Vocab Review" })}</div>` : ""}
              ${answered ? renderRatingButtonsHtml() : ""}
            `
            }
          </div>
        `;
      } else {
        bodyHtml = `
          <div class="card stack-sm">
            <div class="row-wrap" style="justify-content:space-between;">
              <div class="row-wrap">
                <span class="badge red">PAST MISTAKE • ${cardIdx + 1} / ${queue.length}</span>
                <span class="badge">${escapeHtml(item.subtitle || "Auto-Queued")}</span>
              </div>
              <span class="muted" style="font-size:0.8rem;">Missed ${item.wrongCount || 1}×</span>
            </div>
            <pre class="code-block" style="font-family:var(--font-sans); font-size:0.96rem; white-space:pre-wrap; background:var(--bg-soft); margin:0;">${escapeHtml(item.prompt || item.question || "")}</pre>
            <div class="stack-sm">
              ${(item.options || [])
                .map((opt, oi) => {
                  const cls = answered ? (oi === item.answerIndex ? " correct" : oi === pickedIdx ? " wrong" : "") : "";
                  return `<button type="button" class="quiz-option ar-opt${cls}" data-oi="${oi}" ${answered ? "disabled" : ""}><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`;
                })
                .join("")}
            </div>
            ${answered ? `<div id="ar-card-autopsy">${renderOptionAutopsy({ ...item, question: item.prompt || item.question }, pickedIdx, { source: item.subtitle || "Mistake Recovery" })}</div>` : ""}
            ${answered ? renderRatingButtonsHtml() : ""}
          </div>
        `;
      }
    }

    container.innerHTML = `
      <div class="stack-md">
        <div class="card" style="padding:14px;">
          <div class="row-wrap" style="justify-content:space-between; margin-bottom:10px;">
            <div>
              <strong>${escapeHtml(opts.heading || "Today's Active Review Queue")}</strong>
              <span class="muted" style="font-size:0.82rem; margin-left:6px;">${stats.dueTotal} due • ${stats.dueMistakesCount} missed Qs • ${stats.masteredSrs} mastered</span>
            </div>
            <div class="row-wrap" style="gap:6px;">
              <button type="button" class="btn-sm ${mode === "due" ? "btn-primary" : "btn-secondary"} ar-filter" data-f="due">Due Now (${stats.dueTotal})</button>
              <button type="button" class="btn-sm ${mode === "mistakes" ? "btn-primary" : "btn-secondary"} ar-filter" data-f="mistakes">Missed Qs (${stats.dueMistakesCount})</button>
              <button type="button" class="btn-sm ${mode === "vocab" ? "btn-primary" : "btn-secondary"} ar-filter" data-f="vocab">Vocab (${vocabPool.length})</button>
              <button type="button" class="btn-sm ${mode === "confusion" ? "btn-primary" : "btn-secondary"} ar-filter" data-f="confusion">Confusable Pairs (${CONFUSION_PAIR_DRILLS.length})</button>
            </div>
          </div>
        </div>
        ${bodyHtml}
      </div>
    `;

    container.querySelectorAll(".ar-filter").forEach((b) => {
      b.addEventListener("click", () => {
        mode = b.dataset.f;
        cardIdx = 0;
        revealHook = false;
        pickedIdx = null;
        pairPicked = null;
        render();
      });
    });
    container.querySelector("#ar-go-vocab")?.addEventListener("click", () => {
      mode = "vocab";
      cardIdx = 0;
      revealHook = false;
      pickedIdx = null;
      render();
    });
    container.querySelector("#ar-go-pairs")?.addEventListener("click", () => {
      mode = "confusion";
      pairPicked = null;
      render();
    });
    container.querySelectorAll(".ar-speak").forEach((b) => {
      b.addEventListener("click", () => speakClean(b.dataset.txt));
    });
    container.querySelector("#ar-reveal-hook")?.addEventListener("click", () => {
      revealHook = true;
      render();
    });
    container.querySelectorAll(".ar-pair-opt").forEach((b) => {
      b.addEventListener("click", () => {
        if (pairPicked !== null) return;
        pairPicked = Number(b.dataset.oi);
        const drill = CONFUSION_PAIR_DRILLS[pairIdx % CONFUSION_PAIR_DRILLS.length];
        if (pairPicked === drill.answerIndex) {
          const r = b.getBoundingClientRect();
          burstCelebration(r.left + r.width / 2, Math.max(80, r.top));
        } else {
          recordWrongAttemptToSRS(drill, pairPicked, { source: "Confusable Pairs", kind: "mistake" });
        }
        render();
      });
    });
    container.querySelector("#ar-pair-next")?.addEventListener("click", () => {
      pairIdx = (pairIdx + 1) % CONFUSION_PAIR_DRILLS.length;
      pairPicked = null;
      render();
    });

    const curEntry = queue[cardIdx];
    if (curEntry) {
      const curItem = curEntry.data;
      if (pickedIdx !== null) {
        const slot = container.querySelector("#ar-card-autopsy");
        if (slot) bindOptionAutopsyHandlers(slot, { ...curItem, question: curItem.prompt || curItem.question }, { chosenIndex: pickedIdx, source: "Active Review" });
      }
      container.querySelectorAll(".ar-opt").forEach((b) => {
        b.addEventListener("click", () => {
          if (pickedIdx !== null) return;
          pickedIdx = Number(b.dataset.oi);
          if (pickedIdx === curItem.answerIndex) {
            const r = b.getBoundingClientRect();
            burstCelebration(r.left + r.width / 2, Math.max(80, r.top));
          }
          render();
        });
      });
      container.querySelectorAll(".ar-rate-btn").forEach((b) => {
        b.addEventListener("click", () => {
          const qVal = Number(b.dataset.q);
          const updated = applySm2Rating(curItem.id, qVal, {
            kind: curEntry.type === "vocab" ? "vocab" : "mistake",
            title: curItem.word || curItem.title || curItem.topic || "Review Item",
            subtitle: curItem.subtitle || curItem.meaning || "",
            prompt: curItem.prompt || curItem.question || "",
            options: curItem.options || [],
            answerIndex: Number(curItem.answerIndex ?? 0),
            explanation: curItem.explanation || "",
            optionBreakdown: curItem.optionBreakdown || null,
            vividHook: curItem.vividHook || "",
            root: curItem.root || "",
          });
          showToast(updated.intervalDays === 0 ? "Kept in today's queue for another try." : `Scheduled next review in +${updated.intervalDays} day(s)!`);
          revealHook = false;
          pickedIdx = null;
          cardIdx += 1;
          render();
        });
      });
    }
    if (mode === "confusion" && pairPicked !== null) {
      const slot = container.querySelector("#ar-pair-autopsy");
      const drill = CONFUSION_PAIR_DRILLS[pairIdx % CONFUSION_PAIR_DRILLS.length];
      if (slot) bindOptionAutopsyHandlers(slot, drill, { chosenIndex: pairPicked, source: "Confusable Pairs" });
    }
  }

  render();
}

function renderRatingButtonsHtml() {
  return `
    <div style="border-top:1px solid var(--border); padding-top:10px; margin-top:4px;">
      <div class="muted" style="font-size:0.78rem; margin-bottom:6px; font-weight:600;">How easily did you recall that? (Sets your next review date automatically)</div>
      <div class="row-wrap" style="gap:8px;">
        <button type="button" class="btn-secondary btn-sm ar-rate-btn" data-q="1" style="border-color:rgba(248,113,113,0.5);">Again (Now)</button>
        <button type="button" class="btn-secondary btn-sm ar-rate-btn" data-q="2" style="border-color:rgba(251,191,36,0.5);">Hard (+1d)</button>
        <button type="button" class="btn-primary btn-sm ar-rate-btn" data-q="3">Good (+1–4d)</button>
        <button type="button" class="btn-success btn-sm ar-rate-btn" data-q="4">Easy (+4–8d)</button>
      </div>
    </div>
  `;
}

// ---------- Embedded 4-Stage Guided Lessons (Real Subject Tabs Only, Zero Psychology Jargon) ----------
export function mountEmbeddedGuidedLessons(container, domains = [], heading = "Step-by-Step Guided Lessons") {
  ensurePrereqState();
  const domainSet = new Set(domains);
  const allTopics = [...(APP_STATE.progress.customUniversalTopics || []), ...UNIVERSAL_DEEP_TOPICS].filter((t) =>
    domainSet.size ? domainSet.has(t.domain) : t.domain !== "psychology"
  );
  if (!allTopics.length) {
    container.innerHTML = `<div class="card muted">No guided lessons match this domain yet.</div>`;
    return;
  }

  let selectedId = allTopics[0].id;
  let stage = 1; // 1: Big Picture | 2: Step Breakdown | 3: Worked -> Fill Missing Step | 4: Check & Teach Back
  let stepIdx = 0;
  let fadedPick = null;
  let quizPick = null;
  let teachBack = "";
  let showSample = false;

  function render() {
    const topic = allTopics.find((t) => t.id === selectedId) || allTopics[0];
    const gate = renderTopicPrereqGateHTML(topic, `emb_${topic.id}`, {
      domain: topic.domain,
      enforceGate: false,
    });

    container.innerHTML = `
      <div class="stack-md">
        <div class="card">
          <div class="row-wrap" style="justify-content:space-between; margin-bottom:10px;">
            <div>
              <span class="badge green">GUIDED 4-STEP MASTERY</span>
              <h3 style="margin:6px 0 2px;">${escapeHtml(heading)}</h3>
            </div>
            <span class="muted" style="font-size:0.82rem;">Big Picture → Steps → Guided Fill → Quick Check</span>
          </div>
          <div class="row-wrap" style="gap:6px;">
            ${allTopics
              .map(
                (t) => `<button type="button" class="btn-sm ${t.id === topic.id ? "btn-primary" : "btn-secondary"} el-topic-btn" data-tid="${escapeHtml(t.id)}">${escapeHtml(t.badge || t.title.slice(0, 26))}</button>`
              )
              .join("")}
          </div>
        </div>

        <div class="card stack-md">
          <div>
            <span class="badge amber">${escapeHtml(topic.difficulty || "Core")}</span>
            <h3 style="margin:6px 0 0;">${escapeHtml(topic.title)}</h3>
          </div>
          ${gate.html}
          <div class="subtabs">
            <button type="button" class="subtab ${stage === 1 ? "active" : ""} el-st" data-st="1">1. Big Picture</button>
            <button type="button" class="subtab ${stage === 2 ? "active" : ""} el-st" data-st="2">2. Step-by-Step</button>
            <button type="button" class="subtab ${stage === 3 ? "active" : ""} el-st" data-st="3">3. Worked → Fill Step</button>
            <button type="button" class="subtab ${stage === 4 ? "active" : ""} el-st" data-st="4">4. Check &amp; Explain</button>
          </div>
          ${renderLessonStage(topic)}
        </div>
      </div>
    `;

    bindPrereqHandlers(container, () => render());
    container.querySelectorAll(".el-topic-btn").forEach((b) => {
      b.addEventListener("click", () => {
        selectedId = b.dataset.tid;
        stage = 1;
        stepIdx = 0;
        fadedPick = null;
        quizPick = null;
        showSample = false;
        render();
      });
    });
    container.querySelectorAll(".el-st").forEach((b) => {
      b.addEventListener("click", () => {
        stage = Number(b.dataset.st);
        render();
      });
    });
    container.querySelectorAll(".el-step-btn").forEach((b) => {
      b.addEventListener("click", () => {
        stepIdx = Number(b.dataset.si);
        render();
      });
    });
    container.querySelectorAll(".el-faded-opt").forEach((b) => {
      b.addEventListener("click", () => {
        if (fadedPick !== null) return;
        fadedPick = Number(b.dataset.oi);
        if (fadedPick !== topic.fadedExample.answerIndex) {
          recordWrongAttemptToSRS({ ...topic.fadedExample, question: topic.fadedExample.promptForMissingStep, id: `${topic.id}_fe` }, fadedPick, { source: topic.title, kind: "mistake" });
        }
        render();
      });
    });
    container.querySelectorAll(".el-quiz-opt").forEach((b) => {
      b.addEventListener("click", () => {
        if (quizPick !== null) return;
        quizPick = Number(b.dataset.oi);
        if (quizPick === topic.masteryQuiz.answerIndex) {
          const r = b.getBoundingClientRect();
          burstCelebration(r.left + r.width / 2, Math.max(80, r.top));
        } else {
          recordWrongAttemptToSRS({ ...topic.masteryQuiz, id: `${topic.id}_mq` }, quizPick, { source: topic.title, kind: "mistake" });
        }
        render();
      });
    });
    container.querySelector("#el-teach-in")?.addEventListener("input", (e) => {
      teachBack = e.target.value;
    });
    container.querySelector("#el-sample-btn")?.addEventListener("click", () => {
      showSample = !showSample;
      render();
    });
    container.querySelector("#el-done-btn")?.addEventListener("click", () => {
      toggleLessonDone(`lesson_${topic.id}`);
      showToast("Marked complete & saved to your progress!");
      render();
    });

    if (stage === 3 && fadedPick !== null) {
      const slot = container.querySelector("#el-faded-autopsy");
      if (slot) bindOptionAutopsyHandlers(slot, topic.fadedExample, { chosenIndex: fadedPick, source: topic.title });
    }
    if (stage === 4 && quizPick !== null) {
      const slot = container.querySelector("#el-quiz-autopsy");
      if (slot) bindOptionAutopsyHandlers(slot, topic.masteryQuiz, { chosenIndex: quizPick, source: topic.title });
    }
  }

  function renderLessonStage(topic) {
    if (stage === 1) {
      return `
        <div class="stack-sm">
          <div class="callout good" style="margin:0;"><strong>Everyday Analogy:</strong> ${formatRichText(topic.advanceOrganizer.everydayAnalogy)}</div>
          <p style="margin:0; font-size:0.9rem;">${formatRichText(topic.advanceOrganizer.bridgeToExam)}</p>
          <div class="row-wrap">${(topic.advanceOrganizer.bigPictureMap || []).map((m) => `<span class="badge">${escapeHtml(m)}</span>`).join("")}</div>
          <div><button type="button" class="btn-primary btn-sm el-st" data-st="2">Start Step-by-Step →</button></div>
        </div>
      `;
    }
    if (stage === 2) {
      const step = topic.deepSteps[stepIdx] || topic.deepSteps[0];
      return `
        <div class="stack-sm">
          <div class="row-wrap">${topic.deepSteps.map((s, i) => `<button type="button" class="btn-sm ${i === stepIdx ? "btn-primary" : "btn-secondary"} el-step-btn" data-si="${i}">Step ${i + 1}</button>`).join("")}</div>
          <div style="padding:12px; border:1px solid var(--border); border-radius:10px; background:var(--bg-soft);">
            <strong>${escapeHtml(step.stepTitle)}</strong>
            <div style="margin-top:4px; color:var(--accent); font-size:0.88rem; font-weight:600;">${formatRichText(step.coreIdea)}</div>
            <p style="margin:8px 0; font-size:0.9rem; line-height:1.6;">${formatRichText(step.detailParagraph)}</p>
            <div class="callout warn" style="margin:0; font-size:0.83rem;"><strong>Common Trap:</strong> ${formatRichText(step.watchOutTrap)}</div>
          </div>
          <div class="row-wrap" style="justify-content:flex-end;">
            ${stepIdx + 1 < topic.deepSteps.length ? `<button type="button" class="btn-primary btn-sm el-step-btn" data-si="${stepIdx + 1}">Next Step →</button>` : `<button type="button" class="btn-primary btn-sm el-st" data-st="3">Go to Worked Example →</button>`}
          </div>
        </div>
      `;
    }
    if (stage === 3) {
      const fe = topic.fadedExample;
      const done = fadedPick !== null;
      return `
        <div class="stack-sm">
          <div class="callout" style="margin:0;">
            <strong>Full Worked Example:</strong> ${formatRichText(topic.workedExample.problem)}
            <ol style="margin:6px 0 0; padding-left:20px; font-size:0.88rem;">
              ${topic.workedExample.steps.map((s) => `<li style="margin-bottom:4px;">${formatRichText(s)}</li>`).join("")}
            </ol>
          </div>
          <div style="padding:12px; border:1px solid var(--border); border-radius:10px; background:var(--bg-soft);">
            <strong>Now Your Turn — Fill The Missing Step:</strong>
            <div style="margin:6px 0; font-size:0.9rem;">${formatRichText(fe.problem)}</div>
            <ul style="margin:0 0 8px; padding-left:20px; font-size:0.86rem;">
              ${fe.givenSteps.map((g) => `<li>${formatRichText(g)}</li>`).join("")}
            </ul>
            <div style="font-weight:600; margin-bottom:6px;">${formatRichText(fe.promptForMissingStep)}</div>
            <div class="stack-sm">
              ${fe.options
                .map((opt, oi) => {
                  const cls = done ? (oi === fe.answerIndex ? " correct" : oi === fadedPick ? " wrong" : "") : "";
                  return `<button type="button" class="quiz-option el-faded-opt${cls}" data-oi="${oi}" ${done ? "disabled" : ""}><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`;
                })
                .join("")}
            </div>
            ${done ? `<div id="el-faded-autopsy" style="margin-top:8px;">${renderOptionAutopsy(fe, fadedPick, { source: topic.title })}</div>` : ""}
          </div>
          <div class="row-wrap" style="justify-content:flex-end;">
            <button type="button" class="btn-primary btn-sm el-st" data-st="4">Final Check →</button>
          </div>
        </div>
      `;
    }
    const mq = topic.masteryQuiz;
    const done = quizPick !== null;
    return `
      <div class="stack-sm">
        <div style="font-weight:600; font-size:0.95rem;">${formatRichText(mq.question)}</div>
        <div class="stack-sm">
          ${mq.options
            .map((opt, oi) => {
              const cls = done ? (oi === mq.answerIndex ? " correct" : oi === quizPick ? " wrong" : "") : "";
              return `<button type="button" class="quiz-option el-quiz-opt${cls}" data-oi="${oi}" ${done ? "disabled" : ""}><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`;
            })
            .join("")}
        </div>
        ${done ? `<div id="el-quiz-autopsy">${renderOptionAutopsy(mq, quizPick, { source: topic.title })}</div>` : ""}
        <div style="border-top:1px solid var(--border); padding-top:10px;">
          <strong style="font-size:0.88rem;">Quick Self-Check (Explain in 1 Plain Sentence):</strong>
          <div class="muted" style="font-size:0.82rem; margin:2px 0 6px;">${escapeHtml(topic.feynmanPrompt)}</div>
          <textarea id="el-teach-in" style="min-height:64px;" placeholder="Explain it simply in your own words...">${escapeHtml(teachBack)}</textarea>
          <div class="row-wrap" style="margin-top:8px;">
            <button type="button" class="btn-secondary btn-sm" id="el-sample-btn">${showSample ? "Hide Sample" : "Compare With Crisp 1-Line Answer"}</button>
            <button type="button" class="btn-primary btn-sm" id="el-done-btn">✓ Mark Lesson Complete</button>
          </div>
          ${showSample ? `<div class="callout good" style="margin-top:8px; font-size:0.85rem;">${formatRichText(topic.feynmanSample)}</div>` : ""}
        </div>
      </div>
    `;
  }

  render();
}

// ---------- Compact Inline Foundation Check Card (Dashboard / Daily Practice) ----------
export function mountFoundationQuickCard(container) {
  let openCheck = false;
  let picked = null;

  function render() {
    ensurePrereqState();
    const subjectNodes = PREREQ_NODES.filter((n) => n.domain !== "psychology");
    const masteredCount = subjectNodes.filter((n) => isPrereqMastered(n.id)).length;
    const node =
      subjectNodes.find((n) => !isPrereqMastered(n.id) && (n.requires || []).every((pid) => pid.startsWith("psy-") || isPrereqMastered(pid))) ||
      subjectNodes.find((n) => !isPrereqMastered(n.id)) ||
      null;
    if (!node) {
      container.innerHTML = `<div class="callout good" style="margin:0;"><strong>✅ All ${subjectNodes.length} Subject Foundations Verified!</strong> Ready for full timed mock marathons.</div>`;
      return;
    }
    const gq = node.gateCheck;
    container.innerHTML = `
      <div class="card stack-sm" style="border-color:rgba(245,158,11,0.35);">
        <div class="row-wrap" style="justify-content:space-between;">
          <div>
            <span class="badge amber">NEXT FOUNDATION • ${masteredCount} / ${subjectNodes.length} READY</span>
            <h4 style="margin:5px 0 2px;">${escapeHtml(node.title)}</h4>
            <div class="muted" style="font-size:0.81rem;">${escapeHtml(node.estimatedTime)} check before harder questions unlock smoothly</div>
          </div>
          <button type="button" class="btn-primary btn-sm" id="fq-toggle-btn">${openCheck ? "Hide Check" : "Take 1-Min Check →"}</button>
        </div>
        ${
          openCheck
            ? `
          <div class="callout" style="margin:0; font-size:0.85rem;">${formatRichText(node.refresherBullets ? node.refresherBullets.join(" • ") : node.summary || "")}</div>
          <div style="font-size:0.9rem; font-weight:600;">${escapeHtml(gq.question)}</div>
          <div class="stack-sm">
            ${gq.options
              .map((opt, oi) => {
                const cls = picked !== null ? (oi === gq.answerIndex ? " correct" : oi === picked ? " wrong" : "") : "";
                return `<button type="button" class="quiz-option fq-opt${cls}" data-oi="${oi}" ${picked !== null ? "disabled" : ""}><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`;
              })
              .join("")}
          </div>
          ${
            picked !== null
              ? `<div class="callout ${picked === gq.answerIndex ? "good" : "warn"}" style="margin:0; font-size:0.84rem;">${escapeHtml(gq.explanation || "")}</div>`
              : ""
          }
        `
            : ""
        }
      </div>
    `;

    container.querySelector("#fq-toggle-btn")?.addEventListener("click", () => {
      openCheck = !openCheck;
      picked = null;
      render();
    });
    container.querySelectorAll(".fq-opt").forEach((b) => {
      b.addEventListener("click", () => {
        if (picked !== null) return;
        picked = Number(b.dataset.oi);
        if (picked === gq.answerIndex) {
          markPrereqMastered(node.id);
          const r = b.getBoundingClientRect();
          burstCelebration(r.left + r.width / 2, Math.max(80, r.top));
          showToast(`Verified "${node.title}"! Unlocked next step.`);
          openCheck = false;
          picked = null;
        }
        render();
      });
    });
  }

  render();
}
