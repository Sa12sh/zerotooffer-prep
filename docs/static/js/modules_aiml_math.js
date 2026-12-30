import {
  ADVANCED_MATH_NOTES,
  ADVANCED_MATH_QUIZ,
  AIML_FROM_ZERO,
  CN_NOTES,
  CN_QUIZ,
  DBMS_NOTES,
  DBMS_QUIZ,
  ML_FILL_BLANKS,
  ML_LIVE_PROBLEMS,
  OS_NOTES,
  OS_QUIZ,
  SQL_SANDBOX_PROBLEMS,
} from "../data/aiml_advmath_cs.js?v=1798641521";
import { APP_STATE, escapeHtml, formatRichText, saveProgress, showToast } from "./app.js?v=1798641521";
import { mountEmbeddedGuidedLessons } from "./applied_learning.js?v=1798641521";
import { bindOptionAutopsyHandlers, recordWrongAttemptToSRS, renderOptionAutopsy } from "./option_autopsy_ui.js?v=1798641521";
import { bindPrereqHandlers, renderQuestionPrereqBar } from "./prerequisite_engine.js?v=1798641521";
import { runCodeSmart, runSqlSmart } from "./runtime_client.js?v=1798641521";
import { mountStudyGuideDeck } from "./study_notes_ui.js?v=1798641521";

