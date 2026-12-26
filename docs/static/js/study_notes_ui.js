import { MODULE_STUDY_GUIDES } from "../data/study_notes_bank.js";
import { escapeHtml, formatRichText, isLessonDone, showToast, toggleLessonDone } from "./app.js";

/**
 * Reusable interactive Detailed Guide <-> 2-Min Short Notes study renderer.
 * Injects cleanly into Quant, Reasoning, Verbal, Coding, AdvMath/CS, AI/ML & GATE views.
 */
export function mountStudyGuideDeck(container, domainKey, options = {}) {
  if (!container) return;
  let guides = MODULE_STUDY_GUIDES[domainKey] || [];
  if (Array.isArray(options.onlyIds) && options.onlyIds.length) {
    const idSet = new Set(options.onlyIds);
    guides = guides.filter((g) => idSet.has(g.id));
  }
  if (!guides.length) return;

  let compactMode = Boolean(options.defaultCompact);

  function render() {
    const revisedCount = guides.filter((g) => isLessonDone(g.id)).length;
    container.innerHTML = `
      <div class="study-deck-shell">
        <div class="row-wrap" style="justify-content:space-between; margin-bottom:12px;">
          <div>
            <span class="badge">DEEP-DIVE EXPLANATIONS + 2-MIN SHORT NOTES (${revisedCount}/${guides.length} REVISED)</span>
            <h3 style="margin:6px 0 2px;">${escapeHtml(options.heading || "Detailed Concepts & Quick Short Notes")}</h3>
            <p class="muted" style="margin:0; font-size:0.84rem;">Switch between full intuitive derivations + worked examples or crisp 2-minute revision short notes.</p>
          </div>
          <div class="row-wrap">
            <button type="button" class="btn-sm ${!compactMode ? "btn-primary" : "btn-secondary"}" id="sd-full-btn">📖 Detailed Study View</button>
            <button type="button" class="btn-sm ${compactMode ? "btn-primary" : "btn-secondary"}" id="sd-short-btn">⚡ 2-Min Short Notes Only</button>
          </div>
        </div>
        <div class="${compactMode ? "grid-2" : "stack-md"}">
          ${guides
            .map((g) => {
              const done = isLessonDone(g.id);
              return `
                <div class="card study-guide-card stack-sm">
                  <div class="row-wrap" style="justify-content:space-between;">
                    <span class="badge amber">${escapeHtml(g.badge)}</span>
                    <button type="button" class="btn-sm ${done ? "btn-success" : "btn-secondary"} sd-rev-btn" data-id="${escapeHtml(g.id)}">
                      ${done ? "✓ Revised" : "Mark Revised"}
                    </button>
                  </div>
                  <h3 style="margin:2px 0;">${escapeHtml(g.topic)}</h3>

                  ${
                    compactMode
                      ? ""
                      : `
                    <div class="study-deep-box">
                      <div class="study-eyebrow cyan">Deep Concept Breakdown</div>
                      ${g.detailedConcept.map((p) => `<p style="margin:0 0 8px; font-size:0.9rem; line-height:1.58;">${formatRichText(p)}</p>`).join("")}
                      <div class="callout good" style="margin-top:6px;">
                        <strong>Worked Example:</strong> ${formatRichText(g.workedExample)}
                      </div>
                    </div>
                  `
                  }

                  <div class="short-notes-box">
                    <div class="study-eyebrow indigo">⚡ 2-Minute Short Notes (Must-Know Formulas &amp; Rules)</div>
                    <ul style="margin:0; padding-left:18px; font-size:0.87rem;">
                      ${g.shortNotes.map((s) => `<li style="margin-bottom:5px;">${formatRichText(s)}</li>`).join("")}
                    </ul>
                  </div>

                  <div class="callout warn" style="margin:0; font-size:0.85rem;">${formatRichText(g.trap)}</div>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>
    `;

    container.querySelector("#sd-full-btn")?.addEventListener("click", () => {
      compactMode = false;
      render();
    });
    container.querySelector("#sd-short-btn")?.addEventListener("click", () => {
      compactMode = true;
      render();
    });
    container.querySelectorAll(".sd-rev-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleLessonDone(btn.dataset.id);
        showToast("Study note marked revised!");
        render();
      });
    });
  }

  render();
}
