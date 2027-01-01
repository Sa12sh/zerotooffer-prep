export const BACKEND_STATE = {
  checked: false,
  online: false,
  runtimes: {},
};

const PYODIDE_CDN = "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/pyodide.js";
const SQLJS_CDN = "https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/sql-wasm.js";
const SQLJS_DIST = "https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/";

let pyodidePromise = null;
let sqlJsPromise = null;
const scriptCache = {};

const GEMINI_KEY_SLOT = "zerotooffer_gemini_key";
const GEMINI_BACKUP_SLOT = "zerotooffer_gemini_backup_key";
const GEMINI_MODEL_SLOT = "zerotooffer_gemini_model";
const GEMINI_STORAGE_PREF = "zerotooffer_gemini_storage_mode";
const GEMINI_MODELS_CACHE = "zerotooffer_gemini_discovered_models";
const GEMINI_LAST_TEST = "zerotooffer_gemini_last_test";

const DEFAULT_MODEL_PRIORITY = [
  "gemini-2.5-flash",
  "gemini-2.5-flash-lite",
  "gemini-2.0-flash",
  "gemini-3.5-flash-lite",
];

function safeStorageGet(store, key) {
  try {
    return typeof store !== "undefined" ? store.getItem(key) : null;
  } catch {
    return null;
  }
}

function safeStorageSet(store, key, val) {
  try {
    if (typeof store !== "undefined") store.setItem(key, val);
  } catch {
    // ignore storage quota / privacy blocks
  }
}

function safeStorageRemove(store, key) {
  try {
    if (typeof store !== "undefined") store.removeItem(key);
  } catch {
    // ignore
  }
}

