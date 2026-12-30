import { escapeHtml, showToast, switchTab } from "./app.js?v=1798644736";
import {
  clearAllGeminiKeys,
  getBackupGeminiKey,
  getGeminiKeyConfig,
  getSessionGeminiKey,
  sanitizeApiKey,
  setGeminiKeyConfig,
  testGeminiKeyLive,
} from "./runtime_client.js?v=1798644736";

const AI_FEATURES = [
  {
    tab: "mocks",
    title: "Custom Mock Test Generator",
    desc: "Generate fresh GATE, Prodesk, Capgemini, TCS & AI/ML papers anytime.",
    badge: "PYQs & Mocks",
  },
  {
    tab: "aptitude",
    title: "Guided 4-Step Subject Lessons",
    desc: "Prereq check → Big Picture → Worked/Faded Example → Quick Check built into each subject.",
    badge: "Quant & Core Subjects",
  },
  {
    tab: "daily",
    title: "Option Autopsy & Active Review",
    desc: "Custom 4-option breakdowns & automatic missed-question spacing inside Daily Practice.",
    badge: "Daily Practice & Review",
  },
  {
    tab: "aiatlas",
    title: "AI Concepts Atlas Generator",
    desc: "Add new RAG, Agentic AI, or LLM system concepts with workflow & knobs.",
    badge: "AI Atlas",
  },
  {
    tab: "autosync",
    title: "Daily Auto-Sync & Tech Radar",
    desc: "Combine live web links with fresh AI-generated concepts & mock drills.",
    badge: "Auto-Sync",
  },
];

