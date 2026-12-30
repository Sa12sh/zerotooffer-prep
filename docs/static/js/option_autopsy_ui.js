import { APP_STATE, escapeHtml, formatRichText, saveProgress, showToast } from "./app.js?v=1798613435";
import { bindPrereqHandlers, renderQuestionPrereqBar } from "./prerequisite_engine.js?v=1798613435";
import { explainOptionsSmart } from "./runtime_client.js?v=1798613435";

export function todayIsoDate() {
  return new Date().toISOString().slice(0, 10);
}

export function addDaysIso(dateStr, days) {
  const base = dateStr ? new Date(`${dateStr}T00:00:00Z`) : new Date();
  base.setUTCDate(base.getUTCDate() + Number(days || 0));
  return base.toISOString().slice(0, 10);
}

export function ensureSrsDeck() {
  if (!APP_STATE.progress.srsDeck || typeof APP_STATE.progress.srsDeck !== "object") {
    APP_STATE.progress.srsDeck = {};
  }
  return APP_STATE.progress.srsDeck;
}

// SM-2 Spaced Repetition rating: quality 1=Again (0d), 2=Hard (+1d), 3=Good (+3/6d+), 4=Easy (+7d+)
export function applySm2Rating(cardId, quality, seedMeta = {}) {
  const deck = ensureSrsDeck();
  const today = todayIsoDate();
  const prev = deck[cardId] || {
    id: cardId,
    kind: seedMeta.kind || "vocab",
    title: seedMeta.title || cardId,
    subtitle: seedMeta.subtitle || "",
    prompt: seedMeta.prompt || "",
    options: seedMeta.options || [],
    answerIndex: seedMeta.answerIndex ?? 0,
    explanation: seedMeta.explanation || "",
    optionBreakdown: seedMeta.optionBreakdown || null,
    vividHook: seedMeta.vividHook || "",
    root: seedMeta.root || "",
    reps: 0,
    intervalDays: 0,
    ease: 2.5,
    wrongCount: 0,
  };

  let { reps, intervalDays, ease } = prev;
  if (quality === 1) {
    // Again: reset streak & keep due immediately today
    reps = 0;
    intervalDays = 0;
    ease = Math.max(1.3, Number((ease - 0.2).toFixed(2)));
  } else if (quality === 2) {
    // Hard: short interval step
    reps = Math.max(1, reps);
    intervalDays = reps === 1 ? 1 : Math.max(2, Math.round(intervalDays * 1.2));
    ease = Math.max(1.3, Number((ease - 0.12).toFixed(2)));
  } else if (quality === 3) {
    // Good: canonical SM-2 expansion (1d -> 4d -> prev*ease)
    if (reps === 0) intervalDays = 1;
    else if (reps === 1) intervalDays = 4;
    else intervalDays = Math.max(5, Math.round(intervalDays * ease));
    reps += 1;
  } else {
    // Easy: fast leap forward (4d -> 8d -> prev*ease*1.3)
    if (reps === 0) intervalDays = 4;
    else if (reps === 1) intervalDays = 8;
    else intervalDays = Math.max(8, Math.round(intervalDays * ease * 1.25));
    reps += 1;
    ease = Math.min(3.2, Number((ease + 0.1).toFixed(2)));
  }

  const nextDue = intervalDays === 0 ? today : addDaysIso(today, intervalDays);
  const updated = {
    ...prev,
    ...seedMeta,
    reps,
    intervalDays,
    ease,
    dueDate: nextDue,
    lastQuality: quality,
    lastRatedAt: today,
  };
  deck[cardId] = updated;

  // Keep backward compatibility with knownVocab / reviewVocab counters in Topbar
  if (String(cardId).startsWith("v")) {
    const known = new Set(APP_STATE.progress.knownVocab || []);
    const rev = new Set(APP_STATE.progress.reviewVocab || []);
    if (quality >= 3) {
      known.add(cardId);
      rev.delete(cardId);
    } else {
      known.delete(cardId);
      rev.add(cardId);
    }
    APP_STATE.progress.knownVocab = Array.from(known);
    APP_STATE.progress.reviewVocab = Array.from(rev);
  }

  saveProgress();
  return updated;
}