export function sanitizeApiKey(raw) {
  let clean = String(raw || "").trim();
  clean = clean.replace(/^["'`]+|["'`]+$/g, "").trim();
  clean = clean.replace(/^(?:export\s+)?(?:GEMINI_API_KEY|GOOGLE_API_KEY)\s*=\s*/i, "").trim();
  clean = clean.replace(/^["'`]+|["'`]+$/g, "").trim();
  return clean;
}

export function maskApiKey(raw) {
  const k = sanitizeApiKey(raw);
  if (!k) return "";
  if (k.length <= 10) return `${k.slice(0, 2)}••••${k.slice(-2)}`;
  return `${k.slice(0, 6)}••••••${k.slice(-4)}`;
}

export function getGeminiKeyStorageMode() {
  const pref = safeStorageGet(localStorage, GEMINI_STORAGE_PREF);
  if (pref === "session" || pref === "local") return pref;
  if (safeStorageGet(localStorage, GEMINI_KEY_SLOT)) return "local";
  return "local";
}

function readSlotKey(slot) {
  const sess = sanitizeApiKey(safeStorageGet(sessionStorage, slot));
  if (sess) return sess;
  return sanitizeApiKey(safeStorageGet(localStorage, slot));
}

function writeSlotKey(slot, rawKey, remember) {
  const clean = sanitizeApiKey(rawKey);
  if (!clean) {
    safeStorageRemove(sessionStorage, slot);
    safeStorageRemove(localStorage, slot);
    return;
  }
  if (remember) {
    safeStorageSet(localStorage, slot, clean);
    if (typeof sessionStorage !== "undefined" && sessionStorage !== localStorage) {
      safeStorageRemove(sessionStorage, slot);
    }
  } else {
    safeStorageSet(sessionStorage, slot, clean);
    if (typeof localStorage !== "undefined" && localStorage !== sessionStorage) {
      safeStorageRemove(localStorage, slot);
    }
  }
}

export function getSessionGeminiKey() {
  return readSlotKey(GEMINI_KEY_SLOT);
}

export function getBackupGeminiKey() {
  return readSlotKey(GEMINI_BACKUP_SLOT);
}

export function getPreferredGeminiModel() {
  return (safeStorageGet(localStorage, GEMINI_MODEL_SLOT) || "auto").trim() || "auto";
}

export function getDiscoveredGeminiModels() {
  try {
    const raw = safeStorageGet(localStorage, GEMINI_MODELS_CACHE);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getLastGeminiTestResult() {
  try {
    const raw = safeStorageGet(localStorage, GEMINI_LAST_TEST);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveLastGeminiTestResult(result) {
  safeStorageSet(localStorage, GEMINI_LAST_TEST, JSON.stringify({ ...result, testedAt: new Date().toISOString() }));
}

export function setSessionGeminiKey(key, opts = {}) {
  const remember = opts.remember !== undefined ? Boolean(opts.remember) : getGeminiKeyStorageMode() === "local";
  safeStorageSet(localStorage, GEMINI_STORAGE_PREF, remember ? "local" : "session");
  writeSlotKey(GEMINI_KEY_SLOT, key, remember);
  if (!sanitizeApiKey(key)) {
    safeStorageRemove(localStorage, GEMINI_LAST_TEST);
  }
}

export function setGeminiKeyConfig({ primaryKey, backupKey, model, remember }) {
  const useLocal = remember !== undefined ? Boolean(remember) : getGeminiKeyStorageMode() === "local";
  safeStorageSet(localStorage, GEMINI_STORAGE_PREF, useLocal ? "local" : "session");
  if (primaryKey !== undefined) writeSlotKey(GEMINI_KEY_SLOT, primaryKey, useLocal);
  if (backupKey !== undefined) writeSlotKey(GEMINI_BACKUP_SLOT, backupKey, useLocal);
  if (model !== undefined) safeStorageSet(localStorage, GEMINI_MODEL_SLOT, (model || "auto").trim());
}

export function clearAllGeminiKeys() {
  safeStorageRemove(sessionStorage, GEMINI_KEY_SLOT);
  safeStorageRemove(localStorage, GEMINI_KEY_SLOT);
  safeStorageRemove(sessionStorage, GEMINI_BACKUP_SLOT);
  safeStorageRemove(localStorage, GEMINI_BACKUP_SLOT);
  safeStorageRemove(localStorage, GEMINI_LAST_TEST);
  safeStorageRemove(localStorage, GEMINI_MODELS_CACHE);
}

export function getGeminiKeyConfig() {
  const primary = getSessionGeminiKey();
  const backup = getBackupGeminiKey();
  const storageMode = getGeminiKeyStorageMode();
  const wherePrimary = safeStorageGet(sessionStorage, GEMINI_KEY_SLOT)
    ? "sessionStorage (this tab)"
    : safeStorageGet(localStorage, GEMINI_KEY_SLOT)
      ? "localStorage (saved on this browser)"
      : "none";
  return {
    hasPrimary: Boolean(primary),
    hasBackup: Boolean(backup),
    maskedPrimary: maskApiKey(primary),
    maskedBackup: maskApiKey(backup),
    model: getPreferredGeminiModel(),
    remember: storageMode === "local",
    storageLocation: wherePrimary,
    discoveredModels: getDiscoveredGeminiModels(),
    lastTest: getLastGeminiTestResult(),
  };
}

export function getGeminiHeaders() {
  const k = getSessionGeminiKey();
  const h = { "Content-Type": "application/json" };
  if (k) h["X-Gemini-Api-Key"] = k;
  return h;
}

export function normalizeOutput(text) {
  const lines = String(text ?? "")
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((l) => l.replace(/\s+$/, ""));
  while (lines.length && lines[lines.length - 1] === "") lines.pop();
  return lines.join("\n");
}

function loadExternalScript(src) {
  if (scriptCache[src]) return scriptCache[src];
  scriptCache[src] = new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      resolve();
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.crossOrigin = "anonymous";
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`Failed loading browser runtime script: ${src}`));
    document.head.appendChild(s);
  });
  return scriptCache[src];
}

async function getPyodide() {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      await loadExternalScript(PYODIDE_CDN);
      // global loadPyodide exposed by pyodide.js
      return await window.loadPyodide();
    })();
  }
  return pyodidePromise;
}

async function getSqlJs() {
  if (!sqlJsPromise) {
    sqlJsPromise = (async () => {
      await loadExternalScript(SQLJS_CDN);
      return await window.initSqlJs({
        locateFile: (file) => `${SQLJS_DIST}${file}`,
      });
    })();
  }
  return sqlJsPromise;
}

export async function detectBackend() {
  const host = typeof location !== "undefined" ? location.hostname : "";
  const isKnownStaticHost = /\.(github\.io|pages\.dev|netlify\.app|web\.app|firebaseapp\.com)$/i.test(host);
  if (!isKnownStaticHost) {
    const ctrl = new AbortController();
    const tid = setTimeout(() => ctrl.abort(), 1400);
    try {
      const res = await fetch("./api/health", { signal: ctrl.signal });
      clearTimeout(tid);
      if (res.ok) {
        const h = await res.json();
        BACKEND_STATE.checked = true;
        BACKEND_STATE.online = true;
        BACKEND_STATE.runtimes = h.runtimes || {};
        return BACKEND_STATE;
      }
    } catch {
      clearTimeout(tid);
    }
  }
  BACKEND_STATE.checked = true;
  BACKEND_STATE.online = false;
  BACKEND_STATE.runtimes = {
    python: { available: true, version: "Browser Pyodide" },
    javascript: { available: true, version: "Browser JS Worker" },
    sql: { available: true, version: "Browser SQLite" },
    cpp: { available: false, version: "Needs Docker/Local g++" },
  };
  return BACKEND_STATE;
}

export async function fetchSyncedDailyPublic() {
  try {
    const res = await fetch("./static/data/synced_daily.json", { cache: "no-store" });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function loadProgressSmart(defaultProgress) {
  let progress = { ...defaultProgress };
  const cached = localStorage.getItem("zerotooffer_progress");
  if (cached) {
    try {
      progress = { ...progress, ...JSON.parse(cached) };
    } catch {
      // ignore invalid JSON
    }
  }
  if (BACKEND_STATE.online) {
    try {
      const res = await fetch("./api/progress");
      if (res.ok) {
        progress = { ...progress, ...(await res.json()) };
      }
    } catch {
      // ignore
    }
  } else {
    // Merge public daily auto-synced concepts & mocks shipped by GitHub Actions
    const synced = await fetchSyncedDailyPublic();
    if (synced) {
      const seenConcepts = new Set((progress.customConcepts || []).map((c) => c.id));
      const newConcepts = (synced.autoConcepts || []).filter((c) => c.id && !seenConcepts.has(c.id));
      if (newConcepts.length) {
        progress.customConcepts = [...newConcepts, ...(progress.customConcepts || [])].slice(0, 30);
      }
      const seenMocks = new Set((progress.customMocks || []).map((m) => m.id));
      const newMocks = (synced.autoMocks || []).filter((m) => m.id && !seenMocks.has(m.id));
      if (newMocks.length) {
        progress.customMocks = [...newMocks, ...(progress.customMocks || [])].slice(0, 25);
      }
    }
  }
  return progress;
}

export async function saveProgressSmart(progress) {
  localStorage.setItem("zerotooffer_progress", JSON.stringify(progress));
  if (!BACKEND_STATE.online) return;
  try {
    await fetch("./api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(progress),
    });
  } catch {
    // keep localStorage copy cleanly
  }
}

async function runJsWorkerOnce(code, stdinData, timeoutMs = 4000) {
  const start = performance.now();
  const workerSource = `
    self.onmessage = function(e) {
      const { code, stdin } = e.data;
      const out = [];
      const err = [];
      const formatArg = (a) => (typeof a === 'object' ? JSON.stringify(a) : String(a));
      const consoleMock = {
        log: (...args) => out.push(args.map(formatArg).join(' ')),
        error: (...args) => err.push(args.map(formatArg).join(' ')),
        warn: (...args) => out.push(args.map(formatArg).join(' ')),
      };
      const requireMock = (mod) => {
        if (mod === 'fs') {
          return {
            readFileSync: (fd) => {
              if (fd === 0 || fd === '/dev/stdin') return stdin;
              throw new Error('Only stdin (fd 0) is readable in browser sandbox');
            },
          };
        }
        throw new Error('Module not available in browser sandbox: ' + mod);
      };
      const processMock = {
        stdout: { write: (s) => out.push(String(s).replace(/\\n$/, '')) },
        stderr: { write: (s) => err.push(String(s)) },
      };
      try {
        const fn = new Function('require', 'console', 'process', code);
        fn(requireMock, consoleMock, processMock);
        self.postMessage({ rc: 0, stdout: out.join('\\n'), stderr: err.join('\\n') });
      } catch (ex) {
        self.postMessage({ rc: 1, stdout: out.join('\\n'), stderr: (err.join('\\n') + '\\n' + (ex && ex.stack ? ex.message : String(ex))).trim() });
      }
    };
  `;
  const blobUrl = URL.createObjectURL(new Blob([workerSource], { type: "application/javascript" }));
  return await new Promise((resolve) => {
    const worker = new Worker(blobUrl);
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      worker.terminate();
      URL.revokeObjectURL(blobUrl);
      resolve({ rc: -1, stdout: "", stderr: "Time Limit Exceeded (4s). Check for infinite loops!", elapsedMs: Math.round(performance.now() - start) });
    }, timeoutMs);

    worker.onmessage = (ev) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(blobUrl);
      resolve({ ...ev.data, elapsedMs: Math.round(performance.now() - start) });
    };
    worker.onerror = (ev) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(blobUrl);
      resolve({ rc: 1, stdout: "", stderr: ev.message || "Worker runtime error", elapsedMs: Math.round(performance.now() - start) });
    };
    worker.postMessage({ code, stdin: stdinData || "" });
  });
}