export function renderApiKeysModule(root) {
  let showPrimary = false;
  let showBackup = false;
  let testing = false;
  let testResult = getGeminiKeyConfig().lastTest || null;

  function render() {
    const cfg = getGeminiKeyConfig();
    const isVerified = Boolean(testResult?.ok && cfg.hasPrimary);
    const hasUnverified = cfg.hasPrimary && !testResult?.ok;
    const statusBadgeClass = isVerified ? "green" : hasUnverified ? "amber" : "";
    const statusText = isVerified
      ? `LIVE VERIFIED • ${escapeHtml(testResult.model || cfg.model)}`
      : hasUnverified
        ? "SAVED — CLICK TEST CONNECTION"
        : "NOT CONNECTED YET";

    const modelOptions = [
      { id: "auto", label: "Auto — Recommended (tries Gemini 2.5 Flash → Flash-Lite → 2.0 Flash)" },
      ...["gemini-2.5-flash", "gemini-2.5-flash-lite", "gemini-2.0-flash", "gemini-3.5-flash-lite"]
        .filter((m) => !(cfg.discoveredModels || []).includes(m))
        .map((m) => ({ id: m, label: m })),
      ...(cfg.discoveredModels || []).map((m) => ({ id: m, label: `${m} (Available on your key)` })),
    ];

    const ghCmd = "gh secret set GEMINI_API_KEY -R Sa12sh/zerotooffer-prep";

    root.innerHTML = `
      <div class="hero-banner" style="margin-bottom:18px;">
        <div class="row-wrap" style="justify-content:space-between; align-items:flex-start;">
          <div>
            <span class="badge ${statusBadgeClass}" id="ak-status-badge">${statusText}</span>
            <h2 style="margin-top:8px;">🔑 API Keys &amp; AI Setup (Single Control Center)</h2>
            <p class="muted" style="margin:0; max-width:820px;">
              Paste your Gemini API key <strong>once right here</strong> — no more hunting across tabs. Every AI generator, Option Autopsy, Learn Studio lesson, and mock creator across ZeroToOffer automatically uses this saved key.
            </p>
          </div>
          <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" class="btn-primary" style="text-decoration:none;">
            Get Free Key on Google AI Studio ↗
          </a>
        </div>
        <div class="callout good" style="margin-top:14px; margin-bottom:0; font-size:0.86rem;">
          <strong>100% Private Browser Storage:</strong> Keys typed here stay strictly inside your browser (never uploaded to GitHub or committed to code). Even better, we fixed the previous <code>Api-Revision</code> CORS preflight bug that blocked valid keys from running directly on GitHub Pages!
        </div>
      </div>

      <div class="grid-3" style="margin-bottom:18px;">
        <div class="card">
          <span class="badge">STEP 1</span>
          <h4 style="margin:8px 0 4px;">Open Google AI Studio</h4>
          <p class="muted" style="margin:0; font-size:0.84rem;">Sign in with Google at <code>aistudio.google.com/app/apikey</code>, click <strong>Create API Key</strong>, and copy the key (starts with <code>AIza...</code>).</p>
        </div>
        <div class="card">
          <span class="badge">STEP 2</span>
          <h4 style="margin:8px 0 4px;">Paste, Save &amp; Test Live</h4>
          <p class="muted" style="margin:0; font-size:0.84rem;">Paste it in Card #1 below. Extra spaces, quotes, or <code>GEMINI_API_KEY=</code> prefixes are cleaned automatically, then verified live against Google.</p>
        </div>
        <div class="card">
          <span class="badge green">STEP 3</span>
          <h4 style="margin:8px 0 4px;">Use AI Across Every Tab</h4>
          <p class="muted" style="margin:0; font-size:0.84rem;">Once verified green, all 5 AI generators across ZeroToOffer unlock immediately—and persist across refreshes if you pick <strong>Remember on this browser</strong>.</p>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:18px; align-items:start;">
        <div class="card stack-md">
          <div class="row-wrap" style="justify-content:space-between;">
            <div>
              <span class="badge ${cfg.hasPrimary ? "green" : "amber"}">${cfg.hasPrimary ? `CONFIGURED (${escapeHtml(cfg.maskedPrimary)})` : "REQUIRED FOR LIVE AI"}</span>
              <h3 style="margin:6px 0 2px;">1. Primary Gemini API Key</h3>
              <p class="muted" style="margin:0; font-size:0.82rem;">Currently stored in: <strong>${escapeHtml(cfg.storageLocation)}</strong></p>
            </div>
          </div>

          <label style="font-size:0.86rem; font-weight:600;">
            Paste Gemini API Key (starts with <code>AIza...</code>)
            <div class="row-wrap" style="margin-top:6px; gap:8px; flex-wrap:nowrap;">
              <input
                type="${showPrimary ? "text" : "password"}"
                id="ak-primary-in"
                autocomplete="off"
                spellcheck="false"
                placeholder="${cfg.hasPrimary ? `Saved: ${escapeHtml(cfg.maskedPrimary)} (paste new key to replace)` : "Paste your AIza... key here"}"
                style="flex:1; font-family:var(--font-mono); font-size:0.86rem;"
              />
              <button type="button" class="btn-secondary btn-sm" id="ak-toggle-primary-vis">${showPrimary ? "🙈 Hide" : "👁 Show"}</button>
            </div>
          </label>

          <label style="font-size:0.86rem; font-weight:600;">
            Preferred Model
            <select id="ak-model-sel" style="margin-top:6px;">
              ${modelOptions
                .map(
                  (m) =>
                    `<option value="${escapeHtml(m.id)}" ${cfg.model === m.id ? "selected" : ""}>${escapeHtml(m.label)}</option>`
                )
                .join("")}
            </select>
          </label>

          <div style="border:1px solid var(--border); border-radius:10px; padding:12px; background:var(--bg);">
            <strong style="display:block; font-size:0.84rem; margin-bottom:8px;">Where should this browser keep your key?</strong>
            <label style="display:flex; align-items:flex-start; gap:8px; font-size:0.84rem; margin-bottom:6px; cursor:pointer;">
              <input type="radio" name="ak-store-mode" value="local" ${cfg.remember ? "checked" : ""} style="width:auto; margin-top:3px;" />
              <span><strong>Remember on this browser (localStorage)</strong> — Recommended on your personal laptop/phone so closing the tab does not wipe your key.</span>
            </label>
            <label style="display:flex; align-items:flex-start; gap:8px; font-size:0.84rem; cursor:pointer;">
              <input type="radio" name="ak-store-mode" value="session" ${!cfg.remember ? "checked" : ""} style="width:auto; margin-top:3px;" />
              <span><strong>This tab only (sessionStorage)</strong> — Safer on shared/college lab PCs; cleared automatically when tab closes.</span>
            </label>
          </div>

          <div class="row-wrap">
            <button type="button" class="btn-primary" id="ak-save-test-btn" ${testing ? "disabled" : ""}>
              ${testing ? "⏳ Testing Live Connection..." : "💾 Save & Test Connection"}
            </button>
            <button type="button" class="btn-secondary btn-sm" id="ak-retest-btn" ${testing || !cfg.hasPrimary ? "disabled" : ""}>
              🧪 Re-Test Saved Key
            </button>
            <button type="button" class="btn-secondary btn-sm" id="ak-clear-primary-btn">🗑 Clear Primary Key</button>
          </div>

          <div id="ak-diag-box">
            ${renderDiagnosticHtml(testResult)}
          </div>
        </div>

        <div class="stack-md">
          <div class="card stack-sm">
            <div class="row-wrap" style="justify-content:space-between;">
              <div>
                <span class="badge">OPTIONAL FAILOVER</span>
                <h3 style="margin:6px 0 2px;">2. Backup Gemini API Key</h3>
              </div>
              ${cfg.hasBackup ? `<span class="badge green">${escapeHtml(cfg.maskedBackup)}</span>` : ""}
            </div>
            <p class="muted" style="margin:0; font-size:0.83rem;">
              If your primary key hits Google's free-tier rate limit (<code>HTTP 429</code>), ZeroToOffer automatically switches to this backup key so your mock generation keeps running smoothly.
            </p>
            <div class="row-wrap" style="gap:8px; flex-wrap:nowrap;">
              <input
                type="${showBackup ? "text" : "password"}"
                id="ak-backup-in"
                autocomplete="off"
                spellcheck="false"
                placeholder="${cfg.hasBackup ? `Saved: ${escapeHtml(cfg.maskedBackup)}` : "Optional second AIza... key"}"
                style="flex:1; font-family:var(--font-mono); font-size:0.85rem;"
              />
              <button type="button" class="btn-secondary btn-sm" id="ak-toggle-backup-vis">${showBackup ? "🙈" : "👁"}</button>
            </div>
            <div class="row-wrap">
              <button type="button" class="btn-secondary btn-sm" id="ak-save-backup-btn">Save Backup Key</button>
              <button type="button" class="btn-secondary btn-sm" id="ak-clear-backup-btn">Clear Backup</button>
            </div>
          </div>

          <div class="card stack-sm">
            <span class="badge amber">OPTIONAL • GITHUB ACTIONS DAILY CLOUD SYNC</span>
            <h3 style="margin:4px 0 0;">3. Cloud Cron Secret (Server-Side Only)</h3>
            <p class="muted" style="margin:0; font-size:0.83rem;">
              GitHub Actions secrets are <strong>write-only and encrypted</strong>, so nobody (including me) can read back a previously saved secret. To set or rotate the daily 9:00 AM IST cloud sync key from PowerShell, run:
            </p>
            <pre class="code-block" style="font-size:0.8rem; margin:0;">${escapeHtml(ghCmd)}</pre>
            <div class="row-wrap">
              <button type="button" class="btn-secondary btn-sm" id="ak-copy-gh-btn">📋 Copy Command</button>
              <button type="button" class="btn-secondary btn-sm" id="ak-clear-all-btn">Reset All Stored Browser Keys</button>
            </div>
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom:18px;">
        <h3 style="margin:0 0 10px;">Features Powered By Your Saved Key</h3>
        <div class="grid-3" style="gap:10px;">
          ${AI_FEATURES.map(
            (f) => `
            <div style="border:1px solid var(--border); border-radius:10px; padding:12px; background:var(--bg); display:flex; flex-direction:column; justify-content:space-between; gap:8px;">
              <div>
                <div class="row-wrap" style="justify-content:space-between; margin-bottom:4px;">
                  <span class="badge ${isVerified ? "green" : ""}">${isVerified ? "● Ready" : "○ Needs Key"}</span>
                  <span class="muted" style="font-size:0.75rem;">${escapeHtml(f.badge)}</span>
                </div>
                <strong style="display:block; font-size:0.9rem;">${escapeHtml(f.title)}</strong>
                <div class="muted" style="font-size:0.8rem; margin-top:3px;">${escapeHtml(f.desc)}</div>
              </div>
              <button type="button" class="btn-secondary btn-sm ak-jump-btn" data-tab="${escapeHtml(f.tab)}">Open ${escapeHtml(f.badge)} →</button>
            </div>
          `
          ).join("")}
        </div>
      </div>

      <div class="card stack-sm">
        <h3 style="margin:0;">Quick Troubleshooting (Why Did My Key Fail Before?)</h3>
        <details open>
          <summary style="cursor:pointer; font-weight:700; font-size:0.88rem;">1. Valid key worked in Python/AI Studio, failed on this website</summary>
          <p class="muted" style="margin:6px 0 0; font-size:0.84rem;">
            Previously, the browser client sent a custom <code>Api-Revision</code> HTTP header that Google's CORS preflight server rejects with <code>HTTP 403</code> from <code>https://sa12sh.github.io</code>. That header has been removed and calls now route through Google's CORS-friendly <code>v1beta/models/:generateContent</code> endpoint with automatic model fallback!
          </p>
        </details>
        <details>
          <summary style="cursor:pointer; font-weight:700; font-size:0.88rem;">2. HTTP 403 — Key restricted by HTTP referrer</summary>
          <p class="muted" style="margin:6px 0 0; font-size:0.84rem;">
            If you restricted your key in Google Cloud Console, allow <code>https://sa12sh.github.io/*</code> (and <code>http://localhost:*/*</code> if testing locally), or create a fresh unrestricted key for quick testing in Google AI Studio.
          </p>
        </details>
        <details>
          <summary style="cursor:pointer; font-weight:700; font-size:0.88rem;">3. HTTP 400 — API_KEY_INVALID / key disappeared</summary>
          <p class="muted" style="margin:6px 0 0; font-size:0.84rem;">
            Old keys can be revoked or rotated, and earlier versions used <code>sessionStorage</code> (which wiped every time you closed a tab). Select <strong>Remember on this browser (localStorage)</strong> above and paste a fresh key from Google AI Studio.
          </p>
        </details>
        <details>
          <summary style="cursor:pointer; font-weight:700; font-size:0.88rem;">4. Can you recover or show my old saved key?</summary>
          <p class="muted" style="margin:6px 0 0; font-size:0.84rem;">
            No — neither this chat nor GitHub Secrets allow reading back a saved secret API key. Always view or regenerate your personal key directly inside <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer">Google AI Studio</a>.
          </p>
        </details>
      </div>
    `;

    root.querySelector("#ak-toggle-primary-vis")?.addEventListener("click", () => {
      showPrimary = !showPrimary;
      const inp = root.querySelector("#ak-primary-in");
      if (inp) inp.type = showPrimary ? "text" : "password";
      const btn = root.querySelector("#ak-toggle-primary-vis");
      if (btn) btn.textContent = showPrimary ? "🙈 Hide" : "👁 Show";
    });
    root.querySelector("#ak-toggle-backup-vis")?.addEventListener("click", () => {
      showBackup = !showBackup;
      const inp = root.querySelector("#ak-backup-in");
      if (inp) inp.type = showBackup ? "text" : "password";
      const btn = root.querySelector("#ak-toggle-backup-vis");
      if (btn) btn.textContent = showBackup ? "🙈" : "👁";
    });

    root.querySelectorAll('input[name="ak-store-mode"]').forEach((r) => {
      r.addEventListener("change", () => {
        const useLocal = r.value === "local";
        const curPrimary = getSessionGeminiKey();
        const curBackup = getBackupGeminiKey();
        setGeminiKeyConfig({
          ...(curPrimary ? { primaryKey: curPrimary } : {}),
          ...(curBackup ? { backupKey: curBackup } : {}),
          remember: useLocal,
        });
        showToast(useLocal ? "Saved mode: Remember on this browser (localStorage)." : "Saved mode: This tab only (sessionStorage).");
        if (curPrimary || curBackup) render();
      });
    });

    root.querySelector("#ak-save-test-btn")?.addEventListener("click", async () => {
      const raw = root.querySelector("#ak-primary-in")?.value || "";
      const cleaned = sanitizeApiKey(raw);
      const model = root.querySelector("#ak-model-sel")?.value || "auto";
      const remember = root.querySelector('input[name="ak-store-mode"]:checked')?.value !== "session";
      if (cleaned) {
        setGeminiKeyConfig({ primaryKey: cleaned, model, remember });
      } else {
        setGeminiKeyConfig({ model, remember });
      }
      testing = true;
      render();
      testResult = await testGeminiKeyLive(undefined, model);
      testing = false;
      showToast(testResult.ok ? `Verified ${testResult.model}!` : "Key test failed — check details below.");
      render();
    });

    root.querySelector("#ak-retest-btn")?.addEventListener("click", async () => {
      const model = root.querySelector("#ak-model-sel")?.value || "auto";
      setGeminiKeyConfig({ model });
      testing = true;
      render();
      testResult = await testGeminiKeyLive(undefined, model);
      testing = false;
      showToast(testResult.ok ? `Verified ${testResult.model}!` : "Key test failed — check details below.");
      render();
    });

    root.querySelector("#ak-clear-primary-btn")?.addEventListener("click", () => {
      setGeminiKeyConfig({ primaryKey: "" });
      testResult = null;
      showToast("Primary Gemini key cleared from this browser.");
      render();
    });

    root.querySelector("#ak-save-backup-btn")?.addEventListener("click", () => {
      const raw = root.querySelector("#ak-backup-in")?.value || "";
      const cleaned = sanitizeApiKey(raw);
      if (!cleaned) {
        showToast("Paste a backup API key first.");
        return;
      }
      setGeminiKeyConfig({ backupKey: cleaned });
      showToast("Backup Gemini key saved for HTTP 429 failover!");
      render();
    });

    root.querySelector("#ak-clear-backup-btn")?.addEventListener("click", () => {
      setGeminiKeyConfig({ backupKey: "" });
      showToast("Backup key cleared.");
      render();
    });

    root.querySelector("#ak-clear-all-btn")?.addEventListener("click", () => {
      clearAllGeminiKeys();
      testResult = null;
      showToast("Cleared all stored browser API keys.");
      render();
    });

    root.querySelector("#ak-copy-gh-btn")?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(ghCmd);
        showToast("Copied GitHub secret command!");
      } catch {
        showToast("Copy manually: " + ghCmd);
      }
    });

    root.querySelectorAll(".ak-jump-btn").forEach((b) => {
      b.addEventListener("click", () => switchTab(b.dataset.tab));
    });
  }

  render();
}

function renderDiagnosticHtml(res) {
  if (!res) {
    return `<div class="callout" style="margin:0; font-size:0.84rem;">No live test run yet. Paste your key above and click <strong>Save &amp; Test Connection</strong>.</div>`;
  }
  if (res.ok) {
    return `
      <div class="callout good" style="margin:0; font-size:0.85rem;">
        <strong>✅ Live Test Passed!</strong> ${escapeHtml(res.message || `Working model: ${res.model}`)}
        ${res.testedAt ? `<div class="muted" style="font-size:0.76rem; margin-top:4px;">Checked: ${escapeHtml(res.testedAt.slice(0, 19).replace("T", " "))} UTC</div>` : ""}
      </div>
    `;
  }
  return `
    <div class="callout bad" style="margin:0; font-size:0.85rem;">
      <strong>❌ Connection Failed:</strong> ${escapeHtml(res.error || "Unknown error.")}
      ${res.testedAt ? `<div class="muted" style="font-size:0.76rem; margin-top:4px;">Checked: ${escapeHtml(res.testedAt.slice(0, 19).replace("T", " "))} UTC</div>` : ""}
    </div>
  `;
}
