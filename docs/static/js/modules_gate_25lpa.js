import {
  GATE_25LPA_QUIZ,
  GATE_25LPA_RESOURCES,
  GATE_CSE_SUBJECTS,
  GATE_DA_SUBJECTS,
  GATE_EXAM_RULES,
  GATE_NAT_MSQ_DRILLS,
  TWENTY_FIVE_LPA_BLUEPRINT,
} from "../data/gate_25lpa.js?v=1798548926";
import { GATE_10YR_INDEX, GATE_10YR_PYQS, GATE_OFFICIAL_PDF_VOLUMES } from "../data/gate_10yr_pyqs.js?v=1798548926";
import { APP_STATE, burstCelebration, escapeHtml, formatRichText, isLessonDone, saveProgress, showToast, switchTab, toggleLessonDone } from "./app.js?v=1798548926";
import { mountFullPapersVault } from "./full_papers_engine.js?v=1798548926";
import { bindOptionAutopsyHandlers, recordWrongAttemptToSRS, renderOptionAutopsy } from "./option_autopsy_ui.js?v=1798548926";
import { bindPrereqHandlers, renderQuestionPrereqBar } from "./prerequisite_engine.js?v=1798548926";
import { generateConceptSmart } from "./runtime_client.js?v=1798548926";
import { mountStudyGuideDeck } from "./study_notes_ui.js?v=1798548926";

