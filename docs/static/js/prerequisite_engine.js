import {
  PREREQ_NODES,
  PREREQ_NODE_MAP,
  resolveQuestionPrerequisites,
  resolveTopicPrerequisites,
} from "../data/prerequisite_graph.js?v=1798530229";
import { APP_STATE, burstCelebration, escapeHtml, formatRichText, saveProgress, showToast, switchTab } from "./app.js?v=1798530229";

export function ensurePrereqState() {
  if (!APP_STATE.progress.masteredPrereqs || typeof APP_STATE.progress.masteredPrereqs !== "object") {
    APP_STATE.progress.masteredPrereqs = {};
  }
  if (!Array.isArray(APP_STATE.progress.skippedGates)) {
    APP_STATE.progress.skippedGates = [];
  }
  if (!Array.isArray(APP_STATE.progress.universalDone)) {
    APP_STATE.progress.universalDone = [];
  }
  if (!Array.isArray(APP_STATE.progress.customUniversalTopics)) {
    APP_STATE.progress.customUniversalTopics = [];
  }
  return APP_STATE.progress;
}

export function isPrereqMastered(nodeId) {
  const st = ensurePrereqState();
  return Boolean(st.masteredPrereqs[nodeId]);
}

export function markPrereqMastered(nodeId) {
  const st = ensurePrereqState();
  st.masteredPrereqs[nodeId] = { passedAt: new Date().toISOString().slice(0, 10), score: 1 };
  const lId = `prereq-${nodeId}`;
  if (!APP_STATE.progress.completedLessons.includes(lId)) {
    APP_STATE.progress.completedLessons.push(lId);
  }
  saveProgress();
}

export function isGateBypassed(itemKey) {
  const st = ensurePrereqState();
  return st.skippedGates.includes(String(itemKey));
}

export function bypassPrereqGate(itemKey) {
  const st = ensurePrereqState();
  const key = String(itemKey);
  if (!st.skippedGates.includes(key)) {
    st.skippedGates.push(key);
    saveProgress();
  }
}

export function evaluateGateStatus(prereqIds = [], itemKey = "") {
  const ids = (prereqIds || []).filter((id) => Boolean(PREREQ_NODE_MAP[id]));
  const masteredIds = ids.filter((id) => isPrereqMastered(id));
  const missingIds = ids.filter((id) => !isPrereqMastered(id));
  const passedAll = missingIds.length === 0;
  const bypassed = Boolean(itemKey) && isGateBypassed(itemKey);
  return {
    ids,
    masteredIds,
    missingIds,
    passedAll,
    bypassed,
    unlocked: passedAll || bypassed,
  };
}

export function getPrereqGraphStats() {
  ensurePrereqState();
  const total = PREREQ_NODES.length;
  const mastered = PREREQ_NODES.filter((n) => isPrereqMastered(n.id)).length;
  const pct = total ? Math.round((mastered / total) * 100) : 0;
  // Find lowest-tier unmastered node whose own parent prerequisites ARE already satisfied
  const nextRecommended =
    PREREQ_NODES.find((n) => !isPrereqMastered(n.id) && (n.requires || []).every((pid) => isPrereqMastered(pid))) ||
    PREREQ_NODES.find((n) => !isPrereqMastered(n.id)) ||
    null;
  return { total, mastered, pct, nextRecommended };
}

