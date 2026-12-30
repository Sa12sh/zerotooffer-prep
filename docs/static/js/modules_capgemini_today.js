import {
  CG_BUSINESS_IDIOMS_PHRASALS,
  CG_CONFUSABLE_TWINS,
  CG_ENGLISH_RULES_DEEP,
  CG_EXTRA_VOCAB_90,
  CG_EXTRA_VOCAB_BONUS,
  CG_FIXED_PREPOSITIONS,
  CG_ONE_WORD_SUBSTITUTIONS,
  CG_TODAY_CHEAT_CARDS,
  CG_TODAY_PRACTICE_MCQS,
} from "../data/capgemini_english_today.js?v=1798647833";
import { VOCAB_ROOTS } from "../data/verbal_gd_comm.js?v=1798647833";
import { VOCAB_MASTERY_DECK } from "../data/vocab_mastery_system.js?v=1798647833";
import {
  APP_STATE,
  burstCelebration,
  escapeHtml,
  formatRichText,
  registerTabCleanup,
  saveProgress,
  showToast,
  switchTab,
} from "./app.js?v=1798647833";
import {
  bindOptionAutopsyHandlers,
  recordWrongAttemptToSRS,
  renderOptionAutopsy,
} from "./option_autopsy_ui.js?v=1798647833";

