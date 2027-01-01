import { FILL_BLANK_EXAMPLE_LAB, ZERO_TO_PRO_ENGLISH_RULES } from "../data/learn_english_examples.js?v=1798797267";
import {
  GD_GUIDE,
  GRAMMAR_RULES,
  PRESENTATION_GUIDE,
  VERBAL_QUIZ,
  VOCAB_FLASHCARDS,
  VOCAB_ROOTS,
} from "../data/verbal_gd_comm.js?v=1798797267";
import { VOCAB_MASTERY_DECK } from "../data/vocab_mastery_system.js?v=1798797267";
import { APP_STATE, burstCelebration, escapeHtml, formatRichText, registerTabCleanup, saveProgress, showToast, switchTab } from "./app.js?v=1798797267";
import { mountDueReviewQueue, mountEmbeddedGuidedLessons } from "./applied_learning.js?v=1798797267";
import { applySm2Rating, bindOptionAutopsyHandlers, recordWrongAttemptToSRS, renderOptionAutopsy } from "./option_autopsy_ui.js?v=1798797267";
import { bindPrereqHandlers, renderQuestionPrereqBar } from "./prerequisite_engine.js?v=1798797267";
import { mountStudyGuideDeck } from "./study_notes_ui.js?v=1798797267";

function mountSimpleQuiz(container, questions, key, title) {
  let idx = 0;
  let score = 0;

  function render() {
    if (idx >= questions.length) {
      APP_STATE.progress.quizScores = APP_STATE.progress.quizScores || {};
      APP_STATE.progress.quizScores[key] = `${score}/${questions.length}`;
      saveProgress();
      container.innerHTML = `
        <div class="card">
          <span class="badge green">COMPLETE</span>
          <h3 style="margin-top:8px;">${escapeHtml(title)}: ${score} / ${questions.length}</h3>
          <button class="btn-primary" id="v-retry">Retry Quiz</button>
        </div>
      `;
      container.querySelector("#v-retry").addEventListener("click", () => {
        idx = 0;
        score = 0;
        render();
      });
      return;
    }

    const q = questions[idx];
    let locked = false;
    container.innerHTML = `
      <div class="card">
        <div class="row-wrap" style="justify-content:space-between; margin-bottom:10px;">
          <span class="badge">${escapeHtml(q.topic)}</span>
          <span class="muted" style="font-size:0.86rem;">Question ${idx + 1} / ${questions.length} • Score: ${score}</span>
        </div>
        <pre class="code-block" style="font-family:var(--font-sans); font-size:0.96rem; white-space:pre-wrap; background:var(--bg-soft);">${escapeHtml(q.question)}</pre>
        ${renderQuestionPrereqBar(q, title, `vq_${idx}`)}
        <div style="margin-top:12px;">
          ${q.options
            .map((opt, oi) => `<button class="quiz-option" data-oi="${oi}"><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`)
            .join("")}
        </div>
        <div id="v-exp" style="display:none; margin-top:10px;"></div>
        <div class="row-wrap" style="justify-content:flex-end; margin-top:12px;">
          <button class="btn-primary" id="v-next">${idx + 1 === questions.length ? "Finish" : "Next →"}</button>
        </div>
      </div>
    `;

    bindPrereqHandlers(container, null);
    container.querySelectorAll(".quiz-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (locked) return;
        locked = true;
        const chosen = Number(btn.dataset.oi);
        container.querySelectorAll(".quiz-option").forEach((b, oi) => {
          b.disabled = true;
          if (oi === q.answerIndex) b.classList.add("correct");
          else if (oi === chosen) b.classList.add("wrong");
        });
        if (chosen === q.answerIndex) score += 1;
        else recordWrongAttemptToSRS(q, chosen, { source: title, kind: "mistake" });
        const exp = container.querySelector("#v-exp");
        exp.style.display = "block";
        exp.innerHTML = renderOptionAutopsy(q, chosen, { source: title, speakText: q.question });
        bindOptionAutopsyHandlers(exp, q, { chosenIndex: chosen, source: title });
      });
    });

    container.querySelector("#v-next").addEventListener("click", () => {
      idx += 1;
      render();
    });
  }

  render();
}

function speakSentence(text) {
  if (!("speechSynthesis" in window)) {
    showToast("Browser speech synthesis unavailable here.", { skipWinCount: true });
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text || "").replace(/_______/g, "blank"));
    u.rate = 0.92;
    u.lang = "en-US";
    window.speechSynthesis.speak(u);
  } catch {
    // Graceful no-op if speech API blocks
  }
}

