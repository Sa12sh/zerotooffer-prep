import { COMPLETE_SHORT_NOTES_CATALOG, MODULE_STUDY_GUIDES } from "../data/study_notes_bank.js?v=1798549504";
import { APP_STATE, burstCelebration, escapeHtml, formatRichText, isLessonDone, showToast, switchTab, toggleLessonDone } from "./app.js?v=1798549504";
import { bindPrereqHandlers, renderTopicPrereqGateHTML } from "./prerequisite_engine.js?v=1798549504";

/**
 * Reusable interactive Detailed Guide <-> 2-Min Short Notes study renderer with Prerequisite Mastery Gates.
 * Injects cleanly into Quant, Reasoning, Verbal, Coding, AdvMath/CS, AI/ML, GATE & Capgemini views.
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
    const completedSet = new Set(APP_STATE.progress.completedLessons || []);
    const allSavedCount = COMPLETE_SHORT_NOTES_CATALOG.filter((n) => completedSet.has(n.id)).length;

    container.innerHTML = `
      <div class="study-deck-shell">
        <div class="row-wrap" style="justify-content:space-between; margin-bottom:12px;">
          <div>
            <span class="badge green">DEEP-DIVE EXPLANATIONS + PREREQUISITE GATES + AUTO SHORT NOTES (${revisedCount}/${guides.length} DONE)</span>
            <h3 style="margin:6px 0 2px;">${escapeHtml(options.heading || "Detailed Concepts & Quick Short Notes")}</h3>
            <p class="muted" style="margin:0; font-size:0.84rem;">Verify foundational prerequisites (or click Skip Ahead) for stronger long-term retention, then mark completed to auto-pin Short Notes.</p>
          </div>
          <div class="row-wrap">
            <button type="button" class="btn-sm ${!compactMode ? "btn-primary" : "btn-secondary"}" id="sd-full-btn">📖 Detailed Study View</button>
            <button type="button" class="btn-sm ${compactMode ? "btn-primary" : "btn-secondary"}" id="sd-short-btn">⚡ 2-Min Short Notes Only</button>
            <button type="button" class="btn-sm btn-secondary" id="sd-open-cheats-btn">📌 My Short Notes (${allSavedCount}) →</button>
          </div>
        </div>
        <div class="${compactMode ? "grid-2" : "stack-md"}">
          ${guides
            .map((g) => {
              const done = isLessonDone(g.id);
              const prq = renderTopicPrereqGateHTML(g, `sg_${g.id}`, {
                domain: domainKey,
                enforceGate: !done && !compactMode,
              });
              return `
                <div class="card study-guide-card stack-sm" style="${done ? "border-color: rgba(52, 211, 153, 0.5);" : ""}">
                  <div class="row-wrap" style="justify-content:space-between;">
                    <span class="badge amber">${escapeHtml(g.badge)}</span>
                    <button type="button" class="btn-sm ${done ? "btn-success" : "btn-secondary"} sd-rev-btn" data-id="${escapeHtml(g.id)}">
                      ${done ? "✓ Completed • In Short Notes" : "✓ Mark Completed & Save Short Note"}
                    </button>
                  </div>
                  <h3 style="margin:2px 0;">${escapeHtml(g.topic)}</h3>

                  ${prq.html}

                  ${
                    compactMode || !prq.unlocked
                      ? ""
                      : `
                    <div class="study-deep-box">
                      <div class="study-eyebrow cyan">Deep Concept Breakdown (From Zero)</div>
                      ${g.detailedConcept.map((p) => `<p style="margin:0 0 8px; font-size:0.9rem; line-height:1.58;">${formatRichText(p)}</p>`).join("")}
                      <div class="callout good" style="margin-top:6px;">
                        <strong>Worked Example:</strong> ${formatRichText(g.workedExample)}
                      </div>
                    </div>
                  `
                  }

                  <div class="short-notes-box">
                    <div class="row-wrap" style="justify-content:space-between; margin-bottom:6px;">
                      <div class="study-eyebrow indigo" style="margin-bottom:0;">⚡ 2-Minute Short Notes (Must-Know Formulas &amp; Rules)</div>
                      <button type="button" class="btn-secondary btn-sm sd-copy-btn" data-id="${escapeHtml(g.id)}" title="Copy 2-minute summary">📋 Copy</button>
                    </div>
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

    bindPrereqHandlers(container, render);

    container.querySelector("#sd-full-btn")?.addEventListener("click", () => {
      compactMode = false;
      render();
    });
    container.querySelector("#sd-short-btn")?.addEventListener("click", () => {
      compactMode = true;
      render();
    });
    container.querySelector("#sd-open-cheats-btn")?.addEventListener("click", () => {
      switchTab("cheats");
    });
    container.querySelectorAll(".sd-copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const g = guides.find((x) => x.id === btn.dataset.id);
        if (!g) return;
        const txt = `${g.topic}\n${g.shortNotes.map((s) => `• ${s}`).join("\n")}\n${g.workedExample ? `Example: ${g.workedExample}\n` : ""}${g.trap || ""}`.trim();
        try {
          await navigator.clipboard.writeText(txt);
          showToast("Copied Short Notes to clipboard! 📋", { skipWinCount: true });
        } catch {
          showToast("Ready to copy — select text from the card!", { skipWinCount: true });
        }
      });
    });
    container.querySelectorAll(".sd-rev-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const wasDone = isLessonDone(btn.dataset.id);
        toggleLessonDone(btn.dataset.id);
        if (!wasDone) {
          const r = btn.getBoundingClientRect();
          burstCelebration(r.left + r.width / 2, Math.max(80, r.top));
          showToast("Completed! Pinned automatically to your Short Notes page 📌");
        } else {
          showToast("Removed from Completed Short Notes.");
        }
        render();
        if (typeof options.onToggleComplete === "function") options.onToggleComplete();
      });
    });
  }

  render();
}