function renderNodeMicroCardHtml(node, slotUid, gateMode = false) {
  if (!node) return "";
  const gq = node.gateCheck;
  const mastered = isPrereqMastered(node.id);
  return `
    <div class="prq-drawer-card" data-prq-slot="${escapeHtml(slotUid)}" data-node-id="${escapeHtml(node.id)}">
      <div class="row-wrap" style="justify-content:space-between; margin-bottom:6px;">
        <div>
          <span class="badge ${mastered ? "green" : "amber"}">${mastered ? "✓ PREREQUISITE MASTERED" : `🔑 ${escapeHtml(node.estimatedTime)} PREREQUISITE REFRESHER`}</span>
          <strong style="display:block; margin-top:4px; font-size:0.96rem;">${escapeHtml(node.title)}</strong>
        </div>
        <div class="row-wrap" style="gap:6px;">
          ${node.deepTab ? `<button type="button" class="btn-secondary btn-sm prq-jump-tab" data-tab="${escapeHtml(node.deepTab)}">Open Full Module →</button>` : ""}
          <button type="button" class="btn-secondary btn-sm prq-close-drawer" data-slot="${escapeHtml(slotUid)}">✕ Close</button>
        </div>
      </div>

      <div class="callout" style="margin:6px 0; font-size:0.84rem;">
        <strong>🌉 Advance Organizer:</strong> ${formatRichText(node.advanceOrganizer)}
      </div>

      <div style="font-size:0.84rem; margin:6px 0;">
        <strong>Why you need this root:</strong> <span class="muted">${formatRichText(node.whyItMatters)}</span>
        <ul style="margin:6px 0 0; padding-left:18px;">
          ${(node.microLesson || []).map((pt) => `<li style="margin-bottom:4px;">${formatRichText(pt)}</li>`).join("")}
        </ul>
      </div>

      <div class="callout good" style="margin:6px 0; font-size:0.83rem;">
        <strong>Worked Anchor:</strong> ${formatRichText(node.workedExample)}
      </div>

      ${
        gq
          ? `
        <div class="prq-gate-quiz-box">
          <div style="font-size:0.84rem; margin-bottom:6px;">
            <strong>${gateMode ? "🧪 60-Second Mastery Gate Check (Pass to Unlock!):" : "🧪 Quick Prerequisite Self-Check:"}</strong> ${formatRichText(gq.question)}
          </div>
          <div class="prq-gate-opts">
            ${gq.options
              .map(
                (opt, oi) =>
                  `<button type="button" class="quiz-option prq-gq-opt" data-node="${escapeHtml(node.id)}" data-slot="${escapeHtml(slotUid)}" data-oi="${oi}" style="padding:7px 10px; font-size:0.83rem; margin-bottom:5px;"><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`
              )
              .join("")}
          </div>
          <div id="prq-gq-fb-${escapeHtml(slotUid)}-${escapeHtml(node.id)}"></div>
        </div>
      `
          : ""
      }
    </div>
  `;
}

// Reusable Topic/Lesson Prerequisite Header & Hard Mastery Gate (with Guided Bypass)
export function renderTopicPrereqGateHTML(topicObj, itemKey, opts = {}) {
  const prereqIds = resolveTopicPrerequisites(topicObj, opts.domain || "");
  if (!prereqIds.length) return { html: "", unlocked: true, prereqIds: [] };

  const gate = evaluateGateStatus(prereqIds, itemKey);
  const enforce = opts.enforceGate !== false;
  const uid = escapeHtml(`tg_${itemKey}`.replace(/[^a-zA-Z0-9_-]/g, "_"));
  const primaryMissing = gate.missingIds[0] ? PREREQ_NODE_MAP[gate.missingIds[0]] : PREREQ_NODE_MAP[gate.ids[0]];

  const pillsHtml = gate.ids
    .map((id) => {
      const node = PREREQ_NODE_MAP[id];
      const ok = isPrereqMastered(id);
      return `<button type="button" class="prq-pill ${ok ? "mastered" : "needed"} prq-inspect-btn" data-node="${escapeHtml(id)}" data-slot="${uid}" title="Click for 60s prerequisite refresher & check">
        <span>${ok ? "✓" : "🔑"}</span>
        <span>${escapeHtml(node.title)}</span>
      </button>`;
    })
    .join("");

  const gateBannerHtml =
    enforce && !gate.unlocked && primaryMissing
      ? `
      <div class="prq-hard-gate-box">
        <div class="row-wrap" style="justify-content:space-between; align-items:flex-start; gap:10px;">
          <div style="flex:1; min-width:220px;">
            <span class="badge amber">🔒 PREREQUISITE READINESS GATE (${gate.masteredIds.length}/${gate.ids.length} READY)</span>
            <p style="margin:6px 0 4px; font-size:0.86rem;">
              Educational psychology shows studying without foundational roots increases forgetting 3×. Start with a 60s check on <strong>${escapeHtml(primaryMissing.title)}</strong>:
            </p>
            <div class="muted" style="font-size:0.8rem;">${formatRichText(primaryMissing.advanceOrganizer)}</div>
          </div>
          <div class="row-wrap" style="gap:6px; flex-shrink:0;">
            <button type="button" class="btn-primary btn-sm prq-inspect-btn" data-node="${escapeHtml(primaryMissing.id)}" data-slot="${uid}" data-gate="1">🧪 Take 60s Check →</button>
            <button type="button" class="btn-secondary btn-sm prq-bypass-btn" data-itemkey="${escapeHtml(itemKey)}">⏭ Skip Ahead Anyway</button>
          </div>
        </div>
      </div>
    `
      : "";

  const html = `
    <div class="prq-strip-wrap" data-prq-container="${uid}">
      <div class="prq-strip-row">
        <span class="prq-strip-label">🔑 Required Foundations:</span>
        ${pillsHtml}
        ${gate.bypassed && !gate.passedAll ? `<span class="badge" style="font-size:0.68rem;">Bypassed • Click any pill to strengthen</span>` : ""}
      </div>
      ${gateBannerHtml}
      <div id="prq-drawer-${uid}" class="prq-drawer-host" style="display:none;"></div>
    </div>
  `;

  return { html, unlocked: !enforce || gate.unlocked, prereqIds };
}