function mountLearnEnglishWithExamples(container) {
  let viewMode = "blanks"; // "blanks" | "rules"
  let catFilter = "All";
  let studyOpenAll = false;
  const solvedSet = new Set(APP_STATE.progress.learnEnglishSolved || []);
  const pickedMap = {};
  const openIds = new Set();

  function paint() {
    const cats = ["All", ...new Set(FILL_BLANK_EXAMPLE_LAB.map((q) => q.category))];
    const list = FILL_BLANK_EXAMPLE_LAB.filter((q) => catFilter === "All" || q.category === catFilter);

    container.innerHTML = `
      <div class="hero-banner" style="margin-bottom:16px;">
        <div class="row-wrap" style="justify-content:space-between; gap:10px;">
          <div>
            <span class="badge green">LEARN FROM ABSOLUTE ZERO • ${solvedSet.size}/${FILL_BLANK_EXAMPLE_LAB.length} BLANKS MASTERED • ${ZERO_TO_PRO_ENGLISH_RULES.length} FOUNDATIONAL RULES</span>
            <h2 style="margin:8px 0 4px;">Learn English With Examples (Fill-in-the-Blanks + Near-Option Breakdown)</h2>
            <p class="muted" style="margin:0; max-width:850px;">
              Built assuming <strong>zero prior grammar knowledge</strong>: see how every sentence hides a <strong>WHO / WHEN / WHERE / HOW</strong> clue, test yourself on 4 very close trap options, and read an example sentence showing <strong>why each option fits or fails</strong>.
            </p>
          </div>
          <div class="row-wrap">
            <button type="button" class="btn-sm ${viewMode === "blanks" ? "btn-primary" : "btn-secondary"}" id="le-view-blanks">🧪 Near-Option Fill Blanks (${FILL_BLANK_EXAMPLE_LAB.length})</button>
            <button type="button" class="btn-sm ${viewMode === "rules" ? "btn-primary" : "btn-secondary"}" id="le-view-rules">📖 All ${ZERO_TO_PRO_ENGLISH_RULES.length} Zero-Start Rules</button>
          </div>
        </div>
      </div>

      ${
        viewMode === "rules"
          ? `
        <div class="stack-md">
          ${ZERO_TO_PRO_ENGLISH_RULES.map(
            (r) => `
            <div class="card stack-sm" style="border-color: rgba(99,102,241,0.35);">
              <div class="row-wrap" style="justify-content:space-between;">
                <span class="badge">${escapeHtml(r.level)}</span>
                <span class="badge green">${escapeHtml(r.clueTag)}</span>
              </div>
              <h3 style="margin:2px 0;">${escapeHtml(r.title)}</h3>
              <p style="margin:0; font-size:0.94rem; line-height:1.6;">${escapeHtml(r.plainRule)}</p>
              <div class="callout" style="margin:0; font-family:var(--font-mono); font-size:0.83rem;"><strong>Pattern:</strong> ${escapeHtml(r.formula)}</div>
              <div class="grid-2">
                <div class="callout bad" style="margin:0;"><strong>❌ Common Beginner Mistake:</strong> ${escapeHtml(r.wrongExample)}</div>
                <div class="callout good" style="margin:0;">
                  <strong>✅ Correct With Reason:</strong> ${escapeHtml(r.rightExample)}
                  <div style="margin-top:6px;"><button type="button" class="btn-secondary btn-sm le-speak" data-txt="${escapeHtml(r.rightExample)}">🔊 Listen Sentence</button></div>
                </div>
              </div>
              <div class="muted" style="font-size:0.85rem;"><strong>💡 Exam Shortcut:</strong> ${escapeHtml(r.tip)}</div>
            </div>
          `
          ).join("")}
        </div>
      `
          : `
        <div class="card" style="margin-bottom:16px;">
          <div class="row-wrap" style="justify-content:space-between; gap:10px;">
            <div class="row-wrap">
              ${cats.map((c) => `<button type="button" class="btn-sm ${catFilter === c ? "btn-primary" : "btn-secondary"} le-cat-btn" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join("")}
            </div>
            <div class="row-wrap">
              <button type="button" class="btn-sm ${!studyOpenAll ? "btn-primary" : "btn-secondary"}" id="le-mode-test">🧪 Quiz Mode</button>
              <button type="button" class="btn-sm ${studyOpenAll ? "btn-primary" : "btn-secondary"}" id="le-mode-study">📖 Show All ${list.length * 4} Option Examples</button>
            </div>
          </div>
        </div>

        <div class="stack-md">
          ${list
            .map((q, idx) => {
              const picked = pickedMap[q.id];
              const isOpen = studyOpenAll || openIds.has(q.id);
              const isSolved = solvedSet.has(q.id);
              const filledText = q.sentence.replace("_______", `[ ${q.options[q.answerIndex]} ]`);
              const displaySentence = isOpen || picked !== undefined
                ? escapeHtml(q.sentence).replace("_______", `<span style="padding:2px 8px; border-radius:6px; background:rgba(16,185,129,0.2); border:1px solid var(--green); color:var(--green); font-weight:700;">${escapeHtml(q.options[q.answerIndex])}</span>`)
                : escapeHtml(q.sentence).replace("_______", `<span style="padding:2px 14px; border-bottom:2px dashed var(--cyan); color:var(--cyan); font-weight:700;">_______</span>`);

              return `
              <div class="card stack-sm" style="${isSolved ? "border-color: rgba(16,185,129,0.45);" : ""}">
                <div class="row-wrap" style="justify-content:space-between;">
                  <div class="row-wrap">
                    <span class="badge">${escapeHtml(q.category)}</span>
                    <span class="badge amber">${escapeHtml(q.clueBadge)}</span>
                  </div>
                  <div class="row-wrap">
                    ${isSolved ? `<span class="badge green">✓ Mastered</span>` : `<span class="muted" style="font-size:0.8rem;">Lab #${idx + 1}</span>`}
                    <button type="button" class="btn-secondary btn-sm le-speak" data-txt="${escapeHtml(filledText)}" title="Hear completed sentence">🔊 Listen</button>
                  </div>
                </div>

                <div style="font-size:1.05rem; line-height:1.62; font-weight:500; padding:10px 12px; border-radius:10px; background:var(--bg-soft); border:1px solid var(--border);">
                  ${displaySentence}
                </div>

                <div class="grid-2" style="gap:8px;">
                  ${q.options
                    .map((opt, oi) => {
                      let cls = "quiz-option le-opt";
                      if (picked !== undefined) {
                        if (oi === q.answerIndex) cls += " correct";
                        else if (oi === picked) cls += " wrong";
                      }
                      return `<button type="button" class="${cls}" data-qid="${q.id}" data-oi="${oi}"><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`;
                    })
                    .join("")}
                </div>

                <div class="row-wrap" style="justify-content:space-between;">
                  <button type="button" class="btn-secondary btn-sm le-toggle-btn" data-qid="${q.id}">
                    ${isOpen ? "▲ Hide 4-Option Breakdown" : "📖 Explain All 4 Near Options + Rule (Why / Where / When / How)"}
                  </button>
                  <button type="button" class="btn-secondary btn-sm le-pin-btn" data-qid="${q.id}">📌 Save Rule to Short Notes</button>
                </div>

                ${
                  isOpen
                    ? `
                  <div class="stack-sm" style="margin-top:6px; padding-top:10px; border-top:1px solid var(--border);">
                    <div class="callout good" style="margin:0;">
                      <strong>🎯 Rule (${escapeHtml(q.ruleTitle)}):</strong>
                      <div style="margin-top:4px; font-size:0.9rem;">${escapeHtml(q.ruleExplain)}</div>
                    </div>
                    <div class="grid-2" style="gap:10px;">
                      ${q.optionBreakdown
                        .map(
                          (ob, oi) => `
                        <div class="callout ${ob.fits ? "good" : ""}" style="margin:0; border-color:${ob.fits ? "var(--green)" : "var(--border)"};">
                          <div class="row-wrap" style="justify-content:space-between; margin-bottom:4px;">
                            <strong>${String.fromCharCode(65 + oi)}. "${escapeHtml(ob.option)}"</strong>
                            <span class="badge ${ob.fits ? "green" : "amber"}" style="font-size:0.68rem;">${escapeHtml(ob.role)}</span>
                          </div>
                          <div style="font-size:0.84rem; margin-bottom:6px; line-height:1.45;">${escapeHtml(ob.why)}</div>
                          <div style="font-size:0.82rem; padding:6px 8px; border-radius:7px; background:rgba(255,255,255,0.04);">
                            <strong>Example Sentence:</strong> "${escapeHtml(ob.example)}"
                            <button type="button" class="btn-secondary btn-sm le-speak" data-txt="${escapeHtml(ob.example)}" style="padding:1px 6px; font-size:0.7rem; margin-left:4px;">🔊</button>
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
              </div>
            `;
            })
            .join("")}
        </div>
      `
      }
    `;

    container.querySelector("#le-view-blanks")?.addEventListener("click", () => { viewMode = "blanks"; paint(); });
    container.querySelector("#le-view-rules")?.addEventListener("click", () => { viewMode = "rules"; paint(); });
    container.querySelector("#le-mode-test")?.addEventListener("click", () => { studyOpenAll = false; paint(); });
    container.querySelector("#le-mode-study")?.addEventListener("click", () => { studyOpenAll = true; paint(); });
    container.querySelectorAll(".le-cat-btn").forEach((b) => {
      b.addEventListener("click", () => { catFilter = b.dataset.cat; paint(); });
    });
    container.querySelectorAll(".le-speak").forEach((b) => {
      b.addEventListener("click", () => speakSentence(b.dataset.txt));
    });
    container.querySelectorAll(".le-toggle-btn").forEach((b) => {
      b.addEventListener("click", () => {
        if (openIds.has(b.dataset.qid)) openIds.delete(b.dataset.qid);
        else openIds.add(b.dataset.qid);
        paint();
      });
    });
    container.querySelectorAll(".le-opt").forEach((b) => {
      b.addEventListener("click", () => {
        const qid = b.dataset.qid;
        const chosen = Number(b.dataset.oi);
        const q = FILL_BLANK_EXAMPLE_LAB.find((x) => x.id === qid);
        if (!q) return;
        pickedMap[qid] = chosen;
        openIds.add(qid);
        if (chosen === q.answerIndex) {
          const isNew = !solvedSet.has(qid);
          solvedSet.add(qid);
          APP_STATE.progress.learnEnglishSolved = Array.from(solvedSet);
          saveProgress();
          if (isNew) {
            const r = b.getBoundingClientRect();
            burstCelebration(r.left + r.width / 2, Math.max(80, r.top));
            showToast(`Exact fit: "${q.options[chosen]}"! Every option example unlocked.`);
          }
        }
        paint();
      });
    });
    container.querySelectorAll(".le-pin-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const q = FILL_BLANK_EXAMPLE_LAB.find((x) => x.id === b.dataset.qid);
        if (!q) return;
        APP_STATE.progress.pinnedPaperNotes = APP_STATE.progress.pinnedPaperNotes || [];
        if (APP_STATE.progress.pinnedPaperNotes.some((x) => x.id === q.id)) {
          showToast("Already saved in Short Notes! 📌", { skipWinCount: true });
          return;
        }
        APP_STATE.progress.pinnedPaperNotes.unshift({
          id: q.id,
          topic: `English Rule: ${q.ruleTitle}`,
          badge: "Learn English",
          shortNotes: [
            `Clue: ${q.clueBadge}`,
            q.ruleExplain,
            ...q.optionBreakdown.map((o) => `${o.fits ? "✅" : "❌"} "${o.option}": ${o.example}`),
          ],
          pinnedAt: new Date().toISOString().slice(0, 10),
        });
        saveProgress();
        showToast("English rule & all 4 examples pinned to Short Notes! 📌");
      });
    });
  }

  paint();
}

export function renderVerbalModule(root) {
  let subtab = "learn";
  let cardIdx = 0;
  let flipped = false;
  let filterMode = "all";

  function getFilteredCards() {
    if (filterMode === "review") {
      const reviewSet = new Set(APP_STATE.progress.reviewVocab || []);
      const knownSet = new Set(APP_STATE.progress.knownVocab || []);
      const list = VOCAB_FLASHCARDS.filter((c) => reviewSet.has(c.id) || !knownSet.has(c.id));
      return list.length ? list : VOCAB_FLASHCARDS;
    }
    return VOCAB_FLASHCARDS;
  }

  function draw() {
    root.innerHTML = `
      <div class="subtabs">
        <button class="subtab ${subtab === "learn" ? "active" : ""}" data-st="learn">✨ Learn English with Example (${FILL_BLANK_EXAMPLE_LAB.length})</button>
        <button class="subtab ${subtab === "srs" ? "active" : ""}" data-st="srs">🔁 Review &amp; Confusable Pairs</button>
        <button class="subtab ${subtab === "guided" ? "active" : ""}" data-st="guided">4-Step Tense Lesson</button>
        <button class="subtab ${subtab === "flashcards" ? "active" : ""}" data-st="flashcards">30 High-ROI Flashcards</button>
        <button class="subtab ${subtab === "roots" ? "active" : ""}" data-st="roots">12 Word Roots (Unlock 100+ Words)</button>
        <button class="subtab ${subtab === "grammar" ? "active" : ""}" data-st="grammar">8 Grammar Rules From Zero</button>
        <button class="subtab ${subtab === "quiz" ? "active" : ""}" data-st="quiz">Verbal &amp; Grammar Quiz (12 Qs)</button>
      </div>
      <div id="verbal-body"></div>
    `;

    root.querySelectorAll(".subtab").forEach((b) => {
      b.addEventListener("click", () => {
        subtab = b.dataset.st;
        draw();
      });
    });

    const body = root.querySelector("#verbal-body");

    if (subtab === "learn") {
      mountLearnEnglishWithExamples(body);
    } else if (subtab === "srs") {
      mountDueReviewQueue(body, { defaultFilter: "vocab", heading: "Vocab & Confusable Word Spaced Review" });
    } else if (subtab === "guided") {
      mountEmbeddedGuidedLessons(body, ["english"], "English Tenses 4-Step Guided Lesson");
    } else if (subtab === "flashcards") {
      const deck = getFilteredCards();
      if (cardIdx >= deck.length) cardIdx = 0;
      const card = deck[cardIdx];
      const known = new Set(APP_STATE.progress.knownVocab || []);
      const review = new Set(APP_STATE.progress.reviewVocab || []);
      const isKnown = known.has(card.id);
      const richCard = VOCAB_MASTERY_DECK.find((v) => v.id === card.id) || card;

      body.innerHTML = `
        <div class="callout" style="margin-bottom:14px; display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
          <span><strong>💡 Upgrade:</strong> Want spaced repetition + cloze sentences + "Why NOT &amp; When To Use" for every word? Try the new <strong>Memory Lab (SM-2)</strong>!</span>
          <button type="button" class="btn-primary btn-sm" id="fc-open-memory">🧠 Open SM-2 Memory Lab →</button>
        </div>

        <div class="row-wrap" style="justify-content:space-between; margin-bottom:14px;">
          <div class="row-wrap">
            <button class="btn-sm ${filterMode === "all" ? "btn-primary" : "btn-secondary"}" id="fc-all">All (${VOCAB_FLASHCARDS.length})</button>
            <button class="btn-sm ${filterMode === "review" ? "btn-primary" : "btn-secondary"}" id="fc-rev">Need Practice Only</button>
          </div>
          <span class="muted" style="font-size:0.86rem;">Card ${cardIdx + 1} of ${deck.length} • Mastered: ${known.size}/${VOCAB_FLASHCARDS.length}</span>
        </div>

        <div class="flashcard" id="flashcard-el">
          <div class="row-wrap" style="justify-content:space-between;">
            <span class="badge">${escapeHtml(card.pos)} • Root: ${escapeHtml(card.root)}${richCard.tone ? ` • ${escapeHtml(richCard.tone)}` : ""}</span>
            <div class="row-wrap" style="gap:6px;">
              <button type="button" class="btn-secondary btn-sm" id="fc-speak-btn">🔊 Hear</button>
              <span class="badge ${isKnown ? "green" : "amber"}">${isKnown ? "Mastered" : review.has(card.id) ? "In Review" : flipped ? "Click card to hide" : "Click card to reveal"}</span>
            </div>
          </div>
          <div class="flashcard-word">${escapeHtml(card.word)}</div>
          ${
            flipped
              ? `
            <div style="margin-top:8px; font-size:1.05rem;"><strong>Meaning:</strong> ${escapeHtml(card.meaning)}</div>
            <div style="margin-top:8px; font-size:0.9rem;">
              <span class="badge green">Synonyms: ${escapeHtml(card.syn)}</span>
              <span class="badge red">Antonyms: ${escapeHtml(card.ant)}</span>
            </div>
            ${richCard.vividHook ? `<div class="callout good" style="margin-top:10px; font-size:0.86rem;"><strong>🎨 Vivid Hook:</strong> ${formatRichText(richCard.vividHook)}</div>` : ""}
            <div class="callout" style="margin-top:10px;"><strong>Placement Sentence:</strong> "${escapeHtml(card.example)}"</div>
          `
              : `<p class="muted" style="margin:6px 0 0;">Predict the meaning using the root above for 4 seconds, then click anywhere on this card to flip!</p>`
          }
        </div>

        <div class="row-wrap" style="justify-content:space-between; margin-top:14px;">
          <div class="row-wrap">
            <button class="btn-secondary" id="fc-prev">← Prev</button>
            <button class="btn-secondary" id="fc-flip">${flipped ? "Hide Meaning" : "Flip Card"}</button>
            <button class="btn-secondary" id="fc-next">Next →</button>
          </div>
          <div class="row-wrap">
            <button class="btn-danger btn-sm" id="fc-hard">🔁 Review Today (Again)</button>
            <button class="btn-success btn-sm" id="fc-know">✓ Good (+1–4d SM-2)</button>
          </div>
        </div>
      `;

      body.querySelector("#fc-open-memory")?.addEventListener("click", () => switchTab("memory"));
      body.querySelector("#fc-speak-btn")?.addEventListener("click", (ev) => {
        ev.stopPropagation();
        speakSentence(`${card.word}. ${card.meaning}`);
      });

      body.querySelector("#fc-all").addEventListener("click", () => {
        filterMode = "all";
        cardIdx = 0;
        flipped = false;
        draw();
      });
      body.querySelector("#fc-rev").addEventListener("click", () => {
        filterMode = "review";
        cardIdx = 0;
        flipped = false;
        draw();
      });
      body.querySelector("#flashcard-el").addEventListener("click", () => {
        flipped = !flipped;
        draw();
      });
      body.querySelector("#fc-flip").addEventListener("click", () => {
        flipped = !flipped;
        draw();
      });
      body.querySelector("#fc-prev").addEventListener("click", () => {
        cardIdx = (cardIdx - 1 + deck.length) % deck.length;
        flipped = false;
        draw();
      });
      body.querySelector("#fc-next").addEventListener("click", () => {
        cardIdx = (cardIdx + 1) % deck.length;
        flipped = false;
        draw();
      });
      body.querySelector("#fc-know").addEventListener("click", () => {
        applySm2Rating(card.id, 3, {
          kind: "vocab",
          title: card.word,
          subtitle: card.root,
          explanation: card.meaning,
          vividHook: richCard.vividHook || "",
          prompt: richCard.clozeQuestion || card.meaning,
          options: richCard.options || [],
          answerIndex: richCard.answerIndex ?? 0,
          optionBreakdown: richCard.optionBreakdown || null,
        });
        cardIdx = (cardIdx + 1) % deck.length;
        flipped = false;
        showToast(`Marked "${card.word}" mastered (SM-2 scheduled)!`);
        draw();
      });
      body.querySelector("#fc-hard").addEventListener("click", () => {
        applySm2Rating(card.id, 1, {
          kind: "vocab",
          title: card.word,
          subtitle: card.root,
          explanation: card.meaning,
          vividHook: richCard.vividHook || "",
          prompt: richCard.clozeQuestion || card.meaning,
          options: richCard.options || [],
          answerIndex: richCard.answerIndex ?? 0,
          optionBreakdown: richCard.optionBreakdown || null,
        });
        cardIdx = (cardIdx + 1) % deck.length;
        flipped = false;
        showToast(`Saved "${card.word}" into Today's Due SM-2 Queue.`);
        draw();
      });
    } else if (subtab === "roots") {
      body.innerHTML = `
        <div class="card" style="margin-bottom:16px;">
          <h3>Why Memorizing Random Dictionary Words Fails</h3>
          <p class="muted" style="margin:0;">English borrows heavily from Latin &amp; Greek roots. Learn <strong>1 root = guess 10 unfamiliar exam words</strong> immediately during Reading Comprehension &amp; Synonym rounds!</p>
        </div>
        <div class="grid-3">
          ${VOCAB_ROOTS.map(
            (r) => `
            <div class="card">
              <span class="badge">${escapeHtml(r.root)}</span>
              <div style="font-weight:700; margin:8px 0 4px;">Meaning: ${escapeHtml(r.meaning)}</div>
              <div class="muted" style="font-size:0.86rem;">Unlocks: ${escapeHtml(r.words)}</div>
            </div>
          `
          ).join("")}
        </div>
      `;
    } else if (subtab === "grammar") {
      body.innerHTML = `
        <div id="verbal-study-slot" style="margin-bottom:18px;"></div>
        <div class="stack-md">
          ${GRAMMAR_RULES.map(
            (g) => `
            <div class="card">
              <h3 style="margin-bottom:6px;">${escapeHtml(g.rule)}</h3>
              <p style="margin:0 0 10px;">${escapeHtml(g.explain)}</p>
              <div class="grid-2">
                <div class="callout bad"><strong>❌ Wrong:</strong> ${escapeHtml(g.wrong)}</div>
                <div class="callout good"><strong>✅ Right:</strong> ${escapeHtml(g.right)}</div>
              </div>
            </div>
          `
          ).join("")}
        </div>
      `;
      mountStudyGuideDeck(body.querySelector("#verbal-study-slot"), "verbal", {
        heading: "Sentence Correction, Para-Jumbles & RC Short Notes",
      });
    } else {
      mountSimpleQuiz(body, VERBAL_QUIZ, "verbal_quiz", "Verbal & Grammar Practice");
    }
  }

  draw();
}