function speakWord(text) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    showToast("Audio speech unavailable on this browser.", { skipWinCount: true });
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text || "").replace(/`+/g, ""));
    u.lang = "en-US";
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  } catch {
    // ignore speech error
  }
}

function buildCombinedVocabList() {
  const seen = new Set();
  const out = [];
  const pushItem = (w) => {
    const key = String(w.word || "").trim().toLowerCase();
    if (!key || seen.has(key)) return;
    seen.add(key);
    out.push({
      word: w.word,
      pos: w.pos || "adj",
      tone: w.tone || "⚖",
      group: w.group || "Core High-Yield",
      root: w.root || "",
      meaning: w.meaning || "",
      syn: w.syn || "",
      ant: w.ant || "",
      example: w.example || w.clozeSentence || "",
      memoryHook: w.memoryHook || w.vividHook || "",
    });
  };
  for (const w of VOCAB_MASTERY_DECK) pushItem(w);
  for (const w of CG_EXTRA_VOCAB_90) pushItem(w);
  for (const w of CG_EXTRA_VOCAB_BONUS) pushItem(w);
  return out;
}

function pinNoteToShortNotes({ id, topic, badge, shortNotes }) {
  APP_STATE.progress.pinnedPaperNotes = APP_STATE.progress.pinnedPaperNotes || [];
  if (!APP_STATE.progress.pinnedPaperNotes.some((n) => n.id === id)) {
    APP_STATE.progress.pinnedPaperNotes.unshift({
      id,
      topic,
      badge,
      shortNotes,
      pinnedAt: new Date().toISOString().slice(0, 10),
    });
    saveProgress();
    showToast(`Pinned "${topic}" to Short Notes!`);
  } else {
    showToast("Already saved in your Short Notes!", { skipWinCount: true });
  }
}

export function mountCapgeminiEnglishToday(container, opts = {}) {
  const allVocab = buildCombinedVocabList();
  let tab = APP_STATE._cgTodaySub || opts.initialTab || "rules"; // rules | vocab | drill | cheatsheet
  delete APP_STATE._cgTodaySub;

  // Rules tab state
  let ruleCat = "All";
  let ruleSearch = "";
  let hideExceptions = false;

  // Vocab tab state
  let vocabView = "words"; // words | confusables | preps | idioms | oneword | roots
  let vocabGroup = "All";
  let vocabSearch = "";
  let hideMeaning = false;
  const revealedWords = new Set();

  // Drill tab state
  let drillCat = "All";
  let drillQueue = [...CG_TODAY_PRACTICE_MCQS];
  let drillIdx = 0;
  let drillScore = 0;
  let drillLocked = false;
  let drillPicked = null;
  let drillMissedIds = new Set();
  let drillFinished = false;
  let speedMode = false;
  let qSecsLeft = 20;
  let qTimer = null;

  function stopQTimer() {
    if (qTimer) {
      clearInterval(qTimer);
      qTimer = null;
    }
  }
  registerTabCleanup(stopQTimer);

  function startQTimer() {
    stopQTimer();
    if (!speedMode || tab !== "drill" || drillLocked || drillFinished) return;
    qSecsLeft = 20;
    qTimer = setInterval(() => {
      if (!document.body.contains(container)) {
        stopQTimer();
        return;
      }
      qSecsLeft -= 1;
      const el = container.querySelector("#cgt-qclock");
      if (el) {
        el.textContent = `⏱ ${Math.max(0, qSecsLeft)}s`;
        el.className = `badge ${qSecsLeft <= 5 ? "red" : "amber"}`;
      }
      if (qSecsLeft <= 0) {
        stopQTimer();
        const curQ = drillQueue[drillIdx];
        if (curQ && !drillLocked) {
          drillLocked = true;
          drillPicked = -1;
          drillMissedIds.add(curQ.id);
          render();
        }
      }
    }, 1000);
  }

  function getLearnedSet() {
    return new Set(APP_STATE.progress.cgTodayVocabDone || []);
  }

  function filterDrill(cat) {
    drillCat = cat;
    drillQueue = cat === "All"
      ? [...CG_TODAY_PRACTICE_MCQS]
      : CG_TODAY_PRACTICE_MCQS.filter((q) => q.category === cat);
    drillIdx = 0;
    drillScore = 0;
    drillLocked = false;
    drillPicked = null;
    drillMissedIds = new Set();
    drillFinished = false;
    stopQTimer();
  }

  function renderRulesPane() {
    const cats = ["All", ...new Set(CG_ENGLISH_RULES_DEEP.map((r) => r.category))];
    const q = ruleSearch.trim().toLowerCase();
    const list = CG_ENGLISH_RULES_DEEP.filter((r) => {
      if (ruleCat !== "All" && r.category !== ruleCat) return false;
      if (q) {
        const hay = `${r.title} ${r.category} ${r.when} ${r.where} ${r.why} ${r.exceptions.join(" ")} ${r.shortcut}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return `
      <div class="card stack-sm" style="margin-bottom:14px;">
        <div class="row-wrap" style="justify-content:space-between; gap:10px;">
          <div class="row-wrap" style="gap:6px;">
            ${cats.map((c) => `<button type="button" class="btn-sm ${ruleCat === c ? "btn-primary" : "btn-secondary"} cgt-rcat-btn" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join("")}
          </div>
          <div class="row-wrap" style="gap:8px;">
            <button type="button" class="btn-sm ${hideExceptions ? "btn-primary" : "btn-secondary"}" id="cgt-toggle-ex-blur">${hideExceptions ? "👁 Show Exceptions" : "🧠 Active Recall: Hide Exceptions"}</button>
            <input type="text" id="cgt-rule-search" value="${escapeHtml(ruleSearch)}" placeholder="Search has, since, than, whom..." style="max-width:240px; padding:6px 10px;" />
          </div>
        </div>
        <div class="muted" style="font-size:0.8rem;">Showing <strong>${list.length}/${CG_ENGLISH_RULES_DEEP.length}</strong> deep rules — Rule #1 covers <strong>HAS / HAVE / HAD + 11 Exam Exceptions</strong>.</div>
      </div>

      <div class="stack-md">
        ${list
          .map(
            (r) => `
          <div class="card stack-sm" style="${r.id === "r-has-have-had" ? "border-color:rgba(16,185,129,0.58); box-shadow: 0 0 0 1px rgba(16,185,129,0.22);" : ""}">
            <div class="row-wrap" style="justify-content:space-between; gap:8px;">
              <div class="row-wrap" style="gap:6px;">
                <span class="badge ${r.priority.includes("MUST") || r.priority.includes("KILLER") ? "amber" : ""}">${escapeHtml(r.priority)}</span>
                <span class="badge">${escapeHtml(r.category)}</span>
              </div>
              <button type="button" class="btn-secondary btn-sm cgt-pin-rule" data-rid="${escapeHtml(r.id)}">📌 Pin to Short Notes</button>
            </div>
            <h3 style="margin:2px 0;">${escapeHtml(r.title)}</h3>

            <div class="grid-3" style="gap:8px; font-size:0.85rem;">
              <div class="callout" style="margin:0;"><strong>WHEN Used:</strong><div style="margin-top:3px;">${escapeHtml(r.when)}</div></div>
              <div class="callout" style="margin:0;"><strong>WHERE Placed:</strong><div style="margin-top:3px;">${escapeHtml(r.where)}</div></div>
              <div class="callout" style="margin:0;"><strong>WHY It Works:</strong><div style="margin-top:3px;">${escapeHtml(r.why)}</div></div>
            </div>

            <div style="font-size:0.86rem; background:var(--bg-soft); padding:10px 12px; border-radius:9px; border:1px solid var(--border);">
              <strong>Most Common Corporate / Exam Uses:</strong>
              <ul style="margin:5px 0 0; padding-left:18px;">
                ${r.commonUses.map((u) => `<li style="margin-bottom:3px;">${formatRichText(u)}</li>`).join("")}
              </ul>
            </div>

            <div class="callout warn" style="margin:0; font-size:0.85rem; ${hideExceptions ? "filter:blur(6px); user-select:none;" : ""}" title="${hideExceptions ? "Click 'Show Exceptions' above to reveal" : ""}">
              <strong>⚠️ Exceptions &amp; Exam Traps (${r.exceptions.length}):</strong>
              <ul style="margin:5px 0 0; padding-left:18px;">
                ${r.exceptions.map((ex) => `<li style="margin-bottom:4px;">${formatRichText(ex)}</li>`).join("")}
              </ul>
            </div>

            <div class="grid-2" style="gap:8px; font-size:0.85rem;">
              <div class="callout bad" style="margin:0;"><strong>❌ WRONG:</strong> ${escapeHtml(r.wrongExample)}</div>
              <div class="callout good" style="margin:0;"><strong>✅ RIGHT:</strong> ${escapeHtml(r.rightExample)}</div>
            </div>

            <div style="font-size:0.83rem; padding:7px 11px; border-radius:8px; background:rgba(99,102,241,0.12); border:1px solid rgba(99,102,241,0.3);">
              <strong>⚡ 5-Second Exam Shortcut:</strong> ${escapeHtml(r.shortcut)}
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderVocabPane() {
    const learned = getLearnedSet();
    const groups = ["All", ...new Set(allVocab.map((w) => w.group))];
    const q = vocabSearch.trim().toLowerCase();

    let inner = "";
    if (vocabView === "words") {
      const list = allVocab.filter((w) => {
        if (vocabGroup !== "All" && w.group !== vocabGroup) return false;
        if (q) {
          const hay = `${w.word} ${w.meaning} ${w.syn} ${w.ant} ${w.root} ${w.example}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
      inner = `
        <div class="row-wrap" style="justify-content:space-between; margin-bottom:12px; gap:8px;">
          <div class="row-wrap" style="gap:5px;">
            ${groups.map((g) => `<button type="button" class="btn-sm ${vocabGroup === g ? "btn-primary" : "btn-secondary"} cgt-vgrp" data-g="${escapeHtml(g)}">${escapeHtml(g)}</button>`).join("")}
          </div>
          <div class="row-wrap" style="gap:8px;">
            <button type="button" class="btn-sm ${hideMeaning ? "btn-primary" : "btn-secondary"}" id="cgt-hide-mean">${hideMeaning ? "👁 Show Meanings" : "🧠 Self-Test: Hide Meanings"}</button>
            <span class="badge green">Learned: ${learned.size} / ${allVocab.length}</span>
          </div>
        </div>
        <div class="grid-2" style="gap:10px;">
          ${list
            .map((w) => {
              const isDone = learned.has(w.word.toLowerCase());
              const isHidden = hideMeaning && !revealedWords.has(w.word.toLowerCase());
              return `
              <div class="card stack-sm" style="padding:13px; ${isDone ? "border-color:rgba(16,185,129,0.5);" : ""}">
                <div class="row-wrap" style="justify-content:space-between; gap:6px;">
                  <div class="row-wrap" style="gap:6px;">
                    <strong style="font-size:1.02rem;">${escapeHtml(w.word)}</strong>
                    <span class="badge" style="font-size:0.7rem;">${escapeHtml(w.pos)}</span>
                    <span class="badge ${w.tone === "+" ? "green" : w.tone === "-" ? "red" : ""}" style="font-size:0.7rem;">${escapeHtml(w.tone === "+" ? "+ Positive" : w.tone === "-" ? "− Negative" : "⚖ Neutral")}</span>
                  </div>
                  <div class="row-wrap" style="gap:4px;">
                    <button type="button" class="btn-secondary btn-sm cgt-speak-btn" data-text="${escapeHtml(w.word)}">🔊</button>
                    <button type="button" class="btn-sm ${isDone ? "btn-success" : "btn-secondary"} cgt-vdone-btn" data-w="${escapeHtml(w.word.toLowerCase())}">${isDone ? "✓" : "Mark"}</button>
                  </div>
                </div>
                ${w.root ? `<div class="muted" style="font-size:0.76rem;">Root: <code>${escapeHtml(w.root)}</code> • ${escapeHtml(w.group)}</div>` : ""}
                ${
                  isHidden
                    ? `<button type="button" class="btn-secondary btn-sm cgt-reveal-w" data-w="${escapeHtml(w.word.toLowerCase())}">Tap to Reveal Meaning &amp; Example</button>`
                    : `
                  <div style="font-size:0.88rem; line-height:1.45;">${escapeHtml(w.meaning)}</div>
                  <div style="font-size:0.79rem;"><strong>Syn:</strong> ${escapeHtml(w.syn)} &nbsp;|&nbsp; <strong>Ant:</strong> ${escapeHtml(w.ant)}</div>
                  ${w.example ? `<div class="muted" style="font-size:0.8rem; font-style:italic;">"${escapeHtml(w.example)}"</div>` : ""}
                  ${w.memoryHook ? `<div style="font-size:0.76rem; color:var(--accent-hover);">💡 Hook: ${escapeHtml(w.memoryHook)}</div>` : ""}
                `
                }
              </div>
            `;
            })
            .join("")}
        </div>
      `;
    } else if (vocabView === "confusables") {
      const list = CG_CONFUSABLE_TWINS.filter((c) => !q || `${c.pair} ${c.diff} ${c.exA} ${c.exB}`.toLowerCase().includes(q));
      inner = `
        <div class="grid-2" style="gap:10px;">
          ${list
            .map(
              (c) => `
            <div class="card stack-sm" style="padding:12px;">
              <strong style="color:var(--accent-hover);">${escapeHtml(c.pair)}</strong>
              <div style="font-size:0.85rem;">${escapeHtml(c.diff)}</div>
              <div style="font-size:0.81rem; background:var(--bg-soft); padding:7px 10px; border-radius:8px;">
                <div>✅ ${escapeHtml(c.exA)}</div>
                <div style="margin-top:2px;">✅ ${escapeHtml(c.exB)}</div>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    } else if (vocabView === "preps") {
      const list = CG_FIXED_PREPOSITIONS.filter((p) => !q || `${p.phrase} ${p.trap} ${p.ex}`.toLowerCase().includes(q));
      inner = `
        <div class="card" style="overflow-x:auto;">
          <table class="data-table">
            <thead><tr><th>Fixed Phrase / Verb</th><th>Exam Trap</th><th>Corporate Example</th></tr></thead>
            <tbody>
              ${list
                .map(
                  (p) => `
                <tr>
                  <td><strong>${escapeHtml(p.phrase)}</strong></td>
                  <td><span class="badge ${p.phrase.includes("NO ") ? "red" : "amber"}" style="font-size:0.74rem;">${escapeHtml(p.trap)}</span></td>
                  <td style="font-size:0.84rem;">${escapeHtml(p.ex)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      `;
    } else if (vocabView === "idioms") {
      const list = CG_BUSINESS_IDIOMS_PHRASALS.filter((i) => !q || `${i.term} ${i.meaning} ${i.example}`.toLowerCase().includes(q));
      inner = `
        <div class="grid-2" style="gap:10px;">
          ${list
            .map(
              (i) => `
            <div class="card stack-sm" style="padding:12px;">
              <div class="row-wrap" style="justify-content:space-between;">
                <strong>${escapeHtml(i.term)}</strong>
                <button type="button" class="btn-secondary btn-sm cgt-speak-btn" data-text="${escapeHtml(i.term)}">🔊</button>
              </div>
              <div style="font-size:0.85rem;">${escapeHtml(i.meaning)}</div>
              <div class="muted" style="font-size:0.8rem; font-style:italic;">"${escapeHtml(i.example)}"</div>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    } else if (vocabView === "oneword") {
      const list = CG_ONE_WORD_SUBSTITUTIONS.filter((o) => !q || `${o.word} ${o.clue}`.toLowerCase().includes(q));
      inner = `
        <div class="card" style="overflow-x:auto;">
          <table class="data-table">
            <thead><tr><th>One-Word Answer</th><th>Meaning Clue (Seen in Verbal MCQs)</th></tr></thead>
            <tbody>
              ${list.map((o) => `<tr><td><strong style="color:var(--accent-hover);">${escapeHtml(o.word)}</strong></td><td>${escapeHtml(o.clue)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      `;
    } else {
      const list = VOCAB_ROOTS.filter((r) => !q || `${r.root} ${r.meaning} ${r.words}`.toLowerCase().includes(q));
      inner = `
        <div class="grid-3" style="gap:10px;">
          ${list
            .map(
              (r) => `
            <div class="card stack-sm" style="padding:12px;">
              <span class="badge green">${escapeHtml(r.root)}</span>
              <strong>${escapeHtml(r.meaning)}</strong>
              <div class="muted" style="font-size:0.82rem;">${escapeHtml(r.words)}</div>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    }

    return `
      <div class="card stack-sm" style="margin-bottom:14px;">
        <div class="row-wrap" style="justify-content:space-between; gap:10px;">
          <div class="row-wrap" style="gap:6px;">
            <button type="button" class="btn-sm ${vocabView === "words" ? "btn-primary" : "btn-secondary"} cgt-vv" data-vv="words">📚 ${allVocab.length} Core Words</button>
            <button type="button" class="btn-sm ${vocabView === "confusables" ? "btn-primary" : "btn-secondary"} cgt-vv" data-vv="confusables">⚖️ ${CG_CONFUSABLE_TWINS.length} Confusable Pairs</button>
            <button type="button" class="btn-sm ${vocabView === "preps" ? "btn-primary" : "btn-secondary"} cgt-vv" data-vv="preps">🧭 ${CG_FIXED_PREPOSITIONS.length} Fixed Prepositions</button>
            <button type="button" class="btn-sm ${vocabView === "idioms" ? "btn-primary" : "btn-secondary"} cgt-vv" data-vv="idioms">💼 ${CG_BUSINESS_IDIOMS_PHRASALS.length} Idioms &amp; Phrasals</button>
            <button type="button" class="btn-sm ${vocabView === "oneword" ? "btn-primary" : "btn-secondary"} cgt-vv" data-vv="oneword">🎯 ${CG_ONE_WORD_SUBSTITUTIONS.length} One-Word Subs</button>
            <button type="button" class="btn-sm ${vocabView === "roots" ? "btn-primary" : "btn-secondary"} cgt-vv" data-vv="roots">🌱 ${VOCAB_ROOTS.length} Root Families</button>
          </div>
          <input type="text" id="cgt-vocab-search" value="${escapeHtml(vocabSearch)}" placeholder="Search word, synonym, phrase..." style="max-width:240px; padding:6px 10px;" />
        </div>
      </div>
      ${inner}
    `;
  }

  function renderDrillPane() {
    const cats = ["All", ...new Set(CG_TODAY_PRACTICE_MCQS.map((q) => q.category))];
    if (drillFinished || drillIdx >= drillQueue.length) {
      stopQTimer();
      const pct = drillQueue.length ? Math.round((drillScore / drillQueue.length) * 100) : 0;
      const missedList = [...drillMissedIds];
      return `
        <div class="card stack-md" style="border-color:rgba(16,185,129,0.5);">
          <div>
            <span class="badge ${pct >= 80 ? "green" : "amber"}">ROUND COMPLETE</span>
            <h2 style="margin:8px 0 4px;">Score: ${drillScore} / ${drillQueue.length} (${pct}%)</h2>
            <p class="muted" style="margin:0;">${pct >= 85 ? "Exam-ready sharpness! Lock in your SAR, Email & Spoken prompts inside 1. English Comm (6-Sec • 3×28Q) now!" : "Review the missed rules & exceptions once, then redo only the missed questions below until you hit 95%+."}</p>
          </div>
          <div class="row-wrap">
            ${missedList.length ? `<button type="button" class="btn-primary" id="cgt-redo-missed">🔁 Redo ${missedList.length} Missed Questions Only</button>` : ""}
            <button type="button" class="btn-secondary" id="cgt-drill-restart">↺ Restart Full Set (${drillQueue.length} Qs)</button>
            <button type="button" class="btn-secondary" id="cgt-open-6sec">💬 Launch 28Q 6-Section Simulator →</button>
          </div>
        </div>
      `;
    }

    const q = drillQueue[drillIdx];
    return `
      <div class="card stack-sm" style="margin-bottom:14px;">
        <div class="row-wrap" style="justify-content:space-between; gap:8px;">
          <div class="row-wrap" style="gap:5px;">
            ${cats.map((c) => `<button type="button" class="btn-sm ${drillCat === c ? "btn-primary" : "btn-secondary"} cgt-dcat" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join("")}
          </div>
          <div class="row-wrap" style="gap:8px;">
            <button type="button" class="btn-sm ${speedMode ? "btn-primary" : "btn-secondary"}" id="cgt-speed-toggle">${speedMode ? "⏱ 20s Speed: ON" : "⏱ 20s Speed: OFF"}</button>
            ${speedMode ? `<span class="badge ${qSecsLeft <= 5 ? "red" : "amber"}" id="cgt-qclock">⏱ ${qSecsLeft}s</span>` : ""}
          </div>
        </div>
      </div>

      <div class="card stack-sm">
        <div class="row-wrap" style="justify-content:space-between;">
          <div class="row-wrap" style="gap:6px;">
            <span class="badge amber">${escapeHtml(q.category)}</span>
            <span class="badge">${escapeHtml(q.topic)}</span>
          </div>
          <span class="muted" style="font-size:0.86rem;">Q ${drillIdx + 1} / ${drillQueue.length} • Score: <strong>${drillScore}</strong> • Missed: <strong>${drillMissedIds.size}</strong></span>
        </div>

        <pre class="code-block" style="font-family:var(--font-sans); font-size:0.98rem; white-space:pre-wrap; background:var(--bg-soft); line-height:1.55;">${escapeHtml(q.question)}</pre>

        <div class="stack-sm" style="margin-top:6px;">
          ${q.options
            .map((opt, oi) => {
              let cls = "quiz-option cgt-opt";
              if (drillLocked) {
                if (oi === q.answerIndex) cls += " correct";
                else if (oi === drillPicked) cls += " wrong";
              }
              return `<button type="button" class="${cls}" data-oi="${oi}" ${drillLocked ? "disabled" : ""}><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`;
            })
            .join("")}
        </div>

        ${drillLocked && drillPicked === -1 ? `<div class="callout bad" style="margin-top:8px;"><strong>⏱ Time's up!</strong> Review the full breakdown below so this exception locks in permanently.</div>` : ""}
        <div id="cgt-autopsy-slot" style="${drillLocked ? "margin-top:10px;" : "display:none;"}">
          ${drillLocked ? renderOptionAutopsy(q, drillPicked >= 0 ? drillPicked : undefined, { source: "Capgemini English Today Drill", speakText: q.question }) : ""}
        </div>

        <div class="row-wrap" style="justify-content:flex-end; margin-top:12px;">
          <button type="button" class="btn-primary" id="cgt-next-btn">${drillIdx + 1 === drillQueue.length ? "Finish Round →" : "Next Question →"}</button>
        </div>
      </div>
    `;
  }

  function renderCheatSheetPane() {
    return `
      <div class="card" style="margin-bottom:14px; border-color:rgba(16,185,129,0.5);">
        <div class="row-wrap" style="justify-content:space-between;">
          <div>
            <span class="badge green">2-MINUTE LAST-HOUR REVISION</span>
            <h3 style="margin:6px 0 2px;">Read This Right Before Clicking Start Exam!</h3>
            <p class="muted" style="margin:0; font-size:0.85rem;">Zero fluff — just exact formulas, exceptions, email skeleton, and spoken 100-word structure.</p>
          </div>
          <div class="row-wrap">
            <button type="button" class="btn-primary btn-sm" id="cgt-pin-all-cheats">📌 Save All 6 Cards to Short Notes</button>
            <button type="button" class="btn-secondary btn-sm" id="cgt-go-6sec-btn">💬 Open 28Q 6-Section Simulator →</button>
          </div>
        </div>
      </div>

      <div class="grid-2" style="gap:12px;">
        ${CG_TODAY_CHEAT_CARDS.map(
          (c) => `
          <div class="card stack-sm" style="padding:14px;">
            <span class="badge amber">${escapeHtml(c.badge)}</span>
            <h4 style="margin:2px 0;">${escapeHtml(c.title)}</h4>
            <ul style="margin:0; padding-left:18px; font-size:0.85rem; line-height:1.55;">
              ${c.lines.map((ln) => `<li style="margin-bottom:5px;">${formatRichText(ln)}</li>`).join("")}
            </ul>
          </div>
        `
        ).join("")}
      </div>
    `;
  }

  function render() {
    const learned = getLearnedSet();
    let pane = "";
    if (tab === "rules") pane = renderRulesPane();
    else if (tab === "vocab") pane = renderVocabPane();
    else if (tab === "drill") pane = renderDrillPane();
    else pane = renderCheatSheetPane();

    container.innerHTML = `
      <div class="hero-banner" style="margin-bottom:16px; border-color:rgba(16,185,129,0.52);">
        <div class="row-wrap" style="justify-content:space-between; align-items:flex-start;">
          <div>
            <span class="badge green">EXAM-DAY CRAM &amp; PRACTICE HUB • CAPGEMINI COMMUNICATION</span>
            <h2 style="margin:8px 0 4px;">Today's Capgemini English Mastery: Rules, Exceptions &amp; Complete Vocab</h2>
            <p class="muted" style="margin:0; max-width:860px; font-size:0.87rem;">
              Everything needed to target full marks today: <strong>${CG_ENGLISH_RULES_DEEP.length} deep rules</strong> with <strong>WHEN / WHERE / WHY &amp; Exceptions</strong> (starting with <strong>HAS/HAVE/HAD + 11 exceptions</strong>), <strong>${allVocab.length} core words</strong> + <strong>${CG_CONFUSABLE_TWINS.length} confusables</strong> + <strong>${CG_FIXED_PREPOSITIONS.length} fixed prepositions</strong> + <strong>${CG_BUSINESS_IDIOMS_PHRASALS.length} idioms</strong> + <strong>${CG_ONE_WORD_SUBSTITUTIONS.length} one-word subs</strong>, and a <strong>${CG_TODAY_PRACTICE_MCQS.length}-Q rapid-fire drill</strong>.
            </p>
          </div>
          <div class="row-wrap">
            ${opts.onOpen6Sec ? `<button type="button" class="btn-primary btn-sm" id="cgt-hdr-6sec">💬 28Q 6-Section Simulator →</button>` : ""}
            <button type="button" class="btn-secondary btn-sm" id="cgt-hdr-notes">📌 My Short Notes</button>
          </div>
        </div>
        <div class="subtabs" style="margin-top:14px; margin-bottom:0;">
          <button type="button" class="subtab ${tab === "rules" ? "active" : ""} cgt-tab-btn" data-t="rules">📘 Rules &amp; Exceptions (${CG_ENGLISH_RULES_DEEP.length})</button>
          <button type="button" class="subtab ${tab === "vocab" ? "active" : ""} cgt-tab-btn" data-t="vocab">📖 Complete Vocab (${allVocab.length} Words • ${learned.size} Learned)</button>
          <button type="button" class="subtab ${tab === "drill" ? "active" : ""} cgt-tab-btn" data-t="drill">🎯 Rapid-Fire Practice (${CG_TODAY_PRACTICE_MCQS.length} Qs)</button>
          <button type="button" class="subtab ${tab === "cheatsheet" ? "active" : ""} cgt-tab-btn" data-t="cheatsheet">⚡ Last-Hour Cheat Sheet</button>
        </div>
      </div>

      <div id="cgt-pane">${pane}</div>
    `;

    // Global header/tab bindings
    container.querySelector("#cgt-hdr-6sec")?.addEventListener("click", () => opts.onOpen6Sec?.());
    container.querySelector("#cgt-hdr-notes")?.addEventListener("click", () => switchTab("cheats"));
    container.querySelectorAll(".cgt-tab-btn").forEach((b) => {
      b.addEventListener("click", () => {
        stopQTimer();
        tab = b.dataset.t;
        render();
        if (tab === "drill" && speedMode && !drillLocked && !drillFinished) startQTimer();
      });
    });

    // Rules bindings
    container.querySelectorAll(".cgt-rcat-btn").forEach((b) => {
      b.addEventListener("click", () => { ruleCat = b.dataset.cat; render(); });
    });
    container.querySelector("#cgt-toggle-ex-blur")?.addEventListener("click", () => { hideExceptions = !hideExceptions; render(); });
    container.querySelector("#cgt-rule-search")?.addEventListener("input", (e) => {
      ruleSearch = e.target.value;
      render();
      const inp = container.querySelector("#cgt-rule-search");
      if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    });
    container.querySelectorAll(".cgt-pin-rule").forEach((b) => {
      b.addEventListener("click", () => {
        const r = CG_ENGLISH_RULES_DEEP.find((x) => x.id === b.dataset.rid);
        if (r) {
          pinNoteToShortNotes({
            id: `cgt-${r.id}`,
            topic: r.title,
            badge: "Capgemini English Rule",
            shortNotes: [
              `WHEN: ${r.when}`,
              `SHORTCUT: ${r.shortcut}`,
              ...r.exceptions.slice(0, 4),
              `RIGHT: ${r.rightExample}`,
            ],
          });
        }
      });
    });

    // Vocab bindings
    container.querySelectorAll(".cgt-vv").forEach((b) => {
      b.addEventListener("click", () => { vocabView = b.dataset.vv; render(); });
    });
    container.querySelectorAll(".cgt-vgrp").forEach((b) => {
      b.addEventListener("click", () => { vocabGroup = b.dataset.g; render(); });
    });
    container.querySelector("#cgt-hide-mean")?.addEventListener("click", () => {
      hideMeaning = !hideMeaning;
      revealedWords.clear();
      render();
    });
    container.querySelectorAll(".cgt-reveal-w").forEach((b) => {
      b.addEventListener("click", () => { revealedWords.add(b.dataset.w); render(); });
    });
    container.querySelectorAll(".cgt-speak-btn").forEach((b) => {
      b.addEventListener("click", () => speakWord(b.dataset.text));
    });
    container.querySelectorAll(".cgt-vdone-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const w = b.dataset.w;
        const s = getLearnedSet();
        if (s.has(w)) s.delete(w);
        else s.add(w);
        APP_STATE.progress.cgTodayVocabDone = Array.from(s);
        saveProgress();
        render();
      });
    });
    container.querySelector("#cgt-vocab-search")?.addEventListener("input", (e) => {
      vocabSearch = e.target.value;
      render();
      const inp = container.querySelector("#cgt-vocab-search");
      if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    });

    // Drill bindings
    container.querySelectorAll(".cgt-dcat").forEach((b) => {
      b.addEventListener("click", () => {
        filterDrill(b.dataset.cat);
        render();
        if (speedMode) startQTimer();
      });
    });
    container.querySelector("#cgt-speed-toggle")?.addEventListener("click", () => {
      speedMode = !speedMode;
      if (speedMode) startQTimer();
      else stopQTimer();
      render();
    });
    if (tab === "drill" && drillLocked && drillIdx < drillQueue.length) {
      const autopsySlot = container.querySelector("#cgt-autopsy-slot");
      if (autopsySlot) {
        bindOptionAutopsyHandlers(autopsySlot, drillQueue[drillIdx], {
          chosenIndex: drillPicked >= 0 ? drillPicked : undefined,
          source: "Capgemini English Today Drill",
        });
      }
    }
    container.querySelectorAll(".cgt-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (drillLocked) return;
        stopQTimer();
        drillLocked = true;
        drillPicked = Number(btn.dataset.oi);
        const curQ = drillQueue[drillIdx];
        if (drillPicked === curQ.answerIndex) {
          drillScore += 1;
          const rect = btn.getBoundingClientRect();
          burstCelebration(rect.left + rect.width / 2, Math.max(80, rect.top));
        } else {
          drillMissedIds.add(curQ.id);
          recordWrongAttemptToSRS(curQ, drillPicked, {
            source: "Capgemini English Today Drill",
            kind: "mistake",
          });
        }
        render();
      });
    });
    container.querySelector("#cgt-next-btn")?.addEventListener("click", () => {
      stopQTimer();
      drillIdx += 1;
      drillLocked = false;
      drillPicked = null;
      if (drillIdx >= drillQueue.length) drillFinished = true;
      render();
      if (!drillFinished && speedMode) startQTimer();
    });
    container.querySelector("#cgt-redo-missed")?.addEventListener("click", () => {
      const missed = CG_TODAY_PRACTICE_MCQS.filter((q) => drillMissedIds.has(q.id));
      if (!missed.length) return;
      drillQueue = missed;
      drillIdx = 0;
      drillScore = 0;
      drillLocked = false;
      drillPicked = null;
      drillMissedIds = new Set();
      drillFinished = false;
      render();
      if (speedMode) startQTimer();
    });
    container.querySelector("#cgt-drill-restart")?.addEventListener("click", () => {
      filterDrill(drillCat);
      render();
      if (speedMode) startQTimer();
    });
    container.querySelector("#cgt-open-6sec")?.addEventListener("click", () => opts.onOpen6Sec?.());

    // Cheat sheet bindings
    container.querySelector("#cgt-pin-all-cheats")?.addEventListener("click", () => {
      pinNoteToShortNotes({
        id: "cgt-exam-day-full-sheet",
        topic: "Capgemini English Exam-Day Cheat Sheet (HAS/HAVE + SAR + Email + Spoken)",
        badge: "Capgemini Today",
        shortNotes: CG_TODAY_CHEAT_CARDS.flatMap((c) => [`[${c.title}]`, ...c.lines.slice(0, 2)]),
      });
    });
    container.querySelector("#cgt-go-6sec-btn")?.addEventListener("click", () => opts.onOpen6Sec?.());
  }

  render();
}
