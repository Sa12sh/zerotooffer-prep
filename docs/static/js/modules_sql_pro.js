// Dedicated SQL & Database Engineering Pro Tab (Zero → Principal)
import {
  SQL_ANOMALY_SCENARIOS,
  SQL_DIALECT_CHEATSHEET,
  SQL_INDEX_SIMULATOR_CASES,
  SQL_ISOLATION_MATRIX,
  SQL_PRO_CHALLENGES,
  SQL_PRO_LESSONS,
  SQL_PRO_QUIZ,
  SQL_PRO_SCHEMAS,
  SQL_SANDBOX_STARTERS,
} from "../data/sql_pro_mastery.js?v=1798803080";
import { APP_STATE, burstCelebration, escapeHtml, formatRichText, saveProgress, showToast } from "./app.js?v=1798803080";
import { bindOptionAutopsyHandlers, recordWrongAttemptToSRS, renderOptionAutopsy } from "./option_autopsy_ui.js?v=1798803080";
import { runCustomSqlSmart } from "./runtime_client.js?v=1798803080";

function getSchemaById(id) {
  return SQL_PRO_SCHEMAS.find((s) => s.id === id) || SQL_PRO_SCHEMAS[0];
}

function renderResultTable(columns, rows, maxRows = 50) {
  if (!columns || !columns.length) {
    return `<div class="muted" style="font-size:0.84rem; padding:10px 0;">Statement executed cleanly (0 result columns returned).</div>`;
  }
  const shown = rows.slice(0, maxRows);
  return `
    <div style="overflow-x:auto; border:1px solid var(--border); border-radius:10px; background:var(--bg-soft);">
      <table class="data-table" style="margin:0; font-size:0.82rem;">
        <thead><tr>${columns.map((c) => `<th>${escapeHtml(c)}</th>`).join("")}</tr></thead>
        <tbody>
          ${
            shown.length
              ? shown
                  .map(
                    (r) =>
                      `<tr>${r
                        .map((v) =>
                          v === "NULL" || v === null
                            ? `<td><span class="muted" style="font-style:italic;">NULL</span></td>`
                            : `<td>${escapeHtml(String(v))}</td>`
                        )
                        .join("")}</tr>`
                  )
                  .join("")
              : `<tr><td colspan="${columns.length}" class="muted" style="text-align:center;">0 rows returned</td></tr>`
          }
        </tbody>
      </table>
    </div>
  `;
}

function renderErdSvg(schema) {
  const tables = schema.tables;
  const cols = Math.min(3, Math.max(2, Math.ceil(tables.length / 2)));
  const cardW = 240;
  const gapX = 48;
  const gapY = 34;
  const padX = 24;
  const padY = 20;

  const positions = {};
  const rowHeights = {};
  tables.forEach((t, idx) => {
    const r = Math.floor(idx / cols);
    const h = 38 + t.columns.length * 20;
    rowHeights[r] = Math.max(rowHeights[r] || 0, h);
  });

  tables.forEach((t, idx) => {
    const r = Math.floor(idx / cols);
    const c = idx % cols;
    let y = padY;
    for (let rr = 0; rr < r; rr += 1) y += (rowHeights[rr] || 120) + gapY;
    positions[t.name] = {
      x: padX + c * (cardW + gapX),
      y,
      w: cardW,
      h: 36 + t.columns.length * 20,
    };
  });

  const maxX = Math.max(...Object.values(positions).map((p) => p.x + p.w)) + padX;
  const maxY = Math.max(...Object.values(positions).map((p) => p.y + p.h)) + padY;

  const lines = (schema.relations || [])
    .map((rel) => {
      const [ft] = rel.from.split(".");
      const [tt] = rel.to.split(".");
      const a = positions[ft];
      const b = positions[tt];
      if (!a || !b) return "";
      if (ft === tt) {
        return `<path d="M ${a.x + a.w} ${a.y + 42} C ${a.x + a.w + 34} ${a.y + 20}, ${a.x + a.w + 34} ${a.y + 84}, ${a.x + a.w} ${a.y + 66}" fill="none" stroke="rgba(110,125,247,0.7)" stroke-width="1.6" stroke-dasharray="4 3"/>`;
      }
      const x1 = a.x + a.w / 2;
      const y1 = a.y + a.h / 2;
      const x2 = b.x + b.w / 2;
      const y2 = b.y + b.h / 2;
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(92,200,223,0.45)" stroke-width="1.6" stroke-dasharray="4 3"/>`;
    })
    .join("");

  const boxes = tables
    .map((t) => {
      const p = positions[t.name];
      const rows = t.columns
        .map(
          (col, ci) => `
          <text x="${p.x + 10}" y="${p.y + 46 + ci * 20}" fill="${col.pk ? "#34d399" : col.fk ? "#7dd3fc" : "currentColor"}" font-size="11" font-family="JetBrains Mono, monospace">
            ${col.pk ? "PK " : col.fk ? "FK " : "   "}${escapeHtml(col.name)}
          </text>
          <text x="${p.x + p.w - 10}" y="${p.y + 46 + ci * 20}" text-anchor="end" fill="#8b95a7" font-size="10" font-family="JetBrains Mono, monospace">
            ${escapeHtml(col.type)}
          </text>
        `
        )
        .join("");
      return `
        <g>
          <rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="9" fill="var(--bg-card)" stroke="var(--border-strong)" stroke-width="1"/>
          <rect x="${p.x}" y="${p.y}" width="${p.w}" height="28" rx="9" fill="var(--accent-soft)"/>
          <line x1="${p.x}" y1="${p.y + 28}" x2="${p.x + p.w}" y2="${p.y + 28}" stroke="var(--border)" stroke-width="1"/>
          <text x="${p.x + 12}" y="${p.y + 18}" fill="currentColor" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace">${escapeHtml(t.name)}</text>
          ${rows}
        </g>
      `;
    })
    .join("");

  return `
    <div style="overflow-x:auto; border:1px solid var(--border); border-radius:12px; background:var(--bg-soft); padding:10px;">
      <svg viewBox="0 0 ${maxX} ${maxY}" style="width:100%; min-width:540px; height:auto; display:block; color:var(--text);">
        ${lines}
        ${boxes}
      </svg>
    </div>
  `;
}