async function runPythonInBrowserOnce(pyodide, code, stdinData) {
  const start = performance.now();
  await pyodide.loadPackagesFromImports(code);
  pyodide.globals.set("__zto_stdin", stdinData || "");
  pyodide.globals.set("__zto_code", code);
  const resProxy = await pyodide.runPythonAsync(`
import sys, io, traceback
_orig_in, _orig_out, _orig_err = sys.stdin, sys.stdout, sys.stderr
_cap_out = io.StringIO()
_cap_err = io.StringIO()
sys.stdin = io.StringIO(__zto_stdin)
sys.stdout = _cap_out
sys.stderr = _cap_err
_rc = 0
_ns = {"__name__": "__main__"}
try:
    exec(compile(__zto_code, "solution.py", "exec"), _ns)
except Exception:
    _rc = 1
    traceback.print_exc(file=_cap_err)
finally:
    sys.stdin, sys.stdout, sys.stderr = _orig_in, _orig_out, _orig_err
(_rc, _cap_out.getvalue(), _cap_err.getvalue())
  `);
  const [rc, stdout, stderr] = resProxy.toJs();
  resProxy.destroy?.();
  return { rc: Number(rc), stdout: String(stdout), stderr: String(stderr), elapsedMs: Math.round(performance.now() - start) };
}

export async function runCodeSmart({ language, code, testCases = [], customInput = null }) {
  if (BACKEND_STATE.online) {
    const res = await fetch("./api/run-code", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ language, code, testCases, customInput }),
    });
    return await res.json();
  }

  const lang = (language || "python").toLowerCase().trim();
  if (!code || !code.trim()) {
    return { ok: false, error: "Please write some code before running." };
  }
  if (lang === "cpp" || lang === "c++") {
    return {
      ok: false,
      error: "C++ (g++) requires a cloud container or local PC server. Switch Language dropdown to Python 3 or JavaScript (Node) to run live right inside your browser, or deploy the included Dockerfile on Hugging Face Spaces (Free)!",
    };
  }
  if (lang !== "python" && lang !== "javascript" && lang !== "js" && lang !== "node") {
    return { ok: false, error: `Unsupported language: ${lang}` };
  }

  let pyodide = null;
  if (lang === "python") {
    pyodide = await getPyodide();
  }

  const execOne = async (stdinStr) =>
    lang === "python"
      ? await runPythonInBrowserOnce(pyodide, code, stdinStr)
      : await runJsWorkerOnce(code, stdinStr);

  if (customInput !== null && customInput !== undefined) {
    const r = await execOne(customInput);
    return {
      ok: r.rc === 0,
      mode: "custom",
      returnCode: r.rc,
      stdout: r.stdout,
      stderr: r.stderr,
      elapsedMs: r.elapsedMs,
    };
  }

  const results = [];
  let passedCount = 0;
  for (let idx = 0; idx < testCases.length; idx++) {
    const tc = testCases[idx];
    const r = await execOne(tc.input || "");
    const actualNorm = normalizeOutput(r.stdout);
    const expectedNorm = normalizeOutput(tc.expected || "");
    const passed = r.rc === 0 && actualNorm === expectedNorm;
    if (passed) passedCount += 1;
    results.push({
      index: idx + 1,
      passed,
      input: tc.input || "",
      expected: expectedNorm,
      actual: actualNorm,
      stderr: (r.stderr || "").trim(),
      elapsedMs: r.elapsedMs,
    });
  }

  return {
    ok: true,
    mode: "tests",
    passedCount,
    totalCount: results.length,
    allPassed: results.length > 0 && passedCount === results.length,
    results,
  };
}

const SQL_SEED_SCRIPT = `
CREATE TABLE departments (dept_id INTEGER PRIMARY KEY, dept_name TEXT NOT NULL, location TEXT NOT NULL);
CREATE TABLE employees (emp_id INTEGER PRIMARY KEY, name TEXT NOT NULL, dept_id INTEGER, role TEXT NOT NULL, salary INTEGER NOT NULL, hire_year INTEGER NOT NULL, manager_id INTEGER);
CREATE TABLE projects (proj_id INTEGER PRIMARY KEY, proj_name TEXT NOT NULL, dept_id INTEGER, budget INTEGER NOT NULL);
INSERT INTO departments VALUES (1, 'Engineering', 'Bengaluru'), (2, 'AI & Data', 'Hyderabad'), (3, 'Cloud Ops', 'Pune'), (4, 'HR', 'Mumbai');
INSERT INTO employees VALUES (101, 'Aarav', 1, 'Senior Dev', 95000, 2022, NULL), (102, 'Diya', 1, 'Fresher Dev', 55000, 2025, 101), (103, 'Kabir', 2, 'ML Lead', 120000, 2021, NULL), (104, 'Meera', 2, 'ML Engineer', 80000, 2024, 103), (105, 'Rohan', 2, 'Data Analyst', 60000, 2025, 103), (106, 'Neha', 3, 'Cloud Engineer', 75000, 2023, 101), (107, 'Vikram', 1, 'Fresher Dev', 55000, 2026, 101), (108, 'Ananya', NULL, 'Intern', 30000, 2026, 103);
INSERT INTO projects VALUES (201, 'GenAI Copilot', 2, 500000), (202, 'Payment Gateway', 1, 350000), (203, 'ZeroTrust Infra', 3, 250000);
`;