function attachVoicePracticeWidget(container) {
  let mediaRecorder = null;
  let chunks = [];
  let audioUrl = null;

  container.innerHTML = `
    <div class="card">
      <h3>Self-Voice Practice &amp; Playback (100% Private Browser Mic)</h3>
      <p class="muted" style="font-size:0.86rem;">Hearing yourself speak exposes filler words ("umm", "basically", "like") and speed issues faster than anything else.</p>
      <div class="row-wrap">
        <button class="btn-primary" id="mic-start">🎙 Start Recording</button>
        <button class="btn-danger" id="mic-stop" disabled>⏹ Stop Recording</button>
        <span class="muted" id="mic-status" style="font-size:0.86rem;">Ready</span>
      </div>
      <div id="mic-player-box" style="margin-top:12px;"></div>
    </div>
  `;

  const startBtn = container.querySelector("#mic-start");
  const stopBtn = container.querySelector("#mic-stop");
  const statusEl = container.querySelector("#mic-status");
  const playerBox = container.querySelector("#mic-player-box");

  startBtn.addEventListener("click", async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      chunks = [];
      mediaRecorder = new MediaRecorder(stream);
      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };
      mediaRecorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunks, { type: "audio/webm" });
        if (audioUrl) URL.revokeObjectURL(audioUrl);
        audioUrl = URL.createObjectURL(blob);
        playerBox.innerHTML = `
          <audio controls src="${audioUrl}" style="width:100%;"></audio>
          <div class="callout" style="font-size:0.85rem;">Listen back: Did you pause 1 second between points? Were there any "umm / basically" fillers?</div>
        `;
      };
      mediaRecorder.start();
      startBtn.disabled = true;
      stopBtn.disabled = false;
      statusEl.textContent = "Recording... speak clearly!";
    } catch {
      statusEl.textContent = "Microphone unavailable or permission denied — you can still practice aloud with the timer!";
    }
  });

  stopBtn.addEventListener("click", () => {
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      mediaRecorder.stop();
      startBtn.disabled = false;
      stopBtn.disabled = true;
      statusEl.textContent = "Recording ready below.";
    }
  });
}