function mountGateQuiz(container) {
  let list = [...GATE_25LPA_QUIZ].sort(() => Math.random() - 0.5);
  let idx = 0;
  let score = 0;

  function render() {
    if (idx >= list.length) {
      const pct = Math.round((score / list.length) * 100);
      container.innerHTML = `
        <div class="card">
          <span class="badge ${pct >= 75 ? "green" : "amber"}">HIGH-BAR QUIZ COMPLETE</span>
          <h3 style="margin-top:8px;">GATE CSE/DA &amp; 25+ LPA Score: ${score} / ${list.length} (${pct}%)</h3>
          <button type="button" class="btn-primary" id="gt-retry">🔁 Repeat Reshuffled Quiz</button>
        </div>
      `;
      container.querySelector("#gt-retry").addEventListener("click", () => {
        list = [...GATE_25LPA_QUIZ].sort(() => Math.random() - 0.5);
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
        ${renderQuestionPrereqBar(q, "GATE CSE/DA", `gt_${idx}`)}
        <div style="margin-top:12px;">
          ${q.options
            .map((opt, oi) => `<button type="button" class="quiz-option gt-opt" data-oi="${oi}"><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`)
            .join("")}
        </div>
        <div id="gt-exp" style="display:none; margin-top:10px;"></div>
        <div class="row-wrap" style="justify-content:flex-end; margin-top:12px;">
          <button type="button" class="btn-primary" id="gt-next">${idx + 1 === list.length ? "Finish Quiz" : "Next →"}</button>
        </div>
      </div>
    `;

    bindPrereqHandlers(container, null);
    container.querySelectorAll(".gt-opt").forEach((b) => {
      b.addEventListener("click", () => {
        if (locked) return;
        locked = true;
        const chosen = Number(b.dataset.oi);
        container.querySelectorAll(".gt-opt").forEach((btn, oi) => {
          btn.disabled = true;
          if (oi === q.answerIndex) btn.classList.add("correct");
          else if (oi === chosen) btn.classList.add("wrong");
        });
        if (chosen === q.answerIndex) score += 1;
        else recordWrongAttemptToSRS(q, chosen, { source: "GATE CSE/DA & 25+ LPA Quiz", kind: "mistake" });
        const exp = container.querySelector("#gt-exp");
        exp.style.display = "block";
        exp.innerHTML = renderOptionAutopsy(q, chosen, { source: "GATE CSE/DA & 25+ LPA Quiz" });
        bindOptionAutopsyHandlers(exp, q, { chosenIndex: chosen, source: "GATE CSE/DA & 25+ LPA Quiz" });
      });
    });

    container.querySelector("#gt-next").addEventListener("click", () => {
      idx += 1;
      render();
    });
  }

  render();
}

function mountNatMsqDrills(container) {
  let idx = 0;
  const drillList = [...GATE_NAT_MSQ_DRILLS];
  let totalMarks = 0;
  let maxMarks = drillList.reduce((a, d) => a + d.marks, 0);
  const gradedMap = {};

  function render() {
    maxMarks = drillList.reduce((a, d) => a + d.marks, 0);
    const d = drillList[idx];
    const doneCount = Object.keys(gradedMap).length;

    container.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div class="row-wrap" style="justify-content:space-between;">
          <div>
            <span class="badge">REAL GATE PATTERN • ZERO NEGATIVE MARKING ON NAT &amp; MSQ</span>
            <h3 style="margin:6px 0 4px;">Interactive GATE NAT &amp; MSQ Simulator (${idx + 1}/${drillList.length})</h3>
            <p class="muted" style="margin:0; font-size:0.86rem;">MSQ is all-or-nothing (must check ALL true options). NAT evaluates exact integers or decimal ranges cleanly.</p>
          </div>
          <div style="text-align:right;">
            <span class="badge green" id="gnm-score-badge" style="font-size:0.88rem;">Marks Scored: ${totalMarks} / ${maxMarks}</span>
            <div class="muted" id="gnm-attempted" style="font-size:0.78rem; margin-top:4px;">Attempted: ${doneCount}/${drillList.length}</div>
          </div>
        </div>
        <div class="row-wrap" style="margin-top:12px;">
          ${drillList.map((item, i) => {
            const st = gradedMap[item.id];
            const cls = i === idx ? "btn-primary" : st === true ? "btn-success" : "btn-secondary";
            return `<button type="button" class="btn-sm ${cls} gnm-pick" data-i="${i}">${i + 1}. ${item.kind}</button>`;
          }).join("")}
        </div>
        <div class="row-wrap" style="margin-top:12px; padding-top:10px; border-top:1px solid var(--border);">
          <input type="text" id="gnm-gem-topic" style="max-width:260px;" placeholder="Topic (e.g. Cache Mapping, Bayes, A* Search)" />
          <button type="button" class="btn-secondary btn-sm" id="gnm-gem-btn">✨ Generate Fresh GATE NAT (Gemini)</button>
          <span class="muted" id="gnm-gem-status" style="font-size:0.82rem;"></span>
        </div>
      </div>

      <div class="card stack-md">
        <div class="row-wrap" style="justify-content:space-between;">
          <span class="badge amber">${escapeHtml(d.paper)} • ${d.kind} (${d.marks} Marks)</span>
          <span class="badge">Negative Marks: 0</span>
        </div>
        <pre class="code-block" style="font-family:var(--font-sans); font-size:0.96rem; white-space:pre-wrap; background:var(--bg-soft);">${escapeHtml(d.question)}</pre>

        ${
          d.kind === "NAT"
            ? `
          <div class="row-wrap">
            <input type="text" id="gnm-nat-in" placeholder="${escapeHtml(d.unitHint)}" style="max-width:260px; font-family:var(--font-mono);" />
            <button type="button" class="btn-primary" id="gnm-check">Check NAT Answer</button>
          </div>
        `
            : `
          <div class="stack-sm">
            ${d.options
              .map(
                (opt, oi) => `
              <label style="display:flex; gap:10px; align-items:flex-start; padding:10px 12px; border:1px solid var(--border); border-radius:9px; background:var(--bg); cursor:pointer;">
                <input type="checkbox" class="gnm-msq-cb" value="${oi}" style="width:auto; margin-top:4px;" />
                <span><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</span>
              </label>
            `
              )
              .join("")}
            <div>
              <button type="button" class="btn-primary" id="gnm-check">Submit All-or-Nothing MSQ</button>
            </div>
          </div>
        `
        }

        <div id="gnm-fb"></div>

        <div class="row-wrap" style="justify-content:space-between;">
          <button type="button" class="btn-secondary btn-sm" id="gnm-prev" ${idx === 0 ? "disabled" : ""}>← Previous</button>
          <button type="button" class="btn-secondary btn-sm" id="gnm-next" ${idx === drillList.length - 1 ? "disabled" : ""}>Next →</button>
        </div>
      </div>
    `;

    container.querySelector("#gnm-gem-btn").addEventListener("click", async () => {
      const topic = container.querySelector("#gnm-gem-topic").value.trim() || "GATE CSE/DA Numerical Problem";
      const stEl = container.querySelector("#gnm-gem-status");
      stEl.textContent = "Generating NAT via Gemini...";
      try {
        const data = await generateConceptSmart({ topic, mode: "nat" });
        if (!data.ok) {
          stEl.textContent = data.error;
          return;
        }
        drillList.push(data.drill);
        idx = drillList.length - 1;
        showToast("Generated new GATE NAT problem!");
        render();
      } catch (err) {
        stEl.textContent = `Error: ${err.message}`;
      }
    });

    container.querySelectorAll(".gnm-pick").forEach((b) => {
      b.addEventListener("click", () => {
        idx = Number(b.dataset.i);
        render();
      });
    });
    container.querySelector("#gnm-prev").addEventListener("click", () => {
      if (idx > 0) {
        idx -= 1;
        render();
      }
    });
    container.querySelector("#gnm-next").addEventListener("click", () => {
      if (idx < drillList.length - 1) {
        idx += 1;
        render();
      }
    });

    container.querySelector("#gnm-check").addEventListener("click", () => {
      let ok = false;
      if (d.kind === "NAT") {
        const raw = container.querySelector("#gnm-nat-in").value.trim();
        const val = Number(raw);
        if (raw === "" || Number.isNaN(val)) {
          container.querySelector("#gnm-fb").innerHTML = `<div class="callout warn">Enter a valid number!</div>`;
          return;
        }
        ok = val >= d.answerMin && val <= d.answerMax;
      } else {
        const picked = Array.from(container.querySelectorAll(".gnm-msq-cb:checked")).map((c) => Number(c.value)).sort();
        const expected = [...d.answerIndices].sort();
        if (!picked.length) {
          container.querySelector("#gnm-fb").innerHTML = `<div class="callout warn">Select at least one checkbox (MSQ has zero negative marking!).</div>`;
          return;
        }
        ok = picked.length === expected.length && picked.every((v, i) => v === expected[i]);
      }

      if (!(d.id in gradedMap) && ok) {
        totalMarks += d.marks;
      }
      gradedMap[d.id] = ok;
      const scoreBadge = container.querySelector("#gnm-score-badge");
      const attEl = container.querySelector("#gnm-attempted");
      if (scoreBadge) scoreBadge.textContent = `Marks Scored: ${totalMarks} / ${maxMarks}`;
      if (attEl) attEl.textContent = `Attempted: ${Object.keys(gradedMap).length}/${drillList.length}`;
      const ansLabel =
        d.kind === "NAT"
          ? d.answerMin === d.answerMax
            ? String(d.answerMin)
            : `${d.answerMin} to ${d.answerMax}`
          : d.answerIndices.map((i) => String.fromCharCode(65 + i)).join(", ");
      container.querySelector("#gnm-fb").innerHTML = `
        <div class="callout ${ok ? "good" : "warn"}">
          <strong>${ok ? `✅ Full +${d.marks} Marks! Correct.` : `❌ 0 Marks (No Negative!). Exact Answer: ${ansLabel}`}</strong>
          <div style="margin-top:4px; font-size:0.9rem;">${formatRichText(d.explanation)}</div>
        </div>
      `;
    });
  }

  render();
}

function mount10YrPyqVault(container) {
  let yearFilter = "All";
  let streamFilter = "All";
  let subjFilter = "All";
  let typeFilter = "All";
  let studyAllMode = false;
  const openSolIds = new Set();
  const feedbackMap = {};
  const natDrafts = {};
  const msqDrafts = {};
  const mcqDrafts = {};

  function getSolvedSet() {
    return new Set(APP_STATE.progress.gate10Solved || []);
  }

  function markSolved(qid, eventEl) {
    const s = getSolvedSet();
    const fresh = !s.has(qid);
    s.add(qid);
    APP_STATE.progress.gate10Solved = Array.from(s);
    saveProgress();
    if (fresh && eventEl) {
      const r = eventEl.getBoundingClientRect();
      burstCelebration(r.left + r.width / 2, Math.max(90, r.top));
    }
  }

  function paint() {
    const solvedSet = getSolvedSet();
    const subjects = ["All", ...new Set(GATE_10YR_PYQS.map((q) => q.subject))];

    const filtered = GATE_10YR_PYQS.filter((q) => {
      if (yearFilter !== "All" && q.year !== Number(yearFilter)) return false;
      if (streamFilter !== "All" && q.stream !== streamFilter) return false;
      if (subjFilter !== "All" && q.subject !== subjFilter) return false;
      if (typeFilter !== "All" && q.type !== typeFilter) return false;
      return true;
    });

    container.innerHTML = `
      <div class="hero-banner" style="margin-bottom:16px;">
        <div class="row-wrap" style="justify-content:space-between;">
          <div>
            <span class="badge green">10-YEAR ARCHIVE • GATE CSE (2017–2026) &amp; GATE DA (2024–2026) • ${solvedSet.size}/${GATE_10YR_PYQS.length} SOLVED</span>
            <h2 style="margin-top:8px;">10-Year Traceable GATE CSE &amp; DS+AI Solved Papers</h2>
            <p class="muted" style="margin:0; max-width:820px;">
              <strong>Authentic Exam Timeline:</strong> GATE CSE has run all 10 years (<strong>2017–2026</strong>). GATE Data Science &amp; AI (<strong>DA</strong>) was officially introduced in <strong>2024</strong> (2024–2026), and pairs directly with GATE CS Algorithms, DBMS &amp; Engineering Math across all 10 years.
            </p>
          </div>
          <div class="row-wrap">
            <button type="button" class="btn-sm ${!studyAllMode ? "btn-primary" : "btn-secondary"}" id="g10-mode-prac">🧪 Interactive Practice</button>
            <button type="button" class="btn-sm ${studyAllMode ? "btn-primary" : "btn-secondary"}" id="g10-mode-study">📖 Study All Solutions + Short Notes</button>
            <button type="button" class="btn-sm btn-primary" id="g10-launch-65m">🏆 65-Q Full Mock →</button>
          </div>
        </div>
      </div>

      <div id="gate-full-papers-slot" style="margin-bottom:18px;"></div>

      <div class="card" style="margin-bottom:16px; border-color: rgba(34,211,238,0.35);">
        <div class="row-wrap" style="justify-content:space-between; margin-bottom:10px;">
          <div>
            <span class="badge">FULL OFFICIAL PDF COMPENDIUMS (1,000+ QUESTIONS • FREE OPEN ARCHIVES)</span>
            <h3 style="margin:6px 0 2px;">Complete Official Full-Paper Downloads (GATEOverflow + PracticePYQ)</h3>
            <p class="muted" style="margin:0; font-size:0.84rem;">Download complete official multi-decade GATE CSE &amp; GATE DA PDF volumes for offline deep drills alongside our ${GATE_10YR_PYQS.length} solved interactive problems below.</p>
          </div>
        </div>
        <div class="grid-3">
          ${GATE_OFFICIAL_PDF_VOLUMES.map(
            (v) => `
            <div class="callout" style="margin:0; display:flex; flex-direction:column; gap:6px; justify-content:space-between;">
              <div>
                <span class="badge green" style="font-size:0.68rem;">${escapeHtml(v.tag)}</span>
                <strong style="display:block; margin-top:4px; font-size:0.88rem;">${escapeHtml(v.title)}</strong>
                <div class="muted" style="font-size:0.78rem; margin-top:2px;">${escapeHtml(v.scope)}</div>
              </div>
              <a href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-sm" style="text-decoration:none; align-self:flex-start;">Open Official PDF / Archive ↗</a>
            </div>
          `
          ).join("")}
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="row-wrap" style="justify-content:space-between; margin-bottom:10px;">
          <strong>10-Year Organizing Institutes (Click any year to filter Qs)</strong>
          ${yearFilter !== "All" ? `<button type="button" class="btn-sm btn-secondary" id="g10-clr-yr">Show All 10 Years</button>` : ""}
        </div>
        <div class="gate-year-grid">
          ${GATE_10YR_INDEX.map((y) => {
            const yrQs = GATE_10YR_PYQS.filter((q) => q.year === y.year);
            const yrSolved = yrQs.filter((q) => solvedSet.has(q.id)).length;
            const active = yearFilter === String(y.year);
            return `
              <div class="gate-year-pill ${active ? "active" : ""}" data-yr="${y.year}" role="button" tabindex="0">
                <div class="row-wrap" style="justify-content:space-between; gap:4px;">
                  <strong>${y.year}</strong>
                  <span class="badge ${y.daAvailable ? "green" : ""}" style="font-size:0.68rem;">${y.daAvailable ? "CS + DA" : "CS"}</span>
                </div>
                <div style="font-size:0.77rem; font-weight:600; margin-top:3px;">${escapeHtml(y.institute)}</div>
                <div class="muted" style="font-size:0.72rem; margin-top:2px;">${yrSolved}/${yrQs.length} solved</div>
                <div class="row-wrap" style="gap:6px; margin-top:6px;">
                  <a href="${escapeHtml(y.officialUrl)}" target="_blank" rel="noopener noreferrer" class="muted" style="font-size:0.7rem;" onclick="event.stopPropagation()">IIT Site ↗</a>
                  <a href="${escapeHtml(y.archiveUrl)}" target="_blank" rel="noopener noreferrer" class="muted" style="font-size:0.7rem;" onclick="event.stopPropagation()">Archive ↗</a>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="row-wrap" style="justify-content:space-between; gap:10px;">
          <div class="row-wrap">
            <span class="muted" style="font-size:0.82rem; font-weight:700;">STREAM:</span>
            ${["All", "CS", "DA"]
              .map((st) => `<button type="button" class="btn-sm ${streamFilter === st ? "btn-primary" : "btn-secondary"} g10-st-btn" data-st="${st}">${st === "All" ? "All Streams" : st === "CS" ? "GATE CSE" : "GATE DS + AI"}</button>`)
              .join("")}
          </div>
          <div class="row-wrap">
            <span class="muted" style="font-size:0.82rem; font-weight:700;">TYPE:</span>
            ${["All", "MCQ", "MSQ", "NAT"]
              .map((tp) => `<button type="button" class="btn-sm ${typeFilter === tp ? "btn-primary" : "btn-secondary"} g10-tp-btn" data-tp="${tp}">${tp}</button>`)
              .join("")}
          </div>
        </div>
        <div class="row-wrap" style="margin-top:10px;">
          <span class="muted" style="font-size:0.82rem; font-weight:700;">SUBJECT:</span>
          ${subjects
            .map((sb) => `<button type="button" class="btn-sm ${subjFilter === sb ? "btn-primary" : "btn-secondary"} g10-sb-btn" data-sb="${escapeHtml(sb)}">${escapeHtml(sb)}</button>`)
            .join("")}
        </div>
      </div>

      <div class="stack-md">
        ${filtered.length
          ? filtered
              .map((q, idx) => {
                const isSolOpen = studyAllMode || openSolIds.has(q.id);
                const isSolved = solvedSet.has(q.id);
                const fb = feedbackMap[q.id];
                const ansDesc =
                  q.type === "NAT"
                    ? q.natMin === q.natMax
                      ? String(q.natAnswer)
                      : `${q.natAnswer} (accepted ${q.natMin} to ${q.natMax})`
                    : q.type === "MSQ"
                      ? (q.answerIndices || []).map((i) => `${String.fromCharCode(65 + i)}) ${q.options[i]}`).join(" ; ")
                      : `${String.fromCharCode(65 + q.answerIndex)}) ${q.options[q.answerIndex]}`;

                return `
                  <div class="card gate-pyq-card" id="g10-card-${q.id}">
                    <div class="row-wrap" style="justify-content:space-between; margin-bottom:10px;">
                      <div class="row-wrap">
                        <span class="badge green">${q.year} • ${escapeHtml(q.stream)}</span>
                        <span class="badge">${escapeHtml(q.subject)}</span>
                        <span class="badge amber">${escapeHtml(q.type)} • ${q.marks} Mark${q.marks > 1 ? "s" : ""}</span>
                      </div>
                      <div class="row-wrap">
                        <span class="muted" style="font-size:0.8rem;">#${idx + 1} • ${escapeHtml(q.paperTag)}</span>
                        ${isSolved ? `<span class="badge green">✓ Solved</span>` : ""}
                      </div>
                    </div>

                    <div class="code-block" style="font-family:var(--font-sans); font-size:0.96rem; white-space:pre-wrap; background:var(--bg-soft); line-height:1.58;">${formatRichText(q.question)}</div>

                    ${
                      q.type === "MCQ"
                        ? `<div class="stack-sm" style="margin-top:10px;">
                            ${q.options
                              .map(
                                (opt, oi) => {
                                  const pickedMcq = mcqDrafts[q.id];
                                  const extraCls = pickedMcq !== undefined ? (oi === q.answerIndex ? " correct" : oi === pickedMcq ? " wrong" : "") : "";
                                  return `<button type="button" class="quiz-option g10-mcq-opt${extraCls}" data-qid="${q.id}" data-oi="${oi}"><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`;
                                }
                              )
                              .join("")}
                          </div>`
                        : q.type === "MSQ"
                          ? `<div class="stack-sm" style="margin-top:10px;">
                              ${q.options
                                .map(
                                  (opt, oi) => {
                                    const checked = (msqDrafts[q.id] || []).includes(oi) ? "checked" : "";
                                    return `
                                  <label class="quiz-option" style="display:flex; align-items:center; gap:10px; cursor:pointer;">
                                    <input type="checkbox" class="g10-msq-chk-${q.id}" value="${oi}" ${checked} style="width:auto;" />
                                    <span><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</span>
                                  </label>
                                `;
                                  }
                                )
                                .join("")}
                              <div>
                                <button type="button" class="btn-primary btn-sm g10-msq-chk-btn" data-qid="${q.id}">Check MSQ Answer</button>
                              </div>
                            </div>`
                          : `<div class="row-wrap" style="margin-top:10px;">
                              <input type="number" step="any" class="g10-nat-in" id="g10-nat-${q.id}" value="${escapeHtml(natDrafts[q.id] ?? "")}" placeholder="Enter numeric value (NAT)..." style="max-width:260px; font-family:var(--font-mono);" />
                              <button type="button" class="btn-primary btn-sm g10-nat-chk-btn" data-qid="${q.id}">Verify NAT</button>
                            </div>`
                    }

                    ${fb ? `<div class="callout ${fb.ok ? "good" : "warn"}" style="margin-top:10px;">${escapeHtml(fb.msg)}</div>` : ""}

                    <div class="row-wrap" style="justify-content:space-between; margin-top:12px;">
                      <button type="button" class="btn-secondary btn-sm g10-toggle-sol" data-qid="${q.id}">
                        ${isSolOpen ? "▲ Hide Step-by-Step Solution" : "📖 View Short Note & Step-by-Step Solution"}
                      </button>
                    </div>

                    ${
                      isSolOpen
                        ? `
                      <div class="gate-solution-box">
                        <div style="font-weight:700; color:var(--green); margin-bottom:6px;">✅ Official Key: ${escapeHtml(ansDesc)}</div>
                        <div class="short-notes-box" style="margin-bottom:10px;">
                          <div class="study-eyebrow indigo">⚡ Key Concept Short Note</div>
                          <div style="font-size:0.88rem;">${formatRichText(q.shortNote)}</div>
                        </div>
                        <div style="font-size:0.88rem; margin-bottom:8px;">
                          <strong>Clear Step-by-Step Derivation:</strong>
                          <ol style="margin:6px 0 0; padding-left:20px;">
                            ${q.stepByStep.map((st) => `<li style="margin-bottom:4px;">${formatRichText(st)}</li>`).join("")}
                          </ol>
                        </div>
                        <div class="callout warn" style="margin:0; font-size:0.84rem;"><strong>⚠ Watch Out (Exam Trap):</strong> ${formatRichText(q.trap)}</div>
                      </div>
                    `
                        : ""
                    }
                  </div>
                `;
              })
              .join("")
          : `<div class="card">No GATE questions match this filter combination. Click "Show All 10 Years" or reset filters.</div>`}
      </div>
    `;

    container.querySelector("#g10-mode-prac")?.addEventListener("click", () => {
      studyAllMode = false;
      paint();
    });
    container.querySelector("#g10-mode-study")?.addEventListener("click", () => {
      studyAllMode = true;
      paint();
    });
    container.querySelector("#g10-launch-65m")?.addEventListener("click", () => switchTab("mocks"));
    container.querySelector("#g10-clr-yr")?.addEventListener("click", () => {
      yearFilter = "All";
      paint();
    });

    container.querySelectorAll(".gate-year-pill").forEach((pill) => {
      const selectYr = () => {
        const y = pill.dataset.yr;
        yearFilter = yearFilter === y ? "All" : y;
        paint();
      };
      pill.addEventListener("click", selectYr);
      pill.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectYr();
        }
      });
    });

    container.querySelectorAll(".g10-st-btn").forEach((b) => {
      b.addEventListener("click", () => {
        streamFilter = b.dataset.st;
        paint();
      });
    });
    container.querySelectorAll(".g10-tp-btn").forEach((b) => {
      b.addEventListener("click", () => {
        typeFilter = b.dataset.tp;
        paint();
      });
    });
    container.querySelectorAll(".g10-sb-btn").forEach((b) => {
      b.addEventListener("click", () => {
        subjFilter = b.dataset.sb;
        paint();
      });
    });

    container.querySelectorAll(".g10-toggle-sol").forEach((b) => {
      b.addEventListener("click", () => {
        const qid = b.dataset.qid;
        if (openSolIds.has(qid)) openSolIds.delete(qid);
        else openSolIds.add(qid);
        paint();
      });
    });

    container.querySelectorAll(".g10-mcq-opt").forEach((b) => {
      b.addEventListener("click", () => {
        const qid = b.dataset.qid;
        const chosen = Number(b.dataset.oi);
        const q = GATE_10YR_PYQS.find((x) => x.id === qid);
        if (!q) return;
        mcqDrafts[qid] = chosen;
        const ok = chosen === q.answerIndex;
        openSolIds.add(qid);
        if (ok) markSolved(qid, b);
        feedbackMap[qid] = {
          ok,
          msg: ok
            ? `✅ Correct (+${q.marks} Mark${q.marks > 1 ? "s" : ""})! Look at the Short Note & step-by-step check below.`
            : `❌ Chosen ${String.fromCharCode(65 + chosen)}, Official Answer is ${String.fromCharCode(65 + q.answerIndex)}. Review derivation below.`,
        };
        paint();
      });
    });

    container.querySelectorAll(".g10-msq-chk-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const qid = b.dataset.qid;
        const q = GATE_10YR_PYQS.find((x) => x.id === qid);
        if (!q) return;
        const picked = Array.from(container.querySelectorAll(`.g10-msq-chk-${qid}:checked`)).map((el) => Number(el.value)).sort((a, b2) => a - b2);
        msqDrafts[qid] = picked;
        const target = [...q.answerIndices].sort((a, b2) => a - b2);
        const ok = picked.length === target.length && picked.every((v, i) => v === target[i]);
        openSolIds.add(qid);
        if (ok) markSolved(qid, b);
        feedbackMap[qid] = {
          ok,
          msg: ok
            ? `✅ Exact MSQ Match (+${q.marks} Marks)! Zero partial guessing trap caught.`
            : `❌ 0 Marks (MSQ all-or-nothing rule). Exact set: ${target.map((i) => String.fromCharCode(65 + i)).join(", ")}.`,
        };
        paint();
      });
    });

    container.querySelectorAll(".g10-nat-chk-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const qid = b.dataset.qid;
        const q = GATE_10YR_PYQS.find((x) => x.id === qid);
        const raw = container.querySelector(`#g10-nat-${qid}`)?.value.trim();
        natDrafts[qid] = raw;
        const val = Number(raw);
        if (!q) return;
        const ok = raw !== "" && !Number.isNaN(val) && val >= q.natMin && val <= q.natMax;
        openSolIds.add(qid);
        if (ok) markSolved(qid, b);
        feedbackMap[qid] = {
          ok,
          msg: ok
            ? `✅ Exact NAT Match (${q.natAnswer})! +${q.marks} Marks earned.`
            : `❌ You entered "${raw || "empty"}". Official Answer: ${q.natAnswer} (accepted [${q.natMin}, ${q.natMax}]).`,
        };
        paint();
      });
    });

    const fullSlot = container.querySelector("#gate-full-papers-slot");
    if (fullSlot && !fullSlot.dataset.mounted) {
      fullSlot.dataset.mounted = "1";
      mountFullPapersVault(fullSlot, {
        tracks: ["gate_cse", "gate_da"],
        defaultTrack: "gate_cse",
        heading: "Complete Official GATE CSE (2016–2026) & GATE DA (2024–2026) Full Papers",
      });
    }
  }

  paint();
}