export async function runSqlSmart({ query, expectedQuery = "", orderSensitive = false }) {
  if (BACKEND_STATE.online) {
    const res = await fetch("./api/run-sql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, expectedQuery, orderSensitive }),
    });
    return await res.json();
  }

  const cleanQuery = (query || "").trim();
  if (!cleanQuery) return { ok: false, error: "Please enter a SQL query." };

  const SQL = await getSqlJs();
  const db = new SQL.Database();
  try {
    db.run(SQL_SEED_SCRIPT);
    const execNorm = (q) => {
      const sets = db.exec(q);
      if (!sets.length) return { cols: [], rows: [] };
      const last = sets[sets.length - 1];
      return {
        cols: last.columns,
        rows: last.values.map((r) => r.map((v) => (v === null ? "NULL" : v))),
      };
    };
    const userRes = execNorm(cleanQuery);
    let passed = null;
    let expCols = [];
    let expRows = [];
    if ((expectedQuery || "").trim()) {
      const expRes = execNorm(expectedQuery.trim());
      expCols = expRes.cols;
      expRows = expRes.rows;
      if (orderSensitive) {
        passed = JSON.stringify(userRes.rows) === JSON.stringify(expRows);
      } else {
        const s1 = [...userRes.rows].map((r) => JSON.stringify(r)).sort();
        const s2 = [...expRows].map((r) => JSON.stringify(r)).sort();
        passed = JSON.stringify(s1) === JSON.stringify(s2);
      }
    }
    return {
      ok: true,
      columns: userRes.cols,
      rows: userRes.rows.slice(0, 50),
      rowCount: userRes.rows.length,
      passed,
      expectedColumns: expCols,
      expectedRows: expRows.slice(0, 20),
    };
  } catch (err) {
    return { ok: false, error: `SQL Error: ${err.message}` };
  } finally {
    db.close();
  }
}

function splitSqlStatements(sql) {
  return String(sql || "")
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s && !/^(--[^\n]*\n?|\s)+$/.test(s));
}

function analyzeExplainPlan(planRows) {
  const details = planRows.map((r) => String(r[r.length - 1] || ""));
  const tips = [];
  if (details.some((d) => /\bSCAN\b/i.test(d))) {
    tips.push("Full table SCAN detected — fine on small tables, but add a selective WHERE index on production tables with 100k+ rows.");
  }
  if (details.some((d) => /USING COVERING INDEX/i.test(d))) {
    tips.push("Covering Index-Only Scan achieved! Zero main-table heap lookups needed.");
  } else if (details.some((d) => /USING (?:INTEGER )?(?:PRIMARY KEY|INDEX)/i.test(d))) {
    tips.push("B+ Tree Index SEEK detected! Engine jumps straight to matching leaf entries.");
  }
  if (details.some((d) => /USE TEMP B-TREE/i.test(d))) {
    tips.push("Temporary B-Tree sort/group detected — consider matching the index order to ORDER BY / GROUP BY on hot queries.");
  }
  return tips;
}

export async function runCustomSqlSmart({ seedSql, query, expectedQuery = "", orderSensitive = false, explain = false }) {
  const cleanQuery = String(query || "").trim();
  if (!cleanQuery) return { ok: false, error: "Please enter a SQL query." };

  const SQL = await getSqlJs();
  const db = new SQL.Database();
  const t0 = typeof performance !== "undefined" ? performance.now() : Date.now();
  try {
    if (seedSql) db.run(seedSql);

    const execNorm = (q) => {
      const sets = db.exec(q);
      if (!sets.length) return { cols: [], rows: [] };
      const last = sets[sets.length - 1];
      return {
        cols: last.columns,
        rows: last.values.map((r) => r.map((v) => (v === null ? "NULL" : v))),
      };
    };

    const stmts = splitSqlStatements(cleanQuery);
    let userRes = { cols: [], rows: [] };
    let explainCols = [];
    let explainRows = [];
    let explainTips = [];

    if (explain && stmts.length) {
      for (const pre of stmts.slice(0, -1)) db.run(`${pre};`);
      const lastStmt = stmts[stmts.length - 1];
      const planRes = execNorm(`EXPLAIN QUERY PLAN ${lastStmt}`);
      explainCols = planRes.cols;
      explainRows = planRes.rows;
      explainTips = analyzeExplainPlan(planRes.rows);
      if (/^(SELECT|WITH)\b/i.test(lastStmt)) {
        userRes = execNorm(lastStmt);
      }
    } else {
      userRes = execNorm(cleanQuery);
    }

    const t1 = typeof performance !== "undefined" ? performance.now() : Date.now();
    const elapsedMs = Math.max(0.1, Math.round((t1 - t0) * 10) / 10);

    let passed = null;
    let expCols = [];
    let expRows = [];
    if ((expectedQuery || "").trim() && !explain) {
      const expRes = execNorm(expectedQuery.trim());
      expCols = expRes.cols;
      expRows = expRes.rows;
      if (orderSensitive) {
        passed = JSON.stringify(userRes.rows) === JSON.stringify(expRows);
      } else {
        const s1 = [...userRes.rows].map((r) => JSON.stringify(r)).sort();
        const s2 = [...expRows].map((r) => JSON.stringify(r)).sort();
        passed = JSON.stringify(s1) === JSON.stringify(s2);
      }
    }

    return {
      ok: true,
      columns: userRes.cols,
      rows: userRes.rows.slice(0, 100),
      rowCount: userRes.rows.length,
      elapsedMs,
      passed,
      expectedColumns: expCols,
      expectedRows: expRows.slice(0, 30),
      explainColumns: explainCols,
      explainRows,
      explainTips,
    };
  } catch (err) {
    return { ok: false, error: `SQL Error: ${err.message}` };
  } finally {
    db.close();
  }
}

function humanizeGeminiError(status, rawText = "") {
  const txt = String(rawText || "");
  if (status === 400) {
    if (/API_KEY_INVALID|API key not valid/i.test(txt)) {
      return "HTTP 400 — Invalid Gemini API key. Copy a fresh key starting with AIza... from Google AI Studio (check for typos or revoked keys).";
    }
    return `HTTP 400 — Bad request / schema mismatch: ${txt.slice(0, 180)}`;
  }
  if (status === 401) {
    return "HTTP 401 — Authentication rejected. Verify your Gemini API key in Google AI Studio.";
  }
  if (status === 403) {
    if (/referer|referrer|HTTP_REFERRER/i.test(txt)) {
      return "HTTP 403 — Key restricted by HTTP referrer! In Google Cloud / AI Studio credentials, add https://sa12sh.github.io/* (or remove restrictions for testing).";
    }
    return `HTTP 403 — Permission denied or Gemini API disabled for this key/project: ${txt.slice(0, 160)}`;
  }
  if (status === 404) {
    return "HTTP 404 — Model not found for this API key. Switch Model to 'Auto (recommended)' and click Re-Test Live.";
  }
  if (status === 429) {
    return "HTTP 429 — Rate limit / free-tier quota exceeded. Wait ~60 seconds, try a Flash-Lite model, or add an optional Backup Key below.";
  }
  if (/Failed to fetch|NetworkError|Load failed/i.test(txt)) {
    return "Network/CORS block: Check your internet connection, ad-blocker/shield extension, or API key referrer rules.";
  }
  return status ? `Gemini API HTTP ${status}: ${txt.slice(0, 180)}` : (txt.slice(0, 180) || "Gemini request failed.");
}

