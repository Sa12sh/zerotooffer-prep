import { CAPGEMINI_COMM_PATTERN, CAPGEMINI_COMM_SETS } from "../data/capgemini_comm_6section.js?v=1798716053";
import {
  REAL_COMM_SCORING_BENCHMARKS,
  SVAR_EXTEMPORE_PROMPTS,
  SVAR_JUMBLED_BUILDS,
  SVAR_READ_ALOUD,
  SVAR_REPEAT_SENTENCES,
  SVAR_STORY_RETELLS,
} from "../data/capgemini_real_exam_svar.js?v=1798716053";
import { escapeHtml, registerTabCleanup, saveProgress, showToast, APP_STATE } from "./app.js?v=1798716053";
import { bindOptionAutopsyHandlers, recordWrongAttemptToSRS, renderOptionAutopsy } from "./option_autopsy_ui.js?v=1798716053";

function normalizeTokens(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9'\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

export function analyzeSpeechMetrics(transcript, targetText = "", durationSec = 45, keyConcepts = []) {
  const clean = String(transcript || "").trim();
  const words = normalizeTokens(clean);
  const wordCount = words.length;
  const mins = Math.max(durationSec / 60, 0.12);
  const wpm = wordCount ? Math.round(wordCount / mins) : 0;

  // Detect filler words / phrases
  const joined = ` ${words.join(" ")} `;
  const fillerHits = [];
  for (const fw of REAL_COMM_SCORING_BENCHMARKS.fillerWords) {
    const escaped = fw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`(?<=\\s)${escaped}(?=\\s)`, "g");
    const m = joined.match(re);
    if (m && m.length) {
      fillerHits.push({ term: fw, count: m.length });
    }
  }
  const totalFillers = fillerHits.reduce((a, b) => a + b.count, 0);

  let paceLabel = "No speech captured";
  if (wordCount > 0) {
    if (wpm < 90) paceLabel = "Slow (<90 WPM) — risk of fluency penalty";
    else if (wpm <= 145) paceLabel = "Optimal (90–145 WPM) — clear AI scoring band";
    else paceLabel = "Too Fast (>145 WPM) — risk of clipped consonants";
  }

  let wordMatchPct = null;
  if (targetText) {
    const tgt = normalizeTokens(targetText);
    if (tgt.length) {
      const freq = {};
      for (const t of words) freq[t] = (freq[t] || 0) + 1;
      let matched = 0;
      for (const t of tgt) {
        if (freq[t] > 0) {
          matched += 1;
          freq[t] -= 1;
        }
      }
      wordMatchPct = Math.round((matched / tgt.length) * 100);
    }
  }

  let conceptCoveragePct = null;
  let matchedConcepts = [];
  if (Array.isArray(keyConcepts) && keyConcepts.length) {
    const set = new Set(words);
    matchedConcepts = keyConcepts.filter((k) => set.has(k.toLowerCase()));
    conceptCoveragePct = Math.round((matchedConcepts.length / keyConcepts.length) * 100);
  }

  return {
    wordCount,
    wpm,
    fillerHits,
    totalFillers,
    paceLabel,
    wordMatchPct,
    conceptCoveragePct,
    matchedConcepts,
  };
}

export function scoreBusinessEmailStrict(draftText, task) {
  const raw = String(draftText || "").trim();
  const wc = normalizeTokens(raw).length;
  const lower = ` ${raw.toLowerCase()} `;
  const slangHits = [" u ", " pls", " plz", " thx", " wanna ", " gonna ", " kinda ", " asap!!", " tbh "].filter((s) => lower.includes(s));
  const elements = (task.requiredElements || []).map((el) => ({
    label: el.label,
    ok: new RegExp(el.pattern, "i").test(raw),
  }));
  const lenOk = wc >= (task.minWords || 70) && wc <= (task.maxWords || 160);
  const noSlang = slangHits.length === 0 && wc > 0;
  const passed = elements.filter((e) => e.ok).length + (lenOk ? 1 : 0) + (noSlang ? 1 : 0);
  const max = elements.length + 2;
  const pct = wc === 0 ? 0 : Math.round((passed / max) * 100);
  return { wc, lenOk, elements, slangHits, noSlang, pct };
}

function playBeep(freq = 880, durMs = 200) {
  try {
    const AudioCtx = typeof window !== "undefined" ? (window.AudioContext || window.webkitAudioContext) : null;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = freq;
    osc.type = "sine";
    gain.gain.value = 0.08;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    setTimeout(() => {
      try {
        osc.stop();
        ctx.close();
      } catch {
        // ignore close errors
      }
    }, durMs);
  } catch {
    // ignore audio block
  }
}

function speakOnce(text, rate = 0.96, onDone = () => {}) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    setTimeout(onDone, 600);
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text || ""));
    u.lang = "en-US";
    u.rate = rate;
    let settled = false;
    const done = () => {
      if (!settled) {
        settled = true;
        onDone();
      }
    };
    u.onend = done;
    u.onerror = done;
    window.speechSynthesis.speak(u);
    // Safety fallback if browser fails to fire onend
    const estMs = Math.max(2500, String(text || "").length * 95);
    setTimeout(done, estMs);
    return true;
  } catch {
    setTimeout(onDone, 400);
    return false;
  }
}