export function renderGate25LpaModule(root) {
  let subtab = "pyq10";
  let stream = "da";
  let resFilter = "All";
  let resSearch = "";

  function draw() {
    root.innerHTML = `
      <div class="subtabs">
        <button type="button" class="subtab ${subtab === "pyq10" ? "active" : ""}" data-st="pyq10">🔥 10-Yr GATE CS &amp; DA Papers (${GATE_10YR_PYQS.length})</button>
        <button type="button" class="subtab ${subtab === "syllabus" ? "active" : ""}" data-st="syllabus">1. GATE CSE &amp; DA Syllabus</button>
        <button type="button" class="subtab ${subtab === "lpa25" ? "active" : ""}" data-st="lpa25">2. 25+ LPA SWE &amp; AI/ML Plan</button>
        <button type="button" class="subtab ${subtab === "resources" ? "active" : ""}" data-st="resources">3. Curated Web Resources (${GATE_25LPA_RESOURCES.length})</button>
        <button type="button" class="subtab ${subtab === "natmsq" ? "active" : ""}" data-st="natmsq">4. GATE NAT &amp; MSQ Drill (8)</button>
        <button type="button" class="subtab ${subtab === "quiz" ? "active" : ""}" data-st="quiz">5. High-Bar Quiz (16 Qs)</button>
      </div>
      <div id="gate25-body"></div>
    `;

    root.querySelectorAll(".subtab").forEach((b) => {
      b.addEventListener("click", () => {
        subtab = b.dataset.st;
        draw();
      });
    });

    const body = root.querySelector("#gate25-body");

    if (subtab === "pyq10") {
      mount10YrPyqVault(body);
    } else if (subtab === "syllabus") {
      const subjects = stream === "cse" ? GATE_CSE_SUBJECTS : GATE_DA_SUBJECTS;
      const revisedCount = subjects.filter((s) => isLessonDone(s.id)).length;
      body.innerHTML = `
        <div class="hero-banner" style="margin-bottom:18px;">
          <div class="row-wrap" style="justify-content:space-between;">
            <div>
              <span class="badge green">GATE CSE + GATE DA (AI/ML) • 100 MARKS • 180 MINS</span>
              <h2 style="margin-top:8px;">Official Exam Pattern, Weightage &amp; Subject Checklist</h2>
              <p class="muted" style="margin:0; max-width:780px;">${escapeHtml(GATE_EXAM_RULES.overview)}</p>
            </div>
            <button type="button" class="btn-primary" id="g-open-mock-btn">🏆 Take GATE + 25 LPA 20-Q Mock →</button>
          </div>
        </div>

        <div class="grid-3" style="margin-bottom:18px;">
          ${GATE_EXAM_RULES.questionTypes
            .map(
              (qt) => `
            <div class="card stack-sm">
              <strong style="color:var(--accent-hover);">${escapeHtml(qt.type)}</strong>
              <div style="font-size:0.86rem;">${escapeHtml(qt.rule)}</div>
              <div class="callout good" style="margin:0; font-size:0.82rem;"><strong>Tip:</strong> ${escapeHtml(qt.strategy)}</div>
            </div>
          `
            )
            .join("")}
        </div>

        <div class="card" style="margin-bottom:18px;">
          <div class="row-wrap" style="justify-content:space-between;">
            <div class="row-wrap">
              <button type="button" class="btn-sm ${stream === "da" ? "btn-primary" : "btn-secondary"} stream-pick" data-stream="da">GATE DA (Data Science &amp; AI — 7 Sections)</button>
              <button type="button" class="btn-sm ${stream === "cse" ? "btn-primary" : "btn-secondary"} stream-pick" data-stream="cse">GATE CSE (Computer Science — 10 Subjects)</button>
            </div>
            <span class="badge green">Revised: ${revisedCount} / ${subjects.length}</span>
          </div>
        </div>

        <div class="grid-2">
          ${subjects
            .map((subj) => {
              const done = isLessonDone(subj.id);
              const nums = (subj.weightage || "").match(/\d+/g) || [];
              const maxWeight = nums.length ? Math.min(28, Number(nums[nums.length - 1])) : 12;
              const weightPct = Math.max(18, Math.round((maxWeight / 26) * 100));
              return `
              <div class="card stack-sm">
                <div class="row-wrap" style="justify-content:space-between;">
                  <span class="badge amber">${escapeHtml(subj.weightage)}</span>
                  <button type="button" class="btn-sm ${done ? "btn-success" : "btn-secondary"} gate-done-btn" data-id="${subj.id}">
                    ${done ? "✓ Revised" : "Mark Revised"}
                  </button>
                </div>
                <h3 style="margin:4px 0;">${escapeHtml(subj.name)}</h3>
                <div class="progress-bar-track" style="height:6px; margin:2px 0 6px;" title="Relative exam weightage">
                  <div class="progress-bar-fill" style="width:${weightPct}%"></div>
                </div>
                <ul style="margin:0; padding-left:18px; font-size:0.86rem;">
                  ${subj.topics.map((t) => `<li style="margin-bottom:5px;">${formatRichText(t)}</li>`).join("")}
                </ul>
                <div style="padding-top:4px;">
                  <button type="button" class="btn-secondary btn-sm gate-jump-btn" data-tab="${subj.practiceTab}">Practice Topic Now →</button>
                </div>
              </div>
            `;
            })
            .join("")}
        </div>
        <div id="gate-study-slot" style="margin-top:20px;"></div>
      `;

      mountStudyGuideDeck(body.querySelector("#gate-study-slot"), "gate25", {
        heading: "COA Pipelining, Cache Mapping, TOC & Compiler Short Notes",
      });
      body.querySelector("#g-open-mock-btn").addEventListener("click", () => switchTab("mocks"));
      body.querySelectorAll(".stream-pick").forEach((b) => {
        b.addEventListener("click", () => {
          stream = b.dataset.stream;
          draw();
        });
      });
      body.querySelectorAll(".gate-done-btn").forEach((b) => {
        b.addEventListener("click", () => {
          toggleLessonDone(b.dataset.id);
          showToast("GATE subject checklist updated!");
          draw();
        });
      });
      body.querySelectorAll(".gate-jump-btn").forEach((b) => {
        b.addEventListener("click", () => {
          const t = b.dataset.tab;
          if (t === "gate25") {
            subtab = "natmsq";
            draw();
          } else {
            switchTab(t);
          }
        });
      });
    } else if (subtab === "lpa25") {
      body.innerHTML = `
        <div class="hero-banner" style="margin-bottom:18px;">
          <div class="row-wrap" style="justify-content:space-between;">
            <div>
              <span class="badge green">25+ LPA TARGET • SDE &amp; AI/ML ENGINEER PLAYBOOK</span>
              <h2 style="margin-top:8px;">4-Phase Plan to Break the 25 LPA Ceiling</h2>
              <p class="muted" style="margin:0; max-width:780px;">Service companies stop at basic syntax. Product companies &amp; elite AI teams pay 25+ LPA for Pattern DSA, Concurrency/LLD, Scalable System Design, and Deployed Production AI Systems.</p>
            </div>
            <button type="button" class="btn-primary" id="lpa-open-res">Browse Verified Web Courses →</button>
          </div>
        </div>

        <div class="stack-md">
          ${TWENTY_FIVE_LPA_BLUEPRINT.map(
            (p) => `
            <div class="card stack-sm">
              <div class="row-wrap" style="justify-content:space-between;">
                <span class="badge amber">${escapeHtml(p.targetBar)}</span>
              </div>
              <h3 style="margin:4px 0;">${escapeHtml(p.phase)}</h3>
              <ul style="margin:0; padding-left:18px; font-size:0.9rem;">
                ${p.whatToDo.map((w) => `<li style="margin-bottom:7px;">${formatRichText(w)}</li>`).join("")}
              </ul>
              <div>
                <button type="button" class="btn-primary btn-sm lpa-jump" data-tab="${p.internalTab}">${escapeHtml(p.ctaLabel)}</button>
              </div>
            </div>
          `
          ).join("")}
        </div>
      `;
      body.querySelector("#lpa-open-res").addEventListener("click", () => {
        subtab = "resources";
        draw();
      });
      body.querySelectorAll(".lpa-jump").forEach((b) => {
        b.addEventListener("click", () => switchTab(b.dataset.tab));
      });
    } else if (subtab === "resources") {
      const tracks = ["All", ...new Set(GATE_25LPA_RESOURCES.map((r) => r.track))];
      const q = resSearch.trim().toLowerCase();
      const filtered = GATE_25LPA_RESOURCES.filter((r) => {
        const mTrack = resFilter === "All" || r.track === resFilter;
        const mQuery = !q || r.name.toLowerCase().includes(q) || r.why.toLowerCase().includes(q) || r.tag.toLowerCase().includes(q);
        return mTrack && mQuery;
      });
      body.innerHTML = `
        <div class="card" style="margin-bottom:16px;">
          <div class="row-wrap" style="justify-content:space-between;">
            <div class="row-wrap">
              ${tracks
                .map(
                  (t) => `<button type="button" class="btn-sm ${resFilter === t ? "btn-primary" : "btn-secondary"} res-cat-btn" data-t="${escapeHtml(t)}">${escapeHtml(t)}</button>`
                )
                .join("")}
            </div>
            <input type="text" id="res-search" value="${escapeHtml(resSearch)}" style="max-width:290px;" placeholder="Search (NPTEL, Striver, Karpathy, CSES)..." />
          </div>
        </div>
        <div class="grid-2">
          ${filtered
            .map(
              (r) => `
            <div class="card stack-sm">
              <div class="row-wrap" style="justify-content:space-between;">
                <span class="badge">${escapeHtml(r.track)}</span>
                <span class="badge green">${escapeHtml(r.tag)}</span>
              </div>
              <h3 style="margin:4px 0;">${escapeHtml(r.name)}</h3>
              <p class="muted" style="margin:0; font-size:0.88rem;">${escapeHtml(r.why)}</p>
              <div style="padding-top:4px;">
                <a class="btn-primary btn-sm" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">Open Official Site ↗</a>
              </div>
            </div>
          `
            )
            .join("") || `<div class="card">No matching resource for "${escapeHtml(resSearch)}".</div>`}
        </div>
      `;
      body.querySelectorAll(".res-cat-btn").forEach((b) => {
        b.addEventListener("click", () => {
          resFilter = b.dataset.t;
          draw();
        });
      });
      body.querySelector("#res-search").addEventListener("input", (e) => {
        resSearch = e.target.value;
        draw();
        const ref = root.querySelector("#res-search");
        if (ref) {
          ref.focus();
          ref.selectionStart = ref.selectionEnd = resSearch.length;
        }
      });
    } else if (subtab === "natmsq") {
      mountNatMsqDrills(body);
    } else {
      mountGateQuiz(body);
    }
  }

  draw();
}