function buildCandidateModelList(overrideModel) {
  const preferred = (overrideModel || getPreferredGeminiModel() || "auto").trim();
  const discovered = getDiscoveredGeminiModels();
  const out = [];
  const pushUnique = (m) => {
    const id = String(m || "").replace(/^models\//, "").trim();
    if (id && id !== "auto" && !out.includes(id)) out.push(id);
  };
  if (preferred && preferred !== "auto") pushUnique(preferred);
  for (const m of DEFAULT_MODEL_PRIORITY) pushUnique(m);
  for (const m of discovered) {
    if (/flash/i.test(m) && !/image|tts|audio|live|robotics|computer-use|exp/i.test(m)) pushUnique(m);
  }
  for (const m of discovered) pushUnique(m);
  return out;
}

function parseJsonLoose(raw) {
  const cleaned = String(raw || "").trim().replace(/^```(?:json)?\s*|\s*```$/g, "").trim();
  return JSON.parse(cleaned);
}

async function generateContentOnce(apiKey, model, prompt, schema, useJsonSchema = true) {
  const body = {
    contents: [
      {
        role: "user",
        parts: [
          {
            text: useJsonSchema
              ? prompt
              : `${prompt}\n\nReturn ONLY raw valid JSON matching this schema (no markdown fences): ${JSON.stringify(schema)}`,
          },
        ],
      },
    ],
    generationConfig: {
      responseMimeType: "application/json",
    },
  };
  if (useJsonSchema && schema) {
    body.generationConfig.responseJsonSchema = schema;
  }
  // IMPORTANT: Do NOT send custom `Api-Revision` header from browsers — Google's CORS preflight rejects it with HTTP 403!
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const errTxt = await res.text();
    const err = new Error(humanizeGeminiError(res.status, errTxt));
    err.httpStatus = res.status;
    err.rawBody = errTxt;
    throw err;
  }
  const data = await res.json();
  const txt = data.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("") || "";
  if (!txt) throw new Error(`Gemini (${model}) returned an empty response.`);
  return parseJsonLoose(txt);
}

export async function testGeminiKeyLive(overrideKey, overrideModel) {
  const apiKey = sanitizeApiKey(overrideKey !== undefined ? overrideKey : getSessionGeminiKey());
  if (!apiKey) {
    const out = { ok: false, error: "No Gemini API key entered yet. Paste your key from Google AI Studio first.", status: 0 };
    saveLastGeminiTestResult(out);
    return out;
  }
  const t0 = typeof performance !== "undefined" ? performance.now() : Date.now();
  let discovered = [];
  let listErr = null;
  try {
    const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models", {
      method: "GET",
      headers: { "x-goog-api-key": apiKey },
    });
    if (!res.ok) {
      const txt = await res.text();
      const out = { ok: false, status: res.status, error: humanizeGeminiError(res.status, txt) };
      saveLastGeminiTestResult(out);
      return out;
    }
    const payload = await res.json();
    discovered = (payload.models || [])
      .filter((m) => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes("generateContent"))
      .map((m) => String(m.name || "").replace(/^models\//, ""))
      .filter((id) => id && /gemini/i.test(id) && !/embedding|imagen|veo|aqa|bison|tts|live|audio/i.test(id));
    if (discovered.length) {
      safeStorageSet(localStorage, GEMINI_MODELS_CACHE, JSON.stringify(discovered.slice(0, 30)));
    }
  } catch (err) {
    listErr = err;
  }

  const candidates = buildCandidateModelList(overrideModel);
  // Also prioritize discovered flash models cleanly if default list missed newer versions
  const pickList = discovered.length
    ? [
        ...((overrideModel && overrideModel !== "auto") ? [overrideModel] : []),
        ...DEFAULT_MODEL_PRIORITY.filter((m) => discovered.includes(m)),
        ...discovered.filter((m) => /flash/i.test(m) && !DEFAULT_MODEL_PRIORITY.includes(m)).slice(0, 3),
        ...candidates,
      ].filter((v, i, a) => v && a.indexOf(v) === i)
    : candidates;

  let lastError = listErr;
  for (const model of pickList.slice(0, 5)) {
    try {
      const testSchema = {
        type: "object",
        properties: { status: { type: "string" } },
        required: ["status"],
      };
      await generateContentOnce(apiKey, model, 'Respond with JSON {"status":"ok"}', testSchema, true);
      const ms = Math.round((typeof performance !== "undefined" ? performance.now() : Date.now()) - t0);
      const out = {
        ok: true,
        model,
        latencyMs: ms,
        discoveredCount: discovered.length,
        discoveredModels: discovered.slice(0, 20),
        message: `Connected cleanly! Verified ${model} in ${ms} ms (${discovered.length || pickList.length} models available).`,
      };
      saveLastGeminiTestResult(out);
      return out;
    } catch (err) {
      lastError = err;
      if (err.httpStatus === 400 && /API_KEY_INVALID|API key not valid/i.test(err.rawBody || err.message)) break;
      if (err.httpStatus === 403) break;
    }
  }
  const fail = {
    ok: false,
    status: lastError?.httpStatus || 0,
    discoveredCount: discovered.length,
    error: lastError ? (lastError.httpStatus ? lastError.message : humanizeGeminiError(0, lastError.message)) : "Unable to connect to any Gemini model.",
  };
  saveLastGeminiTestResult(fail);
  return fail;
}