function mountRepeatableSubjectQuiz(container, questions, title) {
  let list = [...questions].sort(() => Math.random() - 0.5);
  let idx = 0;
  let score = 0;

  function paint() {
    if (idx >= list.length) {
      const pct = Math.round((score / list.length) * 100);
      container.innerHTML = `
        <div class="card">
          <span class="badge ${pct >= 70 ? "green" : "amber"}">ROUND COMPLETE</span>
          <h3 style="margin-top:8px;">${escapeHtml(title)}: ${score} / ${list.length} (${pct}%)</h3>
          <button class="btn-primary" id="subj-repeat">🔁 Repeat Round (Reshuffled)</button>
        </div>
      `;
      container.querySelector("#subj-repeat").addEventListener("click", () => {
        list = [...questions].sort(() => Math.random() - 0.5);
        idx = 0;
        score = 0;
        paint();
      });
      return;
    }

    const q = list[idx];
    let locked = false;
    container.innerHTML = `
      <div class="card">
        <div class="row-wrap" style="justify-content:space-between; margin-bottom:10px;">
          <span class="badge">${escapeHtml(q.topic)}</span>
          <span class="muted">Question ${idx + 1} / ${list.length} • Score: ${score}</span>
        </div>
        <pre class="code-block" style="font-family:var(--font-sans); font-size:0.96rem; white-space:pre-wrap; background:var(--bg-soft);">${escapeHtml(q.question)}</pre>
        ${renderQuestionPrereqBar(q, title, `aim_${idx}`)}
        <div style="margin-top:12px;">
          ${q.options
            .map((opt, oi) => `<button class="quiz-option" data-oi="${oi}"><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`)
            .join("")}
        </div>
        <div id="subj-exp" style="display:none; margin-top:10px;"></div>
        <div class="row-wrap" style="justify-content:flex-end; margin-top:12px;">
          <button class="btn-primary" id="subj-next">${idx + 1 === list.length ? "Finish" : "Next →"}</button>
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
        const exp = container.querySelector("#subj-exp");
        exp.style.display = "block";
        exp.innerHTML = renderOptionAutopsy(q, chosen, { source: title });
        bindOptionAutopsyHandlers(exp, q, { chosenIndex: chosen, source: title });
      });
    });

    container.querySelector("#subj-next").addEventListener("click", () => {
      idx += 1;
      paint();
    });
  }

  paint();
}

export function renderAIMLModule(root) {
  let subtab = "blanks";
  let catFilter = "All";
  let mlProbIdx = 0;

  function draw() {
    const solvedBlanks = new Set(APP_STATE.progress.mlBlanksSolved || []);
    root.innerHTML = `
      <div class="subtabs">
        <button class="subtab ${subtab === "zero" ? "active" : ""}" data-st="zero">AI/ML From Zero</button>
        <button class="subtab ${subtab === "guided" ? "active" : ""}" data-st="guided">4-Step Guided (Transformers &amp; RAG)</button>
        <button class="subtab ${subtab === "blanks" ? "active" : ""}" data-st="blanks">Missing-Line Fill-in-Blanks (${solvedBlanks.size}/${ML_FILL_BLANKS.length})</button>
        <button class="subtab ${subtab === "live" ? "active" : ""}" data-st="live">Live Python ML Sandbox (NumPy/Pandas/Sklearn)</button>
      </div>
      <div id="aiml-body"></div>
    `;

    root.querySelectorAll(".subtab").forEach((b) => {
      b.addEventListener("click", () => {
        subtab = b.dataset.st;
        draw();
      });
    });

    const body = root.querySelector("#aiml-body");

    if (subtab === "zero") {
      body.innerHTML = `
        <div id="aiml-study-slot" style="margin-bottom:18px;"></div>
        <div class="grid-2">
          ${AIML_FROM_ZERO.map(
            (card) => `
            <div class="card">
              <h3>${escapeHtml(card.title)}</h3>
              <ul style="padding-left:18px; margin:0; font-size:0.9rem;">
                ${card.points.map((p) => `<li style="margin-bottom:8px;">${formatRichText(p)}</li>`).join("")}
              </ul>
            </div>
          `
          ).join("")}
        </div>
      `;
      mountStudyGuideDeck(body.querySelector("#aiml-study-slot"), "aiml", {
        heading: "ML, Deep Learning & Transformers Detailed Guides + 2-Min Short Notes",
      });
    } else if (subtab === "guided") {
      mountEmbeddedGuidedLessons(body, ["ai"], "Transformers & RAG 4-Step Guided Lessons");
    } else if (subtab === "blanks") {
      const cats = ["All", ...new Set(ML_FILL_BLANKS.map((m) => m.category))];
      const items = ML_FILL_BLANKS.filter((m) => catFilter === "All" || m.category === catFilter);

      body.innerHTML = `
        <div class="card" style="margin-bottom:16px;">
          <div class="row-wrap" style="justify-content:space-between;">
            <div>
              <h3 style="margin:0 0 4px;">AI/ML Missing-Line Fill-in-the-Blanks Drill</h3>
              <p class="muted" style="margin:0; font-size:0.86rem;">Type the exact missing Python/NumPy/Pandas/Scikit-Learn/PyTorch snippet inside each code blank, just like real AI/ML Engineer screening tests!</p>
            </div>
            <div class="row-wrap">
              ${cats
                .map(
                  (c) => `<button class="btn-sm ${catFilter === c ? "btn-primary" : "btn-secondary"} ml-cat-btn" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`
                )
                .join("")}
            </div>
          </div>
        </div>
        <div class="stack-md">
          ${items
            .map((m) => {
              const isSolved = solvedBlanks.has(m.id);
              return `
              <div class="card" id="card-${m.id}">
                <div class="row-wrap" style="justify-content:space-between; margin-bottom:8px;">
                  <div class="row-wrap">
                    <span class="badge">${escapeHtml(m.category)}</span>
                    <strong>${escapeHtml(m.title)}</strong>
                  </div>
                  <span class="badge ${isSolved ? "green" : ""}">${isSolved ? "✓ Solved" : "Fill Blank"}</span>
                </div>
                <pre class="code-block" style="line-height:1.8;">${escapeHtml(m.codeBefore)}<input type="text" class="blank-input" id="in-${m.id}" placeholder="${escapeHtml(m.blankPlaceholder)}" style="width:190px; display:inline-block; padding:3px 8px; font-family:var(--font-mono); border-color:var(--accent);" />${escapeHtml(m.codeAfter)}</pre>
                <div class="row-wrap">
                  <button class="btn-primary btn-sm chk-blank-btn" data-id="${m.id}">Check Answer</button>
                  <button class="btn-secondary btn-sm hint-blank-btn" data-id="${m.id}">💡 Hint</button>
                  <button class="btn-secondary btn-sm rev-blank-btn" data-id="${m.id}">👁 Reveal</button>
                </div>
                <div id="fb-${m.id}" style="margin-top:8px;"></div>
              </div>
            `;
            })
            .join("")}
        </div>
      `;

      body.querySelectorAll(".ml-cat-btn").forEach((b) => {
        b.addEventListener("click", () => {
          catFilter = b.dataset.cat;
          draw();
        });
      });

      body.querySelectorAll(".hint-blank-btn").forEach((b) => {
        b.addEventListener("click", () => {
          const item = ML_FILL_BLANKS.find((x) => x.id === b.dataset.id);
          body.querySelector(`#fb-${item.id}`).innerHTML = `<div class="callout">${escapeHtml(item.hint)}</div>`;
        });
      });

      body.querySelectorAll(".rev-blank-btn").forEach((b) => {
        b.addEventListener("click", () => {
          const item = ML_FILL_BLANKS.find((x) => x.id === b.dataset.id);
          body.querySelector(`#in-${item.id}`).value = item.answers[0];
          body.querySelector(`#fb-${item.id}`).innerHTML = `<div class="callout"><strong>Answer:</strong> <code>${escapeHtml(item.answers[0])}</code> — ${escapeHtml(item.explanation)}</div>`;
        });
      });

      body.querySelectorAll(".chk-blank-btn").forEach((b) => {
        b.addEventListener("click", () => {
          const item = ML_FILL_BLANKS.find((x) => x.id === b.dataset.id);
          const val = body.querySelector(`#in-${item.id}`).value.trim();
          const ok = item.answers.some((a) => a.toLowerCase() === val.toLowerCase());
          const fb = body.querySelector(`#fb-${item.id}`);
          if (ok) {
            const s = new Set(APP_STATE.progress.mlBlanksSolved || []);
            s.add(item.id);
            APP_STATE.progress.mlBlanksSolved = Array.from(s);
            saveProgress();
            fb.innerHTML = `<div class="callout good">✅ Correct! ${escapeHtml(item.explanation)}</div>`;
            showToast(`Solved ${item.title}!`);
          } else {
            fb.innerHTML = `<div class="callout warn">❌ Not quite ("${escapeHtml(val || "empty")}"). Hint: ${escapeHtml(item.hint)}</div>`;
          }
        });
      });
    } else {
      const prob = ML_LIVE_PROBLEMS[mlProbIdx];
      body.innerHTML = `
        <div class="code-workspace">
          <div class="card stack-sm">
            <h3>Runnable Python ML Labs</h3>
            ${ML_LIVE_PROBLEMS.map(
              (p, i) => `
              <button class="problem-list-item ${i === mlProbIdx ? "active" : ""}" data-i="${i}">
                <span>${escapeHtml(p.title)}</span>
              </button>
            `
            ).join("")}
          </div>
          <div class="card stack-md">
            <h3 style="margin:0;">${escapeHtml(prob.title)}</h3>
            <p style="margin:0;">${escapeHtml(prob.description)}</p>
            <pre class="code-block">${escapeHtml(prob.example)}</pre>
            <div class="row-wrap">
              <button class="btn-secondary btn-sm" id="ml-sol">👁 Load Reference Solution</button>
              <button class="btn-secondary btn-sm" id="ml-reset">↺ Reset</button>
            </div>
            <textarea class="code-editor" id="ml-editor" spellcheck="false">${escapeHtml(prob.starter)}</textarea>
            <button class="btn-primary" id="ml-run">▶ Run Python ML Test Cases</button>
            <div id="ml-out" class="stack-sm"></div>
          </div>
        </div>
      `;

      body.querySelectorAll("[data-i]").forEach((b) => {
        b.addEventListener("click", () => {
          mlProbIdx = Number(b.dataset.i);
          draw();
        });
      });
      body.querySelector("#ml-sol").addEventListener("click", () => {
        body.querySelector("#ml-editor").value = prob.solution;
      });
      body.querySelector("#ml-reset").addEventListener("click", () => {
        body.querySelector("#ml-editor").value = prob.starter;
      });
      body.querySelector("#ml-run").addEventListener("click", async () => {
        const out = body.querySelector("#ml-out");
        out.innerHTML = `<div class="callout">Loading Python/NumPy/Pandas/Sklearn runtime &amp; running tests...</div>`;
        const data = await runCodeSmart({
          language: "python",
          code: body.querySelector("#ml-editor").value,
          testCases: prob.testCases,
        });
        out.innerHTML = `
          <div class="callout ${data.allPassed ? "good" : "warn"}"><strong>${data.allPassed ? "✅ ALL ML TESTS PASSED!" : `Passed ${data.passedCount || 0}/${data.totalCount || 0}`}</strong></div>
          ${(data.results || [])
            .map(
              (r) => `<div class="test-result-row ${r.passed ? "pass" : "fail"}">Test #${r.index}: Expected ${escapeHtml(r.expected)} | Got ${escapeHtml(r.actual || "(empty)")}${r.stderr ? ` — ${escapeHtml(r.stderr)}` : ""}</div>`
            )
            .join("")}
        `;
      });
    }
  }

  draw();
}

export function renderAdvMathCSModule(root) {
  let subtab = "advmath";
  let sqlIdx = 0;

  function draw() {
    root.innerHTML = `
      <div class="subtabs">
        <button class="subtab ${subtab === "advmath" ? "active" : ""}" data-st="advmath">Advanced Math (12 Qs)</button>
        <button class="subtab ${subtab === "guided" ? "active" : ""}" data-st="guided">4-Step Guided (OS, DBMS, CN)</button>
        <button class="subtab ${subtab === "os" ? "active" : ""}" data-st="os">Operating Systems (OS)</button>
        <button class="subtab ${subtab === "cn" ? "active" : ""}" data-st="cn">Computer Networks (CN)</button>
        <button class="subtab ${subtab === "dbms" ? "active" : ""}" data-st="dbms">DBMS &amp; Live SQL Lab</button>
      </div>
      <div id="amcs-body"></div>
    `;

    root.querySelectorAll(".subtab").forEach((b) => {
      b.addEventListener("click", () => {
        subtab = b.dataset.st;
        draw();
      });
    });

    const body = root.querySelector("#amcs-body");

    if (subtab === "advmath") {
      body.innerHTML = `
        <div id="am-study-slot" style="margin-bottom:18px;"></div>
        <div class="grid-2" style="margin-bottom:18px;">
          ${ADVANCED_MATH_NOTES.map(
            (n) => `
            <div class="card">
              <h3>${escapeHtml(n.title)}</h3>
              <ul style="padding-left:18px; margin:0; font-size:0.89rem;">
                ${n.points.map((p) => `<li style="margin-bottom:7px;">${formatRichText(p)}</li>`).join("")}
              </ul>
            </div>
          `
          ).join("")}
        </div>
        <div id="am-quiz-slot"></div>
      `;
      mountStudyGuideDeck(body.querySelector("#am-study-slot"), "advmathcs", {
        onlyIds: ["sg-math-la-prob"],
        heading: "Linear Algebra, Eigenvalues, Calculus & Probability Short Notes",
      });
      mountRepeatableSubjectQuiz(body.querySelector("#am-quiz-slot"), ADVANCED_MATH_QUIZ, "Advanced Engineering & ML Math");
    } else if (subtab === "guided") {
      mountEmbeddedGuidedLessons(body, ["cs"], "OS Paging, DBMS B+ Trees & TCP Guided Lessons");
    } else if (subtab === "os") {
      body.innerHTML = `
        <div id="os-study-slot" style="margin-bottom:18px;"></div>
        <div class="grid-3" style="margin-bottom:18px;">
          ${OS_NOTES.map(
            (n) => `
            <div class="card">
              <h3>${escapeHtml(n.title)}</h3>
              <ul style="padding-left:18px; margin:0; font-size:0.89rem;">
                ${n.points.map((p) => `<li style="margin-bottom:7px;">${formatRichText(p)}</li>`).join("")}
              </ul>
            </div>
          `
          ).join("")}
        </div>
        <div id="os-quiz-slot"></div>
      `;
      mountStudyGuideDeck(body.querySelector("#os-study-slot"), "advmathcs", {
        onlyIds: ["sg-os-deep"],
        heading: "Operating Systems Deep-Dive + 2-Minute Short Notes",
      });
      mountRepeatableSubjectQuiz(body.querySelector("#os-quiz-slot"), OS_QUIZ, "Operating Systems Drill");
    } else if (subtab === "cn") {
      body.innerHTML = `
        <div id="cn-study-slot" style="margin-bottom:18px;"></div>
        <div class="grid-3" style="margin-bottom:18px;">
          ${CN_NOTES.map(
            (n) => `
            <div class="card">
              <h3>${escapeHtml(n.title)}</h3>
              <ul style="padding-left:18px; margin:0; font-size:0.89rem;">
                ${n.points.map((p) => `<li style="margin-bottom:7px;">${formatRichText(p)}</li>`).join("")}
              </ul>
            </div>
          `
          ).join("")}
        </div>
        <div id="cn-quiz-slot"></div>
      `;
      mountStudyGuideDeck(body.querySelector("#cn-study-slot"), "advmathcs", {
        onlyIds: ["sg-cn-deep"],
        heading: "Computer Networks, CIDR Subnetting & TCP Short Notes",
      });
      mountRepeatableSubjectQuiz(body.querySelector("#cn-quiz-slot"), CN_QUIZ, "Computer Networks & Subnetting Drill");
    } else {
      const prob = SQL_SANDBOX_PROBLEMS[sqlIdx];
      const solvedSql = new Set(APP_STATE.progress.sqlSolved || []);
      body.innerHTML = `
        <div id="dbms-study-slot" style="margin-bottom:18px;"></div>
        <div class="grid-2" style="margin-bottom:18px;">
          ${DBMS_NOTES.map(
            (n) => `
            <div class="card">
              <h3>${escapeHtml(n.title)}</h3>
              <ul style="padding-left:18px; margin:0; font-size:0.89rem;">
                ${n.points.map((p) => `<li style="margin-bottom:7px;">${formatRichText(p)}</li>`).join("")}
              </ul>
            </div>
          `
          ).join("")}
        </div>

        <div class="card" style="margin-bottom:18px;">
          <h3>Live SQLite Sandbox (${solvedSql.size}/${SQL_SANDBOX_PROBLEMS.length} Solved)</h3>
          <div class="callout" style="font-size:0.85rem;">
            <strong>Database Tables Available:</strong>
            <code>departments(dept_id, dept_name, location)</code> •
            <code>employees(emp_id, name, dept_id, role, salary, hire_year, manager_id)</code> •
            <code>projects(proj_id, proj_name, dept_id, budget)</code>
          </div>
          <div class="code-workspace" style="margin-top:12px;">
            <div class="stack-sm">
              ${SQL_SANDBOX_PROBLEMS.map(
                (p, i) => `
                <button class="problem-list-item ${i === sqlIdx ? "active" : ""}" data-si="${i}">
                  <span>${escapeHtml(p.title)}</span>
                  <span class="badge ${solvedSql.has(p.id) ? "green" : ""}">${solvedSql.has(p.id) ? "✓" : "SQL"}</span>
                </button>
              `
              ).join("")}
            </div>
            <div class="stack-sm">
              <h3 style="margin:0;">${escapeHtml(prob.title)}</h3>
              <p style="margin:0; font-size:0.9rem;">${escapeHtml(prob.description)}</p>
              <div class="row-wrap">
                <button class="btn-secondary btn-sm" id="sql-hint">💡 Hint</button>
                <button class="btn-secondary btn-sm" id="sql-sol">👁 Reveal Solution</button>
                <button class="btn-secondary btn-sm" id="sql-peek">🔍 Preview employees Table</button>
              </div>
              <div id="sql-hint-box" style="display:none;" class="callout">${escapeHtml(prob.hint)}</div>
              <textarea class="code-editor" id="sql-editor" style="min-height:130px;">${escapeHtml(prob.starter)}</textarea>
              <button class="btn-primary" id="sql-run">▶ Execute &amp; Grade SQL Query</button>
              <div id="sql-out"></div>
            </div>
          </div>
        </div>

        <div id="dbms-quiz-slot"></div>
      `;

      body.querySelectorAll("[data-si]").forEach((b) => {
        b.addEventListener("click", () => {
          sqlIdx = Number(b.dataset.si);
          draw();
        });
      });
      body.querySelector("#sql-hint").addEventListener("click", () => {
        const hb = body.querySelector("#sql-hint-box");
        hb.style.display = hb.style.display === "none" ? "block" : "none";
      });
      body.querySelector("#sql-sol").addEventListener("click", () => {
        body.querySelector("#sql-editor").value = prob.solution;
      });
      body.querySelector("#sql-peek").addEventListener("click", async () => {
        const data = await runSqlSmart({ query: "SELECT * FROM employees;" });
        renderSqlTable(body.querySelector("#sql-out"), data);
      });
      body.querySelector("#sql-run").addEventListener("click", async () => {
        const data = await runSqlSmart({
          query: body.querySelector("#sql-editor").value,
          expectedQuery: prob.expectedQuery,
          orderSensitive: prob.orderSensitive,
        });
        if (data.ok && data.passed) {
          const s = new Set(APP_STATE.progress.sqlSolved || []);
          s.add(prob.id);
          APP_STATE.progress.sqlSolved = Array.from(s);
          saveProgress();
          showToast(`SQL Query Passed: ${prob.title}!`);
        }
        renderSqlTable(body.querySelector("#sql-out"), data);
      });

      mountRepeatableSubjectQuiz(body.querySelector("#dbms-quiz-slot"), DBMS_QUIZ, "DBMS Concept Traps");
      mountStudyGuideDeck(body.querySelector("#dbms-study-slot"), "advmathcs", {
        onlyIds: ["sg-dbms-deep"],
        heading: "DBMS Normal Forms, B+ Trees & SQL Execution Short Notes",
      });
    }
  }

  function renderSqlTable(target, data) {
    if (!data.ok) {
      target.innerHTML = `<div class="callout bad">${escapeHtml(data.error)}</div>`;
      return;
    }
    const statusHtml =
      data.passed === true
        ? `<div class="callout good"><strong>✅ QUERY PASSED!</strong> (${data.rowCount} rows returned)</div>`
        : data.passed === false
          ? `<div class="callout warn"><strong>❌ Query ran (${data.rowCount} rows), but rows/order didn't match expected output.</strong> Check columns/filters/ORDER BY!</div>`
          : `<div class="callout">${data.rowCount} rows returned</div>`;

    const tableHtml = data.columns.length
      ? `<div style="overflow-x:auto;"><table class="data-table"><thead><tr>${data.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join("")}</tr></thead><tbody>${data.rows
          .map((r) => `<tr>${r.map((cell) => `<td>${escapeHtml(String(cell))}</td>`).join("")}</tr>`)
          .join("")}</tbody></table></div>`
      : "";
    target.innerHTML = statusHtml + tableHtml;
  }

  draw();
}
