import {
  APP_STATE,
  burstCelebration,
  escapeHtml,
  registerTabCleanup,
  saveProgress,
  showToast,
} from "./app.js?v=1798647363";
import { bindPrereqHandlers, renderGrind169PrereqBar } from "./prerequisite_engine.js?v=1798647363";
import { runCodeSmart } from "./runtime_client.js?v=1798647363";

let cachedGrind169 = null;

function ensureStore() {
  APP_STATE.progress.grind169 = APP_STATE.progress.grind169 || {};
  const g = APP_STATE.progress.grind169;
  g.status = g.status || {}; // id -> "todo" | "attempted" | "solved" | "review"
  g.notes = g.notes || {}; // id -> string
  g.code = g.code || {}; // `${id}:${lang}` -> string
  return g;
}

export async function loadGrind169Data() {
  if (cachedGrind169) return cachedGrind169;
  const res = await fetch(`./static/data/grind169.json?v=${Date.now()}`);
  if (!res.ok) throw new Error(`HTTP ${res.status} loading Grind 169 dataset`);
  cachedGrind169 = await res.json();
  return cachedGrind169;
}

function fmtClock(sec) {
  const s = Math.max(0, Number(sec || 0));
  const mm = String(Math.floor(s / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

function diffRank(d) {
  return d === "Easy" ? 1 : d === "Medium" ? 2 : 3;
}

function diffBadgeClass(d) {
  return d === "Easy" ? "green" : d === "Medium" ? "amber" : "red";
}

function starterStub(item, lang) {
  if (lang === "cpp") {
    return `// LC #${item.id}: ${item.title} (${item.difficulty} • ${item.duration}m)\n// Pattern: ${item.topic}${(item.routines || []).length ? " / " + item.routines.join(", ") : ""}\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // Write & test your solution here\n    return 0;\n}\n`;
  }
  return `# LC #${item.id}: ${item.title} (${item.difficulty} • ${item.duration}m)\n# Pattern: ${item.topic}${(item.routines || []).length ? " / " + item.routines.join(", ") : ""}\n\n# Write & test your solution here (add a quick print() check below!)\n`;
}

export function renderGrind169Module(root) {
  ensureStore();
  let data = cachedGrind169;
  let loadError = "";

  // Filters & view state
  let diffFilter = "All"; // All | Easy | Medium | Hard
  let statusFilter = "All"; // All | todo | attempted | solved | review
  let topicFilter = "All";
  let weekFilter = "All";
  let viewMode = "flat"; // flat | week | topic
  let sortBy = "order"; // order | id | diff | duration | freq | companies
  let hidePremium = false;
  let searchText = "";

  // Active workbench state
  let activeId = null; // LeetCode id
  let editorLang = APP_STATE.progress.preferredLang === "cpp" ? "cpp" : "python";
  let refLang = "python";
  let customStdin = "";
  let runOutputHtml = "";
  let timerSecs = 0;
  let timerRunning = false;
  let timerHandle = null;

  function stopTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
    timerRunning = false;
  }
  registerTabCleanup(stopTimer);

  function startTimer() {
    if (timerRunning || timerSecs <= 0) return;
    timerRunning = true;
    timerHandle = setInterval(() => {
      if (!document.body.contains(root)) {
        stopTimer();
        return;
      }
      timerSecs -= 1;
      const lbl = root.querySelector("#g169-clock");
      if (lbl) {
        lbl.textContent = fmtClock(timerSecs);
        if (timerSecs <= 60) lbl.className = "badge red";
      }
      if (timerSecs <= 0) {
        stopTimer();
        showToast("⏰ Time's up for this Grind 169 problem! Evaluate your code & edge cases.");
        render();
      }
    }, 1000);
  }

  function getStatus(id) {
    return ensureStore().status[String(id)] || "todo";
  }

  function setStatus(id, next, evtEl) {
    const store = ensureStore();
    store.status[String(id)] = next;
    saveProgress();
    if (next === "solved" && evtEl) {
      const r = evtEl.getBoundingClientRect();
      burstCelebration(r.left + r.width / 2, Math.max(80, r.top));
    }
  }

  function getFiltered() {
    if (!data) return [];
    const q = searchText.trim().toLowerCase();
    const list = data.filter((it) => {
      if (diffFilter !== "All" && it.difficulty !== diffFilter) return false;
      if (statusFilter !== "All" && getStatus(it.id) !== statusFilter) return false;
      if (topicFilter !== "All" && it.topic !== topicFilter) return false;
      if (weekFilter !== "All" && String(it.week) !== weekFilter) return false;
      if (hidePremium && it.premium) return false;
      if (q) {
        const hay = `${it.id} ${it.order} ${it.title} ${it.topic} ${(it.routines || []).join(" ")} ${(it.constraints || []).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    list.sort((a, b) => {
      if (sortBy === "id") return a.id - b.id;
      if (sortBy === "diff") return diffRank(a.difficulty) - diffRank(b.difficulty) || a.order - b.order;
      if (sortBy === "duration") return a.duration - b.duration || a.order - b.order;
      if (sortBy === "freq") return (b.frequency || 0) - (a.frequency || 0);
      if (sortBy === "companies") return (b.companies || 0) - (a.companies || 0);
      return a.order - b.order;
    });
    return list;
  }

  function openProblem(id) {
    const it = data?.find((x) => x.id === id);
    if (!it) return;
    stopTimer();
    activeId = it.id;
    timerSecs = (it.duration || 20) * 60;
    runOutputHtml = "";
    customStdin = "";
    render();
    root.querySelector("#g169-workbench")?.scrollIntoView?.({ behavior: "smooth", block: "start" });
  }

  function renderWorkbench(item) {
    const store = ensureStore();
    const st = getStatus(item.id);
    const codeKey = `${item.id}:${editorLang}`;
    const draft = store.code[codeKey] ?? starterStub(item, editorLang);
    const note = store.notes[String(item.id)] || "";
    const prevItem = data.find((x) => x.order === item.order - 1);
    const nextItem = data.find((x) => x.order === item.order + 1);
    const refCode = refLang === "cpp" ? (item.cpp || "// No C++ reference snippet in archive for this item; check Python or doocs link.") : (item.python || "# SQL / specialized problem — check approach & link.");

    return `
      <div class="card stack-md" id="g169-workbench" style="margin-bottom:18px; border-color:rgba(99,102,241,0.58);">
        <div class="row-wrap" style="justify-content:space-between; border-bottom:1px solid var(--border); padding-bottom:10px; gap:8px;">
          <div class="row-wrap" style="gap:6px;">
            <button type="button" class="btn-secondary btn-sm" id="g169-close-wb">← All 169 Table</button>
            <span class="badge">#${item.order} / 169</span>
            <span class="badge">Week ${item.week}</span>
            <span class="badge">LC ${item.id}</span>
            <span class="badge ${diffBadgeClass(item.difficulty)}">${escapeHtml(item.difficulty)}</span>
            <span class="badge amber">⏱ ${item.duration}m target</span>
            ${item.premium ? `<span class="badge red">🔒 Premium</span>` : ""}
          </div>
          <div class="row-wrap" style="gap:6px;">
            <span class="badge ${timerSecs <= 60 ? "red" : "amber"}" id="g169-clock">${fmtClock(timerSecs)}</span>
            <button type="button" class="btn-sm ${timerRunning ? "btn-secondary" : "btn-primary"}" id="g169-timer-toggle">${timerRunning ? "⏸ Pause" : "▶ Start Timer"}</button>
            <button type="button" class="btn-secondary btn-sm" id="g169-timer-reset">↺</button>
          </div>
        </div>

        <div class="row-wrap" style="justify-content:space-between; gap:10px;">
          <div>
            <h2 style="margin:0;">${item.id}. ${escapeHtml(item.title)}</h2>
            <div class="row-wrap" style="margin-top:6px; gap:5px;">
              <span class="badge green">${escapeHtml(item.topic)}</span>
              ${(item.routines || []).map((r) => `<span class="badge" style="font-size:0.72rem;">${escapeHtml(r)}</span>`).join("")}
              <span class="muted" style="font-size:0.78rem;">Freq: ${Math.round((item.frequency || 0) * 100)}% • Companies: ${Math.round((item.companies || 0) * 100)}%</span>
            </div>
          </div>
          <div class="row-wrap" style="gap:6px;">
            <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="btn-primary btn-sm" style="text-decoration:none;">Open on LeetCode ↗</a>
            ${item.sourceReadme ? `<a href="${escapeHtml(item.sourceReadme)}" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-sm" style="text-decoration:none;">Full Reference ↗</a>` : ""}
            <button type="button" class="btn-secondary btn-sm" id="g169-pin-note">📌 Pin to Short Notes</button>
          </div>
        </div>

        ${renderGrind169PrereqBar(item)}

        <div class="grid-2" style="gap:14px; align-items:start;">
          <div class="stack-md">
            <div style="background:var(--bg-soft); border:1px solid var(--border); border-radius:10px; padding:14px;">
              <strong style="display:block; margin-bottom:6px; font-size:0.86rem; color:var(--accent-hover);">PROBLEM STATEMENT</strong>
              <pre style="white-space:pre-wrap; font-family:var(--font-sans); font-size:0.9rem; line-height:1.58; margin:0;">${escapeHtml(item.statement || "Open LeetCode link for full text.")}</pre>
            </div>

            ${
              item.examples
                ? `
              <div style="background:var(--bg-soft); border:1px solid var(--border); border-radius:10px; padding:14px;">
                <strong style="display:block; margin-bottom:6px; font-size:0.86rem; color:var(--green);">EXAMPLES</strong>
                <pre style="white-space:pre-wrap; font-family:var(--font-mono); font-size:0.82rem; line-height:1.55; margin:0;">${escapeHtml(item.examples)}</pre>
              </div>
            `
                : ""
            }

            <div class="callout warn" style="margin:0;">
              <strong>⚠️ EXACT CONDITIONS &amp; CONSTRAINTS (${(item.constraints || []).length}):</strong>
              ${
                (item.constraints || []).length
                  ? `<ul style="margin:6px 0 0; padding-left:18px; font-family:var(--font-mono); font-size:0.82rem; line-height:1.5;">${item.constraints.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>`
                  : `<div class="muted" style="margin-top:4px; font-size:0.83rem;">See SQL table schema / problem rules in the statement above.</div>`
              }
              ${item.followUp ? `<div style="margin-top:8px; font-size:0.82rem;"><strong>Follow-up:</strong> ${escapeHtml(item.followUp)}</div>` : ""}
            </div>

            <details class="card" style="padding:12px;">
              <summary style="cursor:pointer; font-weight:700; font-size:0.88rem;">💡 Reveal Approach Hint (Try First!)</summary>
              <p style="margin:8px 0 0; font-size:0.86rem; line-height:1.55;">${escapeHtml(item.approach || "Identify the core pattern using the topic & routine tags above, then verify boundary cases against the constraints.")}</p>
            </details>

            <details class="card" style="padding:12px;">
              <summary style="cursor:pointer; font-weight:700; font-size:0.88rem;">✅ Reveal Reference Solution (Python / C++)</summary>
              <div class="row-wrap" style="margin:8px 0; gap:6px;">
                <button type="button" class="btn-sm ${refLang === "python" ? "btn-primary" : "btn-secondary"} g169-ref-lang" data-rl="python">Python 3</button>
                <button type="button" class="btn-sm ${refLang === "cpp" ? "btn-primary" : "btn-secondary"} g169-ref-lang" data-rl="cpp">C++</button>
                <button type="button" class="btn-secondary btn-sm" id="g169-copy-ref">Copy to Editor</button>
              </div>
              <pre class="code-block" style="font-size:0.8rem; max-height:320px; overflow:auto; margin:0;">${escapeHtml(refCode)}</pre>
            </details>
          </div>

          <div class="stack-sm">
            <div class="row-wrap" style="justify-content:space-between;">
              <div class="row-wrap" style="gap:5px;">
                <button type="button" class="btn-sm ${st === "todo" ? "btn-primary" : "btn-secondary"} g169-st-btn" data-st="todo">Todo</button>
                <button type="button" class="btn-sm ${st === "attempted" ? "btn-primary" : "btn-secondary"} g169-st-btn" data-st="attempted">Attempted</button>
                <button type="button" class="btn-sm ${st === "solved" ? "btn-success" : "btn-secondary"} g169-st-btn" data-st="solved">✓ Solved</button>
                <button type="button" class="btn-sm ${st === "review" ? "btn-warning" : "btn-secondary"} g169-st-btn" data-st="review" style="${st === "review" ? "background:rgba(245,158,11,0.22); border-color:var(--amber); color:var(--amber);" : ""}">🔁 Review</button>
              </div>
              <select id="g169-lang" style="width:auto; padding:5px 10px; font-size:0.82rem;">
                <option value="python" ${editorLang === "python" ? "selected" : ""}>Python 3</option>
                <option value="cpp" ${editorLang === "cpp" ? "selected" : ""}>C++17</option>
              </select>
            </div>

            <textarea class="code-editor" id="g169-editor" spellcheck="false" style="min-height:290px;">${escapeHtml(draft)}</textarea>

            <input type="text" id="g169-stdin" value="${escapeHtml(customStdin)}" placeholder="Optional stdin passed to your script..." style="font-family:var(--font-mono); font-size:0.82rem;" />

            <div class="row-wrap" style="gap:8px;">
              <button type="button" class="btn-primary btn-sm" id="g169-run">▶ Run Code Live</button>
              <button type="button" class="btn-secondary btn-sm" id="g169-reset-ed">↺ Reset Stub</button>
            </div>

            <div id="g169-run-out">${runOutputHtml}</div>

            <div class="stack-sm" style="margin-top:6px;">
              <label style="font-size:0.8rem; font-weight:700;">Personal Edge-Case Notes &amp; Time/Space Complexity:</label>
              <textarea id="g169-notes" placeholder="e.g., O(n) hash map, watch empty array / negative values / duplicates..." style="width:100%; min-height:80px; padding:9px; border-radius:9px; border:1px solid var(--border); background:var(--bg); color:var(--text); font-size:0.84rem;">${escapeHtml(note)}</textarea>
            </div>
          </div>
        </div>

        <div class="row-wrap" style="justify-content:space-between; border-top:1px solid var(--border); padding-top:10px;">
          <button type="button" class="btn-secondary btn-sm" id="g169-prev" ${prevItem ? "" : "disabled"}>${prevItem ? `← #${prevItem.order}: ${escapeHtml(prevItem.title)}` : "← Start"}</button>
          <button type="button" class="btn-primary btn-sm" id="g169-next" ${nextItem ? "" : "disabled"}>${nextItem ? `#${nextItem.order}: ${escapeHtml(nextItem.title)} →` : "End of 169"}</button>
        </div>
      </div>
    `;
  }

  function renderRow(it) {
    const st = getStatus(it.id);
    const active = activeId === it.id;
    return `
      <tr class="g169-row" data-id="${it.id}" style="cursor:pointer; ${active ? "background:var(--accent-soft);" : st === "solved" ? "background:rgba(16,185,129,0.06);" : ""}">
        <td style="white-space:nowrap;">
          <input type="checkbox" class="g169-chk" data-id="${it.id}" ${st === "solved" ? "checked" : ""} style="width:auto; cursor:pointer;" aria-label="Mark ${escapeHtml(it.title)} solved" />
          <span class="muted" style="margin-left:4px; font-size:0.78rem;">${it.order}</span>
        </td>
        <td style="white-space:nowrap;"><span class="badge" style="font-size:0.7rem;">W${it.week}</span></td>
        <td style="min-width:210px;">
          <strong style="font-size:0.88rem;">${it.id}. ${escapeHtml(it.title)}</strong>
          ${it.premium ? `<span class="badge red" style="font-size:0.65rem; margin-left:4px;">Premium</span>` : ""}
          ${st === "review" ? `<span class="badge amber" style="font-size:0.65rem; margin-left:4px;">Review</span>` : st === "attempted" ? `<span class="badge" style="font-size:0.65rem; margin-left:4px;">Attempted</span>` : ""}
        </td>
        <td><span class="badge ${diffBadgeClass(it.difficulty)}" style="font-size:0.72rem;">${it.difficulty}</span></td>
        <td style="white-space:nowrap; font-size:0.82rem;">${it.duration}m</td>
        <td><span class="badge" style="font-size:0.71rem;">${escapeHtml(it.topic)}</span></td>
        <td style="font-size:0.75rem;" class="muted">${(it.constraints || []).length ? `${it.constraints.length} cond.` : "schema"}</td>
        <td style="white-space:nowrap;">
          <button type="button" class="btn-primary btn-sm g169-open-btn" data-id="${it.id}">Practice →</button>
          <a href="${escapeHtml(it.url)}" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-sm g169-lc-link" style="text-decoration:none; margin-left:4px;">LC ↗</a>
        </td>
      </tr>
    `;
  }

  function renderTableHtml(filtered) {
    if (!filtered.length) {
      return `<div class="card"><p class="muted" style="margin:0;">No problems match these filters. Click Reset Filters or clear search.</p></div>`;
    }
    const head = `<thead><tr><th>#</th><th>Wk</th><th>Problem</th><th>Diff</th><th>Time</th><th>Topic</th><th>Cond.</th><th>Action</th></tr></thead>`;
    if (viewMode === "flat") {
      return `<div class="card" style="overflow-x:auto; padding:0;"><table class="data-table">${head}<tbody>${filtered.map(renderRow).join("")}</tbody></table></div>`;
    }
    const keyFn = viewMode === "week" ? (x) => `Week ${x.week}` : (x) => x.topic;
    const groups = new Map();
    for (const it of filtered) {
      const k = keyFn(it);
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(it);
    }
    return Array.from(groups.entries())
      .map(([gName, rows]) => {
        const solvedInGrp = rows.filter((r) => getStatus(r.id) === "solved").length;
        const hrs = (rows.reduce((a, b) => a + b.duration, 0) / 60).toFixed(1);
        return `
        <details class="card" style="margin-bottom:10px; padding:0;" ${groups.size <= 3 ? "open" : ""}>
          <summary style="cursor:pointer; padding:12px 16px; font-weight:700; display:flex; justify-content:space-between; align-items:center;">
            <span>${escapeHtml(gName)} <span class="muted" style="font-weight:400; font-size:0.82rem;">(${rows.length} Qs • ${hrs}h)</span></span>
            <span class="badge ${solvedInGrp === rows.length ? "green" : ""}">${solvedInGrp} / ${rows.length} Solved</span>
          </summary>
          <div style="overflow-x:auto; border-top:1px solid var(--border);"><table class="data-table">${head}<tbody>${rows.map(renderRow).join("")}</tbody></table></div>
        </details>
      `;
      })
      .join("");
  }

  function render() {
    if (loadError) {
      root.innerHTML = `<div class="card callout bad"><strong>Could not load Grind 169 dataset:</strong> ${escapeHtml(loadError)}</div>`;
      return;
    }
    if (!data) {
      root.innerHTML = `<div class="card"><strong>Loading all 169 Grind 75 problems, constraints &amp; solutions...</strong></div>`;
      return;
    }

    const totalSolved = data.filter((x) => getStatus(x.id) === "solved").length;
    const easySolved = data.filter((x) => x.difficulty === "Easy" && getStatus(x.id) === "solved").length;
    const medSolved = data.filter((x) => x.difficulty === "Medium" && getStatus(x.id) === "solved").length;
    const hardSolved = data.filter((x) => x.difficulty === "Hard" && getStatus(x.id) === "solved").length;
    const revCnt = data.filter((x) => getStatus(x.id) === "review").length;
    const hrsLeft = (data.filter((x) => getStatus(x.id) !== "solved").reduce((a, b) => a + b.duration, 0) / 60).toFixed(1);
    const topics = ["All", ...Array.from(new Set(data.map((x) => x.topic))).sort()];
    const weeks = Array.from(new Set(data.map((x) => x.week))).sort((a, b) => a - b);
    const filtered = getFiltered();
    const activeItem = activeId !== null ? data.find((x) => x.id === activeId) : null;

    root.innerHTML = `
      <div class="hero-banner stack-sm" style="margin-bottom:16px; border-color:rgba(16,185,129,0.45);">
        <div class="row-wrap" style="justify-content:space-between; align-items:flex-start; gap:10px;">
          <div>
            <span class="badge green">EXACT GRIND 75 FULL LIST • 26 WEEKS / 40 HRS • ALL 169 PROBLEMS IN ONE TAB</span>
            <h2 style="margin:8px 0 4px;">Grind 169 Complete DSA Workbench (Statements + Exact Conditions + Runner)</h2>
            <p class="muted" style="margin:0; font-size:0.86rem; max-width:860px;">
              Synced verbatim to <a href="https://www.techinterviewhandbook.org/grind75/?weeks=26&hours=40" target="_blank" rel="noopener noreferrer">techinterviewhandbook.org/grind75/?weeks=26&amp;hours=40</a> — click any row to practice with full statement, examples, exact constraints/conditions, countdown timer, live Python/C++ runner, hints, reference solutions &amp; personal notes.
            </p>
          </div>
          <div class="row-wrap" style="gap:6px;">
            <button type="button" class="btn-primary btn-sm" id="g169-next-unsolved">🎲 Next Unsolved</button>
            <button type="button" class="btn-secondary btn-sm" id="g169-rand-med">🎲 Random Medium</button>
          </div>
        </div>

        <div class="kpi-grid" style="margin-top:6px;">
          <div class="kpi-card"><div class="kpi-label">Total Solved</div><div class="kpi-val">${totalSolved} / 169</div></div>
          <div class="kpi-card"><div class="kpi-label">Easy</div><div class="kpi-val" style="color:var(--green);">${easySolved} / 41</div></div>
          <div class="kpi-card"><div class="kpi-label">Medium</div><div class="kpi-val" style="color:var(--amber);">${medSolved} / 102</div></div>
          <div class="kpi-card"><div class="kpi-label">Hard</div><div class="kpi-val" style="color:var(--rose);">${hardSolved} / 26</div></div>
          <div class="kpi-card"><div class="kpi-label">Marked Review</div><div class="kpi-val">${revCnt}</div></div>
          <div class="kpi-card"><div class="kpi-label">Est. Time Left</div><div class="kpi-val">${hrsLeft}h</div></div>
        </div>
        <div class="xp-bar-track" style="margin-top:6px;"><div class="xp-bar-fill" style="width:${Math.max(2, Math.round((totalSolved / 169) * 100))}%;"></div></div>
      </div>

      ${activeItem ? renderWorkbench(activeItem) : ""}

      <div class="card stack-sm" style="margin-bottom:14px;">
        <div class="row-wrap" style="justify-content:space-between; gap:8px;">
          <div class="row-wrap" style="gap:5px;">
            ${["All", "Easy", "Medium", "Hard"].map((d) => `<button type="button" class="btn-sm ${diffFilter === d ? "btn-primary" : "btn-secondary"} g169-diff-btn" data-d="${d}">${d}</button>`).join("")}
            <span class="muted" style="margin:0 4px;">|</span>
            ${[["All", "All"], ["todo", "Todo"], ["attempted", "Attempted"], ["solved", "Solved"], ["review", "Review"]].map(([k, lbl]) => `<button type="button" class="btn-sm ${statusFilter === k ? "btn-primary" : "btn-secondary"} g169-stf-btn" data-s="${k}">${lbl}</button>`).join("")}
          </div>
          <input type="text" id="g169-search" value="${escapeHtml(searchText)}" placeholder="Search #, title, topic, constraint..." style="max-width:250px; padding:6px 10px;" />
        </div>

        <div class="row-wrap" style="justify-content:space-between; gap:8px;">
          <div class="row-wrap" style="gap:8px;">
            <select id="g169-topic" style="width:auto; padding:5px 8px; font-size:0.82rem;">
              ${topics.map((t) => `<option value="${escapeHtml(t)}" ${topicFilter === t ? "selected" : ""}>Topic: ${escapeHtml(t)}</option>`).join("")}
            </select>
            <select id="g169-week" style="width:auto; padding:5px 8px; font-size:0.82rem;">
              <option value="All" ${weekFilter === "All" ? "selected" : ""}>All Weeks (1–26)</option>
              ${weeks.map((w) => `<option value="${w}" ${weekFilter === String(w) ? "selected" : ""}>Week ${w}</option>`).join("")}
            </select>
            <select id="g169-sort" style="width:auto; padding:5px 8px; font-size:0.82rem;">
              <option value="order" ${sortBy === "order" ? "selected" : ""}>Sort: Official Order (1–169)</option>
              <option value="id" ${sortBy === "id" ? "selected" : ""}>Sort: LeetCode #</option>
              <option value="diff" ${sortBy === "diff" ? "selected" : ""}>Sort: Difficulty</option>
              <option value="duration" ${sortBy === "duration" ? "selected" : ""}>Sort: Shortest Time First</option>
              <option value="freq" ${sortBy === "freq" ? "selected" : ""}>Sort: Highest Frequency</option>
              <option value="companies" ${sortBy === "companies" ? "selected" : ""}>Sort: Most Companies</option>
            </select>
            <label style="display:inline-flex; align-items:center; gap:5px; font-size:0.81rem; cursor:pointer;">
              <input type="checkbox" id="g169-hide-prem" ${hidePremium ? "checked" : ""} style="width:auto;" /> Hide Premium (12)
            </label>
          </div>
          <div class="row-wrap" style="gap:5px;">
            <button type="button" class="btn-sm ${viewMode === "flat" ? "btn-primary" : "btn-secondary"} g169-vm" data-vm="flat">📋 All (${filtered.length})</button>
            <button type="button" class="btn-sm ${viewMode === "week" ? "btn-primary" : "btn-secondary"} g169-vm" data-vm="week">📅 By Week</button>
            <button type="button" class="btn-sm ${viewMode === "topic" ? "btn-primary" : "btn-secondary"} g169-vm" data-vm="topic">🏷️ By Topic</button>
          </div>
        </div>
      </div>

      ${renderTableHtml(filtered)}
    `;

    // Global & filter bindings
    root.querySelector("#g169-next-unsolved")?.addEventListener("click", () => {
      const target = data.find((x) => getStatus(x.id) !== "solved") || data[0];
      if (target) openProblem(target.id);
    });
    root.querySelector("#g169-rand-med")?.addEventListener("click", () => {
      const pool = data.filter((x) => x.difficulty === "Medium" && getStatus(x.id) !== "solved");
      const pick = (pool.length ? pool : data)[Math.floor(Math.random() * (pool.length || data.length))];
      if (pick) openProblem(pick.id);
    });
    root.querySelectorAll(".g169-diff-btn").forEach((b) => b.addEventListener("click", () => { diffFilter = b.dataset.d; render(); }));
    root.querySelectorAll(".g169-stf-btn").forEach((b) => b.addEventListener("click", () => { statusFilter = b.dataset.s; render(); }));
    root.querySelectorAll(".g169-vm").forEach((b) => b.addEventListener("click", () => { viewMode = b.dataset.vm; render(); }));
    root.querySelector("#g169-topic")?.addEventListener("change", (e) => { topicFilter = e.target.value; render(); });
    root.querySelector("#g169-week")?.addEventListener("change", (e) => { weekFilter = e.target.value; render(); });
    root.querySelector("#g169-sort")?.addEventListener("change", (e) => { sortBy = e.target.value; render(); });
    root.querySelector("#g169-hide-prem")?.addEventListener("change", (e) => { hidePremium = e.target.checked; render(); });
    root.querySelector("#g169-search")?.addEventListener("input", (e) => {
      searchText = e.target.value;
      render();
      const inp = root.querySelector("#g169-search");
      if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    });

    // Table row bindings
    root.querySelectorAll(".g169-chk").forEach((cb) => {
      cb.addEventListener("click", (e) => e?.stopPropagation?.());
      cb.addEventListener("change", () => {
        setStatus(Number(cb.dataset.id), cb.checked ? "solved" : "todo", cb);
        render();
      });
    });
    root.querySelectorAll(".g169-lc-link").forEach((a) => a.addEventListener("click", (e) => e?.stopPropagation?.()));
    root.querySelectorAll(".g169-open-btn").forEach((b) => {
      b.addEventListener("click", (e) => {
        e?.stopPropagation?.();
        openProblem(Number(b.dataset.id));
      });
    });
    root.querySelectorAll(".g169-row").forEach((tr) => {
      tr.addEventListener("click", () => openProblem(Number(tr.dataset.id)));
    });

    // Workbench bindings
    if (activeItem) {
      bindPrereqHandlers(root, null);
      root.querySelector("#g169-close-wb")?.addEventListener("click", () => { stopTimer(); activeId = null; render(); });
      root.querySelector("#g169-timer-toggle")?.addEventListener("click", () => {
        if (timerRunning) stopTimer();
        else startTimer();
        render();
      });
      root.querySelector("#g169-timer-reset")?.addEventListener("click", () => {
        stopTimer();
        timerSecs = (activeItem.duration || 20) * 60;
        render();
      });
      root.querySelectorAll(".g169-st-btn").forEach((b) => {
        b.addEventListener("click", () => {
          setStatus(activeItem.id, b.dataset.st, b);
          render();
        });
      });
      root.querySelector("#g169-lang")?.addEventListener("change", (e) => {
        editorLang = e.target.value;
        render();
      });
      root.querySelector("#g169-editor")?.addEventListener("input", (e) => {
        ensureStore().code[`${activeItem.id}:${editorLang}`] = e.target.value;
        saveProgress();
      });
      root.querySelector("#g169-stdin")?.addEventListener("input", (e) => { customStdin = e.target.value; });
      root.querySelector("#g169-notes")?.addEventListener("input", (e) => {
        ensureStore().notes[String(activeItem.id)] = e.target.value;
        saveProgress();
      });
      root.querySelector("#g169-reset-ed")?.addEventListener("click", () => {
        ensureStore().code[`${activeItem.id}:${editorLang}`] = starterStub(activeItem, editorLang);
        saveProgress();
        render();
      });
      root.querySelectorAll(".g169-ref-lang").forEach((b) => {
        b.addEventListener("click", () => { refLang = b.dataset.rl; render(); });
      });
      root.querySelector("#g169-copy-ref")?.addEventListener("click", () => {
        const refCode = refLang === "cpp" ? (activeItem.cpp || "") : (activeItem.python || "");
        if (!refCode) return;
        editorLang = refLang;
        ensureStore().code[`${activeItem.id}:${editorLang}`] = refCode;
        saveProgress();
        showToast("Copied reference solution to editor!", { skipWinCount: true });
        render();
      });
      root.querySelector("#g169-run")?.addEventListener("click", async () => {
        const ed = root.querySelector("#g169-editor");
        const out = root.querySelector("#g169-run-out");
        out.innerHTML = `<div class="callout">Running ${editorLang === "cpp" ? "C++17" : "Python 3"} code...</div>`;
        const res = await runCodeSmart({
          language: editorLang,
          code: ed ? ed.value : "",
          customInput: customStdin,
        });
        if (res.compileError || res.error || (res.stderr && !res.ok)) {
          runOutputHtml = `<div class="callout bad"><pre class="code-block" style="margin:0; white-space:pre-wrap;">${escapeHtml(res.compileError || res.error || res.stderr)}</pre></div>`;
        } else {
          const actual = res.stdout ?? "";
          runOutputHtml = `<div class="callout good"><strong>Output (${editorLang}${res.elapsedMs ? ` • ${res.elapsedMs}ms` : ""}):</strong><pre class="code-block" style="margin:6px 0 0; white-space:pre-wrap;">${escapeHtml(actual.trim() || "(empty output — add print() calls to inspect your result)")}</pre>${res.stderr ? `<pre class="code-block" style="margin:6px 0 0; color:var(--amber); white-space:pre-wrap;">${escapeHtml(res.stderr)}</pre>` : ""}</div>`;
        }
        out.innerHTML = runOutputHtml;
      });
      root.querySelector("#g169-pin-note")?.addEventListener("click", () => {
        APP_STATE.progress.pinnedPaperNotes = APP_STATE.progress.pinnedPaperNotes || [];
        const nid = `g169-${activeItem.id}`;
        if (!APP_STATE.progress.pinnedPaperNotes.some((n) => n.id === nid)) {
          APP_STATE.progress.pinnedPaperNotes.unshift({
            id: nid,
            topic: `Grind 169 #${activeItem.order}: ${activeItem.title} (${activeItem.difficulty})`,
            badge: `DSA • ${activeItem.topic}`,
            shortNotes: [
              activeItem.approach || `Pattern: ${activeItem.topic}`,
              ...(activeItem.constraints || []).slice(0, 3),
              ...(ensureStore().notes[String(activeItem.id)] ? [`My Note: ${ensureStore().notes[String(activeItem.id)]}`] : []),
            ],
            pinnedAt: new Date().toISOString().slice(0, 10),
          });
          saveProgress();
          showToast(`Pinned #${activeItem.id} ${activeItem.title} to Short Notes!`);
        } else {
          showToast("Already pinned in Short Notes!", { skipWinCount: true });
        }
      });
      root.querySelector("#g169-prev")?.addEventListener("click", () => {
        const p = data.find((x) => x.order === activeItem.order - 1);
        if (p) openProblem(p.id);
      });
      root.querySelector("#g169-next")?.addEventListener("click", () => {
        const n = data.find((x) => x.order === activeItem.order + 1);
        if (n) openProblem(n.id);
      });
    }
  }

  render();
  if (!data) {
    loadGrind169Data()
      .then((loaded) => {
        data = loaded;
        render();
      })
      .catch((err) => {
        loadError = err.message || "Fetch error";
        render();
      });
  }
}