async function callGeminiDirectBrowser(prompt, schema) {
  const keys = [getSessionGeminiKey(), getBackupGeminiKey()].filter((k, i, a) => k && a.indexOf(k) === i);
  if (!keys.length) {
    throw new Error("No Gemini API key configured yet. Open 'API Keys & AI Setup' in the left sidebar to paste and test your key.");
  }
  const models = buildCandidateModelList();
  let lastErr = null;
  for (const apiKey of keys) {
    for (const model of models.slice(0, 5)) {
      try {
        return await generateContentOnce(apiKey, model, prompt, schema, true);
      } catch (err) {
        lastErr = err;
        // Retry once without responseJsonSchema if model rejected schema syntax (HTTP 400 non-key error)
        if (err.httpStatus === 400 && !/API_KEY_INVALID|API key not valid/i.test(err.rawBody || err.message)) {
          try {
            return await generateContentOnce(apiKey, model, prompt, schema, false);
          } catch (err2) {
            lastErr = err2;
          }
        }
        // On 429 quota error, move directly to backup key if available
        if (err.httpStatus === 429 && keys.length > 1) break;
        if (err.httpStatus === 403 || (err.httpStatus === 400 && /API_KEY_INVALID|API key not valid/i.test(err.rawBody || err.message))) {
          throw err;
        }
      }
    }
  }
  throw new Error(lastErr?.httpStatus ? lastErr.message : humanizeGeminiError(0, lastErr?.message || "All Gemini models failed."));
}

export async function geminiStatusSmart() {
  if (BACKEND_STATE.online) {
    const res = await fetch("./api/gemini/status", { headers: getGeminiHeaders() });
    return await res.json();
  }
  const cfg = getGeminiKeyConfig();
  return {
    ok: true,
    sdkInstalled: true,
    keyConfigured: cfg.hasPrimary,
    verified: Boolean(cfg.lastTest?.ok),
    source: cfg.hasPrimary ? cfg.storageLocation : "static_mode",
    model: cfg.lastTest?.model || (cfg.model === "auto" ? "auto (gemini-2.5-flash)" : cfg.model),
  };
}