function toCsv(columns, rows) {
  const esc = (v) => {
    const s = v === null || v === undefined ? "" : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [columns.map(esc).join(","), ...rows.map((r) => r.map(esc).join(","))].join("\n");
}

function ensureSqlProProgress() {
  if (!Array.isArray(APP_STATE.progress.sqlProLessons)) APP_STATE.progress.sqlProLessons = [];
  if (!Array.isArray(APP_STATE.progress.sqlProSolved)) APP_STATE.progress.sqlProSolved = [];
  if (!APP_STATE.progress.sqlProDrafts || typeof APP_STATE.progress.sqlProDrafts !== "object") {
    APP_STATE.progress.sqlProDrafts = {};
  }
}

export function renderSqlProModule(root) {
  ensureSqlProProgress();
  let subtab = APP_STATE._sqlProSubtab || "roadmap";
  APP_STATE._sqlProSubtab = null;

  let erdSchemaId = "hr";
  let lessonPhase = "All";
  let selectedLessonId = SQL_PRO_LESSONS[0].id;

  // Arena state
  let activeChallengeId = null;
  let arenaDiff = "All";
  let arenaSchema = "All";
  let arenaStatus = "All";
  let arenaLastRun = null;
  let arenaShowHint = false;
  let arenaShowSol = false;

  // Sandbox state
  let sbSchemaId = "hr";
  let sbQuery = SQL_SANDBOX_STARTERS.hr[0].sql;
  let sbLastRun = null;

  // Tuning / ACID Lab state
  let activeIndexCaseId = SQL_INDEX_SIMULATOR_CASES[0].id;
  let activeAnomalyId = SQL_ANOMALY_SCENARIOS[0].id;
  let anomalyStep = 1;

  // Quiz state
  let quizFilter = "All";

  function getStats() {
    const doneLessons = new Set(APP_STATE.progress.sqlProLessons || []).size;
    const solved = new Set(APP_STATE.progress.sqlProSolved || []).size;
    const quizBest = APP_STATE.progress.quizScores?.sqlPro || "—";
    return { doneLessons, solved, quizBest };
  }

  function pinLessonShortNote(lesson) {
    APP_STATE.progress.pinnedPaperNotes = APP_STATE.progress.pinnedPaperNotes || [];
    const exists = APP_STATE.progress.pinnedPaperNotes.some((n) => n.id === `pin-${lesson.id}`);
    if (exists) {
      showToast("Already pinned to Short Notes!", { skipWinCount: true });
      return;
    }
    APP_STATE.progress.pinnedPaperNotes.unshift({
      id: `pin-${lesson.id}`,
      source: "SQL & DB Pro",
      title: lesson.title,
      body: lesson.shortNote || lesson.summary,
      pinnedAt: new Date().toISOString().slice(0, 10),
    });
    saveProgress();
    showToast("Pinned SQL short note to Short Notes & Formulas!");
  }

  function draw() {
    const { doneLessons, solved, quizBest } = getStats();
    root.innerHTML = `
      <div class="subtabs">
        <button type="button" class="subtab ${subtab === "roadmap" ? "active" : ""}" data-st="roadmap">🗺️ 0. Roadmap &amp; ERD</button>
        <button type="button" class="subtab ${subtab === "lessons" ? "active" : ""}" data-st="lessons">📘 1. Lessons (${doneLessons}/${SQL_PRO_LESSONS.length})</button>
        <button type="button" class="subtab ${subtab === "arena" ? "active" : ""}" data-st="arena">🧪 2. SQL Challenges (${solved}/${SQL_PRO_CHALLENGES.length})</button>
        <button type="button" class="subtab ${subtab === "sandbox" ? "active" : ""}" data-st="sandbox">⚡ 3. Free SQL &amp; EXPLAIN Lab</button>
        <button type="button" class="subtab ${subtab === "internals" ? "active" : ""}" data-st="internals">🏎️ 4. Indexing &amp; ACID Lab</button>
        <button type="button" class="subtab ${subtab === "quiz" ? "active" : ""}" data-st="quiz">🎯 5. Pro Quiz (${SQL_PRO_QUIZ.length} Qs)</button>
      </div>
      <div id="sqlp-body"></div>
    `;

    root.querySelectorAll(".subtab").forEach((b) => {
      b.addEventListener("click", () => {
        subtab = b.dataset.st;
        draw();
      });
    });

    const body = root.querySelector("#sqlp-body");
    if (subtab === "roadmap") renderRoadmap(body, { doneLessons, solved, quizBest });
    else if (subtab === "lessons") renderLessons(body);
    else if (subtab === "arena") renderArena(body);
    else if (subtab === "sandbox") renderSandbox(body);
    else if (subtab === "internals") renderInternals(body);
    else renderQuiz(body);
  }

  function renderRoadmap(container, { doneLessons, solved, quizBest }) {
    const schema = getSchemaById(erdSchemaId);
    const totalPct = Math.round(((doneLessons + solved) / (SQL_PRO_LESSONS.length + SQL_PRO_CHALLENGES.length)) * 100);
    container.innerHTML = `
      <div class="stack-md">
        <div class="hero-banner">
          <div class="row-wrap" style="justify-content:space-between; align-items:flex-start; gap:16px;">
            <div>
              <span class="badge green">SQLITE WASM LIVE ENGINE • ZERO → PRINCIPAL DATABASE ENGINEER</span>
              <h2 style="margin:8px 0 6px;">SQL &amp; Database Engineering Pro Studio</h2>
              <p class="muted" style="margin:0; max-width:860px;">
                Master real production SQL directly in your browser across <strong>4 enterprise schemas</strong>, <strong>12 deep engineering lessons</strong> (Joins, Window Frames, Recursive CTEs, B+ Tree Indexing, EXPLAIN Plans, MVCC/ACID &amp; Sharding), <strong>32 live-graded challenges</strong>, and <strong>36 senior interview MCQs</strong>.
              </p>
              <div class="row-wrap" style="margin-top:14px; gap:8px;">
                <button type="button" class="btn-primary" id="sqlp-go-arena">Start Live SQL Challenges →</button>
                <button type="button" class="btn-secondary" id="sqlp-go-lessons">Read Phase 1 Lessons</button>
                <button type="button" class="btn-secondary" id="sqlp-go-sandbox">Open EXPLAIN Sandbox</button>
              </div>
            </div>
            <div style="min-width:220px;">
              <div class="row-wrap" style="justify-content:space-between; font-size:0.82rem; margin-bottom:4px;">
                <span class="muted">Overall SQL Mastery</span>
                <strong>${totalPct}%</strong>
              </div>
              <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${totalPct}%"></div></div>
              <div class="sqlp-kpi-mini">
                <div><strong>${doneLessons}/${SQL_PRO_LESSONS.length}</strong><span class="muted">Lessons</span></div>
                <div><strong>${solved}/${SQL_PRO_CHALLENGES.length}</strong><span class="muted">Challenges</span></div>
                <div><strong>${escapeHtml(String(quizBest))}</strong><span class="muted">Quiz Best</span></div>
              </div>
            </div>
          </div>
        </div>

        <!-- 5-Phase Professional Track -->
        <div class="sqlp-phase-grid">
          ${[
            { tag: "Phase 1", title: "Foundations & NULLs", desc: "F-W-G-H-S-D-O-L order, 3-valued NULL logic, all 6 joins, NOT EXISTS anti-joins.", tab: "lessons", phase: "Phase 1 • Foundations" },
            { tag: "Phase 2", title: "Analytics & Windows", desc: "CASE pivoting, CTEs, WITH RECURSIVE, DENSE_RANK, LAG/LEAD, LAST_VALUE frame fix.", tab: "lessons", phase: "Phase 2 • Analytics" },
            { tag: "Phase 3", title: "Schema & Integrity", desc: "Constraints, UPSERTs, 1NF→BCNF, functional dependencies, OLTP vs Star Schema.", tab: "lessons", phase: "Phase 3 • Engineering" },
            { tag: "Phase 4", title: "Indexes & EXPLAIN", desc: "B+ Trees, Leftmost Prefix, covering indexes, SARGability & keyset pagination.", tab: "internals" },
            { tag: "Phase 5", title: "ACID, MVCC & Scale", desc: "Isolation levels, Write Skew, deadlocks, partitioning, replicas & N+1 fixes.", tab: "internals" },
          ]
            .map(
              (p) => `
            <button type="button" class="sqlp-phase-card" data-jump-st="${p.tab}" data-phase="${escapeHtml(p.phase || "")}">
              <span class="badge">${p.tag}</span>
              <strong>${p.title}</strong>
              <span class="muted" style="font-size:0.8rem; line-height:1.45;">${p.desc}</span>
            </button>
          `
            )
            .join("")}
        </div>

        <!-- Live Enterprise ERD Viewer -->
        <div class="card stack-sm">
          <div class="row-wrap" style="justify-content:space-between; align-items:center; gap:10px;">
            <div>
              <span class="badge">LIVE PRACTICE SCHEMAS &amp; ERD</span>
              <h3 style="margin:6px 0 2px;">${escapeHtml(schema.name)}</h3>
              <p class="muted" style="margin:0; font-size:0.84rem;">${escapeHtml(schema.summary)}</p>
            </div>
            <div class="row-wrap" style="gap:6px;">
              ${SQL_PRO_SCHEMAS.map(
                (s) =>
                  `<button type="button" class="btn-sm ${s.id === erdSchemaId ? "btn-primary" : "btn-secondary"} sqlp-erd-btn" data-sid="${s.id}">${escapeHtml(s.id.toUpperCase())}</button>`
              ).join("")}
            </div>
          </div>
          ${renderErdSvg(schema)}
          <div class="row-wrap" style="gap:8px; font-size:0.78rem;">
            <span style="color:#34d399;">● PK = Primary Key</span>
            <span style="color:#7dd3fc;">● FK = Foreign Key</span>
            <span class="muted">Dashed lines show N:1 / M:N / Self-Join relationships.</span>
          </div>
        </div>

        <!-- SQL Dialect Cheat Sheet -->
        <div class="card stack-sm">
          <div>
            <span class="badge">CROSS-ENGINE PRODUCTION REFERENCE</span>
            <h3 style="margin:6px 0 2px;">PostgreSQL vs MySQL 8 vs SQLite vs SQL Server</h3>
          </div>
          <div style="overflow-x:auto;">
            <table class="data-table" style="font-size:0.82rem;">
              <thead><tr><th>Feature</th><th>PostgreSQL</th><th>MySQL 8</th><th>SQLite</th><th>SQL Server</th></tr></thead>
              <tbody>
                ${SQL_DIALECT_CHEATSHEET.map(
                  (r) => `
                  <tr>
                    <td><strong>${escapeHtml(r.feature)}</strong></td>
                    <td><code>${escapeHtml(r.postgres)}</code></td>
                    <td><code>${escapeHtml(r.mysql)}</code></td>
                    <td><code>${escapeHtml(r.sqlite)}</code></td>
                    <td><code>${escapeHtml(r.sqlserver)}</code></td>
                  </tr>
                `
                ).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    container.querySelector("#sqlp-go-arena")?.addEventListener("click", () => {
      subtab = "arena";
      draw();
    });
    container.querySelector("#sqlp-go-lessons")?.addEventListener("click", () => {
      subtab = "lessons";
      draw();
    });
    container.querySelector("#sqlp-go-sandbox")?.addEventListener("click", () => {
      subtab = "sandbox";
      draw();
    });
    container.querySelectorAll(".sqlp-erd-btn").forEach((b) => {
      b.addEventListener("click", () => {
        erdSchemaId = b.dataset.sid;
        draw();
      });
    });
    container.querySelectorAll(".sqlp-phase-card").forEach((c) => {
      c.addEventListener("click", () => {
        subtab = c.dataset.jumpSt;
        if (c.dataset.phase) {
          lessonPhase = c.dataset.phase;
          const first = SQL_PRO_LESSONS.find((l) => l.stage === lessonPhase);
          if (first) selectedLessonId = first.id;
        }
        draw();
      });
    });
  }

  function renderLessons(container) {
    const doneSet = new Set(APP_STATE.progress.sqlProLessons || []);
    const phases = ["All", ...new Set(SQL_PRO_LESSONS.map((l) => l.stage))];
    const list = SQL_PRO_LESSONS.filter((l) => lessonPhase === "All" || l.stage === lessonPhase);
    const active = list.find((l) => l.id === selectedLessonId) || list[0] || SQL_PRO_LESSONS[0];
    selectedLessonId = active.id;
    const isDone = doneSet.has(active.id);

    container.innerHTML = `
      <div class="sqlp-lessons-grid">
        <!-- Left Lesson Index -->
        <div class="card stack-sm" style="padding:14px;">
          <div class="row-wrap" style="gap:4px;">
            ${phases
              .map(
                (p) =>
                  `<button type="button" class="btn-sm ${lessonPhase === p ? "btn-primary" : "btn-secondary"} sqlp-lph-btn" data-ph="${escapeHtml(p)}" style="font-size:0.72rem; padding:4px 8px;">${escapeHtml(p === "All" ? "All (12)" : p.split("•")[0].trim())}</button>`
              )
              .join("")}
          </div>
          <div class="stack-sm" style="gap:5px; margin-top:4px;">
            ${list
              .map((l) => {
                const done = doneSet.has(l.id);
                return `
                  <button type="button" class="sqlp-lesson-item ${l.id === active.id ? "active" : ""}" data-lid="${l.id}">
                    <span class="sqlp-dot ${done ? "done" : ""}">${done ? "✓" : ""}</span>
                    <span style="min-width:0; text-align:left;">
                      <strong style="display:block; font-size:0.83rem;">${escapeHtml(l.title)}</strong>
                      <span class="muted" style="font-size:0.72rem;">${escapeHtml(l.stage)}</span>
                    </span>
                  </button>
                `;
              })
              .join("")}
          </div>
        </div>

        <!-- Right Reading Panel -->
        <div class="card stack-md">
          <div class="row-wrap" style="justify-content:space-between; align-items:flex-start; gap:10px;">
            <div>
              <div class="row-wrap" style="gap:6px; margin-bottom:6px;">
                <span class="badge">${escapeHtml(active.stage)}</span>
                <span class="badge ${isDone ? "green" : ""}">${isDone ? "✓ Completed" : "In Progress"}</span>
              </div>
              <h2 style="margin:0;">${escapeHtml(active.title)}</h2>
              <p class="muted" style="margin:6px 0 0;">${escapeHtml(active.summary)}</p>
              <div class="muted" style="font-size:0.8rem; margin-top:6px;"><strong>Prerequisite:</strong> ${escapeHtml(active.prerequisite)}</div>
            </div>
            <div class="row-wrap" style="gap:6px;">
              <button type="button" class="btn-secondary btn-sm" id="sqlp-pin-note">📌 Pin Short Note</button>
              <button type="button" class="${isDone ? "btn-secondary" : "btn-primary"} btn-sm" id="sqlp-toggle-lesson">${isDone ? "✓ Completed (Undo)" : "Mark Complete"}</button>
            </div>
          </div>

          ${
            active.id === "sql-l01"
              ? `<div class="callout" style="margin:0;">
                  <strong style="display:block; margin-bottom:8px;">Actual SQL Execution Order (Memorize This!)</strong>
                  <div class="row-wrap" style="gap:6px;">
                    ${["1. FROM / JOIN", "2. WHERE", "3. GROUP BY", "4. HAVING", "5. SELECT", "6. DISTINCT", "7. ORDER BY", "8. LIMIT"]
                      .map((st) => `<span class="badge">${st}</span>`)
                      .join(`<span class="muted">→</span>`)}
                  </div>
                </div>`
              : ""
          }

          <div>
            <h4 style="margin:0 0 8px;">Core Engineering Principles</h4>
            <ul style="margin:0; padding-left:18px; display:flex; flex-direction:column; gap:6px; font-size:0.9rem;">
              ${active.keyTakeaways.map((t) => `<li>${formatRichText(t)}</li>`).join("")}
            </ul>
          </div>

          <div>
            <h4 style="margin:0 0 6px;">Production Pattern</h4>
            <pre class="code-block" style="margin:0; font-size:0.84rem; overflow-x:auto;">${escapeHtml(active.syntaxExample)}</pre>
          </div>

          <div class="grid-2" style="gap:12px;">
            <div class="callout bad" style="margin:0;">
              <strong style="font-size:0.82rem;">✗ Anti-Pattern (Avoid)</strong>
              <pre style="margin:6px 0 0; font-family:var(--font-mono); font-size:0.78rem; white-space:pre-wrap;">${escapeHtml(active.badExample)}</pre>
            </div>
            <div class="callout good" style="margin:0;">
              <strong style="font-size:0.82rem;">✓ Pro Rewrite</strong>
              <pre style="margin:6px 0 0; font-family:var(--font-mono); font-size:0.78rem; white-space:pre-wrap;">${escapeHtml(active.proExample)}</pre>
            </div>
          </div>

          <div class="callout warn" style="margin:0;">
            <strong>Interview Trap:</strong> ${formatRichText(active.interviewTrap)}
          </div>

          <div class="row-wrap" style="justify-content:space-between; padding-top:10px; border-top:1px solid var(--border);">
            <button type="button" class="btn-secondary btn-sm" id="sqlp-prev-lesson">← Previous Lesson</button>
            <button type="button" class="btn-primary btn-sm" id="sqlp-next-lesson">Next Lesson →</button>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll(".sqlp-lph-btn").forEach((b) => {
      b.addEventListener("click", () => {
        lessonPhase = b.dataset.ph;
        draw();
      });
    });
    container.querySelectorAll(".sqlp-lesson-item").forEach((b) => {
      b.addEventListener("click", () => {
        selectedLessonId = b.dataset.lid;
        draw();
      });
    });
    container.querySelector("#sqlp-pin-note")?.addEventListener("click", () => pinLessonShortNote(active));
    container.querySelector("#sqlp-toggle-lesson")?.addEventListener("click", () => {
      const set = new Set(APP_STATE.progress.sqlProLessons || []);
      if (set.has(active.id)) set.delete(active.id);
      else {
        set.add(active.id);
        showToast(`Lesson complete (${set.size}/${SQL_PRO_LESSONS.length})!`);
      }
      APP_STATE.progress.sqlProLessons = Array.from(set);
      saveProgress();
      draw();
    });
    const idx = SQL_PRO_LESSONS.findIndex((l) => l.id === active.id);
    container.querySelector("#sqlp-prev-lesson")?.addEventListener("click", () => {
      lessonPhase = "All";
      selectedLessonId = SQL_PRO_LESSONS[(idx - 1 + SQL_PRO_LESSONS.length) % SQL_PRO_LESSONS.length].id;
      draw();
    });
    container.querySelector("#sqlp-next-lesson")?.addEventListener("click", () => {
      lessonPhase = "All";
      selectedLessonId = SQL_PRO_LESSONS[(idx + 1) % SQL_PRO_LESSONS.length].id;
      draw();
    });
  }

  function renderArena(container) {
    const solvedSet = new Set(APP_STATE.progress.sqlProSolved || []);
    const filtered = SQL_PRO_CHALLENGES.filter((c) => {
      if (arenaDiff !== "All" && c.difficulty !== arenaDiff) return false;
      if (arenaSchema !== "All" && c.schemaId !== arenaSchema) return false;
      if (arenaStatus === "Solved" && !solvedSet.has(c.id)) return false;
      if (arenaStatus === "Todo" && solvedSet.has(c.id)) return false;
      return true;
    });

    if (activeChallengeId) {
      const ch = SQL_PRO_CHALLENGES.find((c) => c.id === activeChallengeId);
      if (!ch) {
        activeChallengeId = null;
        return renderArena(container);
      }
      const schema = getSchemaById(ch.schemaId);
      const isSolved = solvedSet.has(ch.id);
      const draft = APP_STATE.progress.sqlProDrafts[ch.id] ?? ch.starter;
      const chIdx = SQL_PRO_CHALLENGES.findIndex((c) => c.id === ch.id);

      container.innerHTML = `
        <div class="stack-sm">
          <div class="card" style="padding:12px 16px;">
            <div class="row-wrap" style="justify-content:space-between; gap:10px;">
              <div class="row-wrap" style="gap:8px;">
                <button type="button" class="btn-secondary btn-sm" id="sqlp-back-list">← All ${SQL_PRO_CHALLENGES.length} Challenges</button>
                <span class="badge ${ch.difficulty === "Staff" ? "red" : ch.difficulty === "Hard" ? "amber" : ch.difficulty === "Intermediate" ? "" : "green"}">${escapeHtml(ch.difficulty)}</span>
                <span class="badge">${escapeHtml(schema.id.toUpperCase())}</span>
                <span class="badge">${escapeHtml(ch.topic)}</span>
                ${isSolved ? `<span class="badge green">✓ Solved</span>` : ""}
              </div>
              <div class="row-wrap" style="gap:6px;">
                <button type="button" class="btn-secondary btn-sm" id="sqlp-ch-prev">← Prev</button>
                <button type="button" class="btn-secondary btn-sm" id="sqlp-ch-next">Next →</button>
              </div>
            </div>
          </div>

          <div class="sqlp-split-grid">
            <!-- Left: Prompt & Schema Inspector -->
            <div class="card stack-sm">
              <h2 style="margin:0;">${escapeHtml(ch.id.toUpperCase())}: ${escapeHtml(ch.title)}</h2>
              <div style="font-size:0.94rem; line-height:1.6;">${formatRichText(ch.prompt)}</div>
              <div class="muted" style="font-size:0.8rem;"><strong>Order matters:</strong> ${ch.orderSensitive ? "Yes (include exact ORDER BY)" : "No"} • <strong>Real-world use:</strong> ${escapeHtml(ch.realWorldUse)}</div>

              <div class="sqlp-schema-mini">
                <div class="muted" style="font-size:0.74rem; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; margin-bottom:6px;">Tables in ${escapeHtml(schema.name)}</div>
                ${schema.tables
                  .map(
                    (t) => `
                  <div style="font-size:0.78rem; padding:4px 0; border-bottom:1px solid var(--border);">
                    <strong style="font-family:var(--font-mono); color:var(--accent-hover);">${escapeHtml(t.name)}</strong>
                    <span class="muted" style="font-family:var(--font-mono);"> (${t.columns.map((c) => `${c.name}${c.pk ? "*" : ""}`).join(", ")})</span>
                  </div>
                `
                  )
                  .join("")}
              </div>

              <div class="row-wrap" style="gap:6px;">
                <button type="button" class="btn-secondary btn-sm" id="sqlp-toggle-hint">${arenaShowHint ? "Hide Hint" : "💡 Show Hint"}</button>
                <button type="button" class="btn-secondary btn-sm" id="sqlp-toggle-sol">${arenaShowSol ? "Hide Solution" : "👁 View Solution"}</button>
              </div>

              ${arenaShowHint ? `<div class="callout" style="margin:0; font-size:0.85rem;"><strong>Hint:</strong> ${formatRichText(ch.hint)}</div>` : ""}
              ${
                arenaShowSol
                  ? `<div class="callout good" style="margin:0; font-size:0.84rem;">
                      <strong>Reference Solution:</strong>
                      <pre style="margin:6px 0; font-family:var(--font-mono); font-size:0.79rem; white-space:pre-wrap;">${escapeHtml(ch.solution)}</pre>
                      <div>${formatRichText(ch.explanation)}</div>
                    </div>`
                  : ""
              }
            </div>

            <!-- Right: Live SQLite Editor & Grader -->
            <div class="card stack-sm">
              <div class="row-wrap" style="justify-content:space-between;">
                <span class="muted" style="font-size:0.78rem;">SQLite 3 (WASM) • Press <code>Ctrl+Enter</code> to run &amp; grade</span>
                <button type="button" class="btn-secondary btn-sm" id="sqlp-reset-sql">↺ Reset Starter</button>
              </div>
              <textarea id="sqlp-editor" class="code-editor" spellcheck="false" style="min-height:190px; font-family:var(--font-mono); font-size:0.86rem; width:100%;">${escapeHtml(draft)}</textarea>
              <div class="row-wrap" style="gap:8px;">
                <button type="button" class="btn-primary" id="sqlp-run-btn">▶ Run &amp; Grade</button>
                <button type="button" class="btn-secondary" id="sqlp-explain-btn">🔍 EXPLAIN Plan</button>
              </div>
              <div id="sqlp-output"></div>
            </div>
          </div>
        </div>
      `;

      const editor = container.querySelector("#sqlp-editor");
      const outEl = container.querySelector("#sqlp-output");

      const paintResult = (res, wasExplain) => {
        if (!res) {
          outEl.innerHTML = "";
          return;
        }
        if (!res.ok) {
          outEl.innerHTML = `<div class="callout bad" style="margin:0; font-size:0.84rem;">${escapeHtml(res.error)}</div>`;
          return;
        }
        if (wasExplain) {
          outEl.innerHTML = `
            <div class="stack-sm">
              <div class="row-wrap" style="justify-content:space-between;">
                <span class="badge">EXPLAIN QUERY PLAN</span>
                <span class="muted" style="font-size:0.78rem;">${res.elapsedMs} ms</span>
              </div>
              ${renderResultTable(res.explainColumns, res.explainRows, 30)}
              ${(res.explainTips || []).map((t) => `<div class="callout" style="margin:0; font-size:0.82rem;">${escapeHtml(t)}</div>`).join("")}
            </div>
          `;
          return;
        }
        outEl.innerHTML = `
          <div class="stack-sm">
            <div class="callout ${res.passed ? "good" : "warn"}" style="margin:0; font-size:0.86rem;">
              <strong>${res.passed ? "✓ PASSED — Exact Match!" : "Not Quite — Compare Output Below"}</strong>
              <span class="muted" style="margin-left:10px; font-size:0.78rem;">${res.rowCount} row(s) • ${res.elapsedMs} ms</span>
            </div>
            <div>
              <div class="muted" style="font-size:0.74rem; margin-bottom:4px;">YOUR OUTPUT</div>
              ${renderResultTable(res.columns, res.rows, 30)}
            </div>
            ${
              !res.passed && res.expectedColumns?.length
                ? `<div>
                    <div class="muted" style="font-size:0.74rem; margin-bottom:4px;">EXPECTED OUTPUT</div>
                    ${renderResultTable(res.expectedColumns, res.expectedRows, 20)}
                  </div>`
                : ""
            }
          </div>
        `;
      };

      if (arenaLastRun) paintResult(arenaLastRun.res, arenaLastRun.explain);

      const execQuery = async (explainMode = false) => {
        const sqlText = editor.value;
        APP_STATE.progress.sqlProDrafts[ch.id] = sqlText;
        saveProgress();
        outEl.innerHTML = `<div class="muted" style="font-size:0.84rem;">Running query in SQLite WASM...</div>`;
        const res = await runCustomSqlSmart({
          seedSql: schema.seedSql,
          query: sqlText,
          expectedQuery: ch.expectedQuery,
          orderSensitive: ch.orderSensitive,
          explain: explainMode,
        });
        arenaLastRun = { res, explain: explainMode };
        if (res.ok && !explainMode && res.passed) {
          const set = new Set(APP_STATE.progress.sqlProSolved || []);
          const firstTime = !set.has(ch.id);
          set.add(ch.id);
          APP_STATE.progress.sqlProSolved = Array.from(set);
          saveProgress();
          if (firstTime) {
            const arenaTab = root.querySelector('.subtab[data-st="arena"]');
            if (arenaTab) arenaTab.textContent = `🧪 2. SQL Challenges (${set.size}/${SQL_PRO_CHALLENGES.length})`;
            const badgeRow = container.querySelector("#sqlp-back-list")?.parentElement;
            if (badgeRow && !badgeRow.querySelector(".sqlp-solved-live")) {
              const b = document.createElement("span");
              b.className = "badge green sqlp-solved-live";
              b.textContent = "✓ Solved";
              badgeRow.appendChild(b);
            }
            burstCelebration();
            showToast(`Solved ${ch.id.toUpperCase()} (${set.size}/${SQL_PRO_CHALLENGES.length})!`);
          }
        }
        paintResult(res, explainMode);
      };

      editor?.addEventListener("input", () => {
        APP_STATE.progress.sqlProDrafts[ch.id] = editor.value;
      });
      editor?.addEventListener("keydown", (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
          e.preventDefault();
          execQuery(false);
        }
      });
      container.querySelector("#sqlp-run-btn")?.addEventListener("click", () => execQuery(false));
      container.querySelector("#sqlp-explain-btn")?.addEventListener("click", () => execQuery(true));
      container.querySelector("#sqlp-reset-sql")?.addEventListener("click", () => {
        delete APP_STATE.progress.sqlProDrafts[ch.id];
        editor.value = ch.starter;
        arenaLastRun = null;
        outEl.innerHTML = "";
        saveProgress();
      });
      container.querySelector("#sqlp-back-list")?.addEventListener("click", () => {
        activeChallengeId = null;
        arenaLastRun = null;
        arenaShowHint = false;
        arenaShowSol = false;
        draw();
      });
      container.querySelector("#sqlp-toggle-hint")?.addEventListener("click", () => {
        arenaShowHint = !arenaShowHint;
        draw();
      });
      container.querySelector("#sqlp-toggle-sol")?.addEventListener("click", () => {
        arenaShowSol = !arenaShowSol;
        draw();
      });
      container.querySelector("#sqlp-ch-prev")?.addEventListener("click", () => {
        activeChallengeId = SQL_PRO_CHALLENGES[(chIdx - 1 + SQL_PRO_CHALLENGES.length) % SQL_PRO_CHALLENGES.length].id;
        arenaLastRun = null;
        arenaShowHint = false;
        arenaShowSol = false;
        draw();
      });
      container.querySelector("#sqlp-ch-next")?.addEventListener("click", () => {
        activeChallengeId = SQL_PRO_CHALLENGES[(chIdx + 1) % SQL_PRO_CHALLENGES.length].id;
        arenaLastRun = null;
        arenaShowHint = false;
        arenaShowSol = false;
        draw();
      });
      return;
    }

    // List view
    container.innerHTML = `
      <div class="stack-sm">
        <div class="card" style="padding:14px 18px;">
          <div class="row-wrap" style="justify-content:space-between; gap:10px;">
            <div>
              <strong style="font-size:1.02rem;">Live SQL Challenge Arena — ${solvedSet.size} / ${SQL_PRO_CHALLENGES.length} Solved</strong>
              <span class="muted" style="font-size:0.82rem; margin-left:8px;">All 32 reference solutions verified on SQLite 3</span>
            </div>
            <div class="row-wrap" style="gap:6px;">
              ${["All", "Beginner", "Intermediate", "Hard", "Staff"]
                .map((d) => `<button type="button" class="btn-sm ${arenaDiff === d ? "btn-primary" : "btn-secondary"} sqlp-adiff" data-v="${d}">${d}</button>`)
                .join("")}
            </div>
          </div>
          <div class="row-wrap" style="gap:8px; margin-top:10px; font-size:0.8rem;">
            <span class="muted">Schema:</span>
            ${["All", "hr", "ecom", "bank", "saas"]
              .map((s) => `<button type="button" class="btn-sm ${arenaSchema === s ? "btn-primary" : "btn-secondary"} sqlp-asch" data-v="${s}">${s.toUpperCase()}</button>`)
              .join("")}
            <span class="muted" style="margin-left:10px;">Status:</span>
            ${["All", "Todo", "Solved"]
              .map((st) => `<button type="button" class="btn-sm ${arenaStatus === st ? "btn-primary" : "btn-secondary"} sqlp-ast" data-v="${st}">${st}</button>`)
              .join("")}
          </div>
        </div>

        <div class="card" style="padding:0; overflow-x:auto;">
          <table class="data-table" style="margin:0;">
            <thead><tr><th>Status</th><th>ID</th><th>Challenge</th><th>Topic</th><th>Schema</th><th>Level</th><th></th></tr></thead>
            <tbody>
              ${
                filtered.length
                  ? filtered
                      .map((c) => {
                        const ok = solvedSet.has(c.id);
                        return `
                          <tr>
                            <td><span class="badge ${ok ? "green" : ""}">${ok ? "✓ Done" : "Todo"}</span></td>
                            <td><code>${escapeHtml(c.id.toUpperCase())}</code></td>
                            <td><strong>${escapeHtml(c.title)}</strong></td>
                            <td class="muted">${escapeHtml(c.topic)}</td>
                            <td><span class="badge">${escapeHtml(c.schemaId.toUpperCase())}</span></td>
                            <td><span class="badge ${c.difficulty === "Staff" ? "red" : c.difficulty === "Hard" ? "amber" : c.difficulty === "Beginner" ? "green" : ""}">${escapeHtml(c.difficulty)}</span></td>
                            <td style="text-align:right;"><button type="button" class="btn-primary btn-sm sqlp-open-ch" data-cid="${c.id}">${ok ? "Review" : "Solve →"}</button></td>
                          </tr>
                        `;
                      })
                      .join("")
                  : `<tr><td colspan="7" class="muted" style="text-align:center; padding:22px;">No challenges match the current filter.</td></tr>`
              }
            </tbody>
          </table>
        </div>
      </div>
    `;

    container.querySelectorAll(".sqlp-adiff").forEach((b) =>
      b.addEventListener("click", () => {
        arenaDiff = b.dataset.v;
        draw();
      })
    );
    container.querySelectorAll(".sqlp-asch").forEach((b) =>
      b.addEventListener("click", () => {
        arenaSchema = b.dataset.v;
        draw();
      })
    );
    container.querySelectorAll(".sqlp-ast").forEach((b) =>
      b.addEventListener("click", () => {
        arenaStatus = b.dataset.v;
        draw();
      })
    );
    container.querySelectorAll(".sqlp-open-ch").forEach((b) =>
      b.addEventListener("click", () => {
        activeChallengeId = b.dataset.cid;
        arenaLastRun = null;
        arenaShowHint = false;
        arenaShowSol = false;
        draw();
      })
    );
  }

  function renderSandbox(container) {
    const schema = getSchemaById(sbSchemaId);
    const starters = SQL_SANDBOX_STARTERS[sbSchemaId] || [];

    container.innerHTML = `
      <div class="sqlp-sandbox-grid">
        <!-- Schema Inspector Sidebar -->
        <div class="card stack-sm" style="padding:14px;">
          <div class="row-wrap" style="gap:4px;">
            ${SQL_PRO_SCHEMAS.map(
              (s) =>
                `<button type="button" class="btn-sm ${s.id === sbSchemaId ? "btn-primary" : "btn-secondary"} sqlp-sb-sch" data-sid="${s.id}">${s.id.toUpperCase()}</button>`
            ).join("")}
          </div>
          <strong style="font-size:0.9rem;">${escapeHtml(schema.name)}</strong>
          <div class="stack-sm" style="gap:8px;">
            ${schema.tables
              .map(
                (t) => `
              <div style="border:1px solid var(--border); border-radius:8px; padding:8px 10px; background:var(--bg-soft);">
                <div class="row-wrap" style="justify-content:space-between;">
                  <code style="font-weight:700; color:var(--accent-hover);">${escapeHtml(t.name)}</code>
                  <button type="button" class="btn-secondary btn-sm sqlp-peek-tbl" data-tbl="${escapeHtml(t.name)}" style="padding:2px 6px; font-size:0.7rem;">SELECT *</button>
                </div>
                <div class="muted" style="font-family:var(--font-mono); font-size:0.72rem; margin-top:4px; line-height:1.5;">
                  ${t.columns.map((c) => `${escapeHtml(c.name)} <span style="opacity:.65;">${escapeHtml(c.type)}${c.pk ? " PK" : c.fk ? " FK" : ""}</span>`).join("<br>")}
                </div>
                <div class="muted" style="font-size:0.68rem; margin-top:5px;">Indexes: ${escapeHtml(t.indexes.join(" • "))}</div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>

        <!-- Query Runner -->
        <div class="card stack-sm">
          <div class="row-wrap" style="justify-content:space-between; gap:8px;">
            <div class="row-wrap" style="gap:6px;">
              ${starters
                .map(
                  (st, i) =>
                    `<button type="button" class="btn-secondary btn-sm sqlp-sb-starter" data-i="${i}">${escapeHtml(st.label)}</button>`
                )
                .join("")}
            </div>
            <span class="muted" style="font-size:0.76rem;">Fresh isolated DB per run</span>
          </div>

          <textarea id="sqlp-sb-editor" class="code-editor" spellcheck="false" style="min-height:175px; font-family:var(--font-mono); font-size:0.86rem; width:100%;">${escapeHtml(sbQuery)}</textarea>

          <div class="row-wrap" style="justify-content:space-between; gap:8px;">
            <div class="row-wrap" style="gap:8px;">
              <button type="button" class="btn-primary" id="sqlp-sb-run">▶ Run Query</button>
              <button type="button" class="btn-secondary" id="sqlp-sb-explain">🔍 EXPLAIN QUERY PLAN</button>
            </div>
            <div class="row-wrap" style="gap:6px;">
              <button type="button" class="btn-secondary btn-sm" id="sqlp-sb-copy-csv">📋 Copy CSV</button>
              <button type="button" class="btn-secondary btn-sm" id="sqlp-sb-dl-csv">⬇ Download CSV</button>
            </div>
          </div>

          <div id="sqlp-sb-out"></div>
        </div>
      </div>
    `;

    const ed = container.querySelector("#sqlp-sb-editor");
    const out = container.querySelector("#sqlp-sb-out");

    const paintSb = (res, explainMode) => {
      if (!res) return;
      if (!res.ok) {
        out.innerHTML = `<div class="callout bad" style="margin:0; font-size:0.84rem;">${escapeHtml(res.error)}</div>`;
        return;
      }
      if (explainMode) {
        out.innerHTML = `
          <div class="stack-sm">
            <div class="row-wrap" style="justify-content:space-between;">
              <span class="badge">EXPLAIN QUERY PLAN</span>
              <span class="muted" style="font-size:0.78rem;">${res.elapsedMs} ms</span>
            </div>
            ${renderResultTable(res.explainColumns, res.explainRows, 30)}
            ${(res.explainTips || []).map((t) => `<div class="callout" style="margin:0; font-size:0.82rem;">${escapeHtml(t)}</div>`).join("")}
            ${res.columns?.length ? `<div class="muted" style="font-size:0.74rem; margin-top:4px;">QUERY RESULT (${res.rowCount} rows)</div>${renderResultTable(res.columns, res.rows, 25)}` : ""}
          </div>
        `;
        return;
      }
      out.innerHTML = `
        <div class="stack-sm">
          <div class="row-wrap" style="justify-content:space-between;">
            <span class="badge green">✓ ${res.rowCount} row(s) returned</span>
            <span class="muted" style="font-size:0.78rem;">${res.elapsedMs} ms</span>
          </div>
          ${renderResultTable(res.columns, res.rows, 100)}
        </div>
      `;
    };

    if (sbLastRun) paintSb(sbLastRun.res, sbLastRun.explain);

    const runSb = async (explainMode = false) => {
      sbQuery = ed.value;
      out.innerHTML = `<div class="muted" style="font-size:0.84rem;">Executing in SQLite WASM...</div>`;
      const res = await runCustomSqlSmart({ seedSql: schema.seedSql, query: sbQuery, explain: explainMode });
      sbLastRun = { res, explain: explainMode };
      paintSb(res, explainMode);
    };

    container.querySelectorAll(".sqlp-sb-sch").forEach((b) =>
      b.addEventListener("click", () => {
        sbSchemaId = b.dataset.sid;
        sbQuery = SQL_SANDBOX_STARTERS[sbSchemaId]?.[0]?.sql || `SELECT * FROM ${getSchemaById(sbSchemaId).tables[0].name} LIMIT 10;`;
        sbLastRun = null;
        draw();
      })
    );
    container.querySelectorAll(".sqlp-peek-tbl").forEach((b) =>
      b.addEventListener("click", () => {
        ed.value = `SELECT * FROM ${b.dataset.tbl} LIMIT 25;`;
        runSb(false);
      })
    );
    container.querySelectorAll(".sqlp-sb-starter").forEach((b) =>
      b.addEventListener("click", () => {
        const st = starters[Number(b.dataset.i)];
        if (st) {
          ed.value = st.sql;
          sbQuery = st.sql;
        }
      })
    );
    ed?.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        runSb(false);
      }
    });
    container.querySelector("#sqlp-sb-run")?.addEventListener("click", () => runSb(false));
    container.querySelector("#sqlp-sb-explain")?.addEventListener("click", () => runSb(true));
    container.querySelector("#sqlp-sb-copy-csv")?.addEventListener("click", async () => {
      if (!sbLastRun?.res?.columns?.length) return showToast("Run a SELECT query first!", { skipWinCount: true });
      const csv = toCsv(sbLastRun.res.columns, sbLastRun.res.rows);
      try {
        await navigator.clipboard.writeText(csv);
        showToast("Copied result as CSV!", { skipWinCount: true });
      } catch {
        showToast("Clipboard blocked — use Download CSV.", { skipWinCount: true });
      }
    });
    container.querySelector("#sqlp-sb-dl-csv")?.addEventListener("click", () => {
      if (!sbLastRun?.res?.columns?.length) return showToast("Run a SELECT query first!", { skipWinCount: true });
      const csv = toCsv(sbLastRun.res.columns, sbLastRun.res.rows);
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `sql-${sbSchemaId}-result.csv`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
  }

  function renderInternals(container) {
    const ixCase = SQL_INDEX_SIMULATOR_CASES.find((c) => c.id === activeIndexCaseId) || SQL_INDEX_SIMULATOR_CASES[0];
    const anom = SQL_ANOMALY_SCENARIOS.find((a) => a.id === activeAnomalyId) || SQL_ANOMALY_SCENARIOS[0];
    const stateLabel = { seek: "SEEK ✓", range: "RANGE ⚠", covering: "COVERING ✓", stopped: "STOPPED ✕", unused: "UNUSED" };

    container.innerHTML = `
      <div class="stack-md">
        <!-- Composite Index Leftmost-Prefix Simulator -->
        <div class="card stack-sm">
          <div>
            <span class="badge">INTERACTIVE B+ TREE LAB</span>
            <h3 style="margin:6px 0 2px;">Composite Index Leftmost-Prefix &amp; SARGability Simulator</h3>
            <p class="muted" style="margin:0; font-size:0.85rem;">Pick a real query pattern to visualize which columns of the composite index the database engine can actually use.</p>
          </div>
          <div class="row-wrap" style="gap:6px;">
            ${SQL_INDEX_SIMULATOR_CASES.map(
              (c, i) =>
                `<button type="button" class="btn-sm ${c.id === ixCase.id ? "btn-primary" : "btn-secondary"} sqlp-ix-btn" data-id="${c.id}">Case ${i + 1}: ${escapeHtml(c.verdict.split("(")[0].trim())}</button>`
            ).join("")}
          </div>
          <div class="callout ${ixCase.tone === "green" ? "good" : ixCase.tone === "amber" ? "warn" : "bad"}" style="margin:0;">
            <div style="font-family:var(--font-mono); font-size:0.82rem; margin-bottom:8px;">
              <strong>INDEX:</strong> (${ixCase.indexCols.join(", ")})<br>
              <strong>QUERY:</strong> ${escapeHtml(ixCase.query)}
            </div>
            <div class="row-wrap" style="gap:8px; margin-bottom:10px;">
              ${ixCase.indexCols
                .map(
                  (col, idx) =>
                    `<div class="sqlp-ix-col ${ixCase.colStates[idx]}"><strong>${escapeHtml(col)}</strong><span>${stateLabel[ixCase.colStates[idx]] || ""}</span></div>`
                )
                .join(`<span class="muted">→</span>`)}
            </div>
            <div><strong>${escapeHtml(ixCase.verdict)}:</strong> ${formatRichText(ixCase.reason)}</div>
          </div>
        </div>

        <!-- Isolation Level Matrix -->
        <div class="card stack-sm">
          <div>
            <span class="badge">CONCURRENCY &amp; MVCC</span>
            <h3 style="margin:6px 0 2px;">ANSI Isolation Levels vs Anomalies Matrix</h3>
          </div>
          <div style="overflow-x:auto;">
            <table class="data-table" style="font-size:0.83rem;">
              <thead><tr><th>Isolation Level</th><th>Dirty Read</th><th>Non-Repeatable</th><th>Phantom</th><th>Write Skew</th><th>Engine Notes</th></tr></thead>
              <tbody>
                ${SQL_ISOLATION_MATRIX.map(
                  (r) => `
                  <tr>
                    <td><strong>${escapeHtml(r.level)}</strong></td>
                    <td><span class="badge ${r.dirty === "Prevented" ? "green" : "red"}">${escapeHtml(r.dirty)}</span></td>
                    <td><span class="badge ${r.nonRepeat === "Prevented" ? "green" : "red"}">${escapeHtml(r.nonRepeat)}</span></td>
                    <td><span class="badge ${r.phantom.startsWith("Prevented") ? "green" : "red"}">${escapeHtml(r.phantom)}</span></td>
                    <td><span class="badge ${r.writeSkew === "Prevented" ? "green" : "amber"}">${escapeHtml(r.writeSkew)}</span></td>
                    <td class="muted">${escapeHtml(r.note)}</td>
                  </tr>
                `
                ).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Step-by-Step Transaction Timeline Replayer -->
        <div class="card stack-sm">
          <div class="row-wrap" style="justify-content:space-between; gap:8px;">
            <div>
              <span class="badge amber">STEP-BY-STEP TIMELINE</span>
              <h3 style="margin:6px 0 2px;">${escapeHtml(anom.title)}</h3>
              <div class="muted" style="font-size:0.84rem;">${escapeHtml(anom.risk)}</div>
            </div>
            <div class="row-wrap" style="gap:6px;">
              ${SQL_ANOMALY_SCENARIOS.map(
                (a) =>
                  `<button type="button" class="btn-sm ${a.id === anom.id ? "btn-primary" : "btn-secondary"} sqlp-an-btn" data-id="${a.id}">${escapeHtml(a.title.split("(")[0].trim())}</button>`
              ).join("")}
            </div>
          </div>
          <div class="stack-sm" style="gap:6px;">
            ${anom.steps
              .slice(0, anomalyStep)
              .map(
                (s, i) => `
              <div class="callout ${s.actor === "DB" ? "good" : ""}" style="margin:0; font-family:var(--font-mono); font-size:0.82rem;">
                <span class="badge">${i + 1}. ${escapeHtml(s.actor)}</span> ${escapeHtml(s.action)}
              </div>
            `
              )
              .join("")}
          </div>
          <div class="row-wrap" style="gap:8px;">
            <button type="button" class="btn-primary btn-sm" id="sqlp-an-next" ${anomalyStep >= anom.steps.length ? "disabled" : ""}>Step Forward (${anomalyStep}/${anom.steps.length}) →</button>
            <button type="button" class="btn-secondary btn-sm" id="sqlp-an-all">Show All Steps</button>
            <button type="button" class="btn-secondary btn-sm" id="sqlp-an-reset">↺ Reset</button>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll(".sqlp-ix-btn").forEach((b) =>
      b.addEventListener("click", () => {
        activeIndexCaseId = b.dataset.id;
        draw();
      })
    );
    container.querySelectorAll(".sqlp-an-btn").forEach((b) =>
      b.addEventListener("click", () => {
        activeAnomalyId = b.dataset.id;
        anomalyStep = 1;
        draw();
      })
    );
    container.querySelector("#sqlp-an-next")?.addEventListener("click", () => {
      anomalyStep = Math.min(anom.steps.length, anomalyStep + 1);
      draw();
    });
    container.querySelector("#sqlp-an-all")?.addEventListener("click", () => {
      anomalyStep = anom.steps.length;
      draw();
    });
    container.querySelector("#sqlp-an-reset")?.addEventListener("click", () => {
      anomalyStep = 1;
      draw();
    });
  }

  function renderQuiz(container) {
    const levels = ["All", "Beginner", "Intermediate", "Hard"];
    const pool = SQL_PRO_QUIZ.filter((q) => quizFilter === "All" || q.difficulty === quizFilter);
    let idx = 0;
    let score = 0;

    function paintQ() {
      if (idx >= pool.length) {
        const pct = Math.round((score / Math.max(1, pool.length)) * 100);
        APP_STATE.progress.quizScores = APP_STATE.progress.quizScores || {};
        APP_STATE.progress.quizScores.sqlPro = `${score}/${pool.length} (${pct}%)`;
        saveProgress();
        if (pct >= 75) burstCelebration();
        container.innerHTML = `
          <div class="card stack-sm">
            <span class="badge ${pct >= 75 ? "green" : "amber"}">QUIZ COMPLETE</span>
            <h3 style="margin:4px 0;">SQL &amp; DB Pro Score: ${score} / ${pool.length} (${pct}%)</h3>
            <p class="muted" style="margin:0;">Every missed question was saved to your Daily Practice review queue automatically.</p>
            <div class="row-wrap"><button type="button" class="btn-primary" id="sqlpq-retry">🔁 Retry</button></div>
          </div>
        `;
        container.querySelector("#sqlpq-retry")?.addEventListener("click", () => {
          idx = 0;
          score = 0;
          paintQ();
        });
        return;
      }

      const q = pool[idx];
      let locked = false;
      container.innerHTML = `
        <div class="card" style="margin-bottom:14px; padding:12px 16px;">
          <div class="row-wrap" style="justify-content:space-between;">
            <div class="row-wrap" style="gap:6px;">
              ${levels
                .map(
                  (lv) => `<button type="button" class="btn-sm ${quizFilter === lv ? "btn-primary" : "btn-secondary"} sqlpq-lv" data-lv="${lv}">${lv}</button>`
                )
                .join("")}
            </div>
            <span class="muted" style="font-size:0.84rem;">Question ${idx + 1} / ${pool.length} • Score: ${score}</span>
          </div>
        </div>
        <div class="card">
          <div class="row-wrap" style="gap:6px; margin-bottom:10px;">
            <span class="badge">${escapeHtml(q.topic)}</span>
            <span class="badge ${q.difficulty === "Hard" ? "red" : q.difficulty === "Intermediate" ? "amber" : "green"}">${escapeHtml(q.difficulty)}</span>
          </div>
          <div class="code-block" style="font-family:var(--font-sans); font-size:0.96rem; white-space:pre-wrap; background:var(--bg-soft);">${formatRichText(q.question)}</div>
          <div style="margin-top:12px;">
            ${q.options
              .map(
                (opt, oi) => `<button type="button" class="quiz-option sqlpq-opt" data-oi="${oi}"><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`
              )
              .join("")}
          </div>
          <div id="sqlpq-exp" style="display:none; margin-top:10px;"></div>
          <div class="row-wrap" style="justify-content:flex-end; margin-top:12px;">
            <button type="button" class="btn-primary" id="sqlpq-next">${idx + 1 === pool.length ? "Finish Quiz" : "Next →"}</button>
          </div>
        </div>
      `;

      container.querySelectorAll(".sqlpq-lv").forEach((b) =>
        b.addEventListener("click", () => {
          quizFilter = b.dataset.lv;
          draw();
        })
      );
      container.querySelectorAll(".sqlpq-opt").forEach((btn) =>
        btn.addEventListener("click", () => {
          if (locked) return;
          locked = true;
          const chosen = Number(btn.dataset.oi);
          container.querySelectorAll(".sqlpq-opt").forEach((b, oi) => {
            b.disabled = true;
            if (oi === q.answerIndex) b.classList.add("correct");
            else if (oi === chosen) b.classList.add("wrong");
          });
          if (chosen === q.answerIndex) score += 1;
          else recordWrongAttemptToSRS(q, chosen, { source: "SQL & DB Pro Quiz", kind: "mistake" });
          const exp = container.querySelector("#sqlpq-exp");
          exp.style.display = "block";
          exp.innerHTML = renderOptionAutopsy(q, chosen, { source: "SQL & DB Pro Quiz" });
          bindOptionAutopsyHandlers(exp, q, { chosenIndex: chosen, source: "SQL & DB Pro Quiz" });
        })
      );
      container.querySelector("#sqlpq-next")?.addEventListener("click", () => {
        idx += 1;
        paintQ();
      });
    }

    paintQ();
  }

  draw();
}