export function renderGDModule(root) {
  let subtab = "playbook";
  let selectedTopicId = GD_GUIDE.topics[0].id;
  let timerInterval = null;
  let seconds = 120;

  function stopGDClock() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function draw() {
    stopGDClock();
    root.innerHTML = `
      <div class="subtabs">
        <button class="subtab ${subtab === "playbook" ? "active" : ""}" data-st="playbook">From-Zero GD Playbook</button>
        <button class="subtab ${subtab === "topics" ? "active" : ""}" data-st="topics">Topic Bank (For / Against / Scripts)</button>
        <button class="subtab ${subtab === "sim" ? "active" : ""}" data-st="sim">GD Timer &amp; Voice Simulator</button>
      </div>
      <div id="gd-body"></div>
    `;

    root.querySelectorAll(".subtab").forEach((b) => {
      b.addEventListener("click", () => {
        subtab = b.dataset.st;
        draw();
      });
    });

    const body = root.querySelector("#gd-body");
    if (subtab === "playbook") {
      body.innerHTML = `
        <div class="stack-md">
          ${GD_GUIDE.rules
            .map(
              (r) => `
            <div class="card">
              <h3>${escapeHtml(r.title)}</h3>
              <ul style="padding-left:20px; margin:0;">
                ${r.points.map((p) => `<li style="margin-bottom:8px;">${escapeHtml(p)}</li>`).join("")}
              </ul>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    } else if (subtab === "topics") {
      const topic = GD_GUIDE.topics.find((t) => t.id === selectedTopicId) || GD_GUIDE.topics[0];
      body.innerHTML = `
        <div class="code-workspace">
          <div class="card stack-sm">
            <h3 style="margin-bottom:4px;">Select a Placement GD Topic</h3>
            ${GD_GUIDE.topics
              .map(
                (t) => `
              <button class="problem-list-item ${t.id === topic.id ? "active" : ""}" data-tid="${t.id}">
                <span><strong>${escapeHtml(t.category)}:</strong> ${escapeHtml(t.title)}</span>
              </button>
            `
              )
              .join("")}
          </div>
          <div class="card stack-md">
            <div>
              <span class="badge">${escapeHtml(topic.category)}</span>
              <h2 style="margin:8px 0 0;">${escapeHtml(topic.title)}</h2>
            </div>
            <div class="callout">
              <strong>Sample Opening Hook (First 15 Seconds):</strong>
              <div style="margin-top:4px;">"${escapeHtml(topic.opening)}"</div>
            </div>
            <div class="grid-2">
              <div class="callout good">
                <strong>Points Supporting (FOR):</strong>
                <ul style="padding-left:18px; margin:6px 0 0;">
                  ${topic.forPoints.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
                </ul>
              </div>
              <div class="callout warn">
                <strong>Counter / Nuance (AGAINST / RISKS):</strong>
                <ul style="padding-left:18px; margin:6px 0 0;">
                  ${topic.againstPoints.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
                </ul>
              </div>
            </div>
            <div style="background:var(--bg); border:1px solid var(--border); border-radius:9px; padding:12px;">
              <strong>Winning 2-Sentence Conclusion Summary:</strong>
              <div style="margin-top:4px;">"${escapeHtml(topic.summary)}"</div>
            </div>
          </div>
        </div>
      `;

      body.querySelectorAll("[data-tid]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedTopicId = btn.dataset.tid;
          draw();
        });
      });
    } else {
      const randomTopic = GD_GUIDE.topics[Math.floor(Math.random() * GD_GUIDE.topics.length)];
      body.innerHTML = `
        <div class="stack-md">
          <div class="card">
            <div class="row-wrap" style="justify-content:space-between;">
              <div>
                <span class="badge">LIVE GD DRILL</span>
                <h3 style="margin:8px 0 4px;" id="sim-topic">${escapeHtml(randomTopic.title)}</h3>
                <p class="muted" style="margin:0; font-size:0.86rem;">Step 1: Jot 3 SPELT points in 2 mins. Step 2: Speak your 45-second entry cleanly!</p>
              </div>
              <button class="btn-secondary btn-sm" id="new-gd-topic">Shuffle Topic</button>
            </div>
            <div class="row-wrap" style="margin-top:16px;">
              <div class="timer-box" id="gd-clock">02:00</div>
              <button class="btn-primary" id="gd-prep-btn">Start 2:00 Think Timer</button>
              <button class="btn-success" id="gd-speak-btn">Start 0:45 Speak Timer</button>
              <button class="btn-secondary" id="gd-stop-btn">Pause</button>
            </div>
            <textarea style="margin-top:14px; min-height:110px;" placeholder="Scratchpad: S (Social), P (Policy), E (Economic), L (Legal), T (Tech) + 1 concrete example..."></textarea>
          </div>
          <div id="gd-mic-slot"></div>
        </div>
      `;
      attachVoicePracticeWidget(body.querySelector("#gd-mic-slot"));

      const clockEl = body.querySelector("#gd-clock");
      function startCountdown(totalSec) {
        stopGDClock();
        registerTabCleanup(stopGDClock);
        seconds = totalSec;
        const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
        clockEl.textContent = fmt(seconds);
        timerInterval = setInterval(() => {
          if (!body.isConnected || APP_STATE.activeTab !== "gd") {
            stopGDClock();
            return;
          }
          seconds -= 1;
          clockEl.textContent = fmt(Math.max(0, seconds));
          if (seconds <= 0) {
            stopGDClock();
            showToast("Time's up! Review your clarity and conciseness.");
          }
        }, 1000);
      }

      body.querySelector("#gd-prep-btn").addEventListener("click", () => startCountdown(120));
      body.querySelector("#gd-speak-btn").addEventListener("click", () => startCountdown(45));
      body.querySelector("#gd-stop-btn").addEventListener("click", stopGDClock);
      body.querySelector("#new-gd-topic").addEventListener("click", () => {
        const pick = GD_GUIDE.topics[Math.floor(Math.random() * GD_GUIDE.topics.length)];
        body.querySelector("#sim-topic").textContent = pick.title;
      });
    }
  }

  draw();
}