export async function generateMockSmart(payload) {
  if (BACKEND_STATE.online) {
    const res = await fetch("./api/gemini/generate-mock", {
      method: "POST",
      headers: getGeminiHeaders(),
      body: JSON.stringify(payload),
    });
    return await res.json();
  }
  const count = Math.max(3, Math.min(12, Number(payload.count) || 6));
  const schema = {
    type: "object",
    properties: {
      company: { type: "string" },
      badge: { type: "string" },
      description: { type: "string" },
      questions: {
        type: "array",
        items: {
          type: "object",
          properties: {
            section: { type: "string" },
            explanation: { type: "string" },
            question: { type: "string" },
            options: { type: "array", items: { type: "string" } },
            answerIndex: { type: "integer" },
          },
          required: ["section", "explanation", "question", "options", "answerIndex"],
        },
      },
    },
    required: ["company", "badge", "description", "questions"],
  };
  const prompt = `Create a realistic ${count}-question placement/GATE mock test for track: ${payload.track}. Focus: ${payload.topic}. Difficulty: ${payload.difficulty || "Standard"}. First compute final verified proof inside explanation, then matching question, 4 distinct options, and 0-based answerIndex.`;
  try {
    const parsed = await callGeminiDirectBrowser(prompt, schema);
    const stamp = Date.now();
    const validQs = (parsed.questions || [])
      .filter((q) => Array.isArray(q.options) && q.options.length === 4 && Number.isInteger(q.answerIndex) && q.answerIndex >= 0 && q.answerIndex < 4)
      .map((q, i) => ({ ...q, id: `gemq_${stamp}_${i}` }));
    return {
      ok: true,
      paper: {
        id: `gemini-${stamp}`,
        company: parsed.company || `Gemini Custom Mock: ${payload.topic}`,
        badge: parsed.badge || "Gemini Live Generated",
        durationMinutes: Math.max(5, validQs.length + 2),
        negativeMarking: String(payload.track || "").toLowerCase().includes("gate") ? 0.33 : 0,
        cutoffPercent: 65,
        description: parsed.description || payload.topic,
        questions: validQs,
        generatedAt: new Date().toISOString().slice(0, 16).replace("T", " "),
        isCustomGemini: true,
      },
    };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

export async function generateConceptSmart({ topic, mode = "concept" }) {
  if (BACKEND_STATE.online) {
    const res = await fetch("./api/gemini/generate-concept", {
      method: "POST",
      headers: getGeminiHeaders(),
      body: JSON.stringify({ topic, mode }),
    });
    return await res.json();
  }
  const stamp = Date.now();
  try {
    if (mode === "nat") {
      const schema = {
        type: "object",
        properties: {
          paper: { type: "string" },
          marks: { type: "integer" },
          explanation: { type: "string" },
          question: { type: "string" },
          answerValue: { type: "number" },
          tolerance: { type: "number" },
          unitHint: { type: "string" },
        },
        required: ["paper", "marks", "explanation", "question", "answerValue", "tolerance", "unitHint"],
      };
      const parsed = await callGeminiDirectBrowser(
        `Create 1 authentic GATE CSE/DA NAT problem about ${topic}. Compute verified numbers in explanation first, then final question and answerValue.`,
        schema
      );
      const val = Number(parsed.answerValue);
      const tol = Math.abs(Number(parsed.tolerance || 0.01));
      return {
        ok: true,
        drill: {
          id: `gnm_gem_${stamp}`,
          kind: "NAT",
          paper: parsed.paper || `Gemini GATE • ${topic}`,
          marks: Number(parsed.marks) >= 2 ? 2 : 1,
          question: parsed.question,
          answerMin: Number((val - tol).toFixed(4)),
          answerMax: Number((val + tol).toFixed(4)),
          unitHint: parsed.unitHint || "Numeric value",
          explanation: parsed.explanation,
        },
      };
    }
    const schema = {
      type: "object",
      properties: {
        title: { type: "string" },
        category: { type: "string" },
        tagline: { type: "string" },
        whatItDoes: { type: "string" },
        workflow: { type: "array", items: { type: "string" } },
        knobsAndChanges: {
          type: "array",
          items: { type: "object", properties: { change: { type: "string" }, effect: { type: "string" } }, required: ["change", "effect"] },
        },
        useCases: { type: "array", items: { type: "string" } },
        vsAndTraps: { type: "string" },
      },
      required: ["title", "category", "tagline", "whatItDoes", "workflow", "knobsAndChanges", "useCases", "vsAndTraps"],
    };
    const parsed = await callGeminiDirectBrowser(
      `Teach '${topic}' from zero to production: plain-English whatItDoes, numbered workflow steps, 3-4 knobsAndChanges, 3-4 useCases, and vsAndTraps.`,
      schema
    );
    return { ok: true, concept: { id: `gemc_${stamp}`, ...parsed, isCustomGemini: true } };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

export async function explainOptionsSmart(q) {
  if (!q || !Array.isArray(q.options) || !q.options.length) {
    return { ok: false, error: "Only multiple-choice questions support per-option autopsies." };
  }
  const cacheKey = q.id || `${(q.question || "").slice(0, 60)}_${q.options.length}`;
  if (typeof sessionStorage !== "undefined") {
    try {
      const cached = sessionStorage.getItem(`zto_oa_${cacheKey}`);
      if (cached) return { ok: true, breakdown: JSON.parse(cached), cached: true };
    } catch {
      // ignore storage errors
    }
  }
  const optList = q.options.map((o, i) => `${String.fromCharCode(65 + i)}. ${o}`).join("\n");
  const rightOpt = q.options[q.answerIndex] || "";
  const prompt = `Explain why EACH of the ${q.options.length} options in this placement/GATE question fits or fails, AND state a concrete scenario + example showing WHEN each other option SHOULD be used instead!
Question: ${q.question}
Options:
${optList}
Correct Option: ${String.fromCharCode(65 + Number(q.answerIndex || 0))}. ${rightOpt}
Reference Solution: ${q.explanation || ""}
Return JSON with optionBreakdown array in exact option order A..D, where each item has: option, fits (boolean matching correct option), role (short 2-3 word label), why (1 concise sentence explaining why it fits or fails here), whenToUse (1 practical rule showing WHEN this option WOULD be the right answer), example (short concrete example).`;

  if (getSessionGeminiKey()) {
    try {
      const schema = {
        type: "object",
        properties: {
          optionBreakdown: {
            type: "array",
            items: {
              type: "object",
              properties: {
                option: { type: "string" },
                fits: { type: "boolean" },
                role: { type: "string" },
                why: { type: "string" },
                whenToUse: { type: "string" },
                example: { type: "string" },
              },
              required: ["option", "fits", "role", "why", "whenToUse", "example"],
            },
          },
        },
        required: ["optionBreakdown"],
      };
      const parsed = await callGeminiDirectBrowser(prompt, schema);
      const list = Array.isArray(parsed?.optionBreakdown) ? parsed.optionBreakdown : [];
      if (list.length === q.options.length) {
        if (typeof sessionStorage !== "undefined") {
          try {
            sessionStorage.setItem(`zto_oa_${cacheKey}`, JSON.stringify(list));
          } catch {
            // ignore quota
          }
        }
        return { ok: true, breakdown: list };
      }
    } catch (err) {
      return { ok: false, error: err.message };
    }
  }
  if (BACKEND_STATE.online) {
    try {
      const res = await fetch("./api/gemini/generate-concept", {
        method: "POST",
        headers: getGeminiHeaders(),
        body: JSON.stringify({
          topic: `Compare all ${q.options.length} choices for: ${String(q.question || "").slice(0, 140)} (Correct: ${rightOpt}; Distractors: ${q.options.filter((_, idx) => idx !== q.answerIndex).join(" / ")})`,
          mode: "concept",
        }),
      });
      const data = await res.json();
      if (data?.ok && data.concept) {
        return { ok: true, conceptFallback: data.concept };
      }
      return { ok: false, error: data?.error || "Open 'API Keys & AI Setup' in the sidebar to paste and test your Gemini API key." };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  }
  return { ok: false, error: "Open 'API Keys & AI Setup' in the sidebar to paste & test your free Gemini API key and unlock custom per-option autopsies on all 6,637 archive questions." };
}

export async function autoSyncStatusSmart(progress) {
  if (BACKEND_STATE.online) {
    const res = await fetch("./api/auto-sync/status", { headers: getGeminiHeaders() });
    return await res.json();
  }
  const synced = (await fetchSyncedDailyPublic()) || {};
  const localRadar = JSON.parse(localStorage.getItem("zerotooffer_static_radar") || "null");
  const ledger = {
    autoSyncEnabled: true,
    lastSyncDate: localRadar?.lastSyncDate || synced.lastSyncDate || "",
    lastSyncAt: localRadar?.lastSyncAt || synced.lastSyncAt || "Synced via GitHub Actions",
    lastStatus: localRadar?.lastStatus || synced.lastStatus || "static_cdn",
    radarFeed: localRadar?.radarFeed || synced.radarFeed || [],
    runs: localRadar?.runs || synced.runs || [],
    inventorySnapshot: synced.inventorySnapshot || {},
  };
  return {
    ok: true,
    staticMode: true,
    ledger,
    inventory: {
      scannedAt: ledger.lastSyncAt || "Live Browser",
      builtinConceptCount: 14,
      customConceptCount: (progress?.customConcepts || []).length,
      builtinMockCount: 8,
      customMockCount: (progress?.customMocks || []).length,
      gateCseCount: 10,
      gateDaCount: 7,
      pendingRequestsCount: (progress?.contentRequests || []).filter((r) => r.status !== "auto_generated").length,
      builtinConceptTitles: synced.inventorySnapshot?.builtinConceptTitles || [],
      builtinMockTitles: synced.inventorySnapshot?.builtinMockTitles || [],
    },
    gemini: {
      sdkInstalled: true,
      keyConfigured: Boolean(getSessionGeminiKey()),
      source: getSessionGeminiKey() ? "browser_session_key" : "github_actions_daily",
      model: "gemini-3.5-flash-lite",
    },
    baseDir: "GitHub Repository Root",
  };
}

export async function autoSyncRunSmart() {
  if (BACKEND_STATE.online) {
    const res = await fetch("./api/auto-sync/run", {
      method: "POST",
      headers: getGeminiHeaders(),
      body: JSON.stringify({ force: true }),
    });
    return await res.json();
  }
  const today = new Date().toISOString().slice(0, 10);
  const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
  const signals = [];
  await Promise.allSettled([
    fetch("https://hn.algolia.com/api/v1/search_by_date?query=LLM+OR+Agentic+OR+RAG+OR+Distributed&tags=story&hitsPerPage=4")
      .then((r) => r.json())
      .then((d) => {
        (d.hits || []).forEach((h) => {
          signals.push({
            title: h.title,
            source: "Hacker News",
            url: h.url || `https://news.ycombinator.com/item?id=${h.objectID}`,
            takeaway: `Points: ${h.points || 0} • Live tech update.`,
            date: today,
          });
        });
      }),
    fetch("https://dev.to/api/articles?tag=ai&top=7&per_page=4")
      .then((r) => r.json())
      .then((arr) => {
        if (Array.isArray(arr)) {
          arr.forEach((a) => {
            signals.push({
              title: a.title,
              source: "Dev.to AI",
              url: a.url,
              takeaway: a.description || "Recent AI engineering article.",
              date: today,
            });
          });
        }
      }),
  ]);
  const prev = JSON.parse(localStorage.getItem("zerotooffer_static_radar") || "null") || {};
  const payload = {
    lastSyncDate: today,
    lastSyncAt: nowStr,
    lastStatus: "browser_web_radar_sync",
    radarFeed: signals.length ? signals : prev.radarFeed || [],
    runs: [{ timestamp: nowStr, status: "browser_web_radar", webSignalsCount: signals.length, note: `Fetched ${signals.length} live web links directly from browser.` }, ...(prev.runs || [])].slice(0, 15),
  };
  localStorage.setItem("zerotooffer_static_radar", JSON.stringify(payload));
  return { ok: true, run: payload.runs[0] };
}

export async function autoSyncConfigSmart(autoSyncEnabled) {
  if (BACKEND_STATE.online) {
    const res = await fetch("./api/auto-sync/config", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ autoSyncEnabled }),
    });
    return await res.json();
  }
  return { ok: true };
}

export async function submitContentRequestSmart(progress, { area, topic, notes }) {
  if (BACKEND_STATE.online) {
    const res = await fetch("./api/content-requests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ area, topic, notes }),
    });
    return await res.json();
  }
  const entry = {
    id: `req_${Date.now()}`,
    area,
    topic,
    notes,
    status: "saved",
    createdAt: new Date().toISOString().slice(0, 16).replace("T", " "),
  };
  const updated = [entry, ...(progress.contentRequests || [])].slice(0, 50);
  return { ok: true, entry, requests: updated };
}

export async function generateUniversalTopicSmart(topicName) {
  const cleanTopic = String(topicName || "").trim();
  if (!cleanTopic) return { ok: false, error: "Please enter any topic name to generate a deep psychology-structured lesson." };

  const schema = {
    type: "object",
    properties: {
      domain: { type: "string" },
      badge: { type: "string" },
      title: { type: "string" },
      difficulty: { type: "string" },
      prereqIds: { type: "array", items: { type: "string" } },
      advanceOrganizer: {
        type: "object",
        properties: {
          everydayAnalogy: { type: "string" },
          mentalModelBridge: { type: "string" },
          bigPictureMap: { type: "array", items: { type: "string" } },
        },
        required: ["everydayAnalogy", "mentalModelBridge", "bigPictureMap"],
      },
      deepSteps: {
        type: "array",
        items: {
          type: "object",
          properties: {
            stepTitle: { type: "string" },
            coreIdea: { type: "string" },
            detailParagraph: { type: "string" },
            watchOutTrap: { type: "string" },
            quickCheckPrompt: { type: "string" },
          },
          required: ["stepTitle", "coreIdea", "detailParagraph", "watchOutTrap", "quickCheckPrompt"],
        },
      },
      workedExample: {
        type: "object",
        properties: {
          problem: { type: "string" },
          steps: { type: "array", items: { type: "string" } },
          finalTakeaway: { type: "string" },
        },
        required: ["problem", "steps", "finalTakeaway"],
      },
      fadedExample: {
        type: "object",
        properties: {
          problem: { type: "string" },
          givenSteps: { type: "array", items: { type: "string" } },
          promptForMissingStep: { type: "string" },
          options: { type: "array", items: { type: "string" } },
          answerIndex: { type: "integer" },
          explanation: { type: "string" },
        },
        required: ["problem", "givenSteps", "promptForMissingStep", "options", "answerIndex", "explanation"],
      },
      masteryQuiz: {
        type: "object",
        properties: {
          question: { type: "string" },
          options: { type: "array", items: { type: "string" } },
          answerIndex: { type: "integer" },
          explanation: { type: "string" },
          optionBreakdown: {
            type: "array",
            items: {
              type: "object",
              properties: {
                option: { type: "string" },
                fits: { type: "boolean" },
                role: { type: "string" },
                why: { type: "string" },
                whenToUse: { type: "string" },
                example: { type: "string" },
              },
              required: ["option", "fits", "role", "why", "whenToUse", "example"],
            },
          },
        },
        required: ["question", "options", "answerIndex", "explanation", "optionBreakdown"],
      },
      feynmanPrompt: { type: "string" },
      feynmanSample: { type: "string" },
    },
    required: ["domain", "badge", "title", "difficulty", "prereqIds", "advanceOrganizer", "deepSteps", "workedExample", "fadedExample", "masteryQuiz", "feynmanPrompt", "feynmanSample"],
  };

  const prompt = `Design an ultra-clear, comprehensive interactive learning module from scratch for the topic: "${cleanTopic}".
Follow cognitive learning psychology strictly:
1. Pick 1-2 relevant prereqIds from [psy-working-memory, psy-advance-org, math-fractions, math-ratios, math-counting, math-probability, math-linalg, math-calculus, logic-sets-venn, eng-pos, eng-tenses, eng-agreement, code-state-loop, code-complexity, code-recursion, code-hashing-ds, cs-coa-toc, cs-os-mem, cs-dbms-sql, cs-cn-http, ai-ml-basics, ai-vectors-llm, ai-rag-agents].
2. Build Ausubel advanceOrganizer (relatable everyday analogy + bridge + 3 short bigPictureMap labels).
3. Write 4 rich deepSteps (clear intuition, zero assumed jargon, exact mechanics, common trap).
4. Write 1 complete workedExample (concrete numbers/code + steps + takeaway).
5. Write 1 fadedExample (first steps given + 4-option active final step completion, answerIndex 0..3).
6. Write 1 masteryQuiz with 4 options and COMPLETE optionBreakdown of length 4 explaining why each fits/fails AND when each option SHOULD be used + example!
7. Write feynmanPrompt + simple 1-sentence feynmanSample.`;

  if (getSessionGeminiKey()) {
    try {
      const parsed = await callGeminiDirectBrowser(prompt, schema);
      return {
        ok: true,
        topic: {
          id: `ut_gem_${Date.now()}`,
          prereqs: parsed.prereqIds || [],
          leadsTo: [],
          isCustomGemini: true,
          ...parsed,
        },
      };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  }

  return {
    ok: false,
    error: "Open 'API Keys & AI Setup' in the sidebar to paste & test your free Gemini API key and generate custom 4-stage interactive lessons for ANY topic!",
  };
}
