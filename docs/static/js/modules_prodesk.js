import {
  PRODESK_5_ROUNDS,
  PRODESK_DESIGN_WALKTHROUGHS,
  PRODESK_FRONTEND_SNIPPETS,
  PRODESK_JDS,
  PRODESK_MACHINE_CODING,
  PRODESK_SYSTEM_DESIGN,
  PRODESK_TECH_QUIZ,
} from "../data/prodesk_it.js?v=1798644367";
import { APP_STATE, escapeHtml, formatRichText, saveProgress, showToast, switchTab } from "./app.js?v=1798644367";
import { bindOptionAutopsyHandlers, recordWrongAttemptToSRS, renderOptionAutopsy } from "./option_autopsy_ui.js?v=1798644367";
import { bindPrereqHandlers, renderQuestionPrereqBar } from "./prerequisite_engine.js?v=1798644367";
import { runCodeSmart } from "./runtime_client.js?v=1798644367";

function mountProdeskQuiz(container) {
  let list = [...PRODESK_TECH_QUIZ].sort(() => Math.random() - 0.5);
  let idx = 0;
  let score = 0;

  function render() {
    if (idx >= list.length) {
      const pct = Math.round((score / list.length) * 100);
      container.innerHTML = `
        <div class="card">
          <span class="badge ${pct >= 75 ? "green" : "amber"}">ROUND COMPLETE</span>
          <h3 style="margin-top:8px;">Prodesk IT Full Stack &amp; System Design Quiz: ${score} / ${list.length} (${pct}%)</h3>
          <button class="btn-primary" id="pdq-retry">🔁 Repeat Reshuffled</button>
        </div>
      `;
      container.querySelector("#pdq-retry").addEventListener("click", () => {
        list = [...PRODESK_TECH_QUIZ].sort(() => Math.random() - 0.5);
        idx = 0;
        score = 0;
        render();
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
        ${renderQuestionPrereqBar(q, "Prodesk IT Full Stack", `pdq_${idx}`)}
        <div style="margin-top:12px;">
          ${q.options
            .map((opt, oi) => `<button class="quiz-option pdq-opt" data-oi="${oi}"><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`)
            .join("")}
        </div>
        <div id="pdq-exp" style="display:none; margin-top:10px;"></div>
        <div class="row-wrap" style="justify-content:flex-end; margin-top:12px;">
          <button class="btn-primary" id="pdq-next">${idx + 1 === list.length ? "Finish" : "Next →"}</button>
        </div>
      </div>
    `;

    bindPrereqHandlers(container, null);
    container.querySelectorAll(".pdq-opt").forEach((b) => {
      b.addEventListener("click", () => {
        if (locked) return;
        locked = true;
        const chosen = Number(b.dataset.oi);
        container.querySelectorAll(".pdq-opt").forEach((btn, oi) => {
          btn.disabled = true;
          if (oi === q.answerIndex) btn.classList.add("correct");
          else if (oi === chosen) btn.classList.add("wrong");
        });
        if (chosen === q.answerIndex) score += 1;
        else recordWrongAttemptToSRS(q, chosen, { source: "Prodesk Full-Stack Quiz", kind: "mistake" });
        const exp = container.querySelector("#pdq-exp");
        exp.style.display = "block";
        exp.innerHTML = renderOptionAutopsy(q, chosen, { source: "Prodesk Full-Stack Quiz" });
        bindOptionAutopsyHandlers(exp, q, { chosenIndex: chosen, source: "Prodesk Full-Stack Quiz" });
      });
    });

    container.querySelector("#pdq-next").addEventListener("click", () => {
      idx += 1;
      render();
    });
  }

  render();
}

export function renderProdeskModule(root) {
  let subtab = "roadmap";
  let mcIdx = 0;
  let mcLang = "python";
  let feSnippetKey = "accordion";

  function draw() {
    root.innerHTML = `
      <div class="subtabs">
        <button class="subtab ${subtab === "roadmap" ? "active" : ""}" data-st="roadmap">JD-1 to JD-4 &amp; 5-Round Plan</button>
        <button class="subtab ${subtab === "sysdesign" ? "active" : ""}" data-st="sysdesign">11–26 LPA System Design &amp; AI</button>
        <button class="subtab ${subtab === "machine" ? "active" : ""}" data-st="machine">Machine Coding (${PRODESK_MACHINE_CODING.length} Live Labs)</button>
        <button class="subtab ${subtab === "frontend" ? "active" : ""}" data-st="frontend">Frontend &amp; React Live UI Lab</button>
        <button class="subtab ${subtab === "quiz" ? "active" : ""}" data-st="quiz">Prodesk Full-Stack Quiz (12 Qs)</button>
      </div>
      <div id="pd-body"></div>
    `;

    root.querySelectorAll(".subtab").forEach((b) => {
      b.addEventListener("click", () => {
        subtab = b.dataset.st;
        draw();
      });
    });

    const body = root.querySelector("#pd-body");

    if (subtab === "roadmap") {
      body.innerHTML = `
        <div class="hero-banner" style="margin-bottom:18px;">
          <span class="badge green">PRODESK IT • 2027 CAMPUS DRIVE WAR ROOM</span>
          <h2 style="margin-top:8px;">Aim for JD-3 (11.0 – 26.0 LPA Full Stack + Agentic AI) — Automatically Covers JD-1 &amp; JD-4!</h2>
          <p class="muted" style="margin:0;">Prodesk IT builds scalable ERP systems &amp; Agentic AI integrations. Mastering JD-3's 5 rounds makes JD-1 (Python 3.2–4.6 LPA) and JD-4 (Frontend 3.0–5.5 LPA) feel easy.</p>
        </div>

        <div class="grid-2" style="margin-bottom:18px;">
          ${PRODESK_JDS.map(
            (jd) => `
            <div class="card stack-sm" style="${jd.id === "jd3" ? "border-color:rgba(16,185,129,0.5);" : ""}">
              <div class="row-wrap" style="justify-content:space-between;">
                <span class="badge ${jd.id === "jd3" ? "green" : ""}">${escapeHtml(jd.badge)}</span>
                <span class="badge amber">${escapeHtml(jd.ctc)} • ${escapeHtml(jd.rounds)}</span>
              </div>
              <h3 style="margin:4px 0;">${escapeHtml(jd.title)}</h3>
              <div style="font-size:0.86rem;"><strong>Stack:</strong> ${escapeHtml(jd.stack)}</div>
              <div class="muted" style="font-size:0.84rem;">${escapeHtml(jd.whyPaidMore)}</div>
            </div>
          `
          ).join("")}
        </div>

        <div class="card">
          <div class="row-wrap" style="justify-content:space-between; margin-bottom:12px;">
            <h3 style="margin:0;">5 Selection Rounds Breakdown (JD-3: 11.0–26.0 LPA)</h3>
            <button type="button" class="btn-primary btn-sm" id="pd-take-mock-btn">🏆 Take Prodesk 20-Q Timed Mock →</button>
          </div>
          <div class="stack-sm">
            ${PRODESK_5_ROUNDS.map(
              (r, ri) => `
              <div class="callout">
                <strong>${escapeHtml(r.round)}</strong>
                <div style="font-size:0.89rem; margin-top:4px;"><strong>What's tested:</strong> ${formatRichText(r.focus)}</div>
                <div class="muted" style="font-size:0.84rem; margin-top:2px;"><strong>How to win:</strong> ${formatRichText(r.howToWin)}</div>
                <div class="row-wrap" style="margin-top:8px;">
                  ${ri === 0 ? `<button type="button" class="btn-secondary btn-sm pd-round-jump" data-st="quiz">Practice Round-1 Screening Quiz →</button>` : ""}
                  ${ri === 1 ? `<button type="button" class="btn-secondary btn-sm pd-round-jump" data-st="machine">Open 6 Machine Coding Labs →</button><button type="button" class="btn-secondary btn-sm pd-round-jump" data-st="frontend">Open Accordion/Form Live Lab →</button>` : ""}
                  ${ri === 2 ? `<button type="button" class="btn-secondary btn-sm pd-tab-jump" data-tab="coding">Open Coding &amp; DSA Lab →</button><button type="button" class="btn-secondary btn-sm pd-tab-jump" data-tab="advmathcs">Open Live SQL &amp; OS/CN →</button>` : ""}
                  ${ri === 3 ? `<button type="button" class="btn-secondary btn-sm pd-round-jump" data-st="sysdesign">Open System Design &amp; AI →</button><button type="button" class="btn-secondary btn-sm pd-tab-jump" data-tab="aiatlas">Open AI &amp; GenAI Concepts Atlas →</button>` : ""}
                  ${ri === 4 ? `<button type="button" class="btn-secondary btn-sm pd-tab-jump" data-tab="interview">Open HR, CS &amp; ATS Resume →</button>` : ""}
                </div>
              </div>
            `
            ).join("")}
          </div>
        </div>
      `;
      body.querySelector("#pd-take-mock-btn")?.addEventListener("click", () => switchTab("mocks"));
      body.querySelectorAll(".pd-round-jump").forEach((b) => {
        b.addEventListener("click", () => {
          subtab = b.dataset.st;
          draw();
        });
      });
      body.querySelectorAll(".pd-tab-jump").forEach((b) => {
        b.addEventListener("click", () => switchTab(b.dataset.tab));
      });
    } else if (subtab === "sysdesign") {
      body.innerHTML = `
        <div class="stack-md">
          <div class="grid-2">
            ${PRODESK_SYSTEM_DESIGN.map(
              (s) => `
              <div class="card">
                <h3>${escapeHtml(s.title)}</h3>
                <ul style="padding-left:18px; margin:0; font-size:0.89rem;">
                  ${s.bullets.map((b) => `<li style="margin-bottom:7px;">${formatRichText(b)}</li>`).join("")}
                </ul>
              </div>
            `
            ).join("")}
          </div>

          ${PRODESK_DESIGN_WALKTHROUGHS.map(
            (w) => `
            <div class="card">
              <span class="badge green">26 LPA ARCHITECTURE INTERVIEW WALKTHROUGH</span>
              <h3 style="margin:8px 0 4px;">${escapeHtml(w.name)}</h3>
              <div class="callout">${formatRichText(w.prompt)}</div>
              <ul style="padding-left:18px; margin:0; font-size:0.9rem;">
                ${w.steps.map((st) => `<li style="margin-bottom:6px;">${formatRichText(st)}</li>`).join("")}
              </ul>
            </div>
          `
          ).join("")}
        </div>
      `;
    } else if (subtab === "machine") {
      const prob = PRODESK_MACHINE_CODING[mcIdx];
      const solved = new Set(APP_STATE.progress.solvedProblems || []);
      body.innerHTML = `
        <div class="code-workspace">
          <div class="card stack-sm">
            <h3 style="margin-bottom:4px;">Prodesk Machine Coding Labs</h3>
            ${PRODESK_MACHINE_CODING.map(
              (p, i) => `
              <button class="problem-list-item ${i === mcIdx ? "active" : ""}" data-i="${i}">
                <span>${escapeHtml(p.title)}</span>
                <span class="badge ${solved.has(p.id) ? "green" : ""}">${solved.has(p.id) ? "✓ Solved" : "Lab"}</span>
              </button>
            `
            ).join("")}
          </div>

          <div class="card stack-md">
            <div class="row-wrap" style="justify-content:space-between;">
              <div>
                <span class="badge">${escapeHtml(prob.tag)}</span>
                <h3 style="margin:8px 0 4px;">${escapeHtml(prob.title)}</h3>
              </div>
              <select id="pd-lang" style="width:auto;">
                <option value="python" ${mcLang === "python" ? "selected" : ""}>Python 3</option>
                <option value="javascript" ${mcLang === "javascript" ? "selected" : ""}>JavaScript (Node)</option>
              </select>
            </div>
            <p style="margin:0;">${escapeHtml(prob.description)}</p>
            <pre class="code-block">${escapeHtml(prob.example)}</pre>
            <div class="row-wrap">
              <button class="btn-secondary btn-sm" id="pd-hint">💡 Hint</button>
              <button class="btn-secondary btn-sm" id="pd-sol">👁 Reveal Solution</button>
              <button class="btn-secondary btn-sm" id="pd-reset">↺ Reset</button>
            </div>
            <div id="pd-hint-box" style="display:none;" class="callout">${escapeHtml(prob.hint)}</div>
            <textarea class="code-editor" id="pd-editor" spellcheck="false">${escapeHtml(prob.starter[mcLang])}</textarea>
            <button class="btn-primary" id="pd-run">▶ Run &amp; Grade Machine Coding Test Cases</button>
            <div id="pd-out" class="stack-sm"></div>
          </div>
        </div>
      `;

      body.querySelectorAll("[data-i]").forEach((b) => {
        b.addEventListener("click", () => {
          mcIdx = Number(b.dataset.i);
          draw();
        });
      });
      body.querySelector("#pd-lang").addEventListener("change", (e) => {
        mcLang = e.target.value;
        draw();
      });
      body.querySelector("#pd-hint").addEventListener("click", () => {
        const hb = body.querySelector("#pd-hint-box");
        hb.style.display = hb.style.display === "none" ? "block" : "none";
      });
      body.querySelector("#pd-sol").addEventListener("click", () => {
        body.querySelector("#pd-editor").value = prob.solution[mcLang];
      });
      body.querySelector("#pd-reset").addEventListener("click", () => {
        body.querySelector("#pd-editor").value = prob.starter[mcLang];
      });
      body.querySelector("#pd-run").addEventListener("click", async () => {
        const out = body.querySelector("#pd-out");
        out.innerHTML = `<div class="callout">Running test suite...</div>`;
        const data = await runCodeSmart({
          language: mcLang,
          code: body.querySelector("#pd-editor").value,
          testCases: prob.testCases,
        });
        if (data.allPassed) {
          const set = new Set(APP_STATE.progress.solvedProblems || []);
          set.add(prob.id);
          APP_STATE.progress.solvedProblems = Array.from(set);
          saveProgress();
          showToast(`Passed ${prob.title}!`);
        }
        out.innerHTML = `
          <div class="callout ${data.allPassed ? "good" : "warn"}"><strong>${data.allPassed ? "✅ ALL MACHINE CODING TESTS PASSED!" : `Passed ${data.passedCount || 0}/${data.totalCount || 0}`}</strong></div>
          ${(data.results || [])
            .map(
              (r) => `<div class="test-result-row ${r.passed ? "pass" : "fail"}">Test #${r.index}: Expected ${escapeHtml(r.expected)} | Got ${escapeHtml(r.actual || "(empty)")}${r.stderr ? ` — ${escapeHtml(r.stderr)}` : ""}</div>`
            )
            .join("")}
        `;
      });
    } else if (subtab === "frontend") {
      const snip = PRODESK_FRONTEND_SNIPPETS[feSnippetKey];
      body.innerHTML = `
        <div class="card" style="margin-bottom:16px;">
          <div class="row-wrap" style="justify-content:space-between;">
            <div>
              <span class="badge">PRODESK FRONTEND / FULL-STACK PYQ SANDBOX</span>
              <h3 style="margin:6px 0 4px;">${escapeHtml(snip.title)}</h3>
              <p class="muted" style="margin:0; font-size:0.86rem;">Edit the HTML/CSS/JS on the left and click Render Preview — directly covers Prodesk's Accordion &amp; Contact Form machine rounds!</p>
            </div>
            <div class="row-wrap">
              <button class="btn-sm ${feSnippetKey === "accordion" ? "btn-primary" : "btn-secondary"} fe-pick" data-k="accordion">Accordion PYQ</button>
              <button class="btn-sm ${feSnippetKey === "contactForm" ? "btn-primary" : "btn-secondary"} fe-pick" data-k="contactForm">Validated Form PYQ</button>
            </div>
          </div>
        </div>
        <div class="grid-2">
          <div class="card stack-sm">
            <strong>HTML / CSS / JS Code</strong>
            <textarea class="code-editor" id="fe-editor" style="min-height:310px;" spellcheck="false">${escapeHtml(snip.code)}</textarea>
            <button class="btn-primary" id="fe-render-btn">▶ Render Live UI Preview</button>
          </div>
          <div class="card stack-sm">
            <strong>Live Interactive Browser Preview</strong>
            <iframe id="fe-preview" sandbox="allow-scripts" style="width:100%; height:345px; border:1px solid var(--border); border-radius:10px; background:#0f172a;"></iframe>
          </div>
        </div>
      `;

      const frame = body.querySelector("#fe-preview");
      frame.srcdoc = snip.code;
      body.querySelector("#fe-render-btn").addEventListener("click", () => {
        frame.srcdoc = body.querySelector("#fe-editor").value;
        showToast("Preview updated!");
      });
      body.querySelectorAll(".fe-pick").forEach((b) => {
        b.addEventListener("click", () => {
          feSnippetKey = b.dataset.k;
          draw();
        });
      });
    } else {
      mountProdeskQuiz(body);
    }
  }

  draw();
}