// Reusable Per-Question Compact Prerequisite Knowledge Bar (Works on ALL Quizzes, Mocks & 6,318 PYQs!)
export function renderQuestionPrereqBar(q, contextHint = "", uidOverride = "") {
  const prereqIds = resolveQuestionPrerequisites(q, contextHint);
  if (!prereqIds.length) return "";
  const uid = escapeHtml(uidOverride || `qp_${q?.id || Math.abs(String(q?.question || "").length)}`);

  return `
    <div class="prq-q-bar" data-prq-container="${uid}">
      <div class="prq-strip-row">
        <span class="prq-strip-label">🔑 Prereq Roots:</span>
        ${prereqIds
          .map((id) => {
            const node = PREREQ_NODE_MAP[id];
            const ok = isPrereqMastered(id);
            return `<button type="button" class="prq-pill compact ${ok ? "mastered" : "needed"} prq-inspect-btn" data-node="${escapeHtml(id)}" data-slot="${uid}" title="Zero-spoiler 60s prerequisite refresher">${ok ? "✓" : "💡"} ${escapeHtml(node.title)}</button>`;
          })
          .join("")}
      </div>
      <div id="prq-drawer-${uid}" class="prq-drawer-host" style="display:none;"></div>
    </div>
  `;
}

export function bindPrereqHandlers(container, onStateChanged = null) {
  if (!container) return;

  const openDrawerForNode = (slotUid, nodeId, gateMode = false) => {
    const node = PREREQ_NODE_MAP[nodeId];
    const drawer = container.querySelector(`#prq-drawer-${slotUid}`);
    if (!node || !drawer) return;
    if (drawer.style.display === "block" && drawer.dataset.activeNode === nodeId) {
      drawer.style.display = "none";
      drawer.dataset.activeNode = "";
      return;
    }
    drawer.dataset.activeNode = nodeId;
    drawer.style.display = "block";
    drawer.innerHTML = renderNodeMicroCardHtml(node, slotUid, gateMode);
    wireDrawerInner(drawer, slotUid, node);
  };

  const wireDrawerInner = (drawer, slotUid, node) => {
    drawer.querySelectorAll(".prq-close-drawer").forEach((b) =>
      b.addEventListener("click", () => {
        drawer.style.display = "none";
        drawer.dataset.activeNode = "";
      })
    );
    drawer.querySelectorAll(".prq-jump-tab").forEach((b) =>
      b.addEventListener("click", () => {
        switchTab(b.dataset.tab);
      })
    );
    drawer.querySelectorAll(".prq-gq-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const oi = Number(btn.dataset.oi);
        const gq = node.gateCheck;
        if (!gq) return;
        const allBtns = drawer.querySelectorAll(".prq-gq-opt");
        allBtns.forEach((x, idx) => {
          x.disabled = true;
          if (idx === gq.answerIndex) x.classList.add("correct");
          else if (idx === oi) x.classList.add("wrong");
        });
        const fb = drawer.querySelector(`#prq-gq-fb-${slotUid}-${node.id}`);
        if (oi === gq.answerIndex) {
          markPrereqMastered(node.id);
          burstCelebration();
          showToast(`Prerequisite Mastered: "${node.title}"! Unlocked forward path.`);
          if (fb) {
            fb.innerHTML = `<div class="callout good" style="margin:6px 0 0; font-size:0.83rem;"><strong>✅ Passed! Root Mastered &amp; Unlocked:</strong> ${formatRichText(gq.explanation)}</div>`;
          }
          if (typeof onStateChanged === "function") {
            setTimeout(() => onStateChanged(), 420);
          }
        } else {
          if (fb) {
            fb.innerHTML = `
              <div class="callout warn" style="margin:6px 0 0; font-size:0.83rem;">
                <strong>❌ Check Root Intuition Above First:</strong> ${formatRichText(gq.explanation)}
                <div style="margin-top:6px;">
                  <button type="button" class="btn-secondary btn-sm prq-retry-gq">↺ Retry Prerequisite Check</button>
                </div>
              </div>`;
            fb.querySelector(".prq-retry-gq")?.addEventListener("click", () => {
              drawer.innerHTML = renderNodeMicroCardHtml(node, slotUid, true);
              wireDrawerInner(drawer, slotUid, node);
            });
          }
        }
      });
    });
  };

  container.querySelectorAll(".prq-inspect-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openDrawerForNode(btn.dataset.slot, btn.dataset.node, btn.dataset.gate === "1");
    });
  });

  container.querySelectorAll(".prq-bypass-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      bypassPrereqGate(btn.dataset.itemkey);
      showToast("Guided bypass enabled — prerequisite bar stays pinned above if you need a refresher.", { skipWinCount: true });
      if (typeof onStateChanged === "function") onStateChanged();
    });
  });
}
