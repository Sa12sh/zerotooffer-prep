import { APP_STATE, escapeHtml, saveProgress, showToast, switchTab } from "./app.js?v=1798641554";
import { BACKEND_STATE, autoSyncConfigSmart, autoSyncRunSmart, autoSyncStatusSmart } from "./runtime_client.js?v=1798641554";

export function renderAutoSyncModule(root) {
  let state = {
    loading: true,
    syncing: false,
    data: null,
    showInventory: false,
    error: "",
  };

  async function refresh() {
    try {
      const d = await autoSyncStatusSmart(APP_STATE.progress);
      state.data = d;
      state.loading = false;
      state.error = "";
    } catch (err) {
      state.loading = false;
      state.error = err.message;
    }
    draw();
  }

  function draw() {
    if (state.loading) {
      root.innerHTML = `<div class="card"><div class="callout">Scanning local app inventory &amp; bookkeeping ledger...</div></div>`;
      return;
    }
    if (state.error || !state.data) {
      root.innerHTML = `<div class="card"><div class="callout bad">Failed to load Auto-Sync status: ${escapeHtml(state.error || "Unknown error")}</div></div>`;
      return;
    }

    const { ledger, inventory, gemini, baseDir } = state.data;
    const autoOn = Boolean(ledger.autoSyncEnabled ?? true);
    const runs = ledger.runs || [];
    const radar = ledger.radarFeed || [];
    const customConcepts = APP_STATE.progress.customConcepts || [];
    const customMocks = APP_STATE.progress.customMocks || [];
    const isStaticMode = !BACKEND_STATE.online;
    const safeBaseDir = baseDir || "C:\\path\\to\\placement_prep_studio";
    const taskCmd = `schtasks /Create /SC DAILY /TN "ZeroToOfferDailySync" /TR "\\"${safeBaseDir}\\run_daily_sync.bat\\"" /ST 09:00 /F`;

    root.innerHTML = `
      <div class="hero-banner">
        <div class="row-wrap" style="justify-content:space-between; margin-bottom:12px;">
          <div>
            <span class="badge ${autoOn ? "green" : "amber"}">AUTONOMOUS DAILY BOOKKEEPING &amp; WEB RADAR • ${autoOn ? "DAILY SYNC ON" : "PAUSED"}</span>
            <h2 style="margin-top:8px;">Autonomous Gemini Tech &amp; Exam Updater</h2>
            <p class="muted" style="margin:0; max-width:780px;">
              Automatically notes everything inside your app (no duplicates!), searches live internet feeds (Hacker News, GitHub Trending AI/SDE, Dev.to), and uses Gemini to add fresh non-duplicate Concepts &amp; Practice Tests every single day.
            </p>
          </div>
          <div class="row-wrap">
            <button type="button" class="btn-primary" id="sync-now-btn" ${state.syncing ? "disabled" : ""}>
              ${state.syncing ? "⏳ Syncing Web + Gemini..." : "🔄 Run Daily Web Sync Now"}
            </button>
            <button type="button" class="btn-sm ${autoOn ? "btn-success" : "btn-secondary"}" id="toggle-autosync-btn">
              ${autoOn ? "✓ Daily Auto-Sync: ON" : "Daily Auto-Sync: OFF"}
            </button>
          </div>
        </div>

        <div class="row-wrap" style="font-size:0.84rem;">
          <span class="badge">Last Sync: ${escapeHtml(ledger.lastSyncAt || "Not synced yet")}</span>
          <span class="badge ${gemini.keyConfigured ? "green" : "amber"}">Gemini: ${gemini.keyConfigured ? `Connected (${escapeHtml(gemini.source)} • ${escapeHtml(gemini.model)})` : "Web-Only Mode (Add Key)"}</span>
          <button type="button" class="btn-secondary btn-sm" id="autosync-open-keys-btn">🔑 API Keys &amp; AI Setup →</button>
          <span class="badge">Last Status: ${escapeHtml(ledger.lastStatus || "never")}</span>
        </div>
        <div id="sync-live-msg" style="margin-top:10px;"></div>
      </div>

      <div class="card" style="margin-bottom:18px;">
        <div class="row-wrap" style="justify-content:space-between; margin-bottom:12px;">
          <div>
            <h3 style="margin:0;">1. Bookkeeping Inventory (What Gemini Knows You Already Have)</h3>
            <p class="muted" style="margin:2px 0 0; font-size:0.85rem;">Scanned directly from static curriculum modules + saved Gemini additions (${escapeHtml(inventory.scannedAt)}).</p>
          </div>
          <button type="button" class="btn-secondary btn-sm" id="toggle-inv-btn">
            ${state.showInventory ? "Hide Indexed Titles" : "Inspect Indexed Titles"}
          </button>
        </div>

        <div class="grid-3" style="grid-template-columns:repeat(auto-fit, minmax(175px, 1fr)); gap:10px;">
          <div style="border:1px solid var(--border); border-radius:10px; padding:12px; background:var(--bg);">
            <div class="muted" style="font-size:0.78rem;">AI / GenAI Concepts</div>
            <div style="font-size:1.35rem; font-weight:800;">${inventory.builtinConceptCount} + <span style="color:var(--green);">${customConcepts.length} auto</span></div>
          </div>
          <div style="border:1px solid var(--border); border-radius:10px; padding:12px; background:var(--bg);">
            <div class="muted" style="font-size:0.78rem;">Mock Exam Papers</div>
            <div style="font-size:1.35rem; font-weight:800;">${inventory.builtinMockCount} + <span style="color:var(--green);">${customMocks.length} auto</span></div>
          </div>
          <div style="border:1px solid var(--border); border-radius:10px; padding:12px; background:var(--bg);">
            <div class="muted" style="font-size:0.78rem;">GATE CSE + DA Subjects</div>
            <div style="font-size:1.35rem; font-weight:800;">${inventory.gateCseCount} CSE + ${inventory.gateDaCount} DA</div>
          </div>
          <div style="border:1px solid var(--border); border-radius:10px; padding:12px; background:var(--bg);">
            <div class="muted" style="font-size:0.78rem;">Pending Topic Requests</div>
            <div style="font-size:1.35rem; font-weight:800;">${inventory.pendingRequestsCount}</div>
          </div>
        </div>

        ${
          state.showInventory
            ? `
          <div class="grid-2" style="margin-top:14px;">
            <div class="callout" style="margin:0;">
              <strong>Concepts Indexed (${inventory.builtinConceptCount + customConcepts.length}):</strong>
              <div style="font-size:0.83rem; margin-top:4px;">${escapeHtml([...inventory.builtinConceptTitles, ...customConcepts.map((c) => c.title)].join(" • "))}</div>
            </div>
            <div class="callout good" style="margin:0;">
              <strong>Mocks &amp; GATE Indexed:</strong>
              <div style="font-size:0.83rem; margin-top:4px;">${escapeHtml([...inventory.builtinMockTitles, ...customMocks.map((m) => m.company)].join(" • "))}</div>
            </div>
          </div>
        `
            : ""
        }

        <div class="row-wrap" style="margin-top:14px;">
          <button type="button" class="btn-secondary btn-sm jump-mod-btn" data-tab="aiatlas">Open All Concepts (${inventory.builtinConceptCount + customConcepts.length}) →</button>
          <button type="button" class="btn-secondary btn-sm jump-mod-btn" data-tab="mocks">Open All Mocks &amp; Auto Quizzes (${inventory.builtinMockCount + customMocks.length}) →</button>
        </div>
      </div>

      <div class="card" style="margin-bottom:18px;">
        <h3 style="margin:0 0 6px;">2. Live Internet Tech &amp; AI Radar (${radar.length} Discoveries Tracked)</h3>
        <p class="muted" style="margin:0 0 12px; font-size:0.85rem;">Fetched automatically from live open web sources + summarized with interview relevance.</p>
        ${
          radar.length
            ? `
          <div class="grid-2">
            ${radar
              .slice(0, 10)
              .map(
                (r) => `
              <div style="border:1px solid var(--border); border-radius:10px; padding:12px; background:var(--bg);">
                <div class="row-wrap" style="justify-content:space-between; margin-bottom:4px;">
                  <span class="badge">${escapeHtml(r.source)}</span>
                  <span class="muted" style="font-size:0.78rem;">${escapeHtml(r.date || "")}</span>
                </div>
                <strong style="display:block; margin-bottom:4px;">${escapeHtml(r.title)}</strong>
                <div class="muted" style="font-size:0.84rem; margin-bottom:8px;">${escapeHtml(r.takeaway)}</div>
                <a class="btn-secondary btn-sm" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">Open Source ↗</a>
              </div>
            `
              )
              .join("")}
          </div>
        `
            : `<div class="callout warn">No web sync run recorded yet — click <strong>Run Daily Web Sync Now</strong> above to pull today's live trends and generate new practice content!</div>`
        }
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>3. Daily Sync Bookkeeping Ledger</h3>
          ${
            runs.length
              ? `
            <table class="data-table">
              <thead><tr><th>Time</th><th>Status</th><th>Added Content</th><th>Web Links</th></tr></thead>
              <tbody>
                ${runs
                  .slice(0, 8)
                  .map(
                    (run) => `
                  <tr>
                    <td style="white-space:nowrap;">${escapeHtml(run.timestamp)}</td>
                    <td><span class="badge ${run.status === "full_gemini_sync" ? "green" : "amber"}">${escapeHtml(run.status)}</span></td>
                    <td style="font-size:0.83rem;">
                      ${escapeHtml([...(run.addedConcepts || []), ...(run.addedMocks || [])].join(" | ") || run.note)}
                    </td>
                    <td>${run.webSignalsCount || 0}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          `
              : `<p class="muted" style="margin:0;">Daily sync runs will be recorded here automatically once per day.</p>`
          }
        </div>

        <div class="card stack-sm">
          <h3 style="margin:0;">4. Optional: Unattended Windows Daily Schedule (9 AM)</h3>
          <p class="muted" style="margin:0; font-size:0.85rem;">
            ZeroToOffer already auto-syncs once per day whenever running! Want it to also update every morning at 9:00 AM even when the server is closed? Run this one-time Windows command:
          </p>
          <pre class="code-block" style="font-size:0.78rem; white-space:pre-wrap;">${escapeHtml(taskCmd)}</pre>
          <div>
            <button type="button" class="btn-secondary btn-sm" id="copy-schtasks-btn">📋 Copy Windows Daily Schedule Command</button>
          </div>
        </div>
      </div>

      <div class="card stack-sm" style="margin-top:16px;">
        <div class="row-wrap" style="justify-content:space-between;">
          <div>
            <span class="badge ${isStaticMode ? "green" : ""}">${isStaticMode ? "ACTIVE • BROWSER SERVERLESS MODE" : "ACTIVE • FLASK SERVER MODE"}</span>
            <h3 style="margin:4px 0 0;">Zero-Cost Live Hosting &amp; Progress Backup</h3>
          </div>
          <div class="row-wrap">
            <button type="button" class="btn-secondary btn-sm" id="export-progress-btn">⬇️ Export Progress JSON</button>
            <label class="btn-secondary btn-sm" style="cursor:pointer; display:inline-flex; align-items:center; gap:6px; margin:0;">
              ⬆️ Import Progress JSON
              <input type="file" id="import-progress-file" accept=".json,application/json" style="display:none;" />
            </label>
          </div>
        </div>
        <p class="muted" style="margin:0; font-size:0.86rem;">
          In <strong>GitHub Pages / Static Browser Mode</strong> ($0 forever, never sleeps), progress saves automatically to this browser's <code>localStorage</code>, Python/ML runs via WebAssembly (<code>Pyodide</code>), SQL runs via <code>sql.js</code>, and daily updates load automatically from <code>./static/data/synced_daily.json</code> pushed by GitHub Actions cron. Use Export/Import to move progress between devices!
        </p>
      </div>
    `;

    root.querySelector("#autosync-open-keys-btn")?.addEventListener("click", () => switchTab("apikeys"));
    root.querySelector("#sync-now-btn")?.addEventListener("click", async () => {
      state.syncing = true;
      draw();
      try {
        const d = await autoSyncRunSmart();
        if (d.progress) {
          APP_STATE.progress = { ...APP_STATE.progress, ...d.progress };
          saveProgress();
        }
        state.syncing = false;
        showToast(d.run?.note || "Daily web sync complete!");
        await refresh();
      } catch (err) {
        state.syncing = false;
        draw();
        const box = root.querySelector("#sync-live-msg");
        if (box) box.innerHTML = `<div class="callout bad">Sync error: ${escapeHtml(err.message)}</div>`;
      }
    });

    root.querySelector("#toggle-autosync-btn")?.addEventListener("click", async () => {
      try {
        const res = await autoSyncConfigSmart(!autoOn);
        if (res.ok) {
          showToast(`Daily Auto-Sync turned ${!autoOn ? "ON" : "OFF"}`);
          await refresh();
        } else {
          showToast(res.error || "Switch to Flask/Cloud server mode to toggle server cron config.");
        }
      } catch {
        showToast("Failed updating auto-sync setting.");
      }
    });

    root.querySelector("#export-progress-btn")?.addEventListener("click", () => {
      const payload = JSON.stringify(APP_STATE.progress || {}, null, 2);
      const blob = new Blob([payload], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `zerotooffer-progress-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast("Exported your progress backup JSON!");
    });

    root.querySelector("#import-progress-file")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        if (!parsed || typeof parsed !== "object") throw new Error("Invalid JSON");
        APP_STATE.progress = { ...APP_STATE.progress, ...parsed };
        await saveProgress();
        showToast("Imported progress JSON successfully!");
        await refresh();
      } catch (err) {
        showToast(`Import failed: ${err.message}`);
      }
    });

    root.querySelector("#toggle-inv-btn")?.addEventListener("click", () => {
      state.showInventory = !state.showInventory;
      draw();
    });

    root.querySelectorAll(".jump-mod-btn").forEach((b) => {
      b.addEventListener("click", () => switchTab(b.dataset.tab));
    });

    root.querySelector("#copy-schtasks-btn")?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(taskCmd);
        showToast("Copied schtasks command!");
      } catch {
        showToast("Copy command manually from box above.");
      }
    });
  }

  refresh();
}