// Automatically schedules wrong or flagged MCQs into Today's Spaced Review Queue
export function recordWrongAttemptToSRS(q, chosenIndex, meta = {}) {
  if (!q || !Array.isArray(q.options) || q.options.length < 2) return null;
  const deck = ensureSrsDeck();
  const today = todayIsoDate();
  const rawId = q.id || `${meta.source || "q"}_${String(q.question || "").slice(0, 28).replace(/[^a-zA-Z0-9]/g, "")}`;
  const cardId = String(rawId).startsWith("srs_") || String(rawId).startsWith("v") ? String(rawId) : `err_${rawId}`;
  const existing = deck[cardId] || {};
  deck[cardId] = {
    id: cardId,
    kind: meta.kind || "mistake",
    title: meta.title || q.topic || q.section || "Missed Question",
    subtitle: meta.source || q.paperTag || q.category || "Auto-Queued From Quiz",
    prompt: q.question || "",
    options: q.options,
    answerIndex: Number(q.answerIndex ?? 0),
    chosenLastIndex: chosenIndex,
    explanation: q.explanation || "",
    optionBreakdown: Array.isArray(q.optionBreakdown) ? q.optionBreakdown : existing.optionBreakdown || null,
    reps: 0,
    intervalDays: 0,
    ease: Math.max(1.3, Number(existing.ease || 2.5) - 0.15),
    dueDate: today,
    wrongCount: Number(existing.wrongCount || 0) + 1,
    lastRatedAt: today,
  };
  saveProgress();
  return deck[cardId];
}

export function getDueSrsStats(vocabTotalCount = 30) {
  const deck = ensureSrsDeck();
  const today = todayIsoDate();
  const entries = Object.values(deck);
  const dueMistakes = entries.filter((c) => c.kind !== "vocab" && (!c.dueDate || c.dueDate <= today));
  const dueVocabStarted = entries.filter((c) => c.kind === "vocab" && (!c.dueDate || c.dueDate <= today));
  const vocabStartedCount = entries.filter((c) => c.kind === "vocab").length;
  const unstartedVocabCount = Math.max(0, vocabTotalCount - vocabStartedCount);
  const masteredSrs = entries.filter((c) => c.intervalDays >= 4).length;
  return {
    dueTotal: dueMistakes.length + dueVocabStarted.length + Math.min(5, unstartedVocabCount),
    dueMistakesCount: dueMistakes.length,
    dueVocabCount: dueVocabStarted.length,
    unstartedVocabCount,
    masteredSrs,
    totalTracked: entries.length,
  };
}

function normalizeAutopsyItems(q, chosenIndex) {
  const list = q?._aiOptionAutopsy || (Array.isArray(q?.optionBreakdown) ? q.optionBreakdown : null);
  if (list && list.length === (q.options || []).length) {
    return list.map((item, idx) => ({
      idx,
      letter: String.fromCharCode(65 + idx),
      optionText: item.option || q.options?.[idx] || "",
      fits: idx === q.answerIndex || Boolean(item.fits),
      role: item.role || (idx === q.answerIndex ? "Correct Choice" : idx === chosenIndex ? "Your Pick (Distractor)" : "Distractor"),
      why: item.why || "",
      whenToUse: item.whenToUse || "",
      example: item.example || "",
    }));
  }
  return null;
}

function synthesizeFallbackAutopsy(q, chosenIndex) {
  const opts = Array.isArray(q?.options) ? q.options : [];
  if (!opts.length) return [];
  const rightIdx = Number(q.answerIndex ?? 0);
  const wrongHints = Array.isArray(q?.whyOthersWrong) ? q.whyOthersWrong : [];
  const coreRule = (q?.explanation || "Check the key condition in the question stem.").trim();
  let wrongCursor = 0;

  return opts.map((opt, idx) => {
    const isRight = idx === rightIdx;
    const isChosenWrong = idx === chosenIndex && !isRight;
    if (isRight) {
      return {
        idx,
        letter: String.fromCharCode(65 + idx),
        optionText: opt,
        fits: true,
        role: "Correct Choice",
        why: coreRule,
        whenToUse: `Look for this exact cue/pattern in similar ${q.topic || q.section || "exam"} questions.`,
        example: "",
      };
    }
    const hintText = wrongHints[wrongCursor++] || "";
    return {
      idx,
      letter: String.fromCharCode(65 + idx),
      optionText: opt,
      fits: false,
      role: isChosenWrong ? "Your Pick — Why NOT This" : "Distractor — Eliminated",
      why:
        hintText ||
        `Fails this exact condition because Option ${String.fromCharCode(65 + rightIdx)} (${opts[rightIdx]}) directly satisfies the prompt's rule: ${coreRule.slice(0, 140)}${coreRule.length > 140 ? "..." : ""}`,
      whenToUse: hintText
        ? `Only consider "${opt}" when the question asks specifically for its contrasting scenario above.`
        : `Use Gemini breakdown below to generate a custom counter-example showing the exact question where "${opt}" would turn right.`,
      example: "",
    };
  });
}

