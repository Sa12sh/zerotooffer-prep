import {
  APTITUDE_FOUNDATION,
  APTITUDE_LESSONS,
  APTITUDE_QUIZ,
  REASONING_LESSONS,
  REASONING_QUIZ,
} from "../data/aptitude_reasoning.js?v=1798613512";
import { DI_CURRICULUM } from "../data/mock_papers.js?v=1798613512";
import { APP_STATE, escapeHtml, isLessonDone, registerTabCleanup, saveProgress, showToast, toggleLessonDone } from "./app.js?v=1798613512";
import { bindConfidenceBar, formatPriorityMissBanner, mountEmbeddedGuidedLessons, renderConfidenceBarHtml } from "./applied_learning.js?v=1798613512";
import { bindOptionAutopsyHandlers, recordWrongAttemptToSRS, renderOptionAutopsy } from "./option_autopsy_ui.js?v=1798613512";
import { bindPrereqHandlers, renderQuestionPrereqBar } from "./prerequisite_engine.js?v=1798613512";
import { mountStudyGuideDeck } from "./study_notes_ui.js?v=1798613512";

function renderQuizEngine(container, quizList, quizKey, title, timedSeconds = 0) {
  let idx = 0;
  let score = 0;
  let answered = false;
  let timerId = null;
  let secondsLeft = timedSeconds;

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function paint() {
    stopTimer();
    if (idx >= quizList.length) {
      APP_STATE.progress.quizScores = APP_STATE.progress.quizScores || {};
      APP_STATE.progress.quizScores[quizKey] = `${score}/${quizList.length}`;
      saveProgress();
      const pct = Math.round((score / quizList.length) * 100);
      container.innerHTML = `
        <div class="card">
          <span class="badge ${pct >= 70 ? "green" : "amber"}">ROUND COMPLETE</span>
          <h3 style="margin-top:8px;">${escapeHtml(title)} — Score: ${score} / ${quizList.length} (${pct}%)</h3>
          <p class="muted">${pct >= 75 ? "Strong Round-1 accuracy! Move on to the next module or try timed mode." : "Review the step-by-step explanations on the lessons tab, then retry!"}</p>
          <button class="btn-primary" id="retry-quiz-btn">Restart Practice</button>
        </div>
      `;
      container.querySelector("#retry-quiz-btn").addEventListener("click", () => {
        idx = 0;
        score = 0;
        answered = false;
        secondsLeft = timedSeconds;
        paint();
      });
      return;
    }

    const q = quizList[idx];
    answered = false;

    container.innerHTML = `
      <div class="card">
        <div class="row-wrap" style="justify-content:space-between; margin-bottom:10px;">
          <div class="row-wrap">
            <span class="badge">${escapeHtml(q.topic)}</span>
            <span class="muted" style="font-size:0.86rem;">Question ${idx + 1} of ${quizList.length} • Score: ${score}</span>
          </div>
          ${timedSeconds > 0 ? `<span class="badge amber" id="q-timer">⏱ ${secondsLeft}s</span>` : ""}
        </div>

        <pre class="code-block" style="font-family:var(--font-sans); font-size:0.98rem; white-space:pre-wrap; background:var(--bg-soft);">${escapeHtml(q.question)}</pre>
        ${renderQuestionPrereqBar(q, title, `qr_${idx}`)}
        ${renderConfidenceBarHtml(`qr_${idx}`)}

        <div id="options-box" style="margin-top:12px;">
          ${q.options
            .map(
              (opt, oi) => `
              <button class="quiz-option" data-oi="${oi}">
                <strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}
              </button>
            `
            )
            .join("")}
        </div>

        <div id="explain-box" style="display:none; margin-top:12px;"></div>
        <div class="row-wrap" style="justify-content:space-between; margin-top:14px;">
          <button class="btn-secondary btn-sm" id="prev-q-btn" ${idx === 0 ? "disabled" : ""}>← Previous</button>
          <button class="btn-primary" id="next-q-btn">${idx + 1 === quizList.length ? "Finish Quiz" : "Next Question →"}</button>
        </div>
      </div>
    `;

    if (timedSeconds > 0) {
      secondsLeft = timedSeconds;
      const timerEl = container.querySelector("#q-timer");
      registerTabCleanup(stopTimer);
      timerId = setInterval(() => {
        if (!container.isConnected) {
          stopTimer();
          return;
        }
        secondsLeft -= 1;
        if (timerEl) timerEl.textContent = `⏱ ${Math.max(0, secondsLeft)}s`;
        if (secondsLeft <= 0) {
          stopTimer();
          if (!answered) {
            revealAnswer(-1);
          }
        }
      }, 1000);
    }

    function revealAnswer(chosenIdx) {
      if (answered) return;
      answered = true;
      stopTimer();
      const conf = getConf();
      const buttons = container.querySelectorAll(".quiz-option");
      buttons.forEach((btn, oi) => {
        btn.disabled = true;
        if (oi === q.answerIndex) btn.classList.add("correct");
        else if (oi === chosenIdx) btn.classList.add("wrong");
      });
      if (chosenIdx === q.answerIndex) {
        score += 1;
      } else if (chosenIdx >= 0) {
        recordWrongAttemptToSRS(q, chosenIdx, { source: title, kind: "mistake", confidence: conf });
      }
      const exp = container.querySelector("#explain-box");
      exp.style.display = "block";
      exp.innerHTML = `${chosenIdx >= 0 && chosenIdx !== q.answerIndex ? formatPriorityMissBanner(conf) : ""}${renderOptionAutopsy(q, chosenIdx, { source: title })}`;
      bindOptionAutopsyHandlers(exp, q, { chosenIndex: chosenIdx, source: title });
    }

    bindPrereqHandlers(container, null);
    const getConf = bindConfidenceBar(container, `qr_${idx}`);
    container.querySelectorAll(".quiz-option").forEach((btn) => {
      btn.addEventListener("click", () => revealAnswer(Number(btn.dataset.oi)));
    });
    container.querySelector("#next-q-btn").addEventListener("click", () => {
      idx += 1;
      paint();
    });
    container.querySelector("#prev-q-btn").addEventListener("click", () => {
      if (idx > 0) {
        idx -= 1;
        paint();
      }
    });
  }

  paint();
}

