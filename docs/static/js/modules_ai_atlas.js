import { AI_ARCHITECTURE_QUIZ, AI_CONCEPTS_ATLAS } from "../data/ai_concepts_atlas.js?v=1798628360";
import { APP_STATE, escapeHtml, formatRichText, isLessonDone, saveProgress, showToast, toggleLessonDone } from "./app.js?v=1798628360";
import { bindOptionAutopsyHandlers, recordWrongAttemptToSRS, renderOptionAutopsy } from "./option_autopsy_ui.js?v=1798628360";
import { bindPrereqHandlers, renderQuestionPrereqBar, renderTopicPrereqGateHTML } from "./prerequisite_engine.js?v=1798628360";
import { generateConceptSmart } from "./runtime_client.js?v=1798628360";

const WHAT_IF_KNOBS = [
  {
    id: "chunk",
    title: "1. RAG Chunk Size (With 10–15% Overlap)",
    options: [
      {
        label: "Too Small (120 tokens)",
        metrics: { precision: "High", context: "Broken / Incomplete", latency: "Low", risk: "Answer split across chunks" },
        summary: "Good for short FAQ pairs, yet cuts multi-step policy rules in half so the LLM misses conditions in neighboring sentences.",
      },
      {
        label: "Balanced (450–600 tokens)",
        metrics: { precision: "High", context: "Complete Paragraphs", latency: "Balanced", risk: "Low (Sweet Spot)" },
        summary: "Ideal starting point for most enterprise PDFs and ERP manuals—keeps complete reasoning together while staying sharp in vector search.",
      },
      {
        label: "Too Large (1800+ tokens)",
        metrics: { precision: "Blurry / Low", context: "Noisy", latency: "Higher Cost", risk: "Vector averages out key facts" },
        summary: "One big chunk mixes 5 unrelated topics into 1 vector, hurting similarity matching and wasting prompt tokens.",
      },
    ],
  },
  {
    id: "topk",
    title: "2. RAG Top-K Chunks Retrieved",
    options: [
      {
        label: "K = 1–2 (Tiny)",
        metrics: { recall: "Low (May miss fact)", noise: "Minimal", latency: "Fastest", risk: "False 'Not Found'" },
        summary: "Fastest and cheapest, yet one slightly ambiguous phrasing pushes the true answer to rank #3 and misses it completely.",
      },
      {
        label: "K = 5 (Standard) OR Fetch 20 -> Rerank Top 4",
        metrics: { recall: "Very High", noise: "Very Low", latency: "Fast (~150ms)", risk: "Lowest (Production Best!)" },
        summary: "Two-stage retrieval (Hybrid Fetch 20 -> Cross-Encoder Rerank Top 4) is the gold-standard pattern interviewers love hearing!",
      },
      {
        label: "K = 25 (Dump Everything)",
        metrics: { recall: "High", noise: "Severe", latency: "Slow & Expensive", risk: "'Lost in the Middle' Hallucination" },
        summary: "Crowding the prompt with 25 mediocre chunks confuses the LLM and spikes token bills.",
      },
    ],
  },
  {
    id: "temp",
    title: "3. LLM Temperature (Decoding Randomness)",
    options: [
      {
        label: "0.0 (Deterministic / Greedy)",
        metrics: { repeatability: "100% Consistent", jsonSafety: "Maximum", creativity: "Low", useFor: "SQL, Code, JSON Extraction, Agents" },
        summary: "Always picks highest-probability next token. Mandatory for tool calling, structured extraction, and coding tests!",
      },
      {
        label: "0.7 (Balanced)",
        metrics: { repeatability: "Moderate", jsonSafety: "Good (with schema)", creativity: "Natural", useFor: "Chatbots, Summaries, Drafting Emails" },
        summary: "Sounds natural and helpful without drifting off-topic.",
      },
      {
        label: "1.4+ (High Randomness)",
        metrics: { repeatability: "Chaotic", jsonSafety: "Breaks Easily", creativity: "Wild", useFor: "Never use in enterprise/coding!" },
        summary: "Flattens token probabilities so rare nonsense tokens get sampled—causes gibberish and broken syntax.",
      },
    ],
  },
  {
    id: "thresh",
    title: "4. Binary Classifier Probability Threshold (Imbalanced Data)",
    options: [
      {
        label: "Low Threshold (0.25)",
        metrics: { recall: "Very High (Catches almost all positives)", precision: "Lower (More false alarms)", useFor: "Fraud, Cancer Screening, Security" },
        summary: "Flags even slightly suspicious cases—use whenever missing a true positive is way costlier than checking an extra false alert!",
      },
      {
        label: "Default Threshold (0.50)",
        metrics: { recall: "Balanced", precision: "Balanced", useFor: "Balanced 50:50 classes only" },
        summary: "Assumes equal class frequencies and equal error costs—often wrong on real 99:1 imbalanced business data!",
      },
      {
        label: "High Threshold (0.85)",
        metrics: { recall: "Lower (Misses borderline cases)", precision: "Very High (Almost zero false positives)", useFor: "Spam Auto-Delete, Auto-Banning Users" },
        summary: "Acts only when 85%+ certain—never accidentally deletes a real user's important email.",
      },
    ],
  },
  {
    id: "lr",
    title: "5. Neural Network Learning Rate (lr)",
    options: [
      {
        label: "Too Tiny (1e-7)",
        metrics: { speed: "Crawls", lossCurve: "Nearly flat", risk: "Wastes epochs / stalls", fix: "Increase 10x–100x" },
        summary: "Weights barely move per batch, taking forever to reach a good minimum.",
      },
      {
        label: "Well-Tuned (1e-3 Adam / 2e-5 LoRA)",
        metrics: { speed: "Smooth & Steady", lossCurve: "Clean downward curve", risk: "Healthy convergence", fix: "Pair with Cosine LR Decay" },
        summary: "Smoothly descends the loss valley without bouncing out.",
      },
      {
        label: "Too Huge (0.5)",
        metrics: { speed: "Unstable", lossCurve: "Explodes -> NaN!", risk: "Overshoots minimum completely", fix: "Drop lr 10x + Gradient Clipping" },
        summary: "Giant weight jumps overshoot the valley wall and blow up loss to infinity/NaN.",
      },
    ],
  },
];