function fmtClock(sec) {
  const s = Math.max(0, Number(sec || 0));
  const mm = String(Math.floor(s / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

function buildSvarQueue() {
  const q = [];
  SVAR_READ_ALOUD.forEach((it, i) => q.push({ ...it, part: "A", partName: "Part A • Read Aloud", idxInPart: i + 1, totalInPart: SVAR_READ_ALOUD.length, mode: "read" }));
  SVAR_REPEAT_SENTENCES.forEach((it, i) => q.push({ ...it, part: "B", partName: "Part B • Listen & Repeat (Plays Once)", idxInPart: i + 1, totalInPart: SVAR_REPEAT_SENTENCES.length, mode: "repeat" }));
  SVAR_JUMBLED_BUILDS.forEach((it, i) => q.push({ ...it, part: "C", partName: "Part C • Jumbled Sentences (3 Chunks)", idxInPart: i + 1, totalInPart: SVAR_JUMBLED_BUILDS.length, mode: "jumbled" }));
  SVAR_STORY_RETELLS.forEach((it, i) => q.push({ ...it, part: "D", partName: "Part D • Story Retelling (Plays Once)", idxInPart: i + 1, totalInPart: SVAR_STORY_RETELLS.length, mode: "story" }));
  SVAR_EXTEMPORE_PROMPTS.forEach((it, i) => q.push({ ...it, part: "E", partName: "Part E • Open Extempore (30s Prep → 45s Speak)", idxInPart: i + 1, totalInPart: SVAR_EXTEMPORE_PROMPTS.length, mode: "extempore" }));
  return q;
}

export function mountRealCommExamSimulator(container, opts = {}) {
  let screen = "check"; // check | locked6 | svar | report
  let examMode = opts.initialMode || "locked6"; // locked6 | svar
  let selectedSetIdx = 0;
  let micReady = false;
  let micStatusMsg = "Not checked yet (click Test Mic below, or skip for typing fallback).";
  let micTestStream = null;
  let micRaf = null;
  let activeRecorder = null;
  let activeRecognition = null;
  let globalTimer = null;
  let stageTimer = null;
  let tabWarnings = 0;
  let visHandler = null;
  const recordedBlobs = {}; // key -> objectUrl
  const speechTranscripts = {}; // key -> string
  const speechDurations = {}; // key -> seconds elapsed speaking

  // Mode A (Locked 6-Section Exam) state
  const secOrder = ["verbal", "sar", "rc", "listening", "writing", "spoken"];
  let secIdx = 0;
  let qInSecIdx = 0;
  let lockedSections = new Set();
  let globalSecsLeft = 60 * 60;
  let secSecsLeft = 12 * 60;
  const answersMcq = {}; // qid -> oi
  const listenPlayedOnce = new Set(); // qid -> locked after 1 play
  let listenPlaying = false;
  const roughNotes = {}; // qid -> string
  const emailTexts = {}; // tid -> string
  let spokenPhase = "idle"; // idle | prep | record | done
  let phaseSecsLeft = 30;
  let activeRecStartMs = 0;
  let lockedFinishedAt = null;
  let reportFilter = "all"; // all | wrong | review

  // Mode B (SVAR / Versant Voice Exam) state
  const svarQueue = buildSvarQueue();
  let svarIdx = 0;
  let svarPhase = "ready"; // ready | playing | prep | record | done
  let svarSecsLeft = 15;
  const svarPlayedOnce = new Set();
  let svarFinished = false;

  function stopMicMeter() {
    if (micRaf) {
      cancelAnimationFrame(micRaf);
      micRaf = null;
    }
    if (micTestStream) {
      micTestStream.getTracks().forEach((t) => t.stop());
      micTestStream = null;
    }
  }

  function stopRecordingAndSpeech() {
    if (activeRecognition) {
      try { activeRecognition.stop(); } catch { /* ignore */ }
      activeRecognition = null;
    }
    if (activeRecorder && activeRecorder.state === "recording") {
      try { activeRecorder.stop(); } catch { /* ignore */ }
    }
  }

  function stopAll() {
    stopMicMeter();
    stopRecordingAndSpeech();
    if (globalTimer) { clearInterval(globalTimer); globalTimer = null; }
    if (stageTimer) { clearInterval(stageTimer); stageTimer = null; }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
    }
    if (visHandler && typeof document !== "undefined") {
      document.removeEventListener("visibilitychange", visHandler);
      visHandler = null;
    }
  }

  registerTabCleanup(stopAll);

  function bindProctorFocusMonitor() {
    if (visHandler) document.removeEventListener("visibilitychange", visHandler);
    visHandler = () => {
      if (document.hidden && (screen === "locked6" || screen === "svar")) {
        tabWarnings += 1;
        const badge = container.querySelector("#re-warn-badge");
        if (badge) {
          badge.textContent = `⚠ Focus Warnings: ${tabWarnings}`;
          badge.className = `badge ${tabWarnings >= 2 ? "red" : "amber"}`;
        }
        showToast(`Proctor Warning #${tabWarnings}: Tab switch / window blur detected! (SEB Simulation)`, { skipWinCount: true });
      }
    };
    document.addEventListener("visibilitychange", visHandler);
  }

  async function startLiveCapture(itemKey, maxSec, onTickDone) {
    stopRecordingAndSpeech();
    activeRecStartMs = Date.now();
    speechTranscripts[itemKey] = speechTranscripts[itemKey] || "";

    const SR = typeof window !== "undefined" ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null;
    if (SR) {
      try {
        const rec = new SR();
        rec.continuous = true;
        rec.interimResults = true;
        rec.lang = "en-US";
        const baseText = speechTranscripts[itemKey] ? `${speechTranscripts[itemKey]} ` : "";
        rec.onresult = (evt) => {
          let all = "";
          for (let i = 0; i < evt.results.length; i += 1) {
            all += evt.results[i][0].transcript + " ";
          }
          speechTranscripts[itemKey] = (baseText + all).trim();
          const liveBox = container.querySelector("#re-live-transcript");
          if (liveBox) liveBox.value = speechTranscripts[itemKey];
        };
        rec.onerror = () => {};
        rec.start();
        activeRecognition = rec;
      } catch {
        // fallback to manual typing box
      }
    }

    if (typeof navigator !== "undefined" && navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== "undefined") {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        micTestStream = stream;
        const mr = new MediaRecorder(stream);
        const chunks = [];
        mr.ondataavailable = (e) => { if (e.data?.size) chunks.push(e.data); };
        mr.onstop = () => {
          if (chunks.length) {
            recordedBlobs[itemKey] = URL.createObjectURL(new Blob(chunks, { type: "audio/webm" }));
          }
          stream.getTracks().forEach((t) => t.stop());
          micTestStream = null;
        };
        mr.start();
        activeRecorder = mr;
      } catch {
        // no mic permission -> still allow speech typing
      }
    }

    if (stageTimer) clearInterval(stageTimer);
    phaseSecsLeft = maxSec;
    svarSecsLeft = maxSec;
    stageTimer = setInterval(() => {
      if (!document.body.contains(container)) {
        stopAll();
        return;
      }
      if (screen === "locked6") {
        phaseSecsLeft -= 1;
        const lbl = container.querySelector("#re-phase-clock");
        if (lbl) lbl.textContent = `🔴 RECORDING ${Math.max(0, phaseSecsLeft)}s`;
        if (phaseSecsLeft <= 0) {
          clearInterval(stageTimer); stageTimer = null;
          speechDurations[itemKey] = Math.max(1, Math.round((Date.now() - activeRecStartMs) / 1000));
          stopRecordingAndSpeech();
          playBeep(440, 220);
          onTickDone();
        }
      } else if (screen === "svar") {
        svarSecsLeft -= 1;
        const lbl = container.querySelector("#re-svar-clock");
        if (lbl) lbl.textContent = `🔴 RECORDING ${Math.max(0, svarSecsLeft)}s`;
        if (svarSecsLeft <= 0) {
          clearInterval(stageTimer); stageTimer = null;
          speechDurations[itemKey] = Math.max(1, Math.round((Date.now() - activeRecStartMs) / 1000));
          stopRecordingAndSpeech();
          playBeep(440, 220);
          onTickDone();
        }
      }
    }, 1000);
  }

  function startLocked6Exam() {
    stopAll();
    screen = "locked6";
    secIdx = 0;
    qInSecIdx = 0;
    lockedSections = new Set();
    tabWarnings = 0;
    globalSecsLeft = 60 * 60;
    secSecsLeft = CAPGEMINI_COMM_PATTERN.sections[0].suggestedMins * 60;
    listenPlayedOnce.clear();
    spokenPhase = "idle";
    lockedFinishedAt = null;
    bindProctorFocusMonitor();

    globalTimer = setInterval(() => {
      if (!document.body.contains(container)) {
        stopAll();
        return;
      }
      globalSecsLeft -= 1;
      secSecsLeft -= 1;
      const gc = container.querySelector("#re-global-clock");
      if (gc) gc.textContent = fmtClock(globalSecsLeft);
      const sc = container.querySelector("#re-sec-clock");
      if (sc) sc.textContent = fmtClock(secSecsLeft);

      if (globalSecsLeft <= 0) {
        finishLocked6Exam();
      } else if (secSecsLeft <= 0) {
        advanceLockedSection();
      }
    }, 1000);

    render();
  }

  function advanceLockedSection() {
    const curKey = secOrder[secIdx];
    lockedSections.add(curKey);
    stopRecordingAndSpeech();
    if (stageTimer) { clearInterval(stageTimer); stageTimer = null; }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
    }
    spokenPhase = "idle";
    listenPlaying = false;

    if (secIdx + 1 >= secOrder.length) {
      finishLocked6Exam();
      return;
    }
    secIdx += 1;
    qInSecIdx = 0;
    secSecsLeft = (CAPGEMINI_COMM_PATTERN.sections[secIdx]?.suggestedMins || 10) * 60;
    playBeep(660, 180);
    render();
  }

  function finishLocked6Exam() {
    stopAll();
    screen = "report";
    lockedFinishedAt = new Date().toLocaleTimeString();

    // Persist score record cleanly
    const commSet = CAPGEMINI_COMM_SETS[selectedSetIdx];
    const allMcqs = [...commSet.verbal, ...commSet.sar, ...commSet.rc, ...commSet.listening];
    const mcqRight = allMcqs.filter((q) => answersMcq[q.id] === q.answerIndex).length;
    allMcqs.forEach((q) => {
      if (answersMcq[q.id] !== undefined && answersMcq[q.id] !== q.answerIndex) {
        recordWrongAttemptToSRS(q, answersMcq[q.id], { source: `Real Exam • ${commSet.label}`, kind: "mistake" });
      }
    });
    APP_STATE.progress.realCommRuns = APP_STATE.progress.realCommRuns || [];
    APP_STATE.progress.realCommRuns.unshift({
      mode: "locked6",
      setId: commSet.id,
      mcqRight,
      mcqTotal: allMcqs.length,
      warnings: tabWarnings,
      at: new Date().toISOString().slice(0, 10),
    });
    saveProgress();
    render();
  }

  function startSvarExam(startIndex = 0) {
    stopAll();
    screen = "svar";
    svarIdx = startIndex;
    svarPhase = "ready";
    svarFinished = false;
    tabWarnings = 0;
    svarPlayedOnce.clear();
    bindProctorFocusMonitor();
    render();
  }

  function runCurrentSvarPrompt() {
    const item = svarQueue[svarIdx];
    if (!item) {
      stopAll();
      svarFinished = true;
      screen = "report";
      render();
      return;
    }

    if (item.mode === "read") {
      svarPhase = "record";
      playBeep(880, 180);
      render();
      startLiveCapture(item.id, item.speakSeconds, () => {
        svarPhase = "done";
        svarIdx += 1;
        if (svarIdx >= svarQueue.length) {
          stopAll();
          svarFinished = true;
          screen = "report";
        } else {
          svarPhase = "ready";
        }
        render();
      });
    } else if (item.mode === "repeat" || item.mode === "jumbled" || item.mode === "story") {
      svarPlayedOnce.add(item.id);
      svarPhase = "playing";
      render();
      const spokenText = item.mode === "jumbled"
        ? `${item.chunks[0]} ... ${item.chunks[1]} ... ${item.chunks[2]}`
        : (item.story || item.text);
      speakOnce(spokenText, item.mode === "story" ? 0.94 : 0.92, () => {
        if (screen !== "svar") return;
        svarPhase = "record";
        playBeep(880, 200);
        render();
        startLiveCapture(item.id, item.speakSeconds, () => {
          svarIdx += 1;
          if (svarIdx >= svarQueue.length) {
            stopAll();
            svarFinished = true;
            screen = "report";
          } else {
            svarPhase = "ready";
          }
          render();
        });
      });
    } else {
      // extempore: 30s prep -> beep -> 45s auto-record
      svarPhase = "prep";
      svarSecsLeft = item.prepSeconds;
      render();
      if (stageTimer) clearInterval(stageTimer);
      stageTimer = setInterval(() => {
        if (!document.body.contains(container)) { stopAll(); return; }
        svarSecsLeft -= 1;
        const lbl = container.querySelector("#re-svar-clock");
        if (lbl) lbl.textContent = `⏳ PREP ${Math.max(0, svarSecsLeft)}s (Recording starts automatically!)`;
        if (svarSecsLeft <= 0) {
          clearInterval(stageTimer); stageTimer = null;
          svarPhase = "record";
          playBeep(880, 220);
          render();
          startLiveCapture(item.id, item.speakSeconds, () => {
            svarIdx += 1;
            if (svarIdx >= svarQueue.length) {
              stopAll();
              svarFinished = true;
              screen = "report";
            } else {
              svarPhase = "ready";
            }
            render();
          });
        }
      }, 1000);
    }
  }

  function renderHardwareCheck() {
    const prevRuns = (APP_STATE.progress.realCommRuns || []).slice(0, 3);
    container.innerHTML = `
      <div class="hero-banner stack-md" style="border-color:rgba(245,158,11,0.55);">
        <div>
          <span class="badge amber">PROCTORED REAL-EXAM SIMULATION • NO SPOILERS • AUDIO PLAYS ONCE • SECTION LOCKED</span>
          <h2 style="margin:8px 0 6px;">Real Capgemini &amp; Versant/SVAR Communication Simulator</h2>
          <p class="muted" style="margin:0; max-width:880px; font-size:0.88rem;">
            Unlike casual practice lists, this mode enforces real exam conditions used on <strong>Superset / Safe Exam Browser / Versant / SHL SVAR / Mercer Mettl</strong>: <strong>ONE question at a time</strong>, <strong>section locking (cannot go back once submitted)</strong>, <strong>play-once hidden-transcript audio</strong>, <strong>tab-switch focus warnings</strong>, <strong>30s prep → beep → auto-record 45s</strong>, and <strong>WPM + filler-word + word-match diagnostics</strong>.
          </p>
        </div>

        <div class="grid-2" style="gap:12px;">
          <button type="button" class="action-card ${examMode === "locked6" ? "active" : ""}" id="re-pick-locked6" style="text-align:left; padding:14px; ${examMode === "locked6" ? "border-color:var(--accent); background:var(--accent-soft);" : ""}">
            <span class="badge green">MODE A • CAPGEMINI 6-SECTION</span>
            <h3 style="margin:8px 0 4px;">Locked 28-Question Exam (60 Mins)</h3>
            <div class="muted" style="font-size:0.82rem;">10 Verbal → 6 SAR → 4 RC → 4 Listening (1 play, no transcript) → 2 Email Typing → 2 Spoken (30s prep → 45s auto-record). Zero back-navigation across submitted sections.</div>
          </button>
          <button type="button" class="action-card ${examMode === "svar" ? "active" : ""}" id="re-pick-svar" style="text-align:left; padding:14px; ${examMode === "svar" ? "border-color:var(--accent); background:var(--accent-soft);" : ""}">
            <span class="badge amber">MODE B • VERSANT / SVAR VOICE TEST</span>
            <h3 style="margin:8px 0 4px;">Automated Voice Exam (34 Timed Prompts)</h3>
            <div class="muted" style="font-size:0.82rem;">Read Aloud (8) → Repeat Sentence (12, plays once) → Jumbled Sentences (8, 3 chunks) → Story Retelling (3, plays once) → Open Extempore (3, 30s prep → 45s speak).</div>
          </button>
        </div>

        ${
          examMode === "locked6"
            ? `
          <div class="row-wrap" style="gap:8px;">
            <strong style="font-size:0.85rem;">Choose Mock Paper:</strong>
            ${CAPGEMINI_COMM_SETS.map((s, i) => `<button type="button" class="btn-sm ${i === selectedSetIdx ? "btn-primary" : "btn-secondary"} re-set-btn" data-si="${i}">${escapeHtml(s.label)}</button>`).join("")}
          </div>
        `
            : `<div class="callout" style="margin:0; font-size:0.85rem;"><strong>Tip:</strong> Want to drill just ONE SVAR section first? Pick a starting part inside the exam launcher below or run the full 34-prompt chain straight through.</div>`
        }

        <div class="card stack-sm" style="background:var(--bg-soft);">
          <div class="row-wrap" style="justify-content:space-between;">
            <strong>Step 1 • Mandatory Audio &amp; Microphone Check (Like SEB / Superset)</strong>
            <span class="badge ${micReady ? "green" : "amber"}" id="re-mic-badge">${micReady ? "✓ Mic Live" : "Pending / Typing Fallback Available"}</span>
          </div>
          <div class="row-wrap" style="gap:8px;">
            <button type="button" class="btn-secondary btn-sm" id="re-test-spk">🔊 Test Speaker Beep + Voice</button>
            <button type="button" class="btn-secondary btn-sm" id="re-test-mic">🎙 Test Microphone Live Level</button>
            <span class="muted" id="re-mic-msg" style="font-size:0.81rem;">${escapeHtml(micStatusMsg)}</span>
          </div>
          <div style="height:10px; background:var(--bg); border-radius:999px; overflow:hidden; border:1px solid var(--border);">
            <div id="re-mic-bar" style="height:100%; width:0%; background:linear-gradient(90deg, #10b981, #22d3ee, #f59e0b); transition:width 60ms linear;"></div>
          </div>
        </div>

        <div class="callout warn" style="margin:0; font-size:0.84rem;">
          <strong>Exam Rules You Must Accept Before Starting:</strong>
          <ul style="margin:6px 0 0; padding-left:18px;">
            <li>Use a <strong>quiet room</strong> and <strong>wired headset</strong> (fans &amp; Bluetooth drop AI voice scores).</li>
            <li>No answer keys, no hints, and no transcripts appear until you submit the entire exam.</li>
            <li>In Listening, Repeat, Jumbled, and Story tasks, audio <strong>plays ONCE only</strong> — take shorthand notes.</li>
            <li>Avoid switching browser tabs — focus losses trigger proctor warning flags.</li>
          </ul>
        </div>

        <div class="row-wrap" style="justify-content:space-between;">
          <div class="row-wrap" style="gap:8px;">
            <button type="button" class="btn-primary" id="re-launch-btn">🚀 Start ${examMode === "locked6" ? "Locked 6-Section Exam (60m)" : "Full Versant / SVAR Voice Exam (34 Prompts)"} →</button>
            ${examMode === "svar" ? `<button type="button" class="btn-secondary btn-sm" id="re-svar-jump-rep">Start at Repeat Sentences</button><button type="button" class="btn-secondary btn-sm" id="re-svar-jump-jmb">Start at Jumbled</button><button type="button" class="btn-secondary btn-sm" id="re-svar-jump-sty">Start at Story Retell</button>` : ""}
          </div>
          ${opts.onBackToPractice ? `<button type="button" class="btn-secondary btn-sm" id="re-back-practice">← Open Study / Practice Mode</button>` : ""}
        </div>

        ${prevRuns.length ? `<div class="muted" style="font-size:0.8rem;">Recent Completed Runs: ${prevRuns.map((r) => `${r.at} (${r.mcqRight}/${r.mcqTotal}, ${r.warnings} warn)`).join(" • ")}</div>` : ""}
      </div>
    `;

    container.querySelector("#re-pick-locked6")?.addEventListener("click", () => { examMode = "locked6"; render(); });
    container.querySelector("#re-pick-svar")?.addEventListener("click", () => { examMode = "svar"; render(); });
    container.querySelectorAll(".re-set-btn").forEach((b) => {
      b.addEventListener("click", () => { selectedSetIdx = Number(b.dataset.si); render(); });
    });
    container.querySelector("#re-test-spk")?.addEventListener("click", () => {
      playBeep(880, 180);
      setTimeout(() => speakOnce("Audio test complete. If you hear this clearly, your speakers are ready.", 0.96), 240);
    });
    container.querySelector("#re-test-mic")?.addEventListener("click", async () => {
      stopMicMeter();
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        micTestStream = stream;
        micReady = true;
        micStatusMsg = "Mic active! Speak 'testing one two three' and watch the bar bounce.";
        const badge = container.querySelector("#re-mic-badge");
        if (badge) { badge.className = "badge green"; badge.textContent = "✓ Mic Live"; }
        const msg = container.querySelector("#re-mic-msg");
        if (msg) msg.textContent = micStatusMsg;

        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();
        const src = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        src.connect(analyser);
        const arr = new Uint8Array(analyser.frequencyBinCount);
        const tick = () => {
          if (!document.body.contains(container) || screen !== "check") {
            stopMicMeter();
            try { ctx.close(); } catch { /* ignore */ }
            return;
          }
          analyser.getByteFrequencyData(arr);
          const avg = arr.reduce((a, b) => a + b, 0) / arr.length;
          const bar = container.querySelector("#re-mic-bar");
          if (bar) bar.style.width = `${Math.min(100, Math.round(avg * 2.2))}%`;
          micRaf = requestAnimationFrame(tick);
        };
        tick();
      } catch {
        micReady = false;
        micStatusMsg = "Mic blocked/unavailable — you can still complete the full simulation with typing fallback.";
        const msg = container.querySelector("#re-mic-msg");
        if (msg) msg.textContent = micStatusMsg;
      }
    });
    container.querySelector("#re-launch-btn")?.addEventListener("click", () => {
      if (examMode === "locked6") startLocked6Exam();
      else startSvarExam(0);
    });
    container.querySelector("#re-svar-jump-rep")?.addEventListener("click", () => startSvarExam(SVAR_READ_ALOUD.length));
    container.querySelector("#re-svar-jump-jmb")?.addEventListener("click", () => startSvarExam(SVAR_READ_ALOUD.length + SVAR_REPEAT_SENTENCES.length));
    container.querySelector("#re-svar-jump-sty")?.addEventListener("click", () => startSvarExam(SVAR_READ_ALOUD.length + SVAR_REPEAT_SENTENCES.length + SVAR_JUMBLED_BUILDS.length));
    container.querySelector("#re-back-practice")?.addEventListener("click", () => opts.onBackToPractice?.());
  }

  function renderLocked6() {
    const commSet = CAPGEMINI_COMM_SETS[selectedSetIdx];
    const secKey = secOrder[secIdx];
    const secMeta = CAPGEMINI_COMM_PATTERN.sections.find((s) => s.key === secKey);
    const items = commSet[secKey];
    const cur = items[qInSecIdx];
    const isLastInSec = qInSecIdx === items.length - 1;
    const isLastSec = secIdx === secOrder.length - 1;

    let stageHtml = "";
    if (secKey === "verbal" || secKey === "sar" || secKey === "rc" || secKey === "listening") {
      const picked = answersMcq[cur.id];
      const played = listenPlayedOnce.has(cur.id);
      stageHtml = `
        ${secKey === "rc" ? `<div class="callout" style="margin-bottom:12px; font-size:0.9rem; line-height:1.6;"><strong>PASSAGE:</strong><div style="margin-top:4px;">${escapeHtml(cur.passage)}</div></div>` : ""}
        ${
          secKey === "listening"
            ? `
          <div class="card stack-sm" style="margin-bottom:12px; background:var(--bg-soft); border-color:rgba(245,158,11,0.5);">
            <div class="row-wrap" style="justify-content:space-between;">
              <strong>🎧 Audio Clip: ${escapeHtml(cur.title)} (${escapeHtml(cur.speaker)})</strong>
              <span class="badge ${played ? "red" : "green"}">${played ? "🔒 Played 1/1 (Locked)" : "1 Play Allowed"}</span>
            </div>
            <div class="row-wrap">
              <button type="button" class="btn-primary btn-sm" id="re-play-once" ${played || listenPlaying ? "disabled" : ""}>${listenPlaying ? "🔊 Playing Audio..." : played ? "🔒 Audio Played — Transcript Hidden Until Submit" : "▶ Play Audio Once (No Replay!)"}</button>
            </div>
            <textarea id="re-rough-note" placeholder="Shorthand notes while listening (times, names, numbers, exceptions)..." style="width:100%; min-height:58px; font-size:0.84rem; padding:8px; border-radius:8px; border:1px solid var(--border); background:var(--bg); color:var(--text);">${escapeHtml(roughNotes[cur.id] || "")}</textarea>
          </div>
        `
            : ""
        }
        <pre class="code-block" style="font-family:var(--font-sans); font-size:0.98rem; white-space:pre-wrap; background:var(--bg-soft); line-height:1.58;">${escapeHtml(cur.question)}</pre>
        <div class="stack-sm" style="margin-top:10px;">
          ${cur.options
            .map((opt, oi) => {
              const sel = picked === oi;
              return `<button type="button" class="quiz-option re-mcq-pick" data-oi="${oi}" style="${sel ? "border-color:var(--accent); background:var(--accent-soft); font-weight:700;" : ""}"><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`;
            })
            .join("")}
        </div>
        <div class="muted" style="font-size:0.78rem; margin-top:8px;">Exam Mode: Right/wrong answers and explanations stay hidden until final submission.</div>
      `;
    } else if (secKey === "writing") {
      const draft = emailTexts[cur.id] || "";
      const wc = normalizeTokens(draft).length;
      stageHtml = `
        <div class="callout" style="margin-bottom:10px;"><strong>${escapeHtml(cur.title)}</strong><div style="margin-top:4px; font-size:0.9rem;">${escapeHtml(cur.prompt)}</div></div>
        <div class="row-wrap" style="justify-content:space-between; margin-bottom:6px;">
          <span class="badge ${wc >= cur.minWords && wc <= cur.maxWords ? "green" : "amber"}" id="re-email-wc">Words: ${wc} (Target: ${cur.minWords}–${cur.maxWords})</span>
          <span class="muted" style="font-size:0.78rem;">Model email hidden until exam submission</span>
        </div>
        <textarea id="re-email-input" placeholder="Subject: ...\n\nDear ...,\n\n" style="width:100%; min-height:220px; padding:12px; border-radius:10px; border:1px solid var(--border); background:var(--bg); color:var(--text); font-size:0.93rem; line-height:1.55;">${escapeHtml(draft)}</textarea>
      `;
    } else {
      // Spoken Communication (30s prep -> beep -> 45s auto-record)
      const draft = speechTranscripts[cur.id] || "";
      const wc = normalizeTokens(draft).length;
      stageHtml = `
        <div class="callout" style="margin-bottom:12px;">
          <strong>${escapeHtml(cur.title)}</strong>
          <div style="margin-top:4px; font-size:0.94rem;">"${escapeHtml(cur.prompt)}"</div>
        </div>
        <div class="row-wrap" style="justify-content:space-between; margin-bottom:10px;">
          <span class="badge ${spokenPhase === "record" ? "red" : spokenPhase === "prep" ? "amber" : "green"}" id="re-phase-clock">
            ${spokenPhase === "idle" ? "Ready: 30s Prep → Beep → 45s Auto-Record" : spokenPhase === "prep" ? `⏳ PREP ${phaseSecsLeft}s` : spokenPhase === "record" ? `🔴 RECORDING ${phaseSecsLeft}s` : "✓ Response Recorded"}
          </span>
          <span class="badge" id="re-sp-wc">Words: ${wc}</span>
        </div>
        <div class="row-wrap" style="gap:8px; margin-bottom:10px;">
          ${spokenPhase === "idle" ? `<button type="button" class="btn-primary btn-sm" id="re-start-spoken-flow">▶ Begin 30s Prep → Auto-Record 45s</button>` : ""}
          ${spokenPhase === "prep" ? `<button type="button" class="btn-primary btn-sm" id="re-skip-prep-now">Skip Prep &amp; Record Now</button>` : ""}
          ${spokenPhase === "record" ? `<button type="button" class="btn-secondary btn-sm" id="re-stop-spoken-now">■ Stop &amp; Save Response</button>` : ""}
        </div>
        <textarea id="re-live-transcript" placeholder="Live speech-to-text appears here while recording (or type response if no microphone is attached)..." style="width:100%; min-height:110px; padding:10px; border-radius:9px; border:1px solid var(--border); background:var(--bg); color:var(--text); font-size:0.89rem;">${escapeHtml(draft)}</textarea>
      `;
    }

    container.innerHTML = `
      <div class="card stack-md" style="border-color:rgba(99,102,241,0.5);">
        <div class="row-wrap" style="justify-content:space-between; border-bottom:1px solid var(--border); padding-bottom:10px;">
          <div class="row-wrap" style="gap:6px;">
            <span class="badge amber">SEC ${secIdx + 1}/6 • ${escapeHtml(secMeta.title)}</span>
            <span class="badge">Q ${qInSecIdx + 1} / ${items.length}</span>
            <span class="badge ${tabWarnings >= 2 ? "red" : tabWarnings === 1 ? "amber" : "green"}" id="re-warn-badge">⚠ Focus Warnings: ${tabWarnings}</span>
          </div>
          <div class="row-wrap" style="gap:6px;">
            <span class="badge" title="Section countdown">Sec: <strong id="re-sec-clock">${fmtClock(secSecsLeft)}</strong></span>
            <span class="badge amber" title="Global 60-min countdown">Exam: <strong id="re-global-clock">${fmtClock(globalSecsLeft)}</strong></span>
            <button type="button" class="btn-secondary btn-sm" id="re-abort-exam">Exit</button>
          </div>
        </div>

        <div class="row-wrap" style="gap:5px;">
          ${secOrder.map((k, i) => `<span class="badge ${lockedSections.has(k) ? "red" : i === secIdx ? "green" : ""}" style="font-size:0.7rem;">${lockedSections.has(k) ? "🔒 " : i === secIdx ? "👉 " : ""}${i + 1}. ${k.toUpperCase()}</span>`).join("")}
        </div>

        <div>${stageHtml}</div>

        <div class="row-wrap" style="justify-content:space-between; border-top:1px solid var(--border); padding-top:12px;">
          <div class="row-wrap" style="gap:6px;">
            <button type="button" class="btn-secondary btn-sm" id="re-prev-q" ${qInSecIdx === 0 || secKey === "spoken" ? "disabled" : ""}>← Previous in Section</button>
          </div>
          <div class="row-wrap" style="gap:8px;">
            ${!isLastInSec ? `<button type="button" class="btn-primary btn-sm" id="re-next-q">Save &amp; Next Question →</button>` : ""}
            <button type="button" class="btn-primary btn-sm" id="re-lock-sec" style="${isLastInSec ? "" : "background:var(--amber); border-color:var(--amber);"}">
              ${isLastSec ? "✓ Finish &amp; Score Full Exam" : `🔒 Lock Section ${secIdx + 1} &amp; Continue →`}
            </button>
          </div>
        </div>
      </div>
    `;

    // Bindings
    container.querySelector("#re-abort-exam")?.addEventListener("click", () => { stopAll(); screen = "check"; render(); });
    container.querySelectorAll(".re-mcq-pick").forEach((b) => {
      b.addEventListener("click", () => {
        answersMcq[cur.id] = Number(b.dataset.oi);
        render();
      });
    });
    container.querySelector("#re-play-once")?.addEventListener("click", () => {
      if (listenPlayedOnce.has(cur.id)) return;
      listenPlayedOnce.add(cur.id);
      listenPlaying = true;
      render();
      speakOnce(cur.audioScript, 0.96, () => {
        listenPlaying = false;
        if (screen === "locked6") render();
      });
    });
    container.querySelector("#re-rough-note")?.addEventListener("input", (e) => { roughNotes[cur.id] = e.target.value; });
    container.querySelector("#re-email-input")?.addEventListener("input", (e) => {
      emailTexts[cur.id] = e.target.value;
      const wc = normalizeTokens(e.target.value).length;
      const badge = container.querySelector("#re-email-wc");
      if (badge) {
        badge.className = `badge ${wc >= cur.minWords && wc <= cur.maxWords ? "green" : "amber"}`;
        badge.textContent = `Words: ${wc} (Target: ${cur.minWords}–${cur.maxWords})`;
      }
    });
    container.querySelector("#re-live-transcript")?.addEventListener("input", (e) => {
      speechTranscripts[cur.id] = e.target.value;
      const badge = container.querySelector("#re-sp-wc");
      if (badge) badge.textContent = `Words: ${normalizeTokens(e.target.value).length}`;
    });
    const beginRecordSpoken = () => {
      if (stageTimer) { clearInterval(stageTimer); stageTimer = null; }
      spokenPhase = "record";
      playBeep(880, 200);
      render();
      startLiveCapture(cur.id, 45, () => {
        spokenPhase = "done";
        render();
      });
    };
    container.querySelector("#re-start-spoken-flow")?.addEventListener("click", () => {
      spokenPhase = "prep";
      phaseSecsLeft = 30;
      render();
      if (stageTimer) clearInterval(stageTimer);
      stageTimer = setInterval(() => {
        if (!document.body.contains(container)) { stopAll(); return; }
        phaseSecsLeft -= 1;
        const lbl = container.querySelector("#re-phase-clock");
        if (lbl) lbl.textContent = `⏳ PREP ${Math.max(0, phaseSecsLeft)}s`;
        if (phaseSecsLeft <= 0) beginRecordSpoken();
      }, 1000);
    });
    container.querySelector("#re-skip-prep-now")?.addEventListener("click", beginRecordSpoken);
    container.querySelector("#re-stop-spoken-now")?.addEventListener("click", () => {
      if (stageTimer) { clearInterval(stageTimer); stageTimer = null; }
      speechDurations[cur.id] = Math.max(1, Math.round((Date.now() - activeRecStartMs) / 1000));
      stopRecordingAndSpeech();
      playBeep(440, 180);
      spokenPhase = "done";
      render();
    });
    container.querySelector("#re-prev-q")?.addEventListener("click", () => {
      if (qInSecIdx > 0) { qInSecIdx -= 1; render(); }
    });
    container.querySelector("#re-next-q")?.addEventListener("click", () => {
      if (qInSecIdx + 1 < items.length) {
        qInSecIdx += 1;
        spokenPhase = "idle";
        render();
      }
    });
    container.querySelector("#re-lock-sec")?.addEventListener("click", () => {
      if (isLastSec) finishLocked6Exam();
      else advanceLockedSection();
    });
  }

  function renderSvar() {
    const item = svarQueue[svarIdx];
    const draft = speechTranscripts[item.id] || "";
    let bodyHtml = "";
    if (item.mode === "read") {
      bodyHtml = `
        <div class="callout" style="font-size:1.12rem; line-height:1.65; border-left:4px solid var(--accent);">
          "${escapeHtml(item.text)}"
        </div>
        <div class="muted" style="font-size:0.82rem;">Instructions: Click Start below, wait for the beep, and read aloud smoothly at 110–140 WPM pausing naturally at commas.</div>
      `;
    } else if (item.mode === "repeat") {
      bodyHtml = `
        <div class="callout warn" style="font-size:0.9rem;">
          <strong>Listen-Once Verbatim Repeat:</strong> Audio plays ONCE when you click Start, then a beep starts the ${item.speakSeconds}s recording immediately. <strong>Never stop to self-correct</strong> — keep moving!
          ${svarPhase === "playing" ? `<div style="margin-top:6px; font-weight:700;">🔊 Listening... Focus on phrasing chunks!</div>` : ""}
        </div>
      `;
    } else if (item.mode === "jumbled") {
      bodyHtml = `
        <div class="callout warn" style="font-size:0.9rem;">
          <strong>Jumbled Sentence Build:</strong> Listen to 3 scrambled chunks spoken ONCE (also flashed briefly as chunks), arrange them mentally, and speak the grammatically right sentence aloud within ${item.speakSeconds}s!
          ${svarPhase === "playing" ? `<div style="margin-top:8px; font-size:1rem; font-weight:700;">${escapeHtml(item.chunks[0])} &nbsp;/&nbsp; ${escapeHtml(item.chunks[1])} &nbsp;/&nbsp; ${escapeHtml(item.chunks[2])}</div>` : ""}
        </div>
      `;
    } else if (item.mode === "story") {
      bodyHtml = `
        <div class="callout warn" style="font-size:0.9rem;">
          <strong>${escapeHtml(item.title)}:</strong> Audio story plays ONCE (~22s). Immediately after the beep, retell <strong>Beginning → Event → Fix → Outcome</strong> continuously for ${item.speakSeconds}s without stopping early!
          ${svarPhase === "playing" ? `<div style="margin-top:6px; font-weight:700;">🔊 Story playing... Jot 4 keywords on rough paper!</div>` : ""}
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="callout" style="font-size:1rem;">
          <strong>Open Extempore Prompt:</strong>
          <div style="margin-top:6px;">"${escapeHtml(item.prompt)}"</div>
          <div class="muted" style="font-size:0.8rem; margin-top:6px;">Structure: ${escapeHtml(item.sampleOutline)}</div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="card stack-md" style="border-color:rgba(245,158,11,0.5);">
        <div class="row-wrap" style="justify-content:space-between; border-bottom:1px solid var(--border); padding-bottom:10px;">
          <div class="row-wrap" style="gap:6px;">
            <span class="badge amber">${escapeHtml(item.partName)}</span>
            <span class="badge">Prompt ${item.idxInPart}/${item.totalInPart} (Overall ${svarIdx + 1}/${svarQueue.length})</span>
            <span class="badge ${tabWarnings >= 2 ? "red" : tabWarnings === 1 ? "amber" : "green"}" id="re-warn-badge">⚠ Focus Warnings: ${tabWarnings}</span>
          </div>
          <div class="row-wrap" style="gap:6px;">
            <button type="button" class="btn-secondary btn-sm" id="re-svar-finish-early">Score Completed Items</button>
            <button type="button" class="btn-secondary btn-sm" id="re-svar-exit">Exit</button>
          </div>
        </div>

        ${bodyHtml}

        <div class="row-wrap" style="justify-content:space-between;">
          <span class="badge ${svarPhase === "record" ? "red" : svarPhase === "playing" || svarPhase === "prep" ? "amber" : "green"}" id="re-svar-clock">
            ${svarPhase === "ready" ? `Ready (${item.speakSeconds}s response)` : svarPhase === "playing" ? "🔊 Playing Once..." : svarPhase === "prep" ? `⏳ PREP ${svarSecsLeft}s` : `🔴 RECORDING ${svarSecsLeft}s`}
          </span>
          <div class="row-wrap" style="gap:8px;">
            ${svarPhase === "ready" ? `<button type="button" class="btn-primary btn-sm" id="re-svar-go">▶ Start Prompt</button>` : ""}
            ${svarPhase === "record" ? `<button type="button" class="btn-primary btn-sm" id="re-svar-stop-next">■ Done — Next Prompt →</button>` : ""}
            <button type="button" class="btn-secondary btn-sm" id="re-svar-skip">Skip →</button>
          </div>
        </div>

        <textarea id="re-live-transcript" placeholder="Live speech transcript captures here (or type what you spoke for instant Word-Match / WPM / Filler analysis)..." style="width:100%; min-height:92px; padding:10px; border-radius:9px; border:1px solid var(--border); background:var(--bg); color:var(--text); font-size:0.89rem;">${escapeHtml(draft)}</textarea>
      </div>
    `;

    container.querySelector("#re-svar-exit")?.addEventListener("click", () => { stopAll(); screen = "check"; render(); });
    container.querySelector("#re-svar-finish-early")?.addEventListener("click", () => { stopAll(); svarFinished = true; screen = "report"; render(); });
    container.querySelector("#re-svar-go")?.addEventListener("click", runCurrentSvarPrompt);
    container.querySelector("#re-live-transcript")?.addEventListener("input", (e) => { speechTranscripts[item.id] = e.target.value; });
    container.querySelector("#re-svar-stop-next")?.addEventListener("click", () => {
      if (stageTimer) { clearInterval(stageTimer); stageTimer = null; }
      speechDurations[item.id] = Math.max(1, Math.round((Date.now() - activeRecStartMs) / 1000));
      stopRecordingAndSpeech();
      playBeep(440, 160);
      svarIdx += 1;
      if (svarIdx >= svarQueue.length) { stopAll(); svarFinished = true; screen = "report"; }
      else svarPhase = "ready";
      render();
    });
    container.querySelector("#re-svar-skip")?.addEventListener("click", () => {
      if (stageTimer) { clearInterval(stageTimer); stageTimer = null; }
      stopRecordingAndSpeech();
      svarIdx += 1;
      if (svarIdx >= svarQueue.length) { stopAll(); svarFinished = true; screen = "report"; }
      else svarPhase = "ready";
      render();
    });
  }

  function renderReport() {
    if (svarFinished || examMode === "svar") {
      const attempted = svarQueue.filter((it) => (speechTranscripts[it.id] || "").trim() || recordedBlobs[it.id]);
      const analyzed = attempted.map((it) => ({
        it,
        stats: analyzeSpeechMetrics(
          speechTranscripts[it.id] || "",
          it.answer || (it.mode === "read" || it.mode === "repeat" ? it.text : ""),
          speechDurations[it.id] || it.speakSeconds,
          it.keyConcepts || []
        ),
      }));
      const avgWpm = analyzed.length ? Math.round(analyzed.reduce((a, b) => a + b.stats.wpm, 0) / analyzed.length) : 0;
      const totFillers = analyzed.reduce((a, b) => a + b.stats.totalFillers, 0);
      const matchList = analyzed.filter((x) => x.stats.wordMatchPct !== null);
      const avgMatch = matchList.length ? Math.round(matchList.reduce((a, b) => a + b.stats.wordMatchPct, 0) / matchList.length) : null;

      container.innerHTML = `
        <div class="card stack-md" style="border-color:rgba(16,185,129,0.5);">
          <div class="row-wrap" style="justify-content:space-between;">
            <div>
              <span class="badge ${avgMatch !== null && avgMatch >= 75 && totFillers <= 3 ? "green" : "amber"}">VERSANT / SVAR VOICE DIAGNOSTIC REPORT</span>
              <h2 style="margin:8px 0 4px;">Automated Spoken Test Complete</h2>
              <p class="muted" style="margin:0;">Target band: <strong>110–140 WPM</strong> · <strong>&lt;= 2 fillers/min</strong> · <strong>80%+ word/concept match</strong></p>
            </div>
            <div class="row-wrap">
              <button type="button" class="btn-primary btn-sm" id="re-rep-retry">↺ Run Another Voice Exam</button>
              <button type="button" class="btn-secondary btn-sm" id="re-rep-locked6">Try 6-Section Locked Exam →</button>
            </div>
          </div>

          <div class="kpi-grid">
            <div class="kpi-card"><div class="kpi-label">Prompts Captured</div><div class="kpi-val">${attempted.length} / ${svarQueue.length}</div></div>
            <div class="kpi-card"><div class="kpi-label">Avg Pace (WPM)</div><div class="kpi-val">${avgWpm || "—"}</div></div>
            <div class="kpi-card"><div class="kpi-label">Word Match Avg</div><div class="kpi-val">${avgMatch !== null ? `${avgMatch}%` : "—"}</div></div>
            <div class="kpi-card"><div class="kpi-label">Fillers Flagged</div><div class="kpi-val" style="color:${totFillers > 3 ? "var(--rose)" : "var(--green)"};">${totFillers}</div></div>
            <div class="kpi-card"><div class="kpi-label">Focus Warnings</div><div class="kpi-val">${tabWarnings}</div></div>
          </div>

          <div class="stack-sm">
            ${analyzed.length
              ? analyzed.map(({ it, stats }) => `
                <div style="border:1px solid var(--border); border-radius:10px; padding:12px; background:var(--bg-soft);">
                  <div class="row-wrap" style="justify-content:space-between;">
                    <strong>${escapeHtml(it.partName)} #${it.idxInPart}</strong>
                    <div class="row-wrap" style="gap:5px;">
                      <span class="badge">${stats.wpm} WPM</span>
                      ${stats.wordMatchPct !== null ? `<span class="badge ${stats.wordMatchPct >= 75 ? "green" : "amber"}">Match ${stats.wordMatchPct}%</span>` : ""}
                      ${stats.conceptCoveragePct !== null ? `<span class="badge ${stats.conceptCoveragePct >= 50 ? "green" : "amber"}">Key Facts ${stats.conceptCoveragePct}%</span>` : ""}
                      ${stats.totalFillers ? `<span class="badge red">${stats.totalFillers} filler(s)</span>` : `<span class="badge green">0 fillers</span>`}
                    </div>
                  </div>
                  <div class="muted" style="font-size:0.81rem; margin-top:4px;"><strong>Expected:</strong> ${escapeHtml(it.answer || it.text || it.story || it.prompt)}</div>
                  <div style="font-size:0.84rem; margin-top:4px;"><strong>You said:</strong> ${escapeHtml(speechTranscripts[it.id] || "(no transcript — listen to recording below)")}</div>
                  ${recordedBlobs[it.id] ? `<audio controls src="${recordedBlobs[it.id]}" style="margin-top:6px; height:32px; max-width:100%;"></audio>` : ""}
                </div>
              `).join("")
              : `<div class="callout warn">No speech transcripts or recordings were captured. Check mic permissions or type what you spoke during prompts to score match % &amp; filler words.</div>`
            }
          </div>
        </div>
      `;
      container.querySelector("#re-rep-retry")?.addEventListener("click", () => startSvarExam(0));
      container.querySelector("#re-rep-locked6")?.addEventListener("click", () => { examMode = "locked6"; screen = "check"; render(); });
      return;
    }

    // Mode A (Locked 6-Section Exam) Post-Exam Full Diagnostic Report
    const commSet = CAPGEMINI_COMM_SETS[selectedSetIdx];
    const sections = [
      { key: "verbal", label: "1. Verbal / Grammar", list: commSet.verbal },
      { key: "sar", label: "2. Situational Awareness", list: commSet.sar },
      { key: "rc", label: "3. Reading Comprehension", list: commSet.rc },
      { key: "listening", label: "4. Listening (Hidden Scripts Now Revealed)", list: commSet.listening },
    ];
    const allMcqs = sections.flatMap((s) => s.list);
    const totalRight = allMcqs.filter((q) => answersMcq[q.id] === q.answerIndex).length;
    const pct = Math.round((totalRight / allMcqs.length) * 100);
    const emailScores = commSet.writing.map((w) => ({ w, ev: scoreBusinessEmailStrict(emailTexts[w.id] || "", w) }));
    const spokenScores = commSet.spoken.map((sp) => ({ sp, stats: analyzeSpeechMetrics(speechTranscripts[sp.id] || "", "", speechDurations[sp.id] || 45) }));
    const verdict = pct >= 75 && emailScores.every((e) => e.ev.pct >= 65) && tabWarnings <= 1 ? "LIKELY PASS BAND" : pct >= 55 ? "BORDERLINE — RETEST WEAK SECTIONS" : "NEEDS RE-RUN UNDER LOCKED MODE";

    container.innerHTML = `
      <div class="card stack-md" style="border-color:rgba(16,185,129,0.5);">
        <div class="row-wrap" style="justify-content:space-between;">
          <div>
            <span class="badge ${verdict.includes("LIKELY") ? "green" : "amber"}">${verdict}</span>
            <h2 style="margin:8px 0 4px;">Locked Exam Report • ${escapeHtml(commSet.label)}</h2>
            <p class="muted" style="margin:0;">Finished ${escapeHtml(lockedFinishedAt || "now")} • All hidden scripts, model emails, spoken samples &amp; per-option autopsies unlocked below.</p>
          </div>
          <div class="row-wrap">
            <button type="button" class="btn-primary btn-sm" id="re-r6-again">↺ Retake Locked Exam</button>
            <button type="button" class="btn-secondary btn-sm" id="re-r6-svar">Try Versant / SVAR Voice Test →</button>
          </div>
        </div>

        <div class="kpi-grid">
          <div class="kpi-card"><div class="kpi-label">MCQ Score (24)</div><div class="kpi-val">${totalRight}/24 (${pct}%)</div></div>
          <div class="kpi-card"><div class="kpi-label">Email Avg Rubric</div><div class="kpi-val">${Math.round(emailScores.reduce((a, b) => a + b.ev.pct, 0) / emailScores.length)}%</div></div>
          <div class="kpi-card"><div class="kpi-label">Spoken Avg WPM</div><div class="kpi-val">${Math.round(spokenScores.reduce((a, b) => a + b.stats.wpm, 0) / spokenScores.length)}</div></div>
          <div class="kpi-card"><div class="kpi-label">Fillers Flagged</div><div class="kpi-val">${spokenScores.reduce((a, b) => a + b.stats.totalFillers, 0)}</div></div>
          <div class="kpi-card"><div class="kpi-label">Focus Warnings</div><div class="kpi-val">${tabWarnings}</div></div>
        </div>

        <table class="data-table">
          <thead><tr><th>Section</th><th>Score</th><th>Accuracy</th></tr></thead>
          <tbody>
            ${sections.map((s) => {
              const r = s.list.filter((q) => answersMcq[q.id] === q.answerIndex).length;
              return `<tr><td><strong>${escapeHtml(s.label)}</strong></td><td>${r} / ${s.list.length}</td><td>${Math.round((r / s.list.length) * 100)}%</td></tr>`;
            }).join("")}
          </tbody>
        </table>

        <div class="row-wrap" style="gap:6px;">
          <button type="button" class="btn-sm ${reportFilter === "all" ? "btn-primary" : "btn-secondary"} re-rf" data-rf="all">All 24 MCQs</button>
          <button type="button" class="btn-sm ${reportFilter === "wrong" ? "btn-primary" : "btn-secondary"} re-rf" data-rf="wrong">Wrong / Unanswered Only</button>
        </div>

        <div class="stack-sm">
          ${allMcqs
            .filter((q) => reportFilter === "all" || answersMcq[q.id] !== q.answerIndex)
            .map((q) => {
              const ch = answersMcq[q.id];
              const ok = ch === q.answerIndex;
              return `
              <div style="border:1px solid ${ok ? "rgba(16,185,129,0.45)" : "rgba(244,63,94,0.45)"}; border-radius:10px; padding:12px;">
                <div class="row-wrap" style="justify-content:space-between;">
                  <span class="badge ${ok ? "green" : "red"}">${ok ? "✓ Correct" : "✗ Missed"} • ${escapeHtml(q.topic || q.title || "Question")}</span>
                </div>
                ${q.audioScript ? `<div class="muted" style="font-size:0.81rem; margin-top:6px;"><strong>Hidden Listening Script:</strong> "${escapeHtml(q.audioScript)}"</div>` : ""}
                <div style="margin-top:6px; font-size:0.89rem; font-weight:600;">${escapeHtml(q.question)}</div>
                <div class="re-autopsy-item" data-qid="${q.id}" style="margin-top:8px;">${renderOptionAutopsy(q, ch, { source: commSet.label })}</div>
              </div>
            `;
            }).join("")}
        </div>

        <div class="stack-sm">
          <h3>Business Email Review (Section 5)</h3>
          ${emailScores.map(({ w, ev }) => `
            <div class="callout" style="margin:0;">
              <strong>${escapeHtml(w.title)} — Rubric ${ev.pct}% (${ev.wc} words)</strong>
              <div class="row-wrap" style="margin:6px 0; gap:5px;">
                ${ev.elements.map((el) => `<span class="badge ${el.ok ? "green" : "red"}" style="font-size:0.72rem;">${el.ok ? "✓" : "✗"} ${escapeHtml(el.label)}</span>`).join("")}
                ${ev.slangHits.length ? `<span class="badge red">SMS slang: ${escapeHtml(ev.slangHits.join(", "))}</span>` : ""}
              </div>
              <details><summary style="cursor:pointer; font-weight:700;">View High-Scoring Model Email</summary><pre style="white-space:pre-wrap; font-family:inherit; font-size:0.84rem; margin-top:6px;">${escapeHtml(w.modelEmail)}</pre></details>
            </div>
          `).join("")}
        </div>

        <div class="stack-sm">
          <h3>Spoken Communication Analytics (Section 6)</h3>
          ${spokenScores.map(({ sp, stats }) => `
            <div class="callout" style="margin:0;">
              <strong>${escapeHtml(sp.title)} — ${stats.wordCount} words • ${stats.wpm} WPM • ${stats.totalFillers} filler(s)</strong>
              <div class="muted" style="font-size:0.8rem;">${escapeHtml(stats.paceLabel)}${stats.fillerHits.length ? ` | Fillers: ${stats.fillerHits.map((f) => `${f.term} (×${f.count})`).join(", ")}` : ""}</div>
              ${recordedBlobs[sp.id] ? `<audio controls src="${recordedBlobs[sp.id]}" style="margin-top:6px; height:32px; max-width:100%;"></audio>` : ""}
              <details style="margin-top:6px;"><summary style="cursor:pointer; font-weight:700;">View Model Spoken Script</summary><p style="font-size:0.84rem; margin:6px 0 0;">"${escapeHtml(sp.modelScript)}"</p></details>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    container.querySelector("#re-r6-again")?.addEventListener("click", () => { examMode = "locked6"; screen = "check"; render(); });
    container.querySelector("#re-r6-svar")?.addEventListener("click", () => { examMode = "svar"; screen = "check"; render(); });
    container.querySelectorAll(".re-rf").forEach((b) => {
      b.addEventListener("click", () => { reportFilter = b.dataset.rf; render(); });
    });
    allMcqs.forEach((q) => {
      const box = container.querySelector(`.re-autopsy-item[data-qid="${q.id}"]`);
      if (box) bindOptionAutopsyHandlers(box, q, { chosenIndex: answersMcq[q.id], source: commSet.label });
    });
  }

  function render() {
    if (screen === "check") renderHardwareCheck();
    else if (screen === "locked6") renderLocked6();
    else if (screen === "svar") renderSvar();
    else renderReport();
  }

  render();
}
