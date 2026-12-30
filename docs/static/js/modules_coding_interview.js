import { CODING_FOUNDATIONS, CODING_PROBLEMS, CORE_CS_CARDS, PSEUDOCODE_QUIZ } from "../data/coding_cs.js?v=1798613435";
import { HR_QUESTIONS } from "../data/verbal_gd_comm.js?v=1798613435";
import { APP_STATE, escapeHtml, isLessonDone, saveProgress, showToast, toggleLessonDone } from "./app.js?v=1798613435";
import { mountEmbeddedGuidedLessons } from "./applied_learning.js?v=1798613435";
import { bindOptionAutopsyHandlers, recordWrongAttemptToSRS, renderOptionAutopsy } from "./option_autopsy_ui.js?v=1798613435";
import { bindPrereqHandlers, renderQuestionPrereqBar } from "./prerequisite_engine.js?v=1798613435";
import { runCodeSmart } from "./runtime_client.js?v=1798613435";
import { mountStudyGuideDeck } from "./study_notes_ui.js?v=1798613435";

const CODE_DRAFT_CACHE = {};

export function renderCodingModule(root) {
  let subtab = "foundations";
  let selectedProbId = CODING_PROBLEMS[0].id;
  let lang = APP_STATE.progress.preferredLang || "python";

  function draw() {
    root.innerHTML = `
      <div class="subtabs">
        <button class="subtab ${subtab === "foundations" ? "active" : ""}" data-st="foundations">Step 0–6: Coding From Zero</button>
        <button class="subtab ${subtab === "guided" ? "active" : ""}" data-st="guided">4-Step Guided (Big-O &amp; DP)</button>
        <button class="subtab ${subtab === "pseudo" ? "active" : ""}" data-st="pseudo">Pseudo-Code &amp; Automata Fix (${PSEUDOCODE_QUIZ.length} Qs)</button>
        <button class="subtab ${subtab === "lab" ? "active" : ""}" data-st="lab">Live Code Sandbox (${CODING_PROBLEMS.length} Problems)</button>
        <button class="subtab ${subtab === "cs" ? "active" : ""}" data-st="cs">Core CS &amp; SQL Crash Sheet</button>
      </div>
      <div id="coding-body"></div>
    `;

    root.querySelectorAll(".subtab").forEach((b) => {
      b.addEventListener("click", () => {
        subtab = b.dataset.st;
        draw();
      });
    });

    const body = root.querySelector("#coding-body");

    if (subtab === "foundations") {
      body.innerHTML = `
        <div id="coding-study-slot" style="margin-bottom:18px;"></div>
        <div class="stack-md">
          ${CODING_FOUNDATIONS.map((f) => {
            const done = isLessonDone(f.id);
            return `
              <div class="card">
                <div class="row-wrap" style="justify-content:space-between;">
                  <span class="badge">${escapeHtml(f.level)}</span>
                  <button class="btn-sm ${done ? "btn-success" : "btn-secondary"} toggle-cf-btn" data-id="${f.id}">
                    ${done ? "✓ Completed" : "Mark Complete"}
                  </button>
                </div>
                <h3 style="margin:8px 0 6px;">${escapeHtml(f.title)}</h3>
                <div class="callout">${escapeHtml(f.summary)}</div>
                <ul style="padding-left:20px;">
                  ${f.points.map((p) => `<li style="margin-bottom:7px;">${escapeHtml(p)}</li>`).join("")}
                </ul>
                <pre class="code-block">${escapeHtml(f.miniTrace)}</pre>
              </div>
            `;
          }).join("")}
        </div>
      `;
      mountStudyGuideDeck(body.querySelector("#coding-study-slot"), "coding", {
        heading: "10 Core DSA Patterns, Trees/Graphs/DP & OOPs Deep Guides + Short Notes",
      });
      body.querySelectorAll(".toggle-cf-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          toggleLessonDone(btn.dataset.id);
          showToast("Coding lesson updated!");
          draw();
        });
      });
    } else if (subtab === "guided") {
      mountEmbeddedGuidedLessons(body, ["coding"], "Big-O Complexity & Dynamic Programming Guided Lessons");
    } else if (subtab === "pseudo") {
      let qIdx = 0;
      let score = 0;

      function paintPseudo() {
        if (qIdx >= PSEUDOCODE_QUIZ.length) {
          body.innerHTML = `
            <div class="card">
              <span class="badge green">TRACE COMPLETE</span>
              <h3 style="margin-top:8px;">Pseudo-Code Tracing Score: ${score} / ${PSEUDOCODE_QUIZ.length}</h3>
              <button class="btn-primary" id="pc-retry">Practice Again</button>
            </div>
          `;
          body.querySelector("#pc-retry").addEventListener("click", () => {
            qIdx = 0;
            score = 0;
            paintPseudo();
          });
          return;
        }
        const q = PSEUDOCODE_QUIZ[qIdx];
        let locked = false;
        body.innerHTML = `
          <div class="card">
            <div class="row-wrap" style="justify-content:space-between; margin-bottom:10px;">
              <span class="badge">${escapeHtml(q.topic)}</span>
              <span class="muted">Trace ${qIdx + 1} / ${PSEUDOCODE_QUIZ.length} • Score: ${score}</span>
            </div>
            <pre class="code-block">${escapeHtml(q.question)}</pre>
            ${renderQuestionPrereqBar(q, "Pseudo-Code Tracing", `pc_${qIdx}`)}
            <div style="margin-top:12px;">
              ${q.options
                .map((opt, oi) => `<button class="quiz-option" data-oi="${oi}"><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`)
                .join("")}
            </div>
            <div id="pc-exp" style="display:none; margin-top:10px;"></div>
            <div class="row-wrap" style="justify-content:flex-end; margin-top:12px;">
              <button class="btn-primary" id="pc-next">${qIdx + 1 === PSEUDOCODE_QUIZ.length ? "Finish" : "Next Trace →"}</button>
            </div>
          </div>
        `;
        bindPrereqHandlers(body, null);
        body.querySelectorAll(".quiz-option").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (locked) return;
            locked = true;
            const chosen = Number(btn.dataset.oi);
            body.querySelectorAll(".quiz-option").forEach((b, oi) => {
              b.disabled = true;
              if (oi === q.answerIndex) b.classList.add("correct");
              else if (oi === chosen) b.classList.add("wrong");
            });
            if (chosen === q.answerIndex) score += 1;
            else recordWrongAttemptToSRS(q, chosen, { source: "Pseudo-Code Tracing", kind: "mistake" });
            const exp = body.querySelector("#pc-exp");
            exp.style.display = "block";
            exp.innerHTML = renderOptionAutopsy(q, chosen, { source: "Pseudo-Code Tracing" });
            bindOptionAutopsyHandlers(exp, q, { chosenIndex: chosen, source: "Pseudo-Code Tracing" });
          });
        });
        body.querySelector("#pc-next").addEventListener("click", () => {
          qIdx += 1;
          paintPseudo();
        });
      }
      paintPseudo();
    } else if (subtab === "lab") {
      const prob = CODING_PROBLEMS.find((p) => p.id === selectedProbId) || CODING_PROBLEMS[0];
      const solvedSet = new Set(APP_STATE.progress.solvedProblems || []);
      const cacheKey = `${prob.id}:${lang}`;
      const currentCode = CODE_DRAFT_CACHE[cacheKey] ?? prob.starter[lang];

      body.innerHTML = `
        <div class="code-workspace">
          <div class="card stack-sm">
            <h3 style="margin-bottom:4px;">Graded Placement Problems</h3>
            ${CODING_PROBLEMS.map((p) => {
              const solved = solvedSet.has(p.id);
              return `
                <button class="problem-list-item ${p.id === prob.id ? "active" : ""}" data-pid="${p.id}">
                  <span>${escapeHtml(p.title)}</span>
                  <span class="badge ${solved ? "green" : ""}">${solved ? "✓ Solved" : escapeHtml(p.difficulty.split("—")[0].trim())}</span>
                </button>
              `;
            }).join("")}
          </div>

          <div class="card stack-md">
            <div class="row-wrap" style="justify-content:space-between;">
              <div>
                <span class="badge">${escapeHtml(prob.difficulty)}</span>
                <span class="badge green">${escapeHtml(prob.pattern)}</span>
                <h2 style="margin:8px 0 4px;">${escapeHtml(prob.title)}</h2>
              </div>
              <select id="lang-select" style="width:auto;">
                <option value="python" ${lang === "python" ? "selected" : ""}>Python 3</option>
                <option value="javascript" ${lang === "javascript" ? "selected" : ""}>JavaScript (Node)</option>
                <option value="cpp" ${lang === "cpp" ? "selected" : ""}>C++17 (g++)</option>
              </select>
            </div>

            <p style="margin:0;">${escapeHtml(prob.description)}</p>
            <pre class="code-block">${escapeHtml(prob.example)}</pre>

            <div class="row-wrap">
              <button class="btn-secondary btn-sm" id="toggle-hint">💡 Show Step-by-Step Hint</button>
              <button class="btn-secondary btn-sm" id="load-solution">👁 Reveal Annotated Solution</button>
              <button class="btn-secondary btn-sm" id="reset-code">↺ Reset Starter</button>
            </div>

            <div id="hint-box" class="callout" style="display:none;">${escapeHtml(prob.hint)}</div>

            <div class="ide-frame">
              <div class="ide-bar">
                <div class="ide-dots" aria-hidden="true"><span></span><span></span><span></span></div>
                <span class="ide-filename">${lang === "python" ? "solution.py" : lang === "javascript" ? "solution.js" : "main.cpp"}</span>
                <span class="badge" style="margin-left:auto;">${lang.toUpperCase()} SANDBOX</span>
              </div>
              <textarea class="code-editor ide-editor" id="code-editor" spellcheck="false">${escapeHtml(currentCode)}</textarea>
            </div>

            <div class="row-wrap" style="justify-content:space-between;">
              <button class="btn-primary" id="run-tests-btn">▶ Run &amp; Grade All Test Cases</button>
              <button class="btn-secondary" id="run-custom-btn">Run Custom Stdin</button>
            </div>

            <div>
              <label class="muted" style="font-size:0.8rem;">Custom Input (optional, used only with "Run Custom Stdin"):</label>
              <textarea id="custom-stdin" style="min-height:60px; font-family:var(--font-mono); margin-top:4px;">${escapeHtml(prob.testCases[0]?.input || "")}</textarea>
            </div>

            <div id="code-output-area" class="stack-sm"></div>
          </div>
        </div>
      `;

      const editor = body.querySelector("#code-editor");
      editor.addEventListener("input", () => {
        CODE_DRAFT_CACHE[cacheKey] = editor.value;
      });
      editor.addEventListener("keydown", (e) => {
        if (e.key === "Tab") {
          e.preventDefault();
          const start = editor.selectionStart;
          const end = editor.selectionEnd;
          editor.value = editor.value.substring(0, start) + "    " + editor.value.substring(end);
          editor.selectionStart = editor.selectionEnd = start + 4;
          CODE_DRAFT_CACHE[cacheKey] = editor.value;
        }
      });

      body.querySelectorAll("[data-pid]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedProbId = btn.dataset.pid;
          draw();
        });
      });

      body.querySelector("#lang-select").addEventListener("change", (e) => {
        lang = e.target.value;
        APP_STATE.progress.preferredLang = lang;
        saveProgress();
        draw();
      });

      body.querySelector("#toggle-hint").addEventListener("click", () => {
        const hb = body.querySelector("#hint-box");
        hb.style.display = hb.style.display === "none" ? "block" : "none";
      });

      body.querySelector("#load-solution").addEventListener("click", () => {
        editor.value = prob.solution[lang];
        CODE_DRAFT_CACHE[cacheKey] = editor.value;
        showToast("Loaded working reference solution — read each line and trace it!");
      });

      body.querySelector("#reset-code").addEventListener("click", () => {
        editor.value = prob.starter[lang];
        CODE_DRAFT_CACHE[cacheKey] = editor.value;
      });

      const outArea = body.querySelector("#code-output-area");

      body.querySelector("#run-tests-btn").addEventListener("click", async () => {
        outArea.innerHTML = `<div class="callout">Running ${prob.testCases.length} test cases...</div>`;
        try {
          const data = await runCodeSmart({
            language: lang,
            code: editor.value,
            testCases: prob.testCases,
          });
          if (data.compileError) {
            outArea.innerHTML = `<div class="callout bad"><strong>Compilation Error:</strong><pre class="code-block">${escapeHtml(data.compileError)}</pre></div>`;
            return;
          }
          if (!data.ok) {
            outArea.innerHTML = `<div class="callout bad">${escapeHtml(data.error || "Execution error")}</div>`;
            return;
          }
          if (data.allPassed) {
            const set = new Set(APP_STATE.progress.solvedProblems || []);
            set.add(prob.id);
            APP_STATE.progress.solvedProblems = Array.from(set);
            await saveProgress();
            showToast(`🎉 Passed all ${data.totalCount} test cases for ${prob.title}!`);
          }
          outArea.innerHTML = `
            <div class="callout ${data.allPassed ? "good" : "warn"}">
              <strong>${data.allPassed ? "✅ ALL TESTS PASSED!" : `Passed ${data.passedCount} / ${data.totalCount} Test Cases`}</strong>
            </div>
            ${data.results
              .map(
                (r) => `
              <div class="test-result-row ${r.passed ? "pass" : "fail"}">
                <div><strong>Test #${r.index}: ${r.passed ? "PASS" : "FAIL"}</strong> (${r.elapsedMs}ms)</div>
                <div>Input: ${escapeHtml(r.input.trim())}</div>
                <div>Expected: ${escapeHtml(r.expected)} | Got: ${escapeHtml(r.actual || "(empty)")}</div>
                ${r.stderr ? `<div style="color:var(--red);">Stderr: ${escapeHtml(r.stderr)}</div>` : ""}
              </div>
            `
              )
              .join("")}
          `;
        } catch (err) {
          outArea.innerHTML = `<div class="callout bad">Could not reach local code runner: ${escapeHtml(err.message)}</div>`;
        }
      });

      body.querySelector("#run-custom-btn").addEventListener("click", async () => {
        outArea.innerHTML = `<div class="callout">Running custom input...</div>`;
        try {
          const data = await runCodeSmart({
            language: lang,
            code: editor.value,
            customInput: body.querySelector("#custom-stdin").value,
          });
          if (data.compileError) {
            outArea.innerHTML = `<div class="callout bad"><strong>Compilation Error:</strong><pre class="code-block">${escapeHtml(data.compileError)}</pre></div>`;
            return;
          }
          outArea.innerHTML = `
            <div class="callout ${data.ok ? "good" : "bad"}">
              <strong>${data.ok ? `Executed in ${data.elapsedMs}ms` : `Exit code ${data.returnCode}`}</strong>
              <pre class="code-block">${escapeHtml(data.stdout || "(no stdout)")}</pre>
              ${data.stderr ? `<pre class="code-block" style="color:var(--red);">${escapeHtml(data.stderr)}</pre>` : ""}
            </div>
          `;
        } catch (err) {
          outArea.innerHTML = `<div class="callout bad">Error: ${escapeHtml(err.message)}</div>`;
        }
      });
    } else {
      body.innerHTML = `
        <div id="coding-oops-study-slot" style="margin-bottom:18px;"></div>
        <div class="stack-md">
          ${CORE_CS_CARDS.map(
            (c) => `
            <div class="card">
              <h3>${escapeHtml(c.topic)}</h3>
              <div class="stack-sm">
                ${c.qa
                  .map(
                    (item) => `
                  <div class="callout">
                    <strong>${escapeHtml(item.q)}</strong>
                    <div style="margin-top:4px; font-size:0.9rem;">${escapeHtml(item.a)}</div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          `
          ).join("")}
        </div>
      `;
      mountStudyGuideDeck(body.querySelector("#coding-oops-study-slot"), "coding", {
        onlyIds: ["sg-oops-design"],
        heading: "OOPs, Runtime Polymorphism & SOLID Short Notes",
      });
    }
  }

  draw();
}

export function renderInterviewResumeModule(root) {
  let subtab = "hr";

  function draw() {
    root.innerHTML = `
      <div class="subtabs">
        <button class="subtab ${subtab === "hr" ? "active" : ""}" data-st="hr">HR Questions &amp; Winning Scripts</button>
        <button class="subtab ${subtab === "ats" ? "active" : ""}" data-st="ats">ATS Resume Analyzer &amp; XYZ Formula</button>
      </div>
      <div id="int-body"></div>
    `;

    root.querySelectorAll(".subtab").forEach((b) => {
      b.addEventListener("click", () => {
        subtab = b.dataset.st;
        draw();
      });
    });

    const body = root.querySelector("#int-body");

    if (subtab === "hr") {
      body.innerHTML = `
        <div class="stack-md">
          ${HR_QUESTIONS.map(
            (h) => `
            <div class="card">
              <h3>${escapeHtml(h.q)}</h3>
              <div class="callout bad"><strong>❌ Avoid Saying:</strong> ${escapeHtml(h.bad)}</div>
              <div class="callout"><strong>🎯 Winning Structure:</strong> ${escapeHtml(h.formula)}</div>
              <div style="background:var(--bg); border:1px solid var(--border); border-radius:9px; padding:12px;">
                <strong>Ready Fresher Script (Customize Brackets):</strong>
                <pre class="code-block" style="font-family:var(--font-sans); border:none; padding:4px 0 0; margin:4px 0 0;">${escapeHtml(h.template)}</pre>
              </div>
            </div>
          `
          ).join("")}
        </div>
      `;
    } else {
      body.innerHTML = `
        <div class="grid-2">
          <div class="card stack-md">
            <div>
              <span class="badge">WHY AUTO-APPLY FAILS WITHOUT THIS</span>
              <h3 style="margin:8px 0 4px;">The XYZ Resume Formula</h3>
              <p class="muted" style="margin:0; font-size:0.88rem;">
                Before running any GitHub auto-apply bot, fix your resume bullets using Google's XYZ pattern: <strong>"Accomplished [X] as measured by [Y] by doing [Z]"</strong>.
              </p>
            </div>

            <div class="callout bad">
              <strong>Weak Bullet:</strong> "Worked on a college website using HTML, CSS and database."
            </div>
            <div class="callout good">
              <strong>ATS-Ready Bullet:</strong> "Built a full-stack campus placement portal using React, Flask &amp; SQLite that automated 300+ student registrations and cut manual coordinator tracking time by 70%."
            </div>

            <div>
              <h4>Paste a Resume Bullet to Audit It Live:</h4>
              <textarea id="bullet-input" style="min-height:85px;" placeholder="e.g. Helped build a Python app for tracking expenses..."></textarea>
              <button class="btn-primary" id="audit-bullet-btn" style="margin-top:8px;">Analyze Bullet Strength</button>
              <div id="bullet-result" style="margin-top:10px;"></div>
            </div>
          </div>

          <div class="card stack-md">
            <h3>Fresher ATS Checklist (Never Use Fancy 2-Column Canva PDFs!)</h3>
            <ul style="padding-left:20px; margin:0; font-size:0.9rem;">
              <li style="margin-bottom:8px;"><strong>Single-Column Layout Only:</strong> Many ATS parsers scramble 2-column graphic Canva templates. Use clean LaTeX or Reactive Resume!</li>
              <li style="margin-bottom:8px;"><strong>Strictly 1 Page:</strong> As a fresher, 1 crisp page beats 2 padded pages every time.</li>
              <li style="margin-bottom:8px;"><strong>Start Every Bullet With a Strong Action Verb:</strong> Built, Engineered, Automated, Reduced, Designed, Optimized, Deployed (never "Responsible for" or "Helped with").</li>
              <li style="margin-bottom:8px;"><strong>Add Live Links:</strong> Clickable GitHub repo + live deployed demo link makes recruiters trust your projects instantly.</li>
            </ul>

            <div class="callout">
              <strong>100% Free Open-Source Resume Builders:</strong>
              <ul style="margin:6px 0 0; padding-left:18px; font-size:0.88rem;">
                <li><a href="https://rxresu.me" target="_blank" rel="noopener" style="color:var(--accent-hover);">Reactive Resume (rxresu.me)</a> — Free GUI, JSON export, zero paywall</li>
                <li><a href="https://github.com/jakegut/resume" target="_blank" rel="noopener" style="color:var(--accent-hover);">Jake's Resume (LaTeX/Overleaf)</a> — Gold-standard tech single-column layout</li>
                <li><a href="https://github.com/rendercv/rendercv" target="_blank" rel="noopener" style="color:var(--accent-hover);">RenderCV (YAML to PDF)</a> — Version-controlled engineering CV</li>
              </ul>
            </div>
          </div>
        </div>
      `;

      body.querySelector("#audit-bullet-btn").addEventListener("click", () => {
        const text = body.querySelector("#bullet-input").value.trim();
        const resBox = body.querySelector("#bullet-result");
        if (!text) {
          resBox.innerHTML = `<div class="callout warn">Paste one of your project or internship bullets first!</div>`;
          return;
        }
        const weakVerbs = ["worked", "helped", "did", "made", "responsible", "assisted", "participated"];
        const strongVerbs = ["built", "engineered", "automated", "designed", "developed", "implemented", "reduced", "improved", "optimized", "deployed", "created", "analyzed"];
        const lower = text.toLowerCase();
        const firstWord = lower.split(/\s+/)[0].replace(/[^a-z]/g, "");
        const hasNumber = /\d/.test(text);
        const hasStrongVerb = strongVerbs.includes(firstWord);
        const hasWeakStart = weakVerbs.includes(firstWord);
        const wordCount = text.split(/\s+/).length;

        const tips = [];
        if (hasWeakStart || !hasStrongVerb) tips.push(`Replace weak opening "${firstWord}" with an ownership verb like Built, Engineered, Automated, or Optimized.`);
        if (!hasNumber) tips.push("Add a measurable number or scale (e.g. 'served 100+ users', 'reduced query latency by 40%', 'tested 15 edge cases').");
        if (wordCount < 10) tips.push("Too short — mention WHICH tool/tech stack you used and WHY it mattered.");
        if (wordCount > 35) tips.push("Too long — trim below 28 words so recruiters can scan it in 2 seconds.");

        const score = Math.max(20, 100 - tips.length * 25);
        resBox.innerHTML = `
          <div class="callout ${score >= 75 ? "good" : "warn"}">
            <strong>ATS Bullet Score: ${score}/100</strong>
            ${
              tips.length
                ? `<ul style="margin:6px 0 0; padding-left:18px; font-size:0.86rem;">${tips.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>`
                : `<div style="margin-top:4px; font-size:0.88rem;">Strong bullet! Clear ownership verb, tech context, and measurable outcome.</div>`
            }
          </div>
        `;
      });
    }
  }

  draw();
}