function mountArchitectureQuiz(container) {
  let list = [...AI_ARCHITECTURE_QUIZ].sort(() => Math.random() - 0.5);
  let idx = 0;
  let score = 0;

  function render() {
    if (idx >= list.length) {
      const pct = Math.round((score / list.length) * 100);
      container.innerHTML = `
        <div class="card">
          <span class="badge ${pct >= 75 ? "green" : "amber"}">SCENARIO DRILL COMPLETE</span>
          <h3 style="margin-top:8px;">AI/ML Architecture Decisions: ${score} / ${list.length} (${pct}%)</h3>
          <button class="btn-primary" id="aaq-retry">🔁 Repeat Scenarios (Reshuffled)</button>
        </div>
      `;
      container.querySelector("#aaq-retry").addEventListener("click", () => {
        list = [...AI_ARCHITECTURE_QUIZ].sort(() => Math.random() - 0.5);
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
          <span class="muted">Scenario ${idx + 1} / ${list.length} • Score: ${score}</span>
        </div>
        <pre class="code-block" style="font-family:var(--font-sans); font-size:0.96rem; white-space:pre-wrap; background:var(--bg-soft);">${escapeHtml(q.question)}</pre>
        ${renderQuestionPrereqBar(q, "AI/ML Architecture", `aaq_${idx}`)}
        <div style="margin-top:12px;">
          ${q.options
            .map((opt, oi) => `<button class="quiz-option aaq-opt" data-oi="${oi}"><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`)
            .join("")}
        </div>
        <div id="aaq-exp" style="display:none; margin-top:10px;"></div>
        <div class="row-wrap" style="justify-content:flex-end; margin-top:12px;">
          <button class="btn-primary" id="aaq-next">${idx + 1 === list.length ? "Finish" : "Next Scenario →"}</button>
        </div>
      </div>
    `;

    bindPrereqHandlers(container, null);
    container.querySelectorAll(".aaq-opt").forEach((b) => {
      b.addEventListener("click", () => {
        if (locked) return;
        locked = true;
        const chosen = Number(b.dataset.oi);
        container.querySelectorAll(".aaq-opt").forEach((btn, oi) => {
          btn.disabled = true;
          if (oi === q.answerIndex) btn.classList.add("correct");
          else if (oi === chosen) btn.classList.add("wrong");
        });
        if (chosen === q.answerIndex) score += 1;
        else recordWrongAttemptToSRS(q, chosen, { source: "AI/ML Architecture Quiz", kind: "mistake" });
        const exp = container.querySelector("#aaq-exp");
        exp.style.display = "block";
        exp.innerHTML = renderOptionAutopsy(q, chosen, { source: "AI/ML Architecture Quiz" });
        bindOptionAutopsyHandlers(exp, q, { chosenIndex: chosen, source: "AI/ML Architecture Quiz" });
      });
    });

    container.querySelector("#aaq-next").addEventListener("click", () => {
      idx += 1;
      render();
    });
  }

  render();
}

export function renderAIAtlasModule(root) {
  let subtab = "atlas";
  let catFilter = "All";
  let searchQuery = "";
  let selectedId = AI_CONCEPTS_ATLAS[0].id;
  const knobChoice = { chunk: 1, topk: 1, temp: 0, thresh: 0, lr: 1 };

  function draw() {
    root.innerHTML = `
      <div class="subtabs">
        <button class="subtab ${subtab === "atlas" ? "active" : ""}" data-st="atlas">All 14 AI/ML &amp; GenAI Concepts</button>
        <button class="subtab ${subtab === "knobs" ? "active" : ""}" data-st="knobs">What-If Knob Simulator</button>
        <button class="subtab ${subtab === "quiz" ? "active" : ""}" data-st="quiz">Architecture Decision Quiz (12 Qs)</button>
      </div>
      <div id="ai-atlas-body"></div>
    `;

    root.querySelectorAll(".subtab").forEach((b) => {
      b.addEventListener("click", () => {
        subtab = b.dataset.st;
        draw();
      });
    });

    const body = root.querySelector("#ai-atlas-body");

    if (subtab === "atlas") {
      const customConcepts = APP_STATE.progress.customConcepts || [];
      const allConcepts = [...AI_CONCEPTS_ATLAS, ...customConcepts];
      const cats = ["All", ...new Set(allConcepts.map((c) => c.category))];
      const q = searchQuery.trim().toLowerCase();
      const filtered = allConcepts.filter((c) => {
        const matchCat = catFilter === "All" || c.category === catFilter;
        const matchQ =
          !q ||
          c.title.toLowerCase().includes(q) ||
          c.whatItDoes.toLowerCase().includes(q) ||
          c.useCases.some((u) => u.toLowerCase().includes(q));
        return matchCat && matchQ;
      });
      const activeConcept =
        filtered.find((c) => c.id === selectedId) || filtered[0] || allConcepts[0];
      const mastered = isLessonDone(`atlas-${activeConcept.id}`);

      body.innerHTML = `
        <div class="card" style="margin-bottom:16px; border-color:rgba(99,102,241,0.4);">
          <div class="row-wrap" style="justify-content:space-between;">
            <div style="flex:1; min-width:240px;">
              <strong>✨ Never Run Out of AI/ML Topics (Gemini Concept Tutor):</strong>
              <div class="muted" style="font-size:0.83rem;">Want to learn GraphRAG, RLHF, GRPO, Diffusion, CUDA, or LangGraph? Ask Gemini to add a 5-block concept card right here!</div>
            </div>
            <div class="row-wrap" style="flex:1; min-width:280px; justify-content:flex-end;">
              <input type="text" id="gem-concept-in" style="max-width:260px;" placeholder="e.g. GraphRAG, RLHF, MoE, vLLM..." />
              <button type="button" class="btn-primary btn-sm" id="gem-concept-btn">✨ Teach With Gemini</button>
            </div>
          </div>
          <div id="gem-concept-msg" style="margin-top:6px;"></div>
        </div>

        <div class="card" style="margin-bottom:16px;">
          <div class="atlas-toolbar">
            <div class="cat-rail">
              ${cats
                .map(
                  (c) => `<button class="btn-sm ${catFilter === c ? "btn-primary" : "btn-secondary"} atlas-cat-btn" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`
                )
                .join("")}
            </div>
            <input type="text" id="atlas-search" value="${escapeHtml(searchQuery)}" style="max-width:270px; flex-shrink:0;" placeholder="Search concept (RAG, LoRA, MCP)..." />
          </div>
        </div>

        <div class="code-workspace">
          <div class="card stack-sm">
            <h3 style="margin-bottom:4px;">Concepts (${filtered.length}/${allConcepts.length})</h3>
            ${
              filtered.length
                ? filtered
                    .map((c) => {
                      const done = isLessonDone(`atlas-${c.id}`);
                      return `
                  <button class="problem-list-item ${c.id === activeConcept.id ? "active" : ""}" data-cid="${c.id}">
                    <span>${escapeHtml(c.title)}</span>
                    <span class="badge ${done ? "green" : ""}">${done ? "✓" : escapeHtml(c.category.split(" ")[0])}</span>
                  </button>
                `;
                    })
                    .join("")
                : `<div class="muted">No concept matches "${escapeHtml(searchQuery)}".</div>`
            }
          </div>

          <div class="card stack-md">
            <div class="row-wrap" style="justify-content:space-between;">
              <div>
                <span class="badge">${escapeHtml(activeConcept.category)}</span>
                <h2 style="margin:8px 0 4px;">${escapeHtml(activeConcept.title)}</h2>
                <div class="muted" style="font-size:0.9rem;">${escapeHtml(activeConcept.tagline)}</div>
              </div>
              <button class="btn-sm ${mastered ? "btn-success" : "btn-secondary"}" id="atlas-done-btn">
                ${mastered ? "✓ Mastered" : "Mark Mastered"}
              </button>
            </div>

            <div class="callout">
              <strong>1. What It Actually Does (From Zero):</strong>
              <div style="margin-top:4px;">${formatRichText(activeConcept.whatItDoes)}</div>
            </div>
            ${renderTopicPrereqGateHTML(activeConcept, `atlas_${activeConcept.id}`, { domain: "ai", enforceGate: false }).html}

            <div>
              <strong>2. Visual Step-by-Step Pipeline:</strong>
              <div class="workflow-pipeline" style="margin-top:8px;">
                ${activeConcept.workflow
                  .map(
                    (stepTxt, si) => `
                  <div class="workflow-node">
                    <span class="workflow-step-idx">${String(si + 1).padStart(2, "0")}</span>
                    <div class="workflow-step-body">${formatRichText(stepTxt.replace(/^\d+[\).\s-]*/, ""))}</div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>

            <div>
              <strong>3. Knobs &amp; Changes You Make (If You Change X → What Happens):</strong>
              <table class="data-table" style="margin-top:6px;">
                <thead><tr><th style="width:36%;">Change / Tuning Knob</th><th>Exact Effect &amp; Trade-Off</th></tr></thead>
                <tbody>
                  ${activeConcept.knobsAndChanges
                    .map(
                      (k) => `
                    <tr>
                      <td><strong>${formatRichText(k.change)}</strong></td>
                      <td>${formatRichText(k.effect)}</td>
                    </tr>
                  `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>

            <div class="callout good">
              <strong>4. Real-World &amp; Enterprise Use Cases:</strong>
              <ul style="margin:6px 0 0; padding-left:18px;">
                ${activeConcept.useCases.map((u) => `<li style="margin-bottom:4px;">${formatRichText(u)}</li>`).join("")}
              </ul>
            </div>

            <div class="callout warn">
              <strong>5. Interview Trap &amp; Comparison:</strong>
              <div style="margin-top:4px;">${formatRichText(activeConcept.vsAndTraps)}</div>
            </div>

            <div class="row-wrap" style="justify-content:flex-end; padding-top:4px;">
              <button type="button" class="btn-secondary btn-sm atlas-next-tab" data-st="knobs">Try What-If Knob Simulator →</button>
              <button type="button" class="btn-primary btn-sm atlas-next-tab" data-st="quiz">Take 12-Q Architecture Quiz →</button>
            </div>
          </div>
        </div>
      `;

      bindPrereqHandlers(body, draw);
      body.querySelectorAll(".atlas-next-tab").forEach((b) => {
        b.addEventListener("click", () => {
          subtab = b.dataset.st;
          draw();
        });
      });

      body.querySelectorAll(".atlas-cat-btn").forEach((b) => {
        b.addEventListener("click", () => {
          catFilter = b.dataset.cat;
          draw();
        });
      });

      const searchEl = body.querySelector("#atlas-search");
      searchEl.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        draw();
        const refocused = root.querySelector("#atlas-search");
        if (refocused) {
          refocused.focus();
          refocused.selectionStart = refocused.selectionEnd = searchQuery.length;
        }
      });

      body.querySelectorAll("[data-cid]").forEach((b) => {
        b.addEventListener("click", () => {
          selectedId = b.dataset.cid;
          draw();
        });
      });

      body.querySelector("#atlas-done-btn").addEventListener("click", () => {
        toggleLessonDone(`atlas-${activeConcept.id}`);
        showToast(`Updated ${activeConcept.title}!`);
        draw();
      });
      body.querySelector("#gem-concept-btn").addEventListener("click", async () => {
        const topic = body.querySelector("#gem-concept-in").value.trim();
        const msgBox = body.querySelector("#gem-concept-msg");
        if (!topic) {
          msgBox.innerHTML = `<div class="callout warn" style="margin:0;">Enter a topic name first (e.g. GraphRAG or RLHF).</div>`;
          return;
        }
        msgBox.innerHTML = `<div class="callout" style="margin:0;">Generating structured 5-part breakdown via Gemini...</div>`;
        try {
          const data = await generateConceptSmart({ topic, mode: "concept" });
          if (!data.ok) {
            msgBox.innerHTML = `<div class="callout bad" style="margin:0;">${escapeHtml(data.error)}</div>`;
            return;
          }
          APP_STATE.progress.customConcepts = [data.concept, ...(APP_STATE.progress.customConcepts || [])];
          saveProgress();
          selectedId = data.concept.id;
          catFilter = "All";
          searchQuery = "";
          showToast(`Added "${data.concept.title}" from Gemini!`);
          draw();
        } catch (err) {
          msgBox.innerHTML = `<div class="callout bad" style="margin:0;">Network error: ${escapeHtml(err.message)}</div>`;
        }
      });
    } else if (subtab === "knobs") {
      body.innerHTML = `
        <div class="card" style="margin-bottom:16px;">
          <h3 style="margin:0 0 4px;">Interactive What-If Knob Simulator</h3>
          <p class="muted" style="margin:0; font-size:0.88rem;">Click different parameter settings below to see exactly how Accuracy, Latency, Cost, and Failure Modes change in real systems.</p>
        </div>
        <div class="stack-md">
          ${WHAT_IF_KNOBS.map((knob) => {
            const pickedIdx = knobChoice[knob.id] ?? 0;
            const activeOpt = knob.options[pickedIdx];
            return `
              <div class="card stack-sm">
                <h3 style="margin:0;">${escapeHtml(knob.title)}</h3>
                <div class="row-wrap">
                  ${knob.options
                    .map(
                      (o, oi) => `<button class="btn-sm ${oi === pickedIdx ? "btn-primary" : "btn-secondary"} knob-opt-btn" data-kid="${knob.id}" data-oi="${oi}">${escapeHtml(o.label)}</button>`
                    )
                    .join("")}
                </div>
                <div class="grid-2" style="margin-top:4px;">
                  ${Object.entries(activeOpt.metrics)
                    .map(
                      ([k, v]) => `
                    <div style="border:1px solid var(--border); border-radius:8px; padding:8px 12px; background:var(--bg);">
                      <span class="muted" style="font-size:0.78rem; text-transform:uppercase;">${escapeHtml(k)}:</span>
                      <div style="font-weight:700;">${escapeHtml(v)}</div>
                    </div>
                  `
                    )
                    .join("")}
                </div>
                <div class="callout" style="margin:4px 0 0;">${escapeHtml(activeOpt.summary)}</div>
              </div>
            `;
          }).join("")}
        </div>
      `;

      body.querySelectorAll(".knob-opt-btn").forEach((b) => {
        b.addEventListener("click", () => {
          knobChoice[b.dataset.kid] = Number(b.dataset.oi);
          draw();
        });
      });
    } else {
      mountArchitectureQuiz(body);
    }
  }

  draw();
}
