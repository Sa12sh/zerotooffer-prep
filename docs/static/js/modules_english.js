import {
  ENGLISH_FOUNDATION_TABLES,
  ENGLISH_IRREGULAR_VERBS,
  ENGLISH_LEVELS_ROADMAP,
  ENGLISH_MASTERY_CONCEPTS,
  ENGLISH_MASTERY_QUIZ,
  ENGLISH_SPOKEN_TOOLKIT,
  ENGLISH_TRANSFORMATION_RULES,
  ENGLISH_TWELVE_TENSES,
} from "../data/english_mastery.js?v=1798740509";
import { APP_STATE, burstCelebration, escapeHtml, formatRichText, isLessonDone, saveProgress, showToast, switchTab } from "./app.js?v=1798740509";
import { bindOptionAutopsyHandlers, recordWrongAttemptToSRS, renderOptionAutopsy } from "./option_autopsy_ui.js?v=1798740509";
import { bindPrereqHandlers, renderQuestionPrereqBar } from "./prerequisite_engine.js?v=1798740509";
import { mountStudyGuideDeck } from "./study_notes_ui.js?v=1798740509";
import { getTwisterDailyStats, mountTongueTwistersTrainer } from "./modules_tongue_twisters.js?v=1798740509";

function speakEnglish(text) {
  const clean = String(text || "").replace(/`+/g, "");
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = "en-US";
    utter.rate = 0.94;
    window.speechSynthesis.speak(utter);
  } else {
    showToast("Browser Speech Synthesis not supported on this device.", { skipWinCount: true });
  }
}

export function renderEnglishMasteryModule(root) {
  let subtab = APP_STATE._englishSubtab || "path";
  APP_STATE._englishSubtab = null;
  let tenseFilter = "All";
  let quizLevel = "All";

  function draw() {
    const twStats = getTwisterDailyStats();
    root.innerHTML = `
      <div class="subtabs">
        <button type="button" class="subtab ${subtab === "path" ? "active" : ""}" data-st="path">📚 0. Complete Path</button>
        <button type="button" class="subtab ${subtab === "basics" ? "active" : ""}" data-st="basics">🔤 1. Basics (POS &amp; Prep)</button>
        <button type="button" class="subtab ${subtab === "tenses" ? "active" : ""}" data-st="tenses">⏰ 2. All 12 Tenses</button>
        <button type="button" class="subtab ${subtab === "grammar" ? "active" : ""}" data-st="grammar">⚖️ 3. Voice &amp; Conditionals</button>
        <button type="button" class="subtab ${subtab === "spoken" ? "active" : ""}" data-st="spoken">🎙️ 4. Spoken &amp; Phrasals</button>
        <button type="button" class="subtab ${subtab === "twisters" ? "active" : ""}" data-st="twisters">🗣️ 5. Daily Tongue Twisters (${twStats.completedQuotes}/3)</button>
        <button type="button" class="subtab ${subtab === "quiz" ? "active" : ""}" data-st="quiz">🧪 6. Level Quiz (${ENGLISH_MASTERY_QUIZ.length} Qs)</button>
      </div>
      <div id="en-body"></div>
    `;

    root.querySelectorAll(".subtab").forEach((b) => {
      b.addEventListener("click", () => {
        subtab = b.dataset.st;
        draw();
      });
    });

    const body = root.querySelector("#en-body");

    if (subtab === "path") {
      const doneCount = ENGLISH_MASTERY_CONCEPTS.filter((c) => isLessonDone(c.id)).length;
      body.innerHTML = `
        <div class="hero-banner" style="margin-bottom:18px;">
          <div class="row-wrap" style="justify-content:space-between;">
            <div>
              <span class="badge green" id="en-done-badge">BASIC TO ADVANCED ENGLISH • ${doneCount}/${ENGLISH_MASTERY_CONCEPTS.length} SAVED IN SHORT NOTES</span>
              <h2 style="margin-top:8px;">Learn English From Absolute Zero to Pro Fluency</h2>
              <p class="muted" style="margin:0; max-width:800px;">
                Follow Levels 1 → 5 step by step: Parts of Speech, Articles, Prepositions, All 12 Tenses, Conditionals, Active/Passive, Reported Speech, Advanced Grammar, and Spoken Confidence. Mark any lesson completed to automatically pin its 2-minute Short Notes to your <strong>Short Notes</strong> page!
              </p>
            </div>
            <div class="row-wrap">
              <button type="button" class="btn-primary" id="en-jump-twisters">🗣️ Daily Tongue Twisters (${twStats.dailyRepsDone}/${twStats.dailyRepsGoal} reps) →</button>
              <button type="button" class="btn-secondary" id="en-jump-quiz">🧪 Test Your Level (${ENGLISH_MASTERY_QUIZ.length} Qs)</button>
              <button type="button" class="btn-secondary" id="en-jump-notes">📌 Short Notes</button>
            </div>
          </div>
          <div class="grid-3" style="margin-top:14px;">
            ${ENGLISH_LEVELS_ROADMAP.map(
              (r) => `
              <div class="callout" style="margin:0;">
                <strong style="color:var(--accent-hover);">${escapeHtml(r.level)}</strong>
                <div style="font-size:0.81rem; margin-top:4px;">${escapeHtml(r.focus)}</div>
                <div class="muted" style="font-size:0.78rem; margin-top:4px;">Goal: ${escapeHtml(r.goal)}</div>
              </div>
            `
            ).join("")}
          </div>
        </div>
        <div id="en-study-deck-slot"></div>
      `;

      body.querySelector("#en-jump-twisters")?.addEventListener("click", () => {
        subtab = "twisters";
        draw();
      });
      body.querySelector("#en-jump-quiz")?.addEventListener("click", () => {
        subtab = "quiz";
        draw();
      });
      body.querySelector("#en-jump-notes")?.addEventListener("click", () => switchTab("cheats"));
      mountStudyGuideDeck(body.querySelector("#en-study-deck-slot"), "english", {
        heading: "10 Progressive English Lessons (Zero Basics → Advanced Fluency & Auto Short Notes)",
        onToggleComplete: () => {
          const b = body.querySelector("#en-done-badge");
          if (b) {
            const c = ENGLISH_MASTERY_CONCEPTS.filter((x) => isLessonDone(x.id)).length;
            b.textContent = `BASIC TO ADVANCED ENGLISH • ${c}/${ENGLISH_MASTERY_CONCEPTS.length} SAVED IN SHORT NOTES`;
          }
        },
      });
    } else if (subtab === "basics") {
      body.innerHTML = `
        <div class="stack-md">
          <div class="card">
            <span class="badge">STEP 1A • THE 8 BUILDING BLOCKS</span>
            <h3 style="margin:8px 0 10px;">8 Parts of Speech &amp; Uncountable Traps</h3>
            <div style="overflow-x:auto;">
              <table class="data-table">
                <thead><tr><th>Part</th><th>Job in Sentence</th><th>Examples</th><th>Golden Rule / Trap</th></tr></thead>
                <tbody>
                  ${ENGLISH_FOUNDATION_TABLES.partsOfSpeech
                    .map(
                      (r) => `
                    <tr>
                      <td><strong>${escapeHtml(r.pos)}</strong></td>
                      <td>${escapeHtml(r.job)}</td>
                      <td><code>${escapeHtml(r.example)}</code></td>
                      <td style="font-size:0.84rem;">${formatRichText(r.tip)}</td>
                    </tr>
                  `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </div>

          <div class="grid-2">
            <div class="card">
              <span class="badge amber">STEP 1B • PRONOUN CASES</span>
              <h3 style="margin:8px 0 10px;">Subject vs Object vs Possessive Pronouns</h3>
              <div class="stack-sm">
                ${ENGLISH_FOUNDATION_TABLES.pronouns
                  .map(
                    (p) => `
                  <div class="callout" style="margin:0;">
                    <div class="row-wrap" style="justify-content:space-between;">
                      <strong>${escapeHtml(p.role)}</strong>
                      <button type="button" class="btn-secondary btn-sm en-speak-btn" data-say="${escapeHtml(p.ex)}">🔊 Hear</button>
                    </div>
                    <div style="font-size:0.84rem; color:var(--cyan); margin-top:3px;"><code>${escapeHtml(p.forms)}</code></div>
                    <div style="font-size:0.84rem; margin-top:4px;">${formatRichText(p.ex)}</div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>

            <div class="card">
              <span class="badge green">STEP 1C • TIME &amp; PLACE PREPOSITIONS</span>
              <h3 style="margin:8px 0 10px;">AT / ON / IN / SINCE / FOR / BETWEEN</h3>
              <div class="stack-sm">
                ${ENGLISH_FOUNDATION_TABLES.prepositions
                  .map(
                    (pr) => `
                  <div class="callout" style="margin:0;">
                    <div class="row-wrap" style="justify-content:space-between;">
                      <strong>${escapeHtml(pr.prep)}</strong>
                      <button type="button" class="btn-secondary btn-sm en-speak-btn" data-say="${escapeHtml(pr.examples)}">🔊 Hear</button>
                    </div>
                    <div style="font-size:0.83rem; margin-top:2px;">${formatRichText(pr.rule)}</div>
                    <div class="muted" style="font-size:0.82rem; margin-top:3px;">${escapeHtml(pr.examples)}</div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </div>
      `;

      body.querySelectorAll(".en-speak-btn").forEach((b) => {
        b.addEventListener("click", () => speakEnglish(b.dataset.say));
      });
    } else if (subtab === "tenses") {
      const groups = ["All", "Present", "Past", "Future"];
      const list = ENGLISH_TWELVE_TENSES.filter((t) => tenseFilter === "All" || t.group === tenseFilter);
      body.innerHTML = `
        <div class="card" style="margin-bottom:16px;">
          <div class="row-wrap" style="justify-content:space-between;">
            <div>
              <span class="badge">COMPLETE TENSE TIMELINE</span>
              <h3 style="margin:6px 0 2px;">All 12 English Tenses — Formula, Meaning &amp; Common Mistake Fixed</h3>
            </div>
            <div class="row-wrap">
              ${groups.map((g) => `<button type="button" class="btn-sm ${tenseFilter === g ? "btn-primary" : "btn-secondary"} en-tf-btn" data-g="${g}">${g === "All" ? "All 12 Tenses" : `${g} (4)`}</button>`).join("")}
            </div>
          </div>
        </div>

        <div class="grid-2" style="margin-bottom:18px;">
          ${list
            .map(
              (t) => `
            <div class="card stack-sm">
              <div class="row-wrap" style="justify-content:space-between;">
                <span class="badge ${t.group === "Present" ? "green" : t.group === "Past" ? "amber" : ""}">${escapeHtml(t.group)}</span>
                <button type="button" class="btn-secondary btn-sm en-speak-btn" data-say="${escapeHtml(t.ex)}">🔊 Play Example</button>
              </div>
              <h3 style="margin:0;">${escapeHtml(t.name)}</h3>
              <div><code>${escapeHtml(t.formula)}</code></div>
              <div class="muted" style="font-size:0.85rem;"><strong>When to use:</strong> ${formatRichText(t.use)}</div>
              <div class="callout good" style="margin:0; font-size:0.86rem;"><strong>Example:</strong> ${escapeHtml(t.ex)}</div>
              <div class="callout warn" style="margin:0; font-size:0.83rem;">${formatRichText(t.fix)}</div>
            </div>
          `
            )
            .join("")}
        </div>

        <div class="card">
          <span class="badge amber">V1 • V2 • V3 ESSENTIAL IRREGULAR VERBS</span>
          <h3 style="margin:8px 0 10px;">High-Frequency Irregular Verbs &amp; Confused Forms</h3>
          <div style="overflow-x:auto;">
            <table class="data-table">
              <thead><tr><th>Base (V1)</th><th>Past (V2)</th><th>Past Participle (V3)</th><th>Key Exam / Speaking Trap</th></tr></thead>
              <tbody>
                ${ENGLISH_IRREGULAR_VERBS.map(
                  (v) => `
                  <tr>
                    <td><strong>${escapeHtml(v.v1)}</strong></td>
                    <td><code>${escapeHtml(v.v2)}</code></td>
                    <td><code>${escapeHtml(v.v3)}</code></td>
                    <td style="font-size:0.84rem;">${formatRichText(v.trap)}</td>
                  </tr>
                `
                ).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;

      body.querySelectorAll(".en-tf-btn").forEach((b) => {
        b.addEventListener("click", () => {
          tenseFilter = b.dataset.g;
          draw();
        });
      });
      body.querySelectorAll(".en-speak-btn").forEach((b) => {
        b.addEventListener("click", () => speakEnglish(b.dataset.say));
      });
    } else if (subtab === "grammar") {
      body.innerHTML = `
        <div class="stack-md">
          <div class="card">
            <span class="badge">CONDITIONALS 0 • 1 • 2 • 3</span>
            <h3 style="margin:8px 0 10px;">Mastering "If..." Sentences Cleanly</h3>
            <div class="grid-2">
              ${ENGLISH_TRANSFORMATION_RULES.conditionals
                .map(
                  (c) => `
                <div class="callout" style="margin:0;">
                  <strong>${escapeHtml(c.type)}</strong>
                  <div style="margin:4px 0;"><code>${escapeHtml(c.formula)}</code></div>
                  <div style="font-size:0.86rem; color:var(--green);">${escapeHtml(c.example)}</div>
                  <div class="muted" style="font-size:0.81rem; margin-top:4px;">${formatRichText(c.note)}</div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>

          <div class="grid-2">
            <div class="card">
              <span class="badge green">ACTIVE ↔ PASSIVE VOICE</span>
              <h3 style="margin:8px 0 10px;">Tense-Preserving <code>BE + V3</code> Table</h3>
              <table class="data-table">
                <thead><tr><th>Tense</th><th>Active</th><th>Passive (<code>be + V3</code>)</th></tr></thead>
                <tbody>
                  ${ENGLISH_TRANSFORMATION_RULES.voiceTable
                    .map((r) => `<tr><td><strong>${escapeHtml(r.tense)}</strong></td><td>${escapeHtml(r.active)}</td><td>${escapeHtml(r.passive)}</td></tr>`)
                    .join("")}
                </tbody>
              </table>
            </div>

            <div class="card">
              <span class="badge amber">PUNCTUATION &amp; WRITING MECHANICS</span>
              <h3 style="margin:8px 0 10px;">Semicolon, Colon, Apostrophe &amp; Comma Splice</h3>
              <div class="stack-sm">
                ${ENGLISH_TRANSFORMATION_RULES.punctuation
                  .map(
                    (p) => `
                  <div style="border:1px solid var(--border); border-radius:10px; padding:10px;">
                    <strong>${escapeHtml(p.mark)}</strong>
                    <div style="font-size:0.83rem; color:var(--red); margin-top:3px;">❌ ${escapeHtml(p.wrong)}</div>
                    <div style="font-size:0.83rem; color:var(--green);">✅ ${escapeHtml(p.right)}</div>
                    <div class="muted" style="font-size:0.8rem; margin-top:3px;">${formatRichText(p.rule)}</div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          </div>

          <div class="card">
            <span class="badge red">INSTANT FLUENCY UPGRADE • FIX COMMON INDIANISMS</span>
            <h3 style="margin:8px 0 10px;">Stop Translating Literally — Say It Naturally!</h3>
            <div class="grid-2">
              ${ENGLISH_TRANSFORMATION_RULES.indianisms
                .map(
                  (ind) => `
                <div class="callout" style="margin:0;">
                  <div style="font-size:0.85rem; color:var(--red);">❌ ${escapeHtml(ind.wrong)}</div>
                  <div style="font-size:0.86rem; color:var(--green); font-weight:600; margin-top:3px;">✅ ${escapeHtml(ind.right)}</div>
                  <div class="muted" style="font-size:0.8rem; margin-top:4px;">${formatRichText(ind.why)}</div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        </div>
      `;
    } else if (subtab === "spoken") {
      body.innerHTML = `
        <div class="stack-md">
          <div class="card">
            <div class="row-wrap" style="justify-content:space-between;">
              <div>
                <span class="badge green">INTERACTIVE AUDIO DIALOGUES</span>
                <h3 style="margin:8px 0 2px;">Real-World Interview, GD &amp; Email Roleplays</h3>
                <p class="muted" style="margin:0; font-size:0.85rem;">Listen to native pacing first, then speak each line aloud twice without rushing.</p>
              </div>
              <button type="button" class="btn-secondary btn-sm" id="en-go-mic">🎙 Practice Recording Voice →</button>
            </div>
            <div class="grid-2" style="margin-top:14px;">
              ${ENGLISH_SPOKEN_TOOLKIT.dialogues
                .map(
                  (d) => `
                <div class="callout stack-sm" style="margin:0;">
                  <div class="row-wrap" style="justify-content:space-between;">
                    <span class="badge">${escapeHtml(d.context)}</span>
                    <button type="button" class="btn-primary btn-sm en-speak-btn" data-say="${escapeHtml(d.lines.join(" "))}">🔊 Play Audio</button>
                  </div>
                  <strong>${escapeHtml(d.title)}</strong>
                  ${d.lines.map((ln) => `<div style="font-size:0.86rem;">${escapeHtml(ln)}</div>`).join("")}
                </div>
              `
                )
                .join("")}
            </div>
          </div>

          <div class="grid-2">
            <div class="card">
              <span class="badge">TOP 12 PHRASAL VERBS</span>
              <h3 style="margin:8px 0 10px;">Daily Engineering &amp; Exam Phrasal Verbs</h3>
              <div class="stack-sm">
                ${ENGLISH_SPOKEN_TOOLKIT.phrasalVerbs
                  .map(
                    (pv) => `
                  <div class="callout" style="margin:0; font-size:0.85rem;">
                    <strong>${escapeHtml(pv.pv)}</strong> — ${escapeHtml(pv.meaning)}
                    <div class="muted" style="font-size:0.81rem; margin-top:2px;">"${escapeHtml(pv.ex)}"</div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>

            <div class="card">
              <span class="badge amber">SILENT LETTERS &amp; CONFUSABLE PAIRS</span>
              <h3 style="margin:8px 0 10px;">Pronounce &amp; Choose Accurately</h3>
              <div class="stack-sm">
                ${ENGLISH_SPOKEN_TOOLKIT.silentLettersAndConfusables
                  .map(
                    (item) => `
                  <div class="callout" style="margin:0; font-size:0.85rem;">
                    <div class="row-wrap" style="justify-content:space-between;">
                      <strong>${escapeHtml(item.word)}</strong>
                      <button type="button" class="btn-secondary btn-sm en-speak-btn" data-say="${escapeHtml(item.word)}">🔊 Say</button>
                    </div>
                    <div class="muted" style="font-size:0.82rem; margin-top:3px;">${formatRichText(item.note)}</div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </div>
      `;

      body.querySelector("#en-go-mic")?.addEventListener("click", () => switchTab("presentation"));
      body.querySelectorAll(".en-speak-btn").forEach((b) => {
        b.addEventListener("click", () => speakEnglish(b.dataset.say));
      });
    } else if (subtab === "twisters") {
      mountTongueTwistersTrainer(body);
    } else {
      const levels = ["All", ...new Set(ENGLISH_MASTERY_QUIZ.map((q) => q.level))];
      const filtered = ENGLISH_MASTERY_QUIZ.filter((q) => quizLevel === "All" || q.level === quizLevel);
      mountLevelQuiz(body, filtered, levels);
    }
  }

  function mountLevelQuiz(container, questions, levels) {
    let list = [...questions];
    let idx = 0;
    let score = 0;

    function paintQuiz() {
      if (idx >= list.length) {
        const pct = Math.round((score / Math.max(1, list.length)) * 100);
        APP_STATE.progress.quizScores = APP_STATE.progress.quizScores || {};
        APP_STATE.progress.quizScores.english = `${score}/${list.length} (${pct}%)`;
        saveProgress();
        if (pct >= 70) {
          burstCelebration();
          showToast(`English Quiz Complete: ${score}/${list.length} (${pct}%)!`);
        }
        container.innerHTML = `
          <div class="card stack-sm">
            <span class="badge ${pct >= 70 ? "green" : "amber"}">LEVEL QUIZ COMPLETE</span>
            <h3 style="margin:4px 0;">Score: ${score} / ${list.length} (${pct}%)</h3>
            <p class="muted" style="margin:0;">Repeat or try another level until every tense, conditional, and grammar trap clicks effortlessly.</p>
            <div class="row-wrap">
              <button type="button" class="btn-primary" id="enq-retry">🔁 Shuffle &amp; Retry</button>
              <button type="button" class="btn-secondary" id="enq-all">Show All 30 Qs</button>
            </div>
          </div>
        `;
        container.querySelector("#enq-retry").addEventListener("click", () => {
          list = [...questions].sort(() => Math.random() - 0.5);
          idx = 0;
          score = 0;
          paintQuiz();
        });
        container.querySelector("#enq-all").addEventListener("click", () => {
          quizLevel = "All";
          draw();
        });
        return;
      }

      const q = list[idx];
      let locked = false;
      container.innerHTML = `
        <div class="card" style="margin-bottom:14px;">
          <div class="row-wrap" style="justify-content:space-between;">
            <div class="row-wrap">
              ${levels
                .map(
                  (lv) => `<button type="button" class="btn-sm ${quizLevel === lv ? "btn-primary" : "btn-secondary"} enq-lv-btn" data-lv="${escapeHtml(lv)}">${escapeHtml(lv)}</button>`
                )
                .join("")}
            </div>
            <span class="muted" style="font-size:0.84rem;">Question ${idx + 1} / ${list.length} • Score: ${score}</span>
          </div>
        </div>

        <div class="card">
          <div class="row-wrap" style="justify-content:space-between; margin-bottom:10px;">
            <div class="row-wrap">
              <span class="badge amber">${escapeHtml(q.level)}</span>
              <span class="badge">${escapeHtml(q.topic)}</span>
            </div>
            <button type="button" class="btn-secondary btn-sm" id="enq-hear">🔊 Read Aloud</button>
          </div>
          <div class="code-block" style="font-family:var(--font-sans); font-size:0.97rem; white-space:pre-wrap; background:var(--bg-soft); line-height:1.58;">${formatRichText(q.question)}</div>
          ${renderQuestionPrereqBar(q, "English Mastery", `enq_${idx}`)}
          <div style="margin-top:12px;">
            ${q.options
              .map(
                (opt, oi) => `<button type="button" class="quiz-option enq-opt" data-oi="${oi}"><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`
              )
              .join("")}
          </div>
          <div id="enq-exp" style="display:none; margin-top:10px;"></div>
          <div class="row-wrap" style="justify-content:flex-end; margin-top:12px;">
            <button type="button" class="btn-primary" id="enq-next">${idx + 1 === list.length ? "Finish Quiz" : "Next →"}</button>
          </div>
        </div>
      `;

      container.querySelectorAll(".enq-lv-btn").forEach((b) => {
        b.addEventListener("click", () => {
          quizLevel = b.dataset.lv;
          draw();
        });
      });
      bindPrereqHandlers(container, null);
      container.querySelector("#enq-hear")?.addEventListener("click", () => speakEnglish(q.question));
      container.querySelectorAll(".enq-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (locked) return;
          locked = true;
          const chosen = Number(btn.dataset.oi);
          container.querySelectorAll(".enq-opt").forEach((b, oi) => {
            b.disabled = true;
            if (oi === q.answerIndex) b.classList.add("correct");
            else if (oi === chosen) b.classList.add("wrong");
          });
          if (chosen === q.answerIndex) score += 1;
          else recordWrongAttemptToSRS(q, chosen, { source: "English Mastery Quiz", kind: "mistake" });
          const exp = container.querySelector("#enq-exp");
          exp.style.display = "block";
          exp.innerHTML = renderOptionAutopsy(q, chosen, { source: "English Mastery Quiz", speakText: q.question });
          bindOptionAutopsyHandlers(exp, q, { chosenIndex: chosen, source: "English Mastery Quiz" });
        });
      });
      container.querySelector("#enq-next").addEventListener("click", () => {
        idx += 1;
        paintQuiz();
      });
    }

    paintQuiz();
  }

  draw();
}