export function renderOptionAutopsy(q, chosenIndex, opts = {}) {
  if (!q) return "";
  const hasOptions = Array.isArray(q.options) && q.options.length > 0;
  const rightIdx = Number(q.answerIndex ?? 0);
  const isRight = chosenIndex === rightIdx;
  const isTimedOut = chosenIndex === -1;
  const isSkipped = chosenIndex === undefined || chosenIndex === null;
  const structured = normalizeAutopsyItems(q, chosenIndex);
  const rows = structured || synthesizeFallbackAutopsy(q, chosenIndex);

  // Order rows smartly for psychology: Chosen-Wrong first (hypercorrection!), then Correct, then rest
  const orderedRows = [...rows].sort((a, b) => {
    const scoreOf = (x) => (x.idx === chosenIndex && !x.fits ? 0 : x.fits ? 1 : 2);
    return scoreOf(a) - scoreOf(b) || a.idx - b.idx;
  });

  const qUid = escapeHtml(opts.uid || q.id || `q_${Math.abs(String(q.question || "").length)}`);
  const verdictTitle = opts.verdictTitle
    ? opts.verdictTitle
    : isRight
      ? "✅ Spot On! Why It Fits & Why Others Fail"
      : isTimedOut
        ? "⏰ Time Up! Full Option Autopsy"
        : isSkipped
          ? "📘 Full Option Autopsy (Skipped)"
          : `❌ You Picked ${String.fromCharCode(65 + Number(chosenIndex))}, Answer Is ${String.fromCharCode(65 + rightIdx)} — Avoid This Trap Next Time!`;

  return `
    <div class="oa-shell ${isRight ? "oa-good" : "oa-warn"}" data-oa-box="${qUid}">
      <div class="oa-header">
        <div>
          <strong>${escapeHtml(verdictTitle)}</strong>
          <div class="oa-summary">${formatRichText(q.explanation || "")}</div>
        </div>
        <div class="row-wrap" style="gap:6px; flex-shrink:0;">
          ${opts.speakText ? `<button type="button" class="btn-secondary btn-sm oa-speak-btn" data-oa-speak="${escapeHtml(opts.speakText)}">🔊 Hear</button>` : ""}
          ${hasOptions && !opts.hideSrsSave ? `<button type="button" class="btn-secondary btn-sm oa-srs-btn" data-oa-srs="${qUid}" title="Queue this question for Spaced Repetition review tomorrow">🧠 Queue SM-2</button>` : ""}
        </div>
      </div>

      ${
        hasOptions && orderedRows.length
          ? `
        <div class="oa-options-grid">
          ${orderedRows
            .map((r) => {
              const isChosenWrong = r.idx === chosenIndex && !r.fits;
              const cls = r.fits ? "oa-opt-fit" : isChosenWrong ? "oa-opt-chosen-wrong" : "oa-opt-miss";
              return `
              <div class="oa-opt-card ${cls}">
                <div class="oa-opt-top">
                  <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap;">
                    <span class="oa-letter ${r.fits ? "fit" : isChosenWrong ? "chosen-bad" : ""}">${r.letter}</span>
                    <strong style="font-size:0.88rem;">${escapeHtml(r.optionText)}</strong>
                  </div>
                  <span class="badge ${r.fits ? "green" : isChosenWrong ? "red" : ""}" style="font-size:0.68rem;">
                    ${r.fits ? "✅ Why It Fits" : isChosenWrong ? "❌ Your Pick (Why NOT)" : "❌ Why NOT"} • ${escapeHtml(r.role)}
                  </span>
                </div>
                <div class="oa-opt-why">${formatRichText(r.why)}</div>
                ${
                  r.whenToUse
                    ? `<div class="oa-opt-when"><strong>🧭 When "${escapeHtml(r.optionText)}" IS Right:</strong> ${formatRichText(r.whenToUse)}</div>`
                    : ""
                }
                ${
                  r.example
                    ? `<div class="oa-opt-ex">💬 <em>${formatRichText(r.example)}</em></div>`
                    : ""
                }
              </div>
            `;
            })
            .join("")}
        </div>
      `
          : ""
      }

      ${
        hasOptions
          ? renderQuestionPrereqBar(q, opts.source || q.topic || q.section || "", `autopsy_${qUid}`)
          : ""
      }

      ${
        hasOptions && !structured
          ? `
        <div class="oa-ai-footer">
          <button type="button" class="btn-secondary btn-sm oa-gem-btn" data-oa-gid="${qUid}">✨ Generate Custom "Why NOT + When To Use Each Option" (Gemini)</button>
          <div class="oa-ai-status" id="oa-ai-${qUid}"></div>
        </div>
      `
          : ""
      }
    </div>
  `;
}