export function renderAptitudeModule(root) {
  let subtab = "zero";

  function draw() {
    root.innerHTML = `
      <div class="subtabs">
        <button class="subtab ${subtab === "zero" ? "active" : ""}" data-st="zero">Step 0: Zero-Fear Math Tricks</button>
        <button class="subtab ${subtab === "lessons" ? "active" : ""}" data-st="lessons">8 From-Scratch Lessons</button>
        <button class="subtab ${subtab === "guided" ? "active" : ""}" data-st="guided">4-Step Guided (Pct &amp; Bayes)</button>
        <button class="subtab ${subtab === "di" ? "active" : ""}" data-st="di">Data Interpretation (DI)</button>
        <button class="subtab ${subtab === "practice" ? "active" : ""}" data-st="practice">Practice Bank (24 Qs)</button>
        <button class="subtab ${subtab === "sprint" ? "active" : ""}" data-st="sprint">Timed 60s Round-1 Sprint</button>
      </div>
      <div id="apt-body"></div>
    `;

    root.querySelectorAll(".subtab").forEach((b) => {
      b.addEventListener("click", () => {
        subtab = b.dataset.st;
        draw();
      });
    });

    const body = root.querySelector("#apt-body");
    if (subtab === "zero") {
      body.innerHTML = `
        <div class="grid-2">
          <div class="card">
            <h3>Fraction ↔ Percentage Cheat Table</h3>
            <p class="muted" style="font-size:0.86rem;">Memorize this 12-row table and you instantly cut your calculation time in half on TCS, Infosys, and Accenture tests.</p>
            <table class="data-table">
              <thead><tr><th>Fraction</th><th>Percentage</th><th>Decimal</th></tr></thead>
              <tbody>
                ${APTITUDE_FOUNDATION.fractions
                  .map((r) => `<tr><td><strong>${r.frac}</strong></td><td>${r.pct}</td><td>${r.dec}</td></tr>`)
                  .join("")}
              </tbody>
            </table>
          </div>
          <div class="stack-md">
            <div class="card">
              <h3>4 Mental Shortcuts (Stop Long Multiplication!)</h3>
              <div class="stack-sm">
                ${APTITUDE_FOUNDATION.mentalTricks
                  .map(
                    (m) => `
                  <div class="callout">
                    <strong>${escapeHtml(m.title)}</strong>
                    <div style="font-size:0.88rem; margin-top:4px;">${escapeHtml(m.example)}</div>
                    <div class="muted" style="font-size:0.82rem; margin-top:3px;">Why it matters: ${escapeHtml(m.why)}</div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
            <div class="card">
              <h3>Divisibility Quick Rules</h3>
              <table class="data-table">
                <thead><tr><th>Divisor</th><th>Check Rule</th></tr></thead>
                <tbody>
                  ${APTITUDE_FOUNDATION.divisibility
                    .map((d) => `<tr><td><strong>${d.num}</strong></td><td>${escapeHtml(d.rule)}</td></tr>`)
                    .join("")}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    } else if (subtab === "lessons") {
      body.innerHTML = `
        <div id="apt-study-slot" style="margin-bottom:18px;"></div>
        <div class="stack-md">
          ${APTITUDE_LESSONS.map((l) => {
            const done = isLessonDone(l.id);
            return `
              <div class="card">
                <div class="row-wrap" style="justify-content:space-between;">
                  <div class="row-wrap">
                    <span class="badge">${escapeHtml(l.level)}</span>
                    <span class="muted" style="font-size:0.82rem;">⏱ ${escapeHtml(l.time)}</span>
                  </div>
                  <button class="btn-sm ${done ? "btn-success" : "btn-secondary"} toggle-lesson-btn" data-id="${l.id}">
                    ${done ? "✓ Completed" : "Mark Complete"}
                  </button>
                </div>
                <h3 style="margin:10px 0 6px;">${escapeHtml(l.title)}</h3>
                <div class="callout">${escapeHtml(l.bigIdea)}</div>
                <ul style="padding-left:20px; margin:10px 0;">
                  ${l.fromScratch.map((p) => `<li style="margin-bottom:6px;">${escapeHtml(p)}</li>`).join("")}
                </ul>
                <div style="background:var(--bg); border:1px solid var(--border); border-radius:9px; padding:12px 14px;">
                  <strong>Worked Example:</strong> ${escapeHtml(l.workedExample.question)}
                  <ol style="margin:8px 0 0; padding-left:20px; font-size:0.9rem;">
                    ${l.workedExample.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
                  </ol>
                </div>
                <div class="callout warn" style="margin-top:10px;">${escapeHtml(l.trap)}</div>
              </div>
            `;
          }).join("")}
        </div>
      `;
      body.querySelectorAll(".toggle-lesson-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          toggleLessonDone(btn.dataset.id);
          showToast("Lesson status updated!");
          draw();
        });
      });
      mountStudyGuideDeck(body.querySelector("#apt-study-slot"), "aptitude", {
        heading: "Quantitative Aptitude Deep-Dives & 2-Minute Short Notes",
      });
    } else if (subtab === "guided") {
      mountEmbeddedGuidedLessons(body, ["math"], "Percentages & Bayes Step-by-Step Guided Lessons");
    } else if (subtab === "di") {
      body.innerHTML = `
        <div class="stack-md">
          <div class="card">
            <h3>Data Interpretation (DI) From Zero</h3>
            <p style="margin-top:0;">${escapeHtml(DI_CURRICULUM.intro)}</p>
            <ul style="padding-left:20px; margin:0;">
              ${DI_CURRICULUM.rules.map((r) => `<li style="margin-bottom:6px;">${escapeHtml(r)}</li>`).join("")}
            </ul>
          </div>
          <div class="card">
            <h3>${escapeHtml(DI_CURRICULUM.sampleTable.title)}</h3>
            <table class="data-table">
              <thead><tr>${DI_CURRICULUM.sampleTable.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead>
              <tbody>
                ${DI_CURRICULUM.sampleTable.rows.map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </div>
          <div id="di-quiz-slot"></div>
        </div>
      `;
      renderQuizEngine(body.querySelector("#di-quiz-slot"), DI_CURRICULUM.diQuiz, "di_quiz", "Data Interpretation Practice");
    } else if (subtab === "practice") {
      renderQuizEngine(body, APTITUDE_QUIZ, "aptitude_all", "Quantitative Aptitude Practice (24 Qs)");
    } else {
      const shuffled = [...APTITUDE_QUIZ].sort(() => Math.random() - 0.5).slice(0, 10);
      renderQuizEngine(body, shuffled, "aptitude_sprint", "Timed 60s/Question Round-1 Sprint (10 Qs)", 60);
    }
  }

  draw();
}

