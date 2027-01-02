// Daily Tongue Twisters & Pronunciation Trainer (5 coached reps per quote per day)
import {
  TONGUE_TWISTERS,
  TWISTER_DAILY_TARGET_QUOTES,
  TWISTER_GROUPS,
  TWISTER_REP_LADDER,
  TWISTER_REPS_PER_QUOTE,
  getDailyTwisterSet,
  getTodayDateKey,
} from "../data/tongue_twisters.js?v=1798886400";
import { APP_STATE, burstCelebration, escapeHtml, registerTabCleanup, saveProgress, showToast } from "./app.js?v=1798886400";

function normalizeWords(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9'\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

/**
 * Word-level alignment scoring for tongue twister attempts.
 * Returns word match %, WPM, per-word token statuses, and missed words.
 */
export function scoreTwisterAttempt(transcript, targetText, durationSec = 5) {
  const spokenRaw = String(transcript || "").trim();
  const spoken = normalizeWords(spokenRaw);
  const targetOrigTokens = String(targetText || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const targetNorm = targetOrigTokens.map((tok) => tok.toLowerCase().replace(/[^a-z0-9']/g, "")).filter(Boolean);

  const pool = {};
  for (const w of spoken) pool[w] = (pool[w] || 0) + 1;

  const wordResults = targetOrigTokens.map((orig) => {
    const key = orig.toLowerCase().replace(/[^a-z0-9']/g, "");
    if (!key) return { orig, key: "", ok: true };
    if (pool[key] > 0) {
      pool[key] -= 1;
      return { orig, key, ok: true };
    }
    return { orig, key, ok: false };
  });

  const countable = wordResults.filter((w) => w.key);
  const matched = countable.filter((w) => w.ok).length;
  const accuracyPct = countable.length ? Math.round((matched / countable.length) * 100) : 0;
  const missedWords = countable.filter((w) => !w.ok).map((w) => w.orig.replace(/[^A-Za-z0-9'-]/g, ""));
  const mins = Math.max(durationSec / 60, 0.05);
  const wpm = spoken.length ? Math.round(spoken.length / mins) : 0;

  return {
    transcript: spokenRaw,
    wordCount: spoken.length,
    targetCount: targetNorm.length,
    matched,
    accuracyPct,
    wpm,
    missedWords,
    wordResults,
    passed: accuracyPct >= 70,
  };
}

function ensureTwisterState() {
  if (!APP_STATE.progress.tongueTwisters || typeof APP_STATE.progress.tongueTwisters !== "object") {
    APP_STATE.progress.tongueTwisters = {
      streak: 0,
      lastCompletedDate: "",
      daily: {},
      bestAcc: {},
      totalRepsEver: 0,
      accent: "en-US",
    };
  }
  const st = APP_STATE.progress.tongueTwisters;
  if (!st.daily || typeof st.daily !== "object") st.daily = {};
  if (!st.bestAcc || typeof st.bestAcc !== "object") st.bestAcc = {};
  if (typeof st.streak !== "number") st.streak = 0;
  if (typeof st.totalRepsEver !== "number") st.totalRepsEver = 0;
  if (!st.accent) st.accent = "en-US";
  return st;
}

export function getTwisterDailyStats(dateStr = getTodayDateKey()) {
  const st = ensureTwisterState();
  const dailySet = getDailyTwisterSet(dateStr, TWISTER_DAILY_TARGET_QUOTES);
  const map = st.daily[dateStr] || {};
  const completedQuotes = dailySet.filter((q) => (map[q.id] || 0) >= TWISTER_REPS_PER_QUOTE).length;
  const dailyRepsDone = dailySet.reduce((sum, q) => sum + Math.min(TWISTER_REPS_PER_QUOTE, map[q.id] || 0), 0);
  const dailyRepsGoal = dailySet.length * TWISTER_REPS_PER_QUOTE;
  const extraReps = Object.entries(map).reduce((sum, [id, cnt]) => {
    const isDaily = dailySet.some((q) => q.id === id);
    return isDaily ? sum : sum + (Number(cnt) || 0);
  }, 0);
  return {
    dateStr,
    dailySet,
    map,
    completedQuotes,
    totalDailyQuotes: dailySet.length,
    dailyRepsDone,
    dailyRepsGoal,
    extraReps,
    allDone: completedQuotes >= dailySet.length,
    streak: st.streak || 0,
    totalRepsEver: st.totalRepsEver || 0,
  };
}

function getYesterdayKey(dateStr) {
  const parts = String(dateStr).split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return "";
  const dt = new Date(parts[0], parts[1] - 1, parts[2]);
  dt.setDate(dt.getDate() - 1);
  return getTodayDateKey(dt);
}

function trimOldDailyKeys(st, keep = 30) {
  const keys = Object.keys(st.daily || {}).sort();
  if (keys.length <= keep) return;
  for (const k of keys.slice(0, keys.length - keep)) {
    delete st.daily[k];
  }
}

function getVoiceForLang(lang) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  try {
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;
    const exact = voices.find((v) => v.lang && v.lang.toLowerCase() === lang.toLowerCase());
    if (exact) return exact;
    const prefix = lang.split("-")[0].toLowerCase();
    return voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix)) || null;
  } catch {
    return null;
  }
}

function speakText(text, { rate = 0.9, lang = "en-US", onEnd = null } = {}) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    showToast("Browser speech synthesis is unavailable on this device.", { skipWinCount: true });
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(String(text || ""));
    utter.lang = lang;
    utter.rate = Math.max(0.55, Math.min(1.4, rate));
    const v = getVoiceForLang(lang);
    if (v) utter.voice = v;
    if (typeof onEnd === "function") utter.onend = onEnd;
    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    return false;
  }
}

export function mountTongueTwistersTrainer(root) {
  const todayStr = getTodayDateKey();
  const initialDaily = getDailyTwisterSet(todayStr, TWISTER_DAILY_TARGET_QUOTES);

  let mode = "today"; // "today" | "library"
  let groupFilter = "All";
  let selectedId = initialDaily[0]?.id || TONGUE_TWISTERS[0].id;
  let lastResult = null;
  let autoShadow = false;
  let recording = false;
  let interimText = "";
  let recStartMs = 0;
  let recognition = null;
  let mediaRecorder = null;
  let mediaStream = null;
  let recordedChunks = [];
  let playbackUrl = null;
  let shadowTimer = null;
  let statusMessage = "";

  function stopAllAudioAndMic() {
    if (shadowTimer) {
      clearTimeout(shadowTimer);
      shadowTimer = null;
    }
    try {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // ignore
    }
    if (recognition) {
      try {
        recognition.onresult = null;
        recognition.onerror = null;
        recognition.onend = null;
        recognition.stop();
      } catch {
        // ignore
      }
      recognition = null;
    }
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      try {
        mediaRecorder.stop();
      } catch {
        // ignore
      }
    }
    mediaRecorder = null;
    if (mediaStream) {
      try {
        mediaStream.getTracks().forEach((t) => t.stop());
      } catch {
        // ignore
      }
      mediaStream = null;
    }
    recording = false;
  }

  function revokePlaybackUrl() {
    if (playbackUrl) {
      try {
        URL.revokeObjectURL(playbackUrl);
      } catch {
        // ignore
      }
      playbackUrl = null;
    }
  }

  registerTabCleanup(() => {
    stopAllAudioAndMic();
    revokePlaybackUrl();
  });

  function getActiveList() {
    if (mode === "today") return getDailyTwisterSet(todayStr, TWISTER_DAILY_TARGET_QUOTES);
    return TONGUE_TWISTERS.filter((t) => groupFilter === "All" || t.group === groupFilter);
  }

  function getSelectedQuote() {
    const list = getActiveList();
    return list.find((q) => q.id === selectedId) || TONGUE_TWISTERS.find((q) => q.id === selectedId) || list[0] || TONGUE_TWISTERS[0];
  }

  function addRep(quote, { accuracyPct = null } = {}) {
    const st = ensureTwisterState();
    st.daily[todayStr] = st.daily[todayStr] || {};
    const prev = Number(st.daily[todayStr][quote.id] || 0);
    const next = prev + 1;
    st.daily[todayStr][quote.id] = next;
    st.totalRepsEver = Number(st.totalRepsEver || 0) + 1;

    if (typeof accuracyPct === "number") {
      const best = Number(st.bestAcc[quote.id] || 0);
      if (accuracyPct > best) st.bestAcc[quote.id] = accuracyPct;
    }

    trimOldDailyKeys(st, 30);

    const statsAfter = getTwisterDailyStats(todayStr);
    let celebratedDaily = false;
    if (statsAfter.allDone && st.lastCompletedDate !== todayStr) {
      const yest = getYesterdayKey(todayStr);
      st.streak = st.lastCompletedDate === yest ? (st.streak || 0) + 1 : 1;
      st.lastCompletedDate = todayStr;
      celebratedDaily = true;
    }

    saveProgress();

    if (celebratedDaily) {
      burstCelebration();
      showToast(`Daily Pronunciation Goal Done! 3/3 quotes (15/15 reps) • Streak: ${st.streak} day(s)!`);
    } else if (prev < TWISTER_REPS_PER_QUOTE && next === TWISTER_REPS_PER_QUOTE) {
      burstCelebration();
      showToast(`Quote Mastered Today: 5/5 reps complete! Move to the next quote.`);
    } else if (next < TWISTER_REPS_PER_QUOTE) {
      showToast(`Rep ${next}/${TWISTER_REPS_PER_QUOTE} logged! Next: ${TWISTER_REP_LADDER[next]?.label || "Crisp"}`, { skipWinCount: true });
    } else {
      showToast(`Bonus rep #${next} logged today!`, { skipWinCount: true });
    }

    render();
  }

  function undoRep(quote) {
    const st = ensureTwisterState();
    const map = st.daily[todayStr] || {};
    const prev = Number(map[quote.id] || 0);
    if (prev <= 0) return;
    map[quote.id] = prev - 1;
    st.totalRepsEver = Math.max(0, Number(st.totalRepsEver || 0) - 1);
    st.daily[todayStr] = map;
    saveProgress();
    showToast(`Adjusted rep count to ${map[quote.id]}/${TWISTER_REPS_PER_QUOTE}`, { skipWinCount: true });
    render();
  }

  function getSpeechRecCtor() {
    if (typeof window === "undefined") return null;
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  }

  async function startRecording(quote, repStep) {
    stopAllAudioAndMic();
    const SpeechRec = getSpeechRecCtor();
    if (!SpeechRec) {
      statusMessage = "Live speech scoring works in Chrome/Edge. Speak aloud and click \"I Said It Clearly (+1 Rep)\" below!";
      render();
      return;
    }

    const st = ensureTwisterState();
    interimText = "";
    lastResult = null;
    statusMessage = "Listening... read the quote clearly at your own pace.";
    recordedChunks = [];
    revokePlaybackUrl();

    // Optional self-voice replay via MediaRecorder (never blocks SpeechRecognition if denied)
    try {
      if (typeof navigator !== "undefined" && navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== "undefined") {
        mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaRecorder = new MediaRecorder(mediaStream);
        mediaRecorder.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) recordedChunks.push(ev.data);
        };
        mediaRecorder.onstop = () => {
          if (recordedChunks.length) {
            const blob = new Blob(recordedChunks, { type: mediaRecorder?.mimeType || "audio/webm" });
            playbackUrl = URL.createObjectURL(blob);
          }
          if (mediaStream) {
            mediaStream.getTracks().forEach((t) => t.stop());
            mediaStream = null;
          }
          render();
        };
        mediaRecorder.start();
      }
    } catch {
      // SpeechRecognition can still continue without self-playback recording
    }

    try {
      recognition = new SpeechRec();
      recognition.lang = st.accent || "en-US";
      recognition.interimResults = true;
      recognition.continuous = true;
      recStartMs = Date.now();
      recording = true;
      let finalBuf = "";

      recognition.onresult = (event) => {
        let interim = "";
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const piece = event.results[i][0]?.transcript || "";
          if (event.results[i].isFinal) finalBuf += ` ${piece}`;
          else interim += ` ${piece}`;
        }
        interimText = `${finalBuf} ${interim}`.trim();
        const liveBox = root.querySelector("#tt-live-transcript");
        if (liveBox) liveBox.textContent = interimText || "Listening...";
      };

      recognition.onerror = (event) => {
        const err = event?.error || "error";
        statusMessage =
          err === "not-allowed"
            ? "Microphone permission blocked. Allow mic in browser or use \"I Said It Clearly (+1 Rep)\"."
            : `Mic notice (${err}). You can retry or log your spoken rep manually.`;
        stopAllAudioAndMic();
        render();
      };

      recognition.onend = () => {
        const spoken = interimText.trim();
        const durSec = Math.max(1.5, (Date.now() - recStartMs) / 1000);
        const wasActive = recording;
        recording = false;
        recognition = null;
        if (mediaRecorder && mediaRecorder.state !== "inactive") {
          try {
            mediaRecorder.stop();
          } catch {
            // ignore
          }
        }
        if (wasActive && spoken) {
          lastResult = scoreTwisterAttempt(spoken, quote.text, durSec);
          if (lastResult.passed) {
            statusMessage = `Great rep! ${lastResult.accuracyPct}% word match (${repStep.label}). Auto-counted +1 rep.`;
            addRep(quote, { accuracyPct: lastResult.accuracyPct });
            return;
          }
          statusMessage = `Word match ${lastResult.accuracyPct}% — repeat the highlighted missed word(s), or count rep if accent was misheard.`;
        } else if (wasActive) {
          statusMessage = "No words captured. Move closer to mic and press Start Recording again.";
        }
        render();
      };

      recognition.start();
      render();
    } catch {
      stopAllAudioAndMic();
      statusMessage = "Could not start live mic recognition. Use the manual +1 Rep button after reading aloud.";
      render();
    }
  }

  function finishRecording() {
    if (recognition) {
      try {
        recognition.stop();
      } catch {
        stopAllAudioAndMic();
        render();
      }
    } else {
      stopAllAudioAndMic();
      render();
    }
  }

  function render() {
    const st = ensureTwisterState();
    const stats = getTwisterDailyStats(todayStr);
    const list = getActiveList();
    const active = getSelectedQuote();
    if (active && selectedId !== active.id) selectedId = active.id;

    const repsToday = Number(stats.map[active.id] || 0);
    const clampedReps = Math.min(TWISTER_REPS_PER_QUOTE, repsToday);
    const nextRepIdx = Math.min(TWISTER_REPS_PER_QUOTE - 1, repsToday);
    const repStep = TWISTER_REP_LADDER[nextRepIdx];
    const quoteDone = repsToday >= TWISTER_REPS_PER_QUOTE;
    const bestAcc = st.bestAcc[active.id];
    const pctDaily = Math.round((stats.dailyRepsDone / Math.max(1, stats.dailyRepsGoal)) * 100);
    const hasSpeechRec = Boolean(getSpeechRecCtor());

    const quoteDisplayHtml = lastResult
      ? lastResult.wordResults
          .map((w) =>
            w.key
              ? `<span class="tt-word ${w.ok ? "ok" : "miss"}" title="${w.ok ? "Pronounced clearly" : "Missed or misheard — retry this word"}">${escapeHtml(w.orig)}</span>`
              : `<span>${escapeHtml(w.orig)}</span>`
          )
          .join(" ")
      : escapeHtml(active.text);

    root.innerHTML = `
      <div class="stack-md">
        <!-- Calm Summary Strip -->
        <div class="card">
          <div class="row-wrap" style="justify-content:space-between; align-items:center; gap:14px;">
            <div>
              <div class="row-wrap" style="gap:8px; margin-bottom:6px;">
                <span class="badge ${stats.allDone ? "green" : ""}">${stats.allDone ? "✓ DAILY GOAL COMPLETE" : `DAILY TARGET • ${TWISTER_REPS_PER_QUOTE}× PER QUOTE`}</span>
                <span class="badge">🔥 ${stats.streak} day streak</span>
                <span class="badge">${stats.dateStr}</span>
              </div>
              <h2 style="margin:0; font-size:1.25rem;">Daily Tongue Twisters &amp; Pronunciation Studio</h2>
              <p class="muted" style="margin:4px 0 0; font-size:0.88rem;">
                Practice 3 daily quotes at <strong>5 coached reps each</strong> (Slow → Chunked → Natural → Steady → Exam Crisp) to fix V/W, S/SH, TH, R/L, and consonant clusters.
              </p>
            </div>
            <div style="min-width:210px;">
              <div class="row-wrap" style="justify-content:space-between; font-size:0.82rem; margin-bottom:4px;">
                <span class="muted">Today's Reps</span>
                <strong>${stats.dailyRepsDone} / ${stats.dailyRepsGoal} (${stats.completedQuotes}/${stats.totalDailyQuotes} quotes)</strong>
              </div>
              <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${pctDaily}%"></div></div>
              <div class="muted" style="font-size:0.76rem; margin-top:4px;">Total lifetime reps: ${stats.totalRepsEver}${stats.extraReps ? ` • +${stats.extraReps} bonus today` : ""}</div>
            </div>
          </div>

          <div class="row-wrap" style="justify-content:space-between; margin-top:14px; padding-top:12px; border-top:1px solid var(--border); gap:10px;">
            <div class="row-wrap" style="gap:6px;">
              <button type="button" class="btn-sm ${mode === "today" ? "btn-primary" : "btn-secondary"}" id="tt-mode-today">Today's 3 Quotes (${stats.completedQuotes}/3)</button>
              <button type="button" class="btn-sm ${mode === "library" ? "btn-primary" : "btn-secondary"}" id="tt-mode-library">All ${TONGUE_TWISTERS.length} Library</button>
            </div>
            <div class="row-wrap" style="gap:8px; align-items:center;">
              <label class="muted" for="tt-accent-select" style="font-size:0.78rem;">Voice Accent:</label>
              <select id="tt-accent-select" class="input" style="width:auto; padding:4px 8px; font-size:0.8rem;">
                <option value="en-US" ${st.accent === "en-US" ? "selected" : ""}>English (US)</option>
                <option value="en-GB" ${st.accent === "en-GB" ? "selected" : ""}>English (UK)</option>
                <option value="en-IN" ${st.accent === "en-IN" ? "selected" : ""}>English (India)</option>
              </select>
            </div>
          </div>

          ${
            mode === "library"
              ? `<div class="row-wrap" style="gap:6px; margin-top:12px;">
                  ${["All", ...TWISTER_GROUPS]
                    .map(
                      (g) =>
                        `<button type="button" class="btn-sm ${groupFilter === g ? "btn-primary" : "btn-secondary"} tt-grp-btn" data-grp="${escapeHtml(g)}">${escapeHtml(g)}</button>`
                    )
                    .join("")}
                </div>`
              : ""
          }
        </div>

        <!-- Quote Picker Row -->
        <div class="tt-picker-grid">
          ${list
            .map((q) => {
              const r = Number(stats.map[q.id] || 0);
              const done = r >= TWISTER_REPS_PER_QUOTE;
              const isSel = q.id === active.id;
              return `
                <button type="button" class="tt-pick-card ${isSel ? "selected" : ""} ${done ? "done" : ""}" data-qid="${escapeHtml(q.id)}">
                  <div class="row-wrap" style="justify-content:space-between; width:100%; gap:6px;">
                    <span class="badge">${escapeHtml(q.group)}</span>
                    <span class="badge ${done ? "green" : r > 0 ? "amber" : ""}">${done ? `✓ ${r}/${TWISTER_REPS_PER_QUOTE}` : `${r}/${TWISTER_REPS_PER_QUOTE} reps`}</span>
                  </div>
                  <div class="tt-pick-text">${escapeHtml(q.text)}</div>
                  <div class="muted" style="font-size:0.74rem;">${escapeHtml(q.difficulty)} • Focus: ${q.focusSounds.map((s) => `/${escapeHtml(s)}/`).join(" ")}</div>
                </button>
              `;
            })
            .join("")}
        </div>

        <!-- Two-Column Spacious Full-Screen Practice Stage -->
        <div class="tt-stage-grid">
          <!-- Left: Quote + Sound Coaching + 5-Rep Ladder -->
          <div class="card stack-sm">
            <div class="row-wrap" style="justify-content:space-between; gap:8px;">
              <div class="row-wrap" style="gap:6px;">
                <span class="badge">${escapeHtml(active.group)}</span>
                <span class="badge ${active.difficulty === "Hard" ? "red" : active.difficulty === "Medium" ? "amber" : "green"}">${escapeHtml(active.difficulty)}</span>
                ${typeof bestAcc === "number" ? `<span class="badge green">Best: ${bestAcc}%</span>` : ""}
              </div>
              <span class="muted" style="font-size:0.78rem;">Target: ${escapeHtml(active.targetWpm)} WPM</span>
            </div>

            <div class="tt-quote-display" id="tt-quote-text">${quoteDisplayHtml}</div>

            <div class="callout" style="margin:0; font-size:0.86rem;">
              <div><strong>Stress Rhythm:</strong> <span>${escapeHtml(active.syllableBeat)}</span></div>
              <div class="muted" style="font-size:0.8rem; margin-top:6px;">Tap any chunk to hear it slowly before chaining the whole sentence:</div>
              <div class="row-wrap" style="gap:6px; margin-top:8px;">
                ${active.slowChunks
                  .map(
                    (ch) =>
                      `<button type="button" class="btn-secondary btn-sm tt-chunk-btn" data-chunk="${escapeHtml(ch)}">🔊 ${escapeHtml(ch)}</button>`
                  )
                  .join("")}
              </div>
            </div>

            <div class="grid-2" style="gap:10px;">
              <div class="callout good" style="margin:0; font-size:0.84rem;">
                <strong>Mouth / Tongue Position</strong>
                <div style="margin-top:4px;">${escapeHtml(active.mouthTip)}</div>
              </div>
              <div class="callout warn" style="margin:0; font-size:0.84rem;">
                <strong>Common Mistake to Avoid</strong>
                <div style="margin-top:4px;">${escapeHtml(active.commonTrap)}</div>
              </div>
            </div>

            <!-- 5-Rep Coaching Ladder -->
            <div style="padding-top:10px; border-top:1px solid var(--border);">
              <div class="row-wrap" style="justify-content:space-between; margin-bottom:8px;">
                <strong style="font-size:0.88rem;">Today's 5-Rep Progress (${repsToday} / ${TWISTER_REPS_PER_QUOTE}${quoteDone ? " • Goal Hit!" : ""})</strong>
                ${repsToday > 0 ? `<button type="button" class="btn-secondary btn-sm" id="tt-undo-rep">↩ Undo 1</button>` : ""}
              </div>
              <div class="tt-rep-row">
                ${TWISTER_REP_LADDER.map((step) => {
                  const done = repsToday >= step.rep;
                  const current = !quoteDone && repsToday + 1 === step.rep;
                  return `
                    <div class="tt-rep-slot ${done ? "done" : current ? "current" : ""}">
                      <div class="tt-rep-num">${done ? "✓" : step.rep}</div>
                      <div class="tt-rep-title">${escapeHtml(step.label)}</div>
                      <div class="muted" style="font-size:0.7rem;">${step.rate}×</div>
                    </div>
                  `;
                }).join("")}
              </div>
              <div class="muted" style="font-size:0.82rem; margin-top:8px;">
                ${
                  quoteDone
                    ? `<strong>✓ 5/5 done for this quote today!</strong> Do bonus reps or switch to your next daily quote.`
                    : `<strong>Next — Rep ${repStep.rep} (${repStep.label} • ${repStep.rate}×):</strong> ${escapeHtml(repStep.cue)}`
                }
              </div>
            </div>
          </div>

          <!-- Right: Listen, Shadow & Live Mic Practice -->
          <div class="card stack-sm">
            <div>
              <span class="badge">${quoteDone ? "BONUS PRACTICE" : `REP ${repStep.rep} OF ${TWISTER_REPS_PER_QUOTE}`}</span>
              <h3 style="margin:6px 0 4px;">Listen → Shadow → Record</h3>
              <p class="muted" style="margin:0; font-size:0.84rem;">
                Step 1: Listen clearly. Step 2: Speak aloud into the mic (auto-counts rep at ≥70% word match) or log your spoken rep manually.
              </p>
            </div>

            <!-- Listen Controls -->
            <div class="row-wrap" style="gap:6px;">
              <button type="button" class="btn-secondary btn-sm tt-play-btn" data-rate="0.7">🔊 Slow (0.7×)</button>
              <button type="button" class="btn-secondary btn-sm tt-play-btn" data-rate="1.0">🔊 Normal (1.0×)</button>
              <button type="button" class="btn-secondary btn-sm tt-play-btn" data-rate="1.15">🔊 Crisp (1.15×)</button>
              <button type="button" class="btn-secondary btn-sm" id="tt-stop-audio">⏹ Stop</button>
            </div>

            <label class="row-wrap" style="gap:8px; font-size:0.82rem; cursor:pointer;">
              <input type="checkbox" id="tt-auto-shadow" ${autoShadow ? "checked" : ""} />
              <span>Auto-Shadow: after hearing the quote, start my mic automatically</span>
            </label>

            <!-- Big Mic Action -->
            <div class="tt-mic-box">
              <div class="row-wrap" style="gap:8px; flex-wrap:wrap;">
                ${
                  recording
                    ? `<button type="button" class="btn-primary tt-rec-active" id="tt-stop-rec">⏹ Stop &amp; Check Rep #${Math.min(repsToday + 1, 99)}</button>`
                    : `<button type="button" class="btn-primary" id="tt-start-rec">🎙 Record Rep #${repsToday + 1} (${repStep.label})</button>`
                }
                <button type="button" class="btn-secondary" id="tt-manual-rep">✓ I Said It Clearly (+1 Rep)</button>
              </div>
              ${
                !hasSpeechRec
                  ? `<div class="muted" style="font-size:0.78rem; margin-top:8px;">Tip: Live mic scoring works in Chrome/Edge. On other browsers, listen above, speak aloud, and click <strong>+1 Rep</strong>.</div>`
                  : ""
              }
            </div>

            ${
              statusMessage
                ? `<div class="callout ${lastResult ? (lastResult.passed ? "good" : "warn") : ""}" style="margin:0; font-size:0.84rem;">${escapeHtml(statusMessage)}</div>`
                : ""
            }

            <!-- Live Transcript / Result -->
            ${
              recording
                ? `<div class="callout" style="margin:0;">
                    <div class="muted" style="font-size:0.76rem; margin-bottom:4px;">LIVE TRANSCRIPT</div>
                    <div id="tt-live-transcript" style="font-size:0.92rem; min-height:22px;">${escapeHtml(interimText || "Listening...")}</div>
                  </div>`
                : lastResult
                ? `<div class="stack-sm" style="padding:12px; border:1px solid var(--border); border-radius:10px; background:var(--bg-soft);">
                    <div class="row-wrap" style="justify-content:space-between; gap:8px;">
                      <strong style="font-size:0.88rem;">Word Match: ${lastResult.accuracyPct}% (${lastResult.matched}/${lastResult.targetCount})</strong>
                      <span class="badge ${lastResult.wpm >= 80 && lastResult.wpm <= 155 ? "green" : "amber"}">${lastResult.wpm} WPM</span>
                    </div>
                    <div style="font-size:0.84rem;">
                      <span class="muted">You said:</span> "${escapeHtml(lastResult.transcript)}"
                    </div>
                    ${
                      lastResult.missedWords.length
                        ? `<div class="row-wrap" style="gap:6px; align-items:center;">
                            <span class="muted" style="font-size:0.8rem;">Tap to drill missed word(s):</span>
                            ${[...new Set(lastResult.missedWords)]
                              .map((mw) => `<button type="button" class="btn-secondary btn-sm tt-chunk-btn" data-chunk="${escapeHtml(mw)}">🔊 ${escapeHtml(mw)}</button>`)
                              .join("")}
                          </div>`
                        : `<div style="font-size:0.82rem; color:#34d399;">Every single word matched cleanly!</div>`
                    }
                    ${
                      !lastResult.passed
                        ? `<div><button type="button" class="btn-secondary btn-sm" id="tt-count-anyway">Count Rep Anyway (accent misheard)</button></div>`
                        : ""
                    }
                  </div>`
                : ""
            }

            <!-- Self-voice audio playback -->
            ${
              playbackUrl
                ? `<div style="padding:10px 12px; border:1px solid var(--border); border-radius:10px;">
                    <div class="muted" style="font-size:0.78rem; margin-bottom:6px;">Compare your recorded voice vs the native model above:</div>
                    <audio controls src="${playbackUrl}" style="width:100%; height:34px;"></audio>
                  </div>`
                : ""
            }

            <!-- Next Quote Quick Nav -->
            <div class="row-wrap" style="justify-content:space-between; padding-top:10px; border-top:1px solid var(--border);">
              <button type="button" class="btn-secondary btn-sm" id="tt-prev-quote">← Previous Quote</button>
              <button type="button" class="btn-secondary btn-sm" id="tt-next-quote">Next Quote →</button>
            </div>
          </div>
        </div>
      </div>
    `;

    // Mode & filters
    root.querySelector("#tt-mode-today")?.addEventListener("click", () => {
      mode = "today";
      const d = getDailyTwisterSet(todayStr, TWISTER_DAILY_TARGET_QUOTES);
      if (!d.some((q) => q.id === selectedId)) selectedId = d[0].id;
      lastResult = null;
      statusMessage = "";
      render();
    });
    root.querySelector("#tt-mode-library")?.addEventListener("click", () => {
      mode = "library";
      lastResult = null;
      statusMessage = "";
      render();
    });
    root.querySelector("#tt-accent-select")?.addEventListener("change", (e) => {
      st.accent = e.target.value;
      saveProgress();
      showToast(`Voice accent switched to ${st.accent}`, { skipWinCount: true });
    });
    root.querySelectorAll(".tt-grp-btn").forEach((b) => {
      b.addEventListener("click", () => {
        groupFilter = b.dataset.grp;
        const filtered = getActiveList();
        if (filtered.length && !filtered.some((q) => q.id === selectedId)) {
          selectedId = filtered[0].id;
          lastResult = null;
          statusMessage = "";
        }
        render();
      });
    });

    // Pick quote
    root.querySelectorAll(".tt-pick-card").forEach((card) => {
      card.addEventListener("click", () => {
        stopAllAudioAndMic();
        revokePlaybackUrl();
        selectedId = card.dataset.qid;
        lastResult = null;
        statusMessage = "";
        render();
      });
    });

    // Audio playback
    root.querySelectorAll(".tt-chunk-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        speakText(btn.dataset.chunk, { rate: 0.72, lang: st.accent || "en-US" });
      });
    });
    root.querySelectorAll(".tt-play-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rate = Number(btn.dataset.rate || 1.0);
        speakText(active.text, {
          rate,
          lang: st.accent || "en-US",
          onEnd: () => {
            if (autoShadow && !recording && root.isConnected) {
              shadowTimer = setTimeout(() => {
                if (root.isConnected && !recording) startRecording(active, repStep);
              }, 350);
            }
          },
        });
      });
    });
    root.querySelector("#tt-stop-audio")?.addEventListener("click", stopAllAudioAndMic);
    root.querySelector("#tt-auto-shadow")?.addEventListener("change", (e) => {
      autoShadow = Boolean(e.target.checked);
    });

    // Mic & manual rep
    root.querySelector("#tt-start-rec")?.addEventListener("click", () => startRecording(active, repStep));
    root.querySelector("#tt-stop-rec")?.addEventListener("click", finishRecording);
    root.querySelector("#tt-manual-rep")?.addEventListener("click", () => {
      lastResult = null;
      statusMessage = `Spoken rep logged (${repStep.label} • ${repStep.rate}×).`;
      addRep(active);
    });
    root.querySelector("#tt-count-anyway")?.addEventListener("click", () => {
      statusMessage = `Counted manually (${repStep.label}).`;
      addRep(active, { accuracyPct: lastResult?.accuracyPct ?? null });
    });
    root.querySelector("#tt-undo-rep")?.addEventListener("click", () => undoRep(active));

    // Prev / Next quote
    const curIdx = Math.max(0, list.findIndex((q) => q.id === active.id));
    root.querySelector("#tt-prev-quote")?.addEventListener("click", () => {
      stopAllAudioAndMic();
      revokePlaybackUrl();
      selectedId = list[(curIdx - 1 + list.length) % list.length].id;
      lastResult = null;
      statusMessage = "";
      render();
    });
    root.querySelector("#tt-next-quote")?.addEventListener("click", () => {
      stopAllAudioAndMic();
      revokePlaybackUrl();
      selectedId = list[(curIdx + 1) % list.length].id;
      lastResult = null;
      statusMessage = "";
      render();
    });
  }

  render();
}