export function renderPresentationModule(root) {
  let jamTimer = null;
  let jamPrompt = PRESENTATION_GUIDE.jamTopics[0];

  root.innerHTML = `
    <div class="grid-2" style="margin-bottom:18px;">
      <div class="card">
        <h3>4-Part Presentation Structure (Zero Rambling)</h3>
        <div class="stack-sm">
          ${PRESENTATION_GUIDE.formula
            .map(
              (f) => `
            <div class="callout">
              <strong>${escapeHtml(f.step)}</strong>
              <div style="font-size:0.88rem; margin-top:3px;">${escapeHtml(f.tip)}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="card">
        <h3>Anti-Panic &amp; Slide Rules</h3>
        <ul style="padding-left:20px;">
          ${PRESENTATION_GUIDE.antiPanicRules.map((r) => `<li style="margin-bottom:10px;">${escapeHtml(r)}</li>`).join("")}
        </ul>
        <div class="callout good">
          <strong>Secret Tip:</strong> Memorize ONLY your first 2 opening sentences and your last closing sentence. Knowing how you start and end eliminates 90% of stage fear!
        </div>
      </div>
    </div>

    <div class="card" style="margin-bottom:18px;">
      <h3>1-Minute Project Pitch Builder (Auto-Generates Your Technical Presentation!)</h3>
      <p class="muted" style="font-size:0.86rem;">Fill in 4 short phrases below — get a polished, interview-ready project presentation script.</p>
      <div class="grid-2">
        <div class="stack-sm">
          <input type="text" id="p-name" placeholder="Project Name (e.g. Smart Attendance Tracker)" />
          <input type="text" id="p-problem" placeholder="Problem Solved (e.g. manual roll calls wasted 10 mins per lecture)" />
          <input type="text" id="p-tech" placeholder="Tech Used (e.g. Python, Flask, SQLite & React)" />
          <input type="text" id="p-impact" placeholder="Measurable Outcome (e.g. cut check-in time to 20 seconds for 120 students)" />
          <button class="btn-primary" id="build-pitch-btn">Generate My 60-Sec Pitch</button>
        </div>
        <div class="callout" id="pitch-output" style="margin:0; display:flex; align-items:center;">
          Fill out the fields on the left and click Generate!
        </div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="row-wrap" style="justify-content:space-between;">
          <h3 style="margin:0;">Extempore / JAM (Just A Minute) Drill</h3>
          <button class="btn-secondary btn-sm" id="jam-shuffle">New Random Topic</button>
        </div>
        <div class="callout warn" id="jam-topic-box" style="font-size:1.05rem; font-weight:700; margin:12px 0;">
          "${escapeHtml(jamPrompt)}"
        </div>
        <div class="row-wrap">
          <div class="timer-box" id="jam-clock">01:00</div>
          <button class="btn-primary" id="jam-prep">15s Prep</button>
          <button class="btn-success" id="jam-go">60s Speak!</button>
        </div>
      </div>
      <div id="pres-mic-slot"></div>
    </div>
  `;

  attachVoicePracticeWidget(root.querySelector("#pres-mic-slot"));

  root.querySelector("#build-pitch-btn").addEventListener("click", () => {
    const name = root.querySelector("#p-name").value.trim() || "my capstone project";
    const prob = root.querySelector("#p-problem").value.trim() || "a slow, error-prone manual workflow";
    const tech = root.querySelector("#p-tech").value.trim() || "Python and SQL";
    const impact = root.querySelector("#p-impact").value.trim() || "faster turnaround and cleaner data";
    root.querySelector("#pitch-output").innerHTML = `
      <div>
        <strong>Your 60-Second Project Script:</strong>
        <p style="margin:8px 0 0;">
          "Earlier, ${escapeHtml(prob)}. To solve this, I built <strong>${escapeHtml(name)}</strong> using <strong>${escapeHtml(tech)}</strong>.
          My main responsibility was designing the core logic and handling edge cases cleanly. As a result, we achieved <strong>${escapeHtml(impact)}</strong>.
          If given more time, I would scale it with automated tests and cloud caching. I'd be happy to walk through any part of the architecture!"
        </p>
      </div>
    `;
  });

  function runJamTimer(sec) {
    clearInterval(jamTimer);
    registerTabCleanup(() => clearInterval(jamTimer));
    let left = sec;
    const clock = root.querySelector("#jam-clock");
    const fmt = (s) => `00:${String(s).padStart(2, "0")}`;
    clock.textContent = fmt(left);
    jamTimer = setInterval(() => {
      if (!root.isConnected || APP_STATE.activeTab !== "presentation") {
        clearInterval(jamTimer);
        return;
      }
      left -= 1;
      clock.textContent = fmt(Math.max(0, left));
      if (left <= 0) {
        clearInterval(jamTimer);
        showToast("JAM Timer finished!");
      }
    }, 1000);
  }

  root.querySelector("#jam-shuffle").addEventListener("click", () => {
    jamPrompt = PRESENTATION_GUIDE.jamTopics[Math.floor(Math.random() * PRESENTATION_GUIDE.jamTopics.length)];
    root.querySelector("#jam-topic-box").textContent = `"${jamPrompt}"`;
  });
  root.querySelector("#jam-prep").addEventListener("click", () => runJamTimer(15));
  root.querySelector("#jam-go").addEventListener("click", () => runJamTimer(60));
}