export function bindOptionAutopsyHandlers(container, questionMapOrSingle, opts = {}) {
  if (!container) return;
  bindPrereqHandlers(container, opts.onPrereqChange || null);
  const resolveQ = (uid) => {
    if (!questionMapOrSingle) return null;
    if (typeof questionMapOrSingle === "function") return questionMapOrSingle(uid);
    if (Array.isArray(questionMapOrSingle)) {
      return questionMapOrSingle.find((x, i) => String(x?.id || `q_${i}`) === uid) || questionMapOrSingle[0];
    }
    if (questionMapOrSingle.options) return questionMapOrSingle;
    return questionMapOrSingle[uid] || null;
  };

  container.querySelectorAll(".oa-speak-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const txt = btn.dataset.oaSpeak || "";
      if (!("speechSynthesis" in window)) {
        showToast("Browser speech synthesis unavailable here.", { skipWinCount: true });
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(txt.replace(/_______/g, "blank"));
        u.rate = 0.92;
        window.speechSynthesis.speak(u);
      } catch {
        // ignore audio errors
      }
    });
  });

  container.querySelectorAll(".oa-srs-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const q = resolveQ(btn.dataset.oaSrs);
      if (!q) return;
      recordWrongAttemptToSRS(q, opts.chosenIndex, {
        kind: opts.kind || "mistake",
        source: opts.source || q.topic || q.section || "Quiz Review",
      });
      btn.textContent = "✅ In Today's SM-2 Queue";
      btn.disabled = true;
      showToast("Added to 🧠 Memory Lab Spaced Review Queue!");
    });
  });

  container.querySelectorAll(".oa-gem-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const uid = btn.dataset.oaGid;
      const q = resolveQ(uid);
      if (!q) return;
      const shell = btn.closest(".oa-shell");
      const statusEl = shell?.querySelector(`#oa-ai-${uid}`) || shell?.querySelector(".oa-ai-status");
      btn.disabled = true;
      btn.textContent = "⏳ Analyzing all 4 options with Gemini...";
      if (statusEl) statusEl.innerHTML = `<span class="muted" style="font-size:0.8rem;">Comparing distractors & counter-examples...</span>`;
      const res = await explainOptionsSmart(q);
      if (res?.ok && Array.isArray(res.breakdown)) {
        q._aiOptionAutopsy = res.breakdown;
        if (shell) {
          const fresh = renderOptionAutopsy(q, opts.chosenIndex, opts);
          shell.outerHTML = fresh;
          bindOptionAutopsyHandlers(container, questionMapOrSingle, opts);
        }
        return;
      }
      if (res?.ok && res.conceptFallback) {
        const c = res.conceptFallback;
        if (statusEl) {
          statusEl.innerHTML = `<div class="callout good" style="margin-top:6px; font-size:0.82rem;"><strong>✨ ${escapeHtml(c.title || "Option Contrast")}:</strong> ${formatRichText(c.whatItDoes || "")} ${c.vsAndTraps ? `<div style="margin-top:4px;"><strong>Confusion Boundary:</strong> ${formatRichText(c.vsAndTraps)}</div>` : ""}</div>`;
        }
        btn.textContent = "✓ Deep Breakdown Ready";
        return;
      }
      btn.disabled = false;
      btn.textContent = "✨ Generate Custom \"Why NOT + When To Use Each Option\" (Gemini)";
      if (statusEl) {
        statusEl.innerHTML = `<div class="callout warn" style="margin-top:6px; font-size:0.8rem;">${escapeHtml(res?.error || "Gemini breakdown unavailable.")}</div>`;
      }
    });
  });
}
