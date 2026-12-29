import {
  PREREQ_DOMAINS,
  PREREQ_NODES,
  PREREQ_NODE_MAP,
  resolveTopicPrerequisites,
} from "../data/prerequisite_graph.js?v=1798549536";
import {
  PSYCHOLOGY_CHUNK_TRIAL,
  UNIVERSAL_DEEP_TOPICS,
  YERKES_DODSON_ZONES,
} from "../data/universal_topics.js?v=1798549536";
import {
  APP_STATE,
  burstCelebration,
  escapeHtml,
  formatRichText,
  registerTabCleanup,
  saveProgress,
  showToast,
  switchTab,
  toggleLessonDone,
} from "./app.js?v=1798549536";
import { bindOptionAutopsyHandlers, recordWrongAttemptToSRS, renderOptionAutopsy } from "./option_autopsy_ui.js?v=1798549536";
import {
  bindPrereqHandlers,
  ensurePrereqState,
  evaluateGateStatus,
  getPrereqGraphStats,
  isPrereqMastered,
  markPrereqMastered,
  renderTopicPrereqGateHTML,
} from "./prerequisite_engine.js?v=1798549536";
import { generateUniversalTopicSmart } from "./runtime_client.js?v=1798549536";

function buildYerkesSvg(stressVal) {
  const sx = 35 + (stressVal / 100) * 390;
  // Inverted parabola y(t) peaking near t=0.52 (optimal focus ~52%)
  const t = stressVal / 100;
  const sy = 165 - 122 * Math.max(0.06, 4 * t * (1 - t));
  const zone = YERKES_DODSON_ZONES.find((z) => stressVal <= z.maxStress) || YERKES_DODSON_ZONES[2];

  return `
    <svg viewBox="0 0 460 200" width="100%" style="max-width:480px; display:block;" role="img" aria-label="Yerkes-Dodson Focus Curve">
      <rect x="28" y="16" width="412" height="160" rx="10" fill="rgba(15,23,42,0.35)" stroke="rgba(148,163,184,0.22)" />
      <rect x="148" y="20" width="168" height="152" fill="rgba(52,211,153,0.08)" />
      <text x="232" y="34" text-anchor="middle" fill="#34d399" font-size="9.5" font-weight="700">OPTIMAL PEAK LEARNING ZONE</text>
      <path d="M 35,162 Q 230,-38 425,162" fill="none" stroke="rgba(129,140,248,0.65)" stroke-width="3" />
      <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="7" fill="${zone.color}" stroke="#ffffff" stroke-width="2" />
      <text x="42" y="189" fill="#94a3b8" font-size="9">Low Alertness (Boredom)</text>
      <text x="230" y="189" text-anchor="middle" fill="#34d399" font-size="9">Healthy Challenge</text>
      <text x="420" y="189" text-anchor="end" fill="#f87171" font-size="9">Panic Overload</text>
    </svg>
  `;
}

function getAllUniversalTopics() {
  ensurePrereqState();
  return [...(APP_STATE.progress.customUniversalTopics || []), ...UNIVERSAL_DEEP_TOPICS];
}