export function renderReasoningModule(root) {
  let subtab = "lessons";

  function draw() {
    root.innerHTML = `
      <div class="subtabs">
        <button class="subtab ${subtab === "lessons" ? "active" : ""}" data-st="lessons">7 From-Scratch Reasoning Playbooks</button>
        <button class="subtab ${subtab === "practice" ? "active" : ""}" data-st="practice">Reasoning Quiz (${REASONING_QUIZ.length} Qs)</button>
        <button class="subtab ${subtab === "sprint" ? "active" : ""}" data-st="sprint">Timed 45s Logic Sprint</button>
      </div>
      <div id="rea-body"></div>
    `;

    root.querySelectorAll(".subtab").forEach((b) => {
      b.addEventListener("click", () => {
        subtab = b.dataset.st;
        draw();
      });
    });

    const body = root.querySelector("#rea-body");
    if (subtab === "lessons") {
      body.innerHTML = `
        <div id="rea-study-slot" style="margin-bottom:18px;"></div>
        <div class="stack-md">
          ${REASONING_LESSONS.map((l) => {
            const done = isLessonDone(l.id);
            return `
              <div class="card">
                <div class="row-wrap" style="justify-content:space-between;">
                  <h3 style="margin:0;">${escapeHtml(l.title)}</h3>
                  <button class="btn-sm ${done ? "btn-success" : "btn-secondary"} toggle-lesson-btn" data-id="${l.id}">
                    ${done ? "✓ Completed" : "Mark Complete"}
                  </button>
                </div>
                <div class="callout" style="margin-top:10px;">${escapeHtml(l.bigIdea)}</div>
                <ul style="padding-left:20px;">
                  ${l.steps.map((s) => `<li style="margin-bottom:6px;">${escapeHtml(s)}</li>`).join("")}
                </ul>
                <div class="callout good"><strong>Quick Example:</strong> ${escapeHtml(l.example)}</div>
              </div>
            `;
          }).join("")}
        </div>
      `;
      body.querySelectorAll(".toggle-lesson-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          toggleLessonDone(btn.dataset.id);
          showToast("Reasoning lesson updated!");
          draw();
        });
      });
      mountStudyGuideDeck(body.querySelector("#rea-study-slot"), "reasoning", {
        heading: "Reasoning Patterns, Clocks & Data Sufficiency Short Notes",
      });
    } else if (subtab === "guided") {
      mountEmbeddedGuidedLessons(body, ["math"], "Percentages & Bayes Step-by-Step Guided Lessons");
    } else if (subtab === "di") {
      body.innerHTML = `
        <div class="stack-md">
          <div class="card">
            <h3>Data Interpretation (DI) From Zero</h3>
            <p style="margin-top:0;">${escapeHtml(DI_CURRICULUM.intro)}</p>
            <ul style="padding-left:20px; margin:0;">
              ${DI_CURRICULUM.rules.map((r) => `<li style="margin-bottom:6px;">${escapeHtml(r)}</li>`).join("")}
            </ul>
          </div>
          <div class="card">
            <h3>${escapeHtml(DI_CURRICULUM.sampleTable.title)}</h3>
            <table class="data-table">
              <thead><tr>${DI_CURRICULUM.sampleTable.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead>
              <tbody>
                ${DI_CURRICULUM.sampleTable.rows.map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </div>
          <div id="di-quiz-slot"></div>
        </div>
      `;
      renderQuizEngine(body.querySelector("#di-quiz-slot"), DI_CURRICULUM.diQuiz, "di_quiz", "Data Interpretation Practice");
    } else if (subtab === "practice") {
      renderQuizEngine(body, REASONING_QUIZ, "reasoning_all", "Logical Reasoning Practice");
    } else {
      const sprint = [...REASONING_QUIZ].sort(() => Math.random() - 0.5).slice(0, 8);
      renderQuizEngine(body, sprint, "reasoning_sprint", "Timed 45s/Question Reasoning Sprint", 45);
    }
  }

  draw();
}