export function renderLearnStudioModule(root) {
  ensurePrereqState();

  let subtab = "topics"; // "topics" | "graph" | "psychlab"
  let domainFilter = "all";
  let topicSearch = "";
  let selectedTopicId = UNIVERSAL_DEEP_TOPICS[0].id;
  let lessonStage = 1; // 1: Advance Org | 2: Segmented Deep Dive | 3: Worked->Faded | 4: Mastery & Feynman
  let deepStepIdx = 0;
  let fadedChosen = null;
  let quizChosen = null;
  let feynmanText = "";
  let showFeynmanSample = false;

  // Graph & Diagnostic State
  let graphDomainFilter = "all";
  let selectedNodeId = PREREQ_NODES[0].id;
  let diagActive = false;
  let diagQueue = [];
  let diagIdx = 0;
  let diagChosen = null;
  let diagScore = 0;

  // Psych Simulators State
  let chunkPhase = "idle"; // "idle" | "flashing_raw" | "recall_raw" | "result_raw" | "flashing_chk" | "recall_chk" | "result_chk"
  let chunkInputRaw = "";
  let chunkInputChk = "";
  let chunkTimer = null;
  let stressLevel = 52;
  let planDomainA = "cs";
  let planDomainB = "math";
  let planMinutes = 30;

  function clearSimTimer() {
    if (chunkTimer) {
      clearTimeout(chunkTimer);
      chunkTimer = null;
    }
  }
  registerTabCleanup(clearSimTimer);

  function selectTopic(id) {
    selectedTopicId = id;
    lessonStage = 1;
    deepStepIdx = 0;
    fadedChosen = null;
    quizChosen = null;
    feynmanText = "";
    showFeynmanSample = false;
    draw();
  }

  function draw() {
    const allTopics = getAllUniversalTopics();
    const prqStats = getPrereqGraphStats();
    const doneTopicSet = new Set(APP_STATE.progress.universalDone || []);

    root.innerHTML = `
      <div class="hero-banner" style="margin-bottom:18px;">
        <div class="row-wrap" style="justify-content:space-between; align-items:flex-start;">
          <div>
            <span class="badge green">LEARNING SCIENCE STUDIO • PREREQUISITES ${prqStats.mastered}/${prqStats.total} (${prqStats.pct}%)</span>
            <h2 style="margin-top:8px;">Learn Any Topic Deeply Using Cognitive Psychology</h2>
            <p class="muted" style="margin:0; max-width:820px;">
              Built on <strong>Ausubel Advance Organizers</strong>, <strong>Knowledge Space Prerequisite Gates</strong>, <strong>Sweller Worked-to-Faded Examples</strong>, and <strong>Feynman Teach-Back</strong> so you build real foundations instead of fragile cramming.
            </p>
          </div>
          <div class="row-wrap" style="gap:8px;">
            <span class="badge">Deep Modules: ${doneTopicSet.size}/${allTopics.length} Mastered</span>
            <button type="button" class="btn-secondary btn-sm" id="ls-go-mem">🧠 Open SM-2 Memory Lab →</button>
          </div>
        </div>
      </div>

      <div class="subtabs">
        <button type="button" class="subtab ${subtab === "topics" ? "active" : ""}" data-st="topics">📖 Interactive Topic Studio (${allTopics.length} + Any Custom AI)</button>
        <button type="button" class="subtab ${subtab === "graph" ? "active" : ""}" data-st="graph">🗺️ Prerequisite Map &amp; Diagnostic (${prqStats.mastered}/${prqStats.total})</button>
        <button type="button" class="subtab ${subtab === "psychlab" ? "active" : ""}" data-st="psychlab">🧪 Psychology Experiments &amp; Planner</button>
      </div>
      <div id="ls-body"></div>
    `;

    root.querySelector("#ls-go-mem")?.addEventListener("click", () => switchTab("memory"));
    root.querySelectorAll(".subtab").forEach((b) =>
      b.addEventListener("click", () => {
        subtab = b.dataset.st;
        draw();
      })
    );

    const body = root.querySelector("#ls-body");
    if (subtab === "topics") renderTopicsStudio(body, allTopics, doneTopicSet);
    else if (subtab === "graph") renderKnowledgeGraphTab(body, prqStats, allTopics);
    else renderPsychSimulatorsTab(body);
  }

  function renderTopicsStudio(body, allTopics, doneTopicSet) {
    const cleanQ = topicSearch.trim().toLowerCase();
    const filteredTopics = allTopics.filter((t) => {
      if (domainFilter !== "all" && t.domain !== domainFilter) return false;
      if (!cleanQ) return true;
      return `${t.title} ${t.badge} ${t.domain} ${t.advanceOrganizer?.everydayAnalogy || ""}`.toLowerCase().includes(cleanQ);
    });
    const activeTopic = filteredTopics.find((t) => t.id === selectedTopicId) || filteredTopics[0] || allTopics[0];
    const isDone = doneTopicSet.has(activeTopic.id);
    const prqIds = resolveTopicPrerequisites(activeTopic, activeTopic.domain);
    const gate = evaluateGateStatus(prqIds, `ut_${activeTopic.id}`);
    const gateBlock = renderTopicPrereqGateHTML(activeTopic, `ut_${activeTopic.id}`, {
      domain: activeTopic.domain,
      enforceGate: !isDone,
    });

    body.innerHTML = `
      <!-- Custom Any-Topic Gemini Studio Generator -->
      <div class="card stack-sm" style="margin-bottom:16px; border-color: rgba(99,102,241,0.35);">
        <div class="row-wrap" style="justify-content:space-between;">
          <div>
            <span class="badge">✨ LEARN ANY TOPIC IN THE WORLD</span>
            <strong style="margin-left:8px;">Type ANY Concept &amp; Auto-Build Its Prerequisite Chain + 4-Stage Deep Psychology Module</strong>
          </div>
        </div>
        <div class="row-wrap" style="gap:8px;">
          <input type="text" id="ls-ai-in" placeholder="Try: Dynamic Programming on Trees, Gradient Descent, SQL B+ Trees, Attention, Bayes Theorem, Macroeconomics..." style="flex:1; min-width:250px;" />
          <button type="button" class="btn-primary" id="ls-ai-gen">✨ Generate Interactive Lesson</button>
        </div>
        <div id="ls-ai-msg"></div>
      </div>

      <div class="ls-workspace">
        <!-- Left Catalog Column -->
        <div class="card stack-sm ls-sidebar-card">
          <input type="text" id="ls-search" value="${escapeHtml(topicSearch)}" placeholder="Filter deep modules..." />
          <div class="row-wrap" style="gap:5px;">
            <button type="button" class="btn-sm ${domainFilter === "all" ? "btn-primary" : "btn-secondary"} ls-dom-btn" data-d="all">All</button>
            ${PREREQ_DOMAINS.map(
              (d) => `<button type="button" class="btn-sm ${domainFilter === d.id ? "btn-primary" : "btn-secondary"} ls-dom-btn" data-d="${escapeHtml(d.id)}">${escapeHtml(d.label.split("&")[0].trim())}</button>`
            ).join("")}
          </div>
          <div class="stack-sm" style="max-height:560px; overflow-y:auto; padding-right:2px;">
            ${filteredTopics
              .map((t) => {
                const tGate = evaluateGateStatus(resolveTopicPrerequisites(t, t.domain), `ut_${t.id}`);
                const tDone = doneTopicSet.has(t.id);
                const isActive = t.id === activeTopic.id;
                return `
                  <button type="button" class="ls-topic-pill ${isActive ? "active" : ""}" data-tid="${escapeHtml(t.id)}">
                    <div class="row-wrap" style="justify-content:space-between; width:100%; margin-bottom:3px;">
                      <span class="badge ${tDone ? "green" : tGate.unlocked ? "" : "amber"}" style="font-size:0.65rem;">
                        ${tDone ? "✓ MASTERED" : tGate.unlocked ? "🔓 READY" : `🔒 ${tGate.missingIds.length} PREREQ`}
                      </span>
                      <span class="muted" style="font-size:0.7rem;">${escapeHtml(t.badge)}</span>
                    </div>
                    <strong style="font-size:0.86rem; text-align:left;">${escapeHtml(t.title)}</strong>
                  </button>
                `;
              })
              .join("")}
          </div>
        </div>

        <!-- Right Interactive 4-Stage Learning Canvas -->
        <div class="card stack-md" id="ls-stage-panel">
          <div class="row-wrap" style="justify-content:space-between; align-items:flex-start;">
            <div>
              <div class="row-wrap" style="gap:6px; margin-bottom:6px;">
                <span class="badge green">${escapeHtml(activeTopic.badge)}</span>
                <span class="badge">${escapeHtml(activeTopic.difficulty)}</span>
                ${activeTopic.isCustomGemini ? `<span class="badge amber">Gemini Generated</span>` : ""}
              </div>
              <h2 style="margin:0; font-size:1.35rem;">${escapeHtml(activeTopic.title)}</h2>
            </div>
            <button type="button" class="btn-sm ${isDone ? "btn-success" : "btn-secondary"}" id="ls-mark-done">
              ${isDone ? "✓ Topic Mastered" : "Mark Topic Mastered"}
            </button>
          </div>

          ${gateBlock.html}

          ${
            !gateBlock.unlocked
              ? `
            <div class="callout" style="margin:0;">
              <strong>🧠 Cognitive Advantage:</strong> Finish the quick 60-second prerequisite check above first so new formulas attach straight onto rock-solid mental hooks (or click <em>Skip Ahead Anyway</em> anytime).
            </div>
          `
              : `
            <!-- 4-Stage Cognitive Architecture Switcher -->
            <div class="ls-stepper-bar">
              ${[
                { s: 1, lbl: "1. Advance Organizer" },
                { s: 2, lbl: "2. Deep Walkthrough" },
                { s: 3, lbl: "3. Worked → Faded" },
                { s: 4, lbl: "4. Mastery & Feynman" },
              ]
                .map(
                  (st) => `<button type="button" class="ls-step-btn ${lessonStage === st.s ? "active" : ""}" data-s="${st.s}">${st.lbl}</button>`
                )
                .join("")}
            </div>

            ${renderActiveStageContent(activeTopic, isDone)}
          `
          }

          ${
            (activeTopic.leadsTo || []).length
              ? `
            <div class="row-wrap" style="padding-top:10px; border-top:1px solid var(--border); gap:8px;">
              <span class="muted" style="font-size:0.82rem;"><strong>🚀 This Topic Unlocks Next:</strong></span>
              ${activeTopic.leadsTo
                .map((nid) => UNIVERSAL_DEEP_TOPICS.find((x) => x.id === nid))
                .filter(Boolean)
                .map(
                  (nextT) => `<button type="button" class="btn-secondary btn-sm ls-jump-next" data-tid="${escapeHtml(nextT.id)}">${escapeHtml(nextT.title.split(":")[0])} →</button>`
                )
                .join("")}
            </div>
          `
              : ""
          }
        </div>
      </div>
    `;

    bindPrereqHandlers(body, draw);

    body.querySelector("#ls-search")?.addEventListener("input", (e) => {
      topicSearch = e.target.value;
      draw();
    });
    body.querySelectorAll(".ls-dom-btn").forEach((b) =>
      b.addEventListener("click", () => {
        domainFilter = b.dataset.d;
        draw();
      })
    );
    body.querySelectorAll(".ls-topic-pill, .ls-jump-next").forEach((b) =>
      b.addEventListener("click", () => selectTopic(b.dataset.tid))
    );
    body.querySelector("#ls-mark-done")?.addEventListener("click", () => {
      toggleUniversalDone(activeTopic);
      draw();
    });
    body.querySelector("#ls-ai-gen")?.addEventListener("click", async () => {
      const val = body.querySelector("#ls-ai-in").value.trim();
      const msg = body.querySelector("#ls-ai-msg");
      if (!val) {
        msg.innerHTML = `<div class="callout warn" style="margin:0;">Type any topic name first (e.g., Gradient Descent or SQL Joins).</div>`;
        return;
      }
      msg.innerHTML = `<div class="callout" style="margin:0;">Building Prerequisite Links, Advance Organizer, 4 Segmented Deep Steps, Worked &amp; Faded Examples + Option Autopsy via Gemini...</div>`;
      const res = await generateUniversalTopicSmart(val);
      if (!res?.ok || !res.topic) {
        msg.innerHTML = `<div class="callout bad" style="margin:0;">${escapeHtml(res?.error || "Generation failed.")}</div>`;
        return;
      }
      APP_STATE.progress.customUniversalTopics = [res.topic, ...(APP_STATE.progress.customUniversalTopics || [])].slice(0, 25);
      saveProgress();
      domainFilter = "all";
      topicSearch = "";
      burstCelebration();
      showToast(`Created interactive deep lesson: "${res.topic.title}"!`);
      selectTopic(res.topic.id);
    });

    // Stage switcher & Stage inner actions
    body.querySelectorAll(".ls-step-btn").forEach((b) =>
      b.addEventListener("click", () => {
        lessonStage = Number(b.dataset.s);
        draw();
      })
    );
    wireStageInnerEvents(body, activeTopic);
  }

  function toggleUniversalDone(t) {
    ensurePrereqState();
    const list = APP_STATE.progress.universalDone;
    const exists = list.includes(t.id);
    if (exists) {
      APP_STATE.progress.universalDone = list.filter((x) => x !== t.id);
    } else {
      APP_STATE.progress.universalDone = [...list, t.id];
      toggleLessonDone(`ut-${t.id}`);
      burstCelebration();
      showToast(`Mastered "${t.title}" & synced progress!`);
    }
    saveProgress();
  }

  function renderActiveStageContent(topic, isDone) {
    if (lessonStage === 1) {
      const org = topic.advanceOrganizer || {};
      return `
        <div class="stack-md">
          <div class="callout good" style="margin:0;">
            <strong>🌉 Everyday Analogy (Connect To What You Already Know):</strong>
            <div style="margin-top:6px; font-size:0.95rem; line-height:1.58;">${formatRichText(org.everydayAnalogy || "")}</div>
          </div>
          <div class="callout" style="margin:0;">
            <strong>🧭 Mental Model Bridge (Why This Matters):</strong>
            <div style="margin-top:6px; font-size:0.93rem; line-height:1.58;">${formatRichText(org.mentalModelBridge || "")}</div>
          </div>
          <div>
            <strong style="font-size:0.86rem;">🗺️ 30,000-Foot Conceptual Map:</strong>
            <div class="ls-map-chain" style="margin-top:8px;">
              ${(org.bigPictureMap || [])
                .map(
                  (node, idx, arr) =>
                    `<div class="ls-map-node">${formatRichText(node)}</div>${idx + 1 < arr.length ? `<span class="ls-map-arrow">→</span>` : ""}`
                )
                .join("")}
            </div>
          </div>
          <div class="row-wrap" style="justify-content:flex-end;">
            <button type="button" class="btn-primary ls-next-stage">Proceed to Stage 2: Deep Breakdown →</button>
          </div>
        </div>
      `;
    }

    if (lessonStage === 2) {
      const steps = topic.deepSteps || [];
      const cur = steps[deepStepIdx] || steps[0];
      return `
        <div class="stack-md">
          <div class="row-wrap" style="justify-content:space-between;">
            <span class="badge">COGNITIVE SEGMENTATION • PIECE ${deepStepIdx + 1} OF ${steps.length}</span>
            <div class="row-wrap" style="gap:5px;">
              ${steps
                .map(
                  (_, i) => `<button type="button" class="btn-sm ${i === deepStepIdx ? "btn-primary" : "btn-secondary"} ls-ds-pick" data-di="${i}">Part ${i + 1}</button>`
                )
                .join("")}
            </div>
          </div>

          <div class="study-deep-box">
            <h3 style="margin:0 0 8px;">${escapeHtml(cur.stepTitle)}</h3>
            <div class="callout good" style="margin:0 0 10px; font-size:0.92rem;">
              <strong>💡 Core Principle:</strong> ${formatRichText(cur.coreIdea)}
            </div>
            <p style="font-size:0.94rem; line-height:1.65; margin:0 0 10px;">${formatRichText(cur.detailParagraph)}</p>
            <div class="callout warn" style="margin:0 0 8px; font-size:0.86rem;">
              <strong>⚠️ Common Misconception:</strong> ${formatRichText(cur.watchOutTrap)}
            </div>
            <div class="muted" style="font-size:0.84rem;">
              <strong>⏸ Micro-Pause Reflection:</strong> ${formatRichText(cur.quickCheckPrompt)}
            </div>
          </div>

          <div class="row-wrap" style="justify-content:space-between;">
            <button type="button" class="btn-secondary btn-sm" id="ls-ds-prev" ${deepStepIdx === 0 ? "disabled" : ""}>← Prev Part</button>
            ${
              deepStepIdx + 1 < steps.length
                ? `<button type="button" class="btn-primary" id="ls-ds-next">Got Part ${deepStepIdx + 1} • Next Part →</button>`
                : `<button type="button" class="btn-primary ls-next-stage">Proceed to Stage 3: Worked → Faded Examples →</button>`
            }
          </div>
        </div>
      `;
    }

    if (lessonStage === 3) {
      const we = topic.workedExample || {};
      const fe = topic.fadedExample || {};
      const fadedDone = fadedChosen !== null;
      return `
        <div class="stack-md">
          <div class="card" style="background:var(--bg-soft);">
            <span class="badge green">SWELLER PART A • 100% SOLVED WORKED EXAMPLE</span>
            <p style="font-weight:600; margin:8px 0;">${formatRichText(we.problem || "")}</p>
            <div class="stack-sm">
              ${(we.steps || []).map((st) => `<div style="font-size:0.9rem; line-height:1.55;">${formatRichText(st)}</div>`).join("")}
            </div>
            <div class="callout good" style="margin:10px 0 0; font-size:0.86rem;">
              <strong>🎯 Key Pattern Takeaway:</strong> ${formatRichText(we.finalTakeaway || "")}
            </div>
          </div>

          <div class="card" style="border-color:rgba(99,102,241,0.45);">
            <span class="badge amber">SWELLER PART B • INTERACTIVE FADED WORKED EXAMPLE (YOUR TURN!)</span>
            <p style="font-weight:600; margin:8px 0 6px;">${formatRichText(fe.problem || "")}</p>
            <div class="callout" style="margin:0 0 10px;">
              ${(fe.givenSteps || []).map((gs) => `<div style="font-size:0.88rem; margin-bottom:4px;">${formatRichText(gs)}</div>`).join("")}
            </div>
            <p style="margin:0 0 8px;"><strong>✍️ ${formatRichText(fe.promptForMissingStep || "")}</strong></p>
            <div>
              ${(fe.options || [])
                .map((opt, oi) => {
                  let cls = "quiz-option";
                  if (fadedDone) {
                    if (oi === fe.answerIndex) cls += " correct";
                    else if (oi === fadedChosen) cls += " wrong";
                  }
                  return `<button type="button" class="${cls} ls-fe-opt" data-oi="${oi}" ${fadedDone ? "disabled" : ""}><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`;
                })
                .join("")}
            </div>
            <div id="ls-fe-autopsy" style="margin-top:10px;">
              ${fadedDone ? renderOptionAutopsy({ ...fe, id: `${topic.id}_fe`, prereqs: topic.prereqs }, fadedChosen, { source: topic.title }) : ""}
            </div>
          </div>

          <div class="row-wrap" style="justify-content:flex-end;">
            <button type="button" class="btn-primary ls-next-stage">Proceed to Stage 4: Final Check &amp; Feynman →</button>
          </div>
        </div>
      `;
    }

    // Stage 4: Full Mastery Check + Feynman Teach-Back
    const mq = topic.masteryQuiz || {};
    const qDone = quizChosen !== null;
    return `
      <div class="stack-md">
        <div class="card" style="background:var(--bg-soft);">
          <span class="badge">BLOOM MASTERY CHECK (ALL-OPTION WHY-NOT &amp; WHEN-TO-USE)</span>
          <p style="font-weight:600; font-size:0.98rem; margin:8px 0;">${formatRichText(mq.question || "")}</p>
          <div>
            ${(mq.options || [])
              .map((opt, oi) => {
                let cls = "quiz-option";
                if (qDone) {
                  if (oi === mq.answerIndex) cls += " correct";
                  else if (oi === quizChosen) cls += " wrong";
                }
                return `<button type="button" class="${cls} ls-mq-opt" data-oi="${oi}" ${qDone ? "disabled" : ""}><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`;
              })
              .join("")}
          </div>
          <div id="ls-mq-autopsy" style="margin-top:10px;">
            ${qDone ? renderOptionAutopsy({ ...mq, id: `${topic.id}_mq`, prereqs: topic.prereqs }, quizChosen, { source: topic.title }) : ""}
          </div>
        </div>

        <div class="card" style="border-color:rgba(16,185,129,0.4);">
          <span class="badge green">FEYNMAN TEACH-BACK • LOCK LONG-TERM RETENTION</span>
          <p style="margin:8px 0 6px; font-weight:600;">${escapeHtml(topic.feynmanPrompt || "Explain this concept in 1 plain everyday sentence:")}</p>
          <textarea id="ls-feynman-in" rows="2" placeholder="Write your simple explanation in plain words (even 1 rough sentence builds massive neural links)..." style="width:100%;">${escapeHtml(feynmanText)}</textarea>
          <div class="row-wrap" style="margin-top:8px;">
            <button type="button" class="btn-secondary btn-sm" id="ls-feynman-chk">Compare With Strong Benchmark</button>
            <button type="button" class="btn-primary btn-sm" id="ls-finish-topic">${isDone ? "✓ Already Mastered!" : "✓ Mark Mastered &amp; Lock Into Memory"}</button>
          </div>
          ${
            showFeynmanSample
              ? `<div class="callout good" style="margin:10px 0 0; font-size:0.86rem;"><strong>✅ Clear Feynman Reference:</strong> ${escapeHtml(topic.feynmanSample || "")}</div>`
              : ""
          }
        </div>
      </div>
    `;
  }

  function wireStageInnerEvents(body, activeTopic) {
    body.querySelectorAll(".ls-next-stage").forEach((b) =>
      b.addEventListener("click", () => {
        lessonStage = Math.min(4, lessonStage + 1);
        draw();
      })
    );
    body.querySelectorAll(".ls-ds-pick").forEach((b) =>
      b.addEventListener("click", () => {
        deepStepIdx = Number(b.dataset.di);
        draw();
      })
    );
    body.querySelector("#ls-ds-prev")?.addEventListener("click", () => {
      if (deepStepIdx > 0) {
        deepStepIdx -= 1;
        draw();
      }
    });
    body.querySelector("#ls-ds-next")?.addEventListener("click", () => {
      deepStepIdx += 1;
      draw();
    });

    body.querySelectorAll(".ls-fe-opt").forEach((b) =>
      b.addEventListener("click", () => {
        fadedChosen = Number(b.dataset.oi);
        const fe = activeTopic.fadedExample;
        if (fadedChosen === fe.answerIndex) burstCelebration();
        else recordWrongAttemptToSRS({ ...fe, id: `${activeTopic.id}_fe`, prereqs: activeTopic.prereqs }, fadedChosen, { source: activeTopic.title });
        draw();
      })
    );
    if (fadedChosen !== null && lessonStage === 3) {
      bindOptionAutopsyHandlers(body.querySelector("#ls-fe-autopsy"), activeTopic.fadedExample, {
        chosenIndex: fadedChosen,
        source: activeTopic.title,
      });
    }

    body.querySelectorAll(".ls-mq-opt").forEach((b) =>
      b.addEventListener("click", () => {
        quizChosen = Number(b.dataset.oi);
        const mq = activeTopic.masteryQuiz;
        if (quizChosen === mq.answerIndex) burstCelebration();
        else recordWrongAttemptToSRS({ ...mq, id: `${activeTopic.id}_mq`, prereqs: activeTopic.prereqs }, quizChosen, { source: activeTopic.title });
        draw();
      })
    );
    if (quizChosen !== null && lessonStage === 4) {
      bindOptionAutopsyHandlers(body.querySelector("#ls-mq-autopsy"), activeTopic.masteryQuiz, {
        chosenIndex: quizChosen,
        source: activeTopic.title,
      });
    }

    body.querySelector("#ls-feynman-in")?.addEventListener("input", (e) => {
      feynmanText = e.target.value;
    });
    body.querySelector("#ls-feynman-chk")?.addEventListener("click", () => {
      feynmanText = body.querySelector("#ls-feynman-in")?.value || feynmanText;
      showFeynmanSample = true;
      draw();
    });
    body.querySelector("#ls-finish-topic")?.addEventListener("click", () => {
      if (!APP_STATE.progress.universalDone.includes(activeTopic.id)) {
        toggleUniversalDone(activeTopic);
      } else {
        showToast("Topic already mastered cleanly!", { skipWinCount: true });
      }
      draw();
    });
  }

  function renderKnowledgeGraphTab(body, prqStats, allTopics) {
    const visibleNodes = PREREQ_NODES.filter((n) => graphDomainFilter === "all" || n.domain === graphDomainFilter);
    const activeNode = PREREQ_NODE_MAP[selectedNodeId] || visibleNodes[0] || PREREQ_NODES[0];
    const unlockedTopics = allTopics.filter((t) => resolveTopicPrerequisites(t, t.domain).includes(activeNode.id));
    const childNodes = PREREQ_NODES.filter((n) => (n.requires || []).includes(activeNode.id));

    if (diagActive) {
      const curNode = PREREQ_NODE_MAP[diagQueue[diagIdx]];
      if (!curNode || diagIdx >= diagQueue.length) {
        body.innerHTML = `
          <div class="card stack-md" style="text-align:center; padding:26px;">
            <span class="badge green">DIAGNOSTIC COMPLETE</span>
            <h3 style="margin:6px 0;">Foundation Audit: ${diagScore} / ${diagQueue.length} Passed!</h3>
            <p class="muted" style="max-width:560px; margin:0 auto;">All passed roots are now marked <strong>Mastered ✓</strong> across the Knowledge Graph, automatically unlocking downstream lessons.</p>
            <div class="row-wrap" style="justify-content:center;">
              <button type="button" class="btn-primary" id="dg-done-btn">Return to Prerequisite Map →</button>
            </div>
          </div>
        `;
        body.querySelector("#dg-done-btn")?.addEventListener("click", () => {
          diagActive = false;
          draw();
        });
        return;
      }

      const gq = curNode.gateCheck;
      const locked = diagChosen !== null;
      body.innerHTML = `
        <div class="card stack-md">
          <div class="row-wrap" style="justify-content:space-between;">
            <span class="badge amber">FOUNDATION DIAGNOSTIC • NODE ${diagIdx + 1} / ${diagQueue.length}</span>
            <button type="button" class="btn-secondary btn-sm" id="dg-exit">Exit Diagnostic</button>
          </div>
          <h3 style="margin:0;">${escapeHtml(curNode.title)}</h3>
          <div class="callout" style="margin:0;"><strong>🌉 Context:</strong> ${formatRichText(curNode.advanceOrganizer)}</div>
          <p style="font-weight:600; margin:4px 0;">${formatRichText(gq.question)}</p>
          <div>
            ${gq.options
              .map((opt, oi) => {
                let cls = "quiz-option";
                if (locked) {
                  if (oi === gq.answerIndex) cls += " correct";
                  else if (oi === diagChosen) cls += " wrong";
                }
                return `<button type="button" class="${cls} ls-dg-opt" data-oi="${oi}" ${locked ? "disabled" : ""}><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`;
              })
              .join("")}
          </div>
          ${
            locked
              ? `
            <div class="callout ${diagChosen === gq.answerIndex ? "good" : "warn"}" style="margin:0;">
              <strong>${diagChosen === gq.answerIndex ? "✅ Root Mastered!" : "❌ Quick 60s Refresher Needed:"}</strong>
              <div style="margin-top:4px;">${formatRichText(gq.explanation)}</div>
              ${diagChosen !== gq.answerIndex ? `<div style="margin-top:6px;"><strong>Worked Anchor:</strong> ${formatRichText(curNode.workedExample)}</div>` : ""}
            </div>
            <div class="row-wrap" style="justify-content:flex-end;">
              <button type="button" class="btn-primary" id="dg-next">${diagIdx + 1 === diagQueue.length ? "Finish Audit" : "Next Root Node →"}</button>
            </div>
          `
              : ""
          }
        </div>
      `;
      body.querySelector("#dg-exit")?.addEventListener("click", () => {
        diagActive = false;
        draw();
      });
      body.querySelectorAll(".ls-dg-opt").forEach((b) =>
        b.addEventListener("click", () => {
          diagChosen = Number(b.dataset.oi);
          if (diagChosen === gq.answerIndex) {
            diagScore += 1;
            markPrereqMastered(curNode.id);
          }
          draw();
        })
      );
      body.querySelector("#dg-next")?.addEventListener("click", () => {
        diagIdx += 1;
        diagChosen = null;
        draw();
      });
      return;
    }

    const tiers = [
      { t: 0, label: "TIER 0 • ATOMIC ROOTS (Zero Prerequisites)" },
      { t: 1, label: "TIER 1 • CORE CONCEPT BUILDERS" },
      { t: 2, label: "TIER 2 • APPLIED SYSTEMS & ADVANCED" },
    ];

    body.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div class="row-wrap" style="justify-content:space-between; gap:10px; margin-bottom:10px;">
          <div>
            <strong style="font-size:1rem;">Knowledge Space Graph (${prqStats.mastered}/${prqStats.total} Roots Mastered)</strong>
            <div class="muted" style="font-size:0.84rem;">
              ${prqStats.nextRecommended ? `Recommended Weakest Root: <strong>${escapeHtml(prqStats.nextRecommended.title)}</strong>` : "All core roots verified cleanly!"}
            </div>
          </div>
          <div class="row-wrap">
            <button type="button" class="btn-primary btn-sm" id="ls-run-diag">🧪 Run 6-Node Foundation Diagnostic →</button>
          </div>
        </div>
        <div class="row-wrap" style="gap:6px;">
          <button type="button" class="btn-sm ${graphDomainFilter === "all" ? "btn-primary" : "btn-secondary"} ls-gd-btn" data-d="all">All Domains (${PREREQ_NODES.length})</button>
          ${PREREQ_DOMAINS.map(
            (d) => `<button type="button" class="btn-sm ${graphDomainFilter === d.id ? "btn-primary" : "btn-secondary"} ls-gd-btn" data-d="${escapeHtml(d.id)}">${escapeHtml(d.label.split("&")[0].trim())}</button>`
          ).join("")}
        </div>
      </div>

      <div class="ls-graph-grid">
        <div class="stack-md">
          ${tiers
            .map((tr) => {
              const tNodes = visibleNodes.filter((n) => n.tier === tr.t);
              if (!tNodes.length) return "";
              return `
                <div class="card stack-sm">
                  <span class="badge">${tr.label}</span>
                  <div class="ls-tier-row">
                    ${tNodes
                      .map((n) => {
                        const ok = isPrereqMastered(n.id);
                        const ready = (n.requires || []).every((pid) => isPrereqMastered(pid));
                        return `
                          <button type="button" class="ls-node-card ${n.id === activeNode.id ? "selected" : ""} ${ok ? "mastered" : ready ? "unlocked" : "blocked"} ls-node-pick" data-nid="${escapeHtml(n.id)}">
                            <div class="row-wrap" style="justify-content:space-between; width:100%;">
                              <span style="font-size:0.75rem;">${ok ? "✅" : ready ? "🟢 Ready" : "🔑 Needs Root"}</span>
                              <span class="muted" style="font-size:0.7rem;">${escapeHtml(n.estimatedTime)}</span>
                            </div>
                            <strong style="font-size:0.86rem; text-align:left;">${escapeHtml(n.title)}</strong>
                            ${
                              (n.requires || []).length
                                ? `<div class="muted" style="font-size:0.72rem; text-align:left;">Needs: ${n.requires.map((pid) => escapeHtml(PREREQ_NODE_MAP[pid]?.title.split(" ")[0] || pid)).join(", ")}</div>`
                                : `<div class="muted" style="font-size:0.72rem; text-align:left;">Starting Seed</div>`
                            }
                          </button>
                        `;
                      })
                      .join("")}
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>

        <div class="card stack-sm" id="ls-node-inspector" style="position:sticky; top:76px;">
          <span class="badge ${isPrereqMastered(activeNode.id) ? "green" : "amber"}">NODE INSPECTOR • TIER ${activeNode.tier}</span>
          <h3 style="margin:2px 0;">${escapeHtml(activeNode.title)}</h3>
          <div class="muted" style="font-size:0.83rem;"><strong>Why this prerequisite unlocks harder ideas:</strong> ${escapeHtml(activeNode.whyItMatters)}</div>

          ${
            (activeNode.requires || []).length
              ? `
            <div class="row-wrap" style="gap:5px;">
              <span class="muted" style="font-size:0.78rem;">Depends On:</span>
              ${activeNode.requires
                .map((pid) => {
                  const p = PREREQ_NODE_MAP[pid];
                  return p
                    ? `<button type="button" class="prq-pill compact ${isPrereqMastered(pid) ? "mastered" : "needed"} ls-node-pick" data-nid="${escapeHtml(pid)}">${isPrereqMastered(pid) ? "✓" : "🔑"} ${escapeHtml(p.title)}</button>`
                    : "";
                })
                .join("")}
            </div>
          `
              : ""
          }

          <div id="ls-node-drawer-slot"></div>

          ${
            childNodes.length || unlockedTopics.length
              ? `
            <div style="border-top:1px solid var(--border); padding-top:10px; margin-top:4px;">
              <strong style="font-size:0.82rem;">🚀 Downstream Topics Enabled:</strong>
              <div class="row-wrap" style="gap:6px; margin-top:6px;">
                ${childNodes
                  .map(
                    (c) => `<button type="button" class="btn-secondary btn-sm ls-node-pick" data-nid="${escapeHtml(c.id)}">Next Root: ${escapeHtml(c.title.split(":")[0])}</button>`
                  )
                  .join("")}
                ${unlockedTopics
                  .slice(0, 4)
                  .map(
                    (ut) => `<button type="button" class="btn-primary btn-sm ls-open-ut" data-tid="${escapeHtml(ut.id)}">Study: ${escapeHtml(ut.title.split(":")[0])} →</button>`
                  )
                  .join("")}
              </div>
            </div>
          `
              : ""
          }
        </div>
      </div>
    `;

    // Mount inline gate micro-card for selected node immediately inside Inspector
    const gateHost = body.querySelector("#ls-node-drawer-slot");
    if (gateHost) {
      const gq = activeNode.gateCheck;
      gateHost.innerHTML = `
        <div class="callout" style="margin:6px 0; font-size:0.85rem;"><strong>🌉 Advance Organizer:</strong> ${formatRichText(activeNode.advanceOrganizer)}</div>
        <ul style="margin:0; padding-left:18px; font-size:0.84rem;">
          ${activeNode.microLesson.map((m) => `<li style="margin-bottom:4px;">${formatRichText(m)}</li>`).join("")}
        </ul>
        <div class="callout good" style="margin:6px 0; font-size:0.83rem;"><strong>Worked Anchor:</strong> ${formatRichText(activeNode.workedExample)}</div>
        ${
          gq
            ? `
          <div class="prq-gate-quiz-box">
            <div style="font-size:0.85rem; margin-bottom:6px;"><strong>🧪 Pass Quick Check To Certify "${escapeHtml(activeNode.title)}":</strong> ${formatRichText(gq.question)}</div>
            ${gq.options
              .map(
                (o, oi) =>
                  `<button type="button" class="quiz-option ls-ins-gq" data-oi="${oi}" style="padding:7px 10px; font-size:0.82rem; margin-bottom:5px;"><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(o)}</button>`
              )
              .join("")}
            <div id="ls-ins-fb"></div>
          </div>
        `
            : ""
        }
      `;
      gateHost.querySelectorAll(".ls-ins-gq").forEach((b) =>
        b.addEventListener("click", () => {
          const oi = Number(b.dataset.oi);
          gateHost.querySelectorAll(".ls-ins-gq").forEach((x, idx) => {
            x.disabled = true;
            if (idx === gq.answerIndex) x.classList.add("correct");
            else if (idx === oi) x.classList.add("wrong");
          });
          const fb = gateHost.querySelector("#ls-ins-fb");
          if (oi === gq.answerIndex) {
            markPrereqMastered(activeNode.id);
            burstCelebration();
            showToast(`Certified "${activeNode.title}"!`);
            if (fb) fb.innerHTML = `<div class="callout good" style="margin:6px 0 0; font-size:0.82rem;"><strong>✅ Certified!</strong> ${formatRichText(gq.explanation)}</div>`;
            setTimeout(() => draw(), 450);
          } else if (fb) {
            fb.innerHTML = `<div class="callout warn" style="margin:6px 0 0; font-size:0.82rem;"><strong>❌ Check Above Anchor:</strong> ${formatRichText(gq.explanation)}</div>`;
          }
        })
      );
    }

    body.querySelectorAll(".ls-gd-btn").forEach((b) =>
      b.addEventListener("click", () => {
        graphDomainFilter = b.dataset.d;
        draw();
      })
    );
    body.querySelectorAll(".ls-node-pick").forEach((b) =>
      b.addEventListener("click", () => {
        selectedNodeId = b.dataset.nid;
        draw();
      })
    );
    body.querySelectorAll(".ls-open-ut").forEach((b) =>
      b.addEventListener("click", () => {
        subtab = "topics";
        selectTopic(b.dataset.tid);
      })
    );
    body.querySelector("#ls-run-diag")?.addEventListener("click", () => {
      const candidates = PREREQ_NODES.filter((n) => !isPrereqMastered(n.id)).slice(0, 6);
      diagQueue = (candidates.length ? candidates : PREREQ_NODES.slice(0, 6)).map((n) => n.id);
      diagIdx = 0;
      diagChosen = null;
      diagScore = 0;
      diagActive = true;
      draw();
    });
  }

  function renderPsychSimulatorsTab(body) {
    const activeZone = YERKES_DODSON_ZONES.find((z) => stressLevel <= z.maxStress) || YERKES_DODSON_ZONES[2];
    const scoreRecall = (attempt, target) => {
      const cleanA = String(attempt || "").toUpperCase().replace(/[^A-Z]/g, "");
      let hits = 0;
      for (let i = 0; i < target.length; i++) {
        if (cleanA[i] === target[i]) hits++;
      }
      return `${hits} / ${target.length} letters (${Math.round((hits / target.length) * 100)}%)`;
    };

    const domLabel = (id) => PREREQ_DOMAINS.find((d) => d.id === id)?.label || id;
    const min = Number(planMinutes) || 30;
    const blockA = Math.round(min * 0.42);
    const blockB = Math.round(min * 0.38);
    const blockReview = Math.max(4, min - blockA - blockB);

    body.innerHTML = `
      <div class="stack-md">
        <!-- Lab 1: Working Memory Chunking Experiment -->
        <div class="card stack-sm">
          <span class="badge green">EXPERIMENT 1 • SWELLER WORKING MEMORY &amp; CHUNKING PROOF</span>
          <h3 style="margin:2px 0;">Test Your 4-Slot Memory Live (Raw Letters vs Chunks)</h3>
          <p class="muted" style="margin:0; font-size:0.88rem;">
            See why learning WITHOUT prerequisites feels overwhelming: flash 12 random letters for 3.5s, type what you remember, then flash the EXACT SAME 12 letters grouped as 4 familiar schemas!
          </p>

          <div class="grid-2">
            <div class="callout" style="margin:0;">
              <strong>Trial A: Unchunked 12 Letters</strong>
              ${
                chunkPhase === "flashing_raw"
                  ? `<div style="font-family:var(--font-mono); font-size:1.35rem; font-weight:800; letter-spacing:2px; margin:12px 0; color:var(--accent-hover);">${PSYCHOLOGY_CHUNK_TRIAL.unchunked.sequence}</div><div class="muted" style="font-size:0.8rem;">Memorizing... hides automatically in 3.5 seconds!</div>`
                  : chunkPhase === "recall_raw"
                    ? `<input type="text" id="sim-raw-in" value="${escapeHtml(chunkInputRaw)}" placeholder="Type what you remember..." style="margin:8px 0;" /><button type="button" class="btn-primary btn-sm" id="sim-raw-chk">Check Raw Score</button>`
                    : chunkPhase === "result_raw"
                      ? `<div style="margin:8px 0;"><strong>Your Raw Score: ${scoreRecall(chunkInputRaw, PSYCHOLOGY_CHUNK_TRIAL.unchunked.cleanAnswer)}</strong></div><div class="muted" style="font-size:0.8rem;">${escapeHtml(PSYCHOLOGY_CHUNK_TRIAL.unchunked.whyHard)}</div><button type="button" class="btn-secondary btn-sm" id="sim-raw-start" style="margin-top:8px;">↺ Retry Raw</button>`
                      : `<div style="margin-top:8px;"><button type="button" class="btn-primary btn-sm" id="sim-raw-start">▶ Flash 12 Unchunked Letters (3.5s)</button></div>`
              }
            </div>

            <div class="callout good" style="margin:0;">
              <strong>Trial B: Chunked Into 4 Anchors (Also 12 Letters!)</strong>
              ${
                chunkPhase === "flashing_chk"
                  ? `<div style="font-family:var(--font-mono); font-size:1.35rem; font-weight:800; letter-spacing:2px; margin:12px 0; color:var(--green);">${PSYCHOLOGY_CHUNK_TRIAL.chunked.sequence}</div><div class="muted" style="font-size:0.8rem;">Memorizing 4 chunks... hides in 3.5 seconds!</div>`
                  : chunkPhase === "recall_chk"
                    ? `<input type="text" id="sim-chk-in" value="${escapeHtml(chunkInputChk)}" placeholder="Type the 4 acronyms..." style="margin:8px 0;" /><button type="button" class="btn-primary btn-sm" id="sim-chk-chk">Check Chunked Score</button>`
                    : chunkPhase === "result_chk"
                      ? `<div style="margin:8px 0;"><strong>Your Chunked Score: ${scoreRecall(chunkInputChk, PSYCHOLOGY_CHUNK_TRIAL.chunked.cleanAnswer)}</strong></div><div class="muted" style="font-size:0.8rem;">${escapeHtml(PSYCHOLOGY_CHUNK_TRIAL.chunked.whyEasy)}</div><button type="button" class="btn-secondary btn-sm" id="sim-chk-start" style="margin-top:8px;">↺ Retry Chunks</button>`
                      : `<div style="margin-top:8px;"><button type="button" class="btn-success btn-sm" id="sim-chk-start">▶ Flash 4 Familiar Chunks (3.5s)</button></div>`
              }
            </div>
          </div>
        </div>

        <!-- Lab 2: Yerkes-Dodson Focus & Exam Stress Regulator -->
        <div class="card stack-sm">
          <span class="badge amber">EXPERIMENT 2 • YERKES-DODSON STRESS &amp; OPTIMAL FLOW CURVE</span>
          <h3 style="margin:2px 0;">Interactive Arousal vs Performance Diagnostic</h3>
          <div class="row-wrap" style="align-items:center; justify-content:space-between; gap:18px;">
            <div style="flex:1; min-width:260px;">
              <label for="sim-stress-slider" style="display:block; margin-bottom:6px;">
                Current Study/Exam Stress &amp; Urgency Level: <strong>${stressLevel}%</strong>
              </label>
              <input type="range" id="sim-stress-slider" min="5" max="95" value="${stressLevel}" style="width:100%;" />
              <div class="callout" style="margin:10px 0 0; border-left:4px solid ${activeZone.color};">
                <strong style="color:${activeZone.color};">${escapeHtml(activeZone.zone)}</strong>
                <div style="font-size:0.86rem; margin-top:4px;">${escapeHtml(activeZone.diagnosis)}</div>
                <ul style="margin:6px 0 0; padding-left:18px; font-size:0.83rem;">
                  ${activeZone.protocol.map((p) => `<li style="margin-bottom:3px;">${formatRichText(p)}</li>`).join("")}
                </ul>
              </div>
            </div>
            <div style="flex:1.1; min-width:270px;">
              ${buildYerkesSvg(stressLevel)}
            </div>
          </div>
        </div>

        <!-- Lab 3: Optimal Interleaved Study Planner -->
        <div class="card stack-sm">
          <span class="badge">EXPERIMENT 3 • INTERLEAVED SESSION ARCHITECT</span>
          <h3 style="margin:2px 0;">Design a Zero-Fatigue Study Block (Interleaving + Recovery + SM-2)</h3>
          <div class="grid-3">
            <div>
              <label style="font-size:0.8rem;" class="muted">Primary Subject Block</label>
              <select id="pl-dom-a">
                ${PREREQ_DOMAINS.map((d) => `<option value="${d.id}" ${planDomainA === d.id ? "selected" : ""}>${escapeHtml(d.label)}</option>`).join("")}
              </select>
            </div>
            <div>
              <label style="font-size:0.8rem;" class="muted">Interleaved Switch Subject</label>
              <select id="pl-dom-b">
                ${PREREQ_DOMAINS.map((d) => `<option value="${d.id}" ${planDomainB === d.id ? "selected" : ""}>${escapeHtml(d.label)}</option>`).join("")}
              </select>
            </div>
            <div>
              <label style="font-size:0.8rem;" class="muted">Available Focus Time</label>
              <select id="pl-mins">
                ${[20, 30, 45, 60].map((m) => `<option value="${m}" ${planMinutes === m ? "selected" : ""}>${m} Minutes</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="grid-3" style="margin-top:6px;">
            <div class="callout good" style="margin:0;">
              <strong>1. ${blockA}m • ${escapeHtml(domLabel(planDomainA))}</strong>
              <div style="font-size:0.82rem; margin-top:4px;">Start with 60s Prereq Check + Worked Example -> 1 Faded Drill -> active quiz.</div>
            </div>
            <div class="callout" style="margin:0;">
              <strong>2. ${blockB}m • Switch: ${escapeHtml(domLabel(planDomainB))}</strong>
              <div style="font-size:0.82rem; margin-top:4px;">Interleaving prevents boredom saturation and strengthens discriminative recall!</div>
            </div>
            <div class="callout warn" style="margin:0;">
              <strong>3. ${blockReview}m • Blur Recall + SM-2 Queue</strong>
              <div style="font-size:0.82rem; margin-top:4px;">Write 2 Feynman 1-liners unassisted + rate today's Due SM-2 cards before resting.</div>
            </div>
          </div>
        </div>
      </div>
    `;

    body.querySelector("#sim-raw-start")?.addEventListener("click", () => {
      clearSimTimer();
      chunkInputRaw = "";
      chunkPhase = "flashing_raw";
      draw();
      chunkTimer = setTimeout(() => {
        chunkPhase = "recall_raw";
        draw();
      }, 3500);
    });
    body.querySelector("#sim-chk-start")?.addEventListener("click", () => {
      clearSimTimer();
      chunkInputChk = "";
      chunkPhase = "flashing_chk";
      draw();
      chunkTimer = setTimeout(() => {
        chunkPhase = "recall_chk";
        draw();
      }, 3500);
    });
    body.querySelector("#sim-raw-in")?.addEventListener("input", (e) => { chunkInputRaw = e.target.value; });
    body.querySelector("#sim-chk-in")?.addEventListener("input", (e) => { chunkInputChk = e.target.value; });
    body.querySelector("#sim-raw-chk")?.addEventListener("click", () => {
      chunkInputRaw = body.querySelector("#sim-raw-in")?.value || chunkInputRaw;
      chunkPhase = "result_raw";
      draw();
    });
    body.querySelector("#sim-chk-chk")?.addEventListener("click", () => {
      chunkInputChk = body.querySelector("#sim-chk-in")?.value || chunkInputChk;
      chunkPhase = "result_chk";
      draw();
    });

    body.querySelector("#sim-stress-slider")?.addEventListener("input", (e) => {
      stressLevel = Number(e.target.value);
      draw();
    });
    body.querySelector("#pl-dom-a")?.addEventListener("change", (e) => { planDomainA = e.target.value; draw(); });
    body.querySelector("#pl-dom-b")?.addEventListener("change", (e) => { planDomainB = e.target.value; draw(); });
    body.querySelector("#pl-mins")?.addEventListener("change", (e) => { planMinutes = Number(e.target.value); draw(); });
  }

  draw();
}
