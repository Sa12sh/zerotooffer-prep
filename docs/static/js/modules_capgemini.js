import {
  CAPGEMINI_AI_CODING_TASKS,
  CAPGEMINI_AI_LITERACY_NOTES,
  CAPGEMINI_AI_LITERACY_QUIZ,
  CAPGEMINI_DEBUG_CHALLENGES,
  CAPGEMINI_FRAMEWORK,
  CAPGEMINI_STAGE1_ENGLISH,
  CAPGEMINI_TECH_NOTES,
  CAPGEMINI_TECH_QUIZ,
} from "../data/capgemini_exceller.js?v=1798484120";
import {
  CAPGEMINI_10YR_PYQS,
  CAPGEMINI_10YR_TIMELINE,
  CAPGEMINI_CODING_PYQS,
  CAPGEMINI_CONCEPTS_FROM_ZERO,
  CAPGEMINI_WET_ESSAYS,
} from "../data/capgemini_10yr_academy.js?v=1798484120";
import { APP_STATE, burstCelebration, escapeHtml, formatRichText, isLessonDone, saveProgress, showToast, switchTab } from "./app.js?v=1798484120";
import { mountFullPapersVault } from "./full_papers_engine.js?v=1798484120";
import { bindOptionAutopsyHandlers, recordWrongAttemptToSRS, renderOptionAutopsy } from "./option_autopsy_ui.js?v=1798484120";
import { bindPrereqHandlers, renderQuestionPrereqBar } from "./prerequisite_engine.js?v=1798484120";
import { runCodeSmart } from "./runtime_client.js?v=1798484120";
import { mountStudyGuideDeck } from "./study_notes_ui.js?v=1798484120";

function mountRepeatableQuiz(container, questions, title) {
  let order = [...questions].sort(() => Math.random() - 0.5);
  let idx = 0;
  let score = 0;

  function render() {
    if (idx >= order.length) {
      const pct = Math.round((score / order.length) * 100);
      container.innerHTML = `
        <div class="card">
          <span class="badge ${pct >= 70 ? "green" : "amber"}">ROUND COMPLETE</span>
          <h3 style="margin-top:8px;">${escapeHtml(title)}: ${score} / ${order.length} (${pct}%)</h3>
          <p class="muted">Repeat this round shuffled until you consistently hit 80%+ without hesitation!</p>
          <button class="btn-primary" id="cg-repeat-btn">🔁 Repeat Round (Reshuffled)</button>
        </div>
      `;
      container.querySelector("#cg-repeat-btn").addEventListener("click", () => {
        order = [...questions].sort(() => Math.random() - 0.5);
        idx = 0;
        score = 0;
        render();
      });
      return;
    }

    const q = order[idx];
    let locked = false;
    container.innerHTML = `
      <div class="card">
        <div class="row-wrap" style="justify-content:space-between; margin-bottom:10px;">
          <span class="badge">${escapeHtml(q.topic)}</span>
          <span class="muted">Question ${idx + 1} / ${order.length} • Score: ${score}</span>
        </div>
        <pre class="code-block" style="font-family:var(--font-sans); font-size:0.96rem; white-space:pre-wrap; background:var(--bg-soft);">${escapeHtml(q.question)}</pre>
        ${renderQuestionPrereqBar(q, title, `cg_${idx}`)}
        <div style="margin-top:12px;">
          ${q.options
            .map((opt, oi) => `<button class="quiz-option" data-oi="${oi}"><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`)
            .join("")}
        </div>
        <div id="cg-exp" style="display:none; margin-top:10px;"></div>
        <div class="row-wrap" style="justify-content:flex-end; margin-top:12px;">
          <button class="btn-primary" id="cg-next">${idx + 1 === order.length ? "Finish" : "Next →"}</button>
        </div>
      </div>
    `;

    bindPrereqHandlers(container, null);
    container.querySelectorAll(".quiz-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (locked) return;
        locked = true;
        const chosen = Number(btn.dataset.oi);
        container.querySelectorAll(".quiz-option").forEach((b, oi) => {
          b.disabled = true;
          if (oi === q.answerIndex) b.classList.add("correct");
          else if (oi === chosen) b.classList.add("wrong");
        });
        if (chosen === q.answerIndex) score += 1;
        else recordWrongAttemptToSRS(q, chosen, { source: title, kind: "mistake" });
        const exp = container.querySelector("#cg-exp");
        exp.style.display = "block";
        exp.innerHTML = renderOptionAutopsy(q, chosen, { source: title });
        bindOptionAutopsyHandlers(exp, q, { chosenIndex: chosen, source: title });
      });
    });

    container.querySelector("#cg-next").addEventListener("click", () => {
      idx += 1;
      render();
    });
  }

  render();
}

function mountCognitiveGamesArena(container) {
  let activeGame = "switch";
  let wins = 0;

  function updateScore(gameKey) {
    wins += 1;
    APP_STATE.progress.gamesBest = APP_STATE.progress.gamesBest || {};
    APP_STATE.progress.gamesBest[gameKey] = (APP_STATE.progress.gamesBest[gameKey] || 0) + 1;
    saveProgress();
  }

  function renderArena() {
    container.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div class="row-wrap" style="justify-content:space-between;">
          <div>
            <span class="badge">STAGE 5 • INFINITELY REPEATABLE SIMULATOR</span>
            <h3 style="margin:6px 0 4px;">Capgemini Cognitive Games Arena</h3>
            <p class="muted" style="margin:0; font-size:0.86rem;">Play all 5 game types until your speed and pattern recognition feel effortless.</p>
          </div>
          <span class="badge green">Games Cleared This Session: ${wins}</span>
        </div>
        <div class="row-wrap" style="margin-top:12px;">
          <button class="subtab ${activeGame === "switch" ? "active" : ""} cg-g-btn" data-g="switch">1. Switch Challenge</button>
          <button class="subtab ${activeGame === "digit" ? "active" : ""} cg-g-btn" data-g="digit">2. Digit Challenge</button>
          <button class="subtab ${activeGame === "geosudoku" ? "active" : ""} cg-g-btn" data-g="geosudoku">3. Geo-Sudoku (4×4)</button>
          <button class="subtab ${activeGame === "grid" ? "active" : ""} cg-g-btn" data-g="grid">4. Grid Memory</button>
          <button class="subtab ${activeGame === "motion" ? "active" : ""} cg-g-btn" data-g="motion">5. Motion Path</button>
        </div>
      </div>
      <div id="game-stage"></div>
    `;

    container.querySelectorAll(".cg-g-btn").forEach((b) => {
      b.addEventListener("click", () => {
        activeGame = b.dataset.g;
        renderArena();
      });
    });

    const stage = container.querySelector("#game-stage");
    if (activeGame === "switch") renderSwitchGame(stage);
    else if (activeGame === "digit") renderDigitGame(stage);
    else if (activeGame === "geosudoku") renderGeoSudoku(stage);
    else if (activeGame === "grid") renderGridMemory(stage);
    else renderMotionGame(stage);
  }

  function renderSwitchGame(stage) {
    const shapes = ["▲", "●", "■", "★"];
    const inputSeq = [...shapes].sort(() => Math.random() - 0.5);
    const perm = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
    const outputSeq = perm.map((p) => inputSeq[p]);
    const trueCode = perm.map((p) => p + 1).join(" - ");

    const optionSet = new Set([trueCode]);
    while (optionSet.size < 4) {
      const fake = [1, 2, 3, 4].sort(() => Math.random() - 0.5).join(" - ");
      optionSet.add(fake);
    }
    const options = [...optionSet].sort(() => Math.random() - 0.5);

    stage.innerHTML = `
      <div class="card stack-md">
        <div>
          <h3>Switch Challenge (Track Which Input Position Moves Where)</h3>
          <p class="muted" style="margin:0; font-size:0.88rem;">Example: code <code>3 - 1 - 4 - 2</code> means Output slot 1 gets Input #3, Output slot 2 gets Input #1, etc.</p>
        </div>
        <div class="grid-3" style="text-align:center;">
          <div style="border:1px solid var(--border); border-radius:10px; padding:14px; background:var(--bg);">
            <div class="muted" style="font-size:0.78rem;">INPUT (Positions 1, 2, 3, 4)</div>
            <div style="font-size:2rem; letter-spacing:10px; margin-top:6px;">${inputSeq.join(" ")}</div>
          </div>
          <div style="border:1px dashed var(--accent); border-radius:10px; padding:14px; background:var(--accent-soft); display:grid; place-items:center;">
            <strong>SWITCH CODE: ? - ? - ? - ?</strong>
          </div>
          <div style="border:1px solid var(--border); border-radius:10px; padding:14px; background:var(--bg);">
            <div class="muted" style="font-size:0.78rem;">OUTPUT</div>
            <div style="font-size:2rem; letter-spacing:10px; margin-top:6px;">${outputSeq.join(" ")}</div>
          </div>
        </div>
        <div class="grid-2">
          ${options.map((opt) => `<button class="quiz-option sw-opt" data-val="${opt}"><strong>Code:</strong> ${opt}</button>`).join("")}
        </div>
        <div id="sw-feedback"></div>
        <button class="btn-secondary btn-sm" id="sw-next">Next Switch Puzzle →</button>
      </div>
    `;

    stage.querySelectorAll(".sw-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = btn.dataset.val;
        stage.querySelectorAll(".sw-opt").forEach((b) => {
          b.disabled = true;
          if (b.dataset.val === trueCode) b.classList.add("correct");
          else if (b.dataset.val === picked) b.classList.add("wrong");
        });
        const ok = picked === trueCode;
        if (ok) updateScore("switch");
        stage.querySelector("#sw-feedback").innerHTML = `<div class="callout ${ok ? "good" : "warn"}">${ok ? "✅ Spot on!" : `❌ True switch code was ${trueCode}. Track each shape from Input to Output!`}`;
      });
    });
    stage.querySelector("#sw-next").addEventListener("click", () => renderSwitchGame(stage));
  }

  function renderDigitGame(stage) {
    const digits = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - 0.5);
    const [a, b, c] = digits.slice(0, 3);
    const isPlus = Math.random() > 0.4;
    const target = isPlus ? a * b + c : Math.max(1, a * b - c);
    const op2 = isPlus ? "+" : "-";
    let chosen = [null, null, null];

    // If subtraction clamped, ensure solvable cleanly
    const actualTarget = isPlus ? a * b + c : a * b - c;

    function paintDigit() {
      stage.innerHTML = `
        <div class="card stack-md">
          <div>
            <h3>Digit Challenge (Use Digits 1–9 Without Repeating!)</h3>
            <p class="muted" style="margin:0; font-size:0.88rem;">Tip: Pick the two multiplication numbers first to get close to the target!</p>
          </div>
          <div style="text-align:center; font-size:1.7rem; font-weight:800; padding:18px; background:var(--bg); border:1px solid var(--border); border-radius:12px;">
            <span class="badge" style="font-size:1.3rem; padding:8px 16px;">${chosen[0] ?? "?"}</span>
            ×
            <span class="badge" style="font-size:1.3rem; padding:8px 16px;">${chosen[1] ?? "?"}</span>
            ${op2}
            <span class="badge" style="font-size:1.3rem; padding:8px 16px;">${chosen[2] ?? "?"}</span>
            = <span style="color:var(--green);">${actualTarget}</span>
          </div>
          <div style="display:grid; grid-template-columns:repeat(9, 1fr); gap:6px;">
            ${[1, 2, 3, 4, 5, 6, 7, 8, 9]
              .map((d) => {
                const used = chosen.includes(d);
                return `<button class="btn-secondary dig-btn" data-d="${d}" ${used ? "disabled style='opacity:0.4;'" : ""}>${d}</button>`;
              })
              .join("")}
          </div>
          <div class="row-wrap">
            <button class="btn-secondary btn-sm" id="dig-clear">Clear Blanks</button>
            <button class="btn-primary" id="dig-check">Check Equation</button>
            <button class="btn-secondary btn-sm" id="dig-reveal">Show One Solution</button>
            <button class="btn-secondary btn-sm" id="dig-new">New Equation →</button>
          </div>
          <div id="dig-msg"></div>
        </div>
      `;

      stage.querySelectorAll(".dig-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = Number(btn.dataset.d);
          const emptyIdx = chosen.indexOf(null);
          if (emptyIdx !== -1) {
            chosen[emptyIdx] = val;
            paintDigit();
          }
        });
      });
      stage.querySelector("#dig-clear").addEventListener("click", () => {
        chosen = [null, null, null];
        paintDigit();
      });
      stage.querySelector("#dig-new").addEventListener("click", () => renderDigitGame(stage));
      stage.querySelector("#dig-reveal").addEventListener("click", () => {
        stage.querySelector("#dig-msg").innerHTML = `<div class="callout">One valid answer: <strong>${a} × ${b} ${op2} ${c} = ${actualTarget}</strong></div>`;
      });
      stage.querySelector("#dig-check").addEventListener("click", () => {
        if (chosen.includes(null)) {
          stage.querySelector("#dig-msg").innerHTML = `<div class="callout warn">Fill all 3 blanks first!</div>`;
          return;
        }
        const val = isPlus ? chosen[0] * chosen[1] + chosen[2] : chosen[0] * chosen[1] - chosen[2];
        if (val === actualTarget) {
          updateScore("digit");
          stage.querySelector("#dig-msg").innerHTML = `<div class="callout good">✅ Correct! ${chosen[0]} × ${chosen[1]} ${op2} ${chosen[2]} = ${actualTarget}!</div>`;
        } else {
          stage.querySelector("#dig-msg").innerHTML = `<div class="callout bad">❌ That equals ${val}, not ${actualTarget}. Clear and try again!</div>`;
        }
      });
    }

    paintDigit();
  }

  function renderGeoSudoku(stage) {
    const syms = ["▲", "●", "■", "★"].sort(() => Math.random() - 0.5);
    // Valid 4x4 Latin square template
    const base = [
      [0, 1, 2, 3],
      [2, 3, 0, 1],
      [1, 0, 3, 2],
      [3, 2, 1, 0],
    ];
    const qRow = Math.floor(Math.random() * 4);
    const qCol = Math.floor(Math.random() * 4);
    const answerSym = syms[base[qRow][qCol]];
    // Reveal full row & col neighbors + extra cells so ? is 100% uniquely forced
    const hiddenSet = new Set([`${qRow},${qCol}`]);
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (r !== qRow && c !== qCol && Math.random() < 0.45) hiddenSet.add(`${r},${c}`);
      }
    }

    stage.innerHTML = `
      <div class="card stack-md">
        <div>
          <h3>Deductive Logic / Geo-Sudoku (4×4)</h3>
          <p class="muted" style="margin:0; font-size:0.88rem;">Each symbol (▲ ● ■ ★) appears ONCE per row and ONCE per column. Find what belongs in the highlighted <strong>?</strong> cell!</p>
        </div>
        <div style="display:grid; grid-template-columns:repeat(4, 62px); gap:8px; justify-content:center; margin:6px 0;">
          ${base
            .map((row, r) =>
              row
                .map((cell, c) => {
                  const isQ = r === qRow && c === qCol;
                  const isHidden = hiddenSet.has(`${r},${c}`);
                  return `
                <div style="height:62px; display:grid; place-items:center; font-size:1.5rem; font-weight:800; border-radius:10px; border:2px solid ${isQ ? "var(--amber)" : "var(--border)"}; background:${isQ ? "var(--amber-soft)" : "var(--bg)"};">
                  ${isQ ? "?" : isHidden ? "" : syms[cell]}
                </div>
              `;
                })
                .join("")
            )
            .join("")}
        </div>
        <div class="row-wrap" style="justify-content:center;">
          ${syms.map((s) => `<button class="btn-secondary geo-pick" data-s="${s}" style="font-size:1.3rem; min-width:64px;">${s}</button>`).join("")}
        </div>
        <div id="geo-msg"></div>
        <button class="btn-secondary btn-sm" id="geo-next">Next Geo-Sudoku →</button>
      </div>
    `;

    stage.querySelectorAll(".geo-pick").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = btn.dataset.s;
        const ok = picked === answerSym;
        if (ok) updateScore("geosudoku");
        stage.querySelector("#geo-msg").innerHTML = `<div class="callout ${ok ? "good" : "warn"}">${ok ? `✅ Correct! ${answerSym} completes that row & column.` : `❌ Check row ${qRow + 1} and column ${qCol + 1} again — ${answerSym} is the only missing symbol!`}</div>`;
      });
    });
    stage.querySelector("#geo-next").addEventListener("click", () => renderGeoSudoku(stage));
  }

  function renderGridMemory(stage) {
    const cells = Array.from({ length: 16 }, (_, i) => i).sort(() => Math.random() - 0.5).slice(0, 4);
    const targetSet = new Set(cells);
    let phase = "memorize"; // 'memorize' -> 'distract' -> 'recall'
    const symA = ["◆", "✚", "▲", "●"][Math.floor(Math.random() * 4)];
    const samePair = Math.random() > 0.5;
    const symB = samePair ? symA : "■";
    let picked = new Set();

    function paintGrid() {
      if (phase === "memorize") {
        stage.innerHTML = `
          <div class="card stack-md" style="text-align:center;">
            <h3>Grid Memory Challenge — Memorize the 4 Highlighted Dots!</h3>
            <p class="muted" style="margin:0;">Chunk them as a shape (line, L, square) — hiding in 2.5 seconds!</p>
            <div style="display:grid; grid-template-columns:repeat(4, 58px); gap:8px; justify-content:center;">
              ${Array.from({ length: 16 }, (_, i) => `
                <div style="height:58px; border-radius:10px; border:1px solid var(--border); background:${targetSet.has(i) ? "var(--accent)" : "var(--bg)"}; display:grid; place-items:center;">
                  ${targetSet.has(i) ? "●" : ""}
                </div>
              `).join("")}
            </div>
          </div>
        `;
        setTimeout(() => {
          if (stage.isConnected) {
            phase = "distract";
            paintGrid();
          }
        }, 2500);
      } else if (phase === "distract") {
        stage.innerHTML = `
          <div class="card stack-md" style="text-align:center;">
            <h3>Quick Distractor Check!</h3>
            <p class="muted">Are these two symbols IDENTICAL?</p>
            <div style="font-size:2.4rem; letter-spacing:24px;">${symA} ${symB}</div>
            <div class="row-wrap" style="justify-content:center;">
              <button class="btn-primary dist-ans" data-ans="yes">Yes, Identical</button>
              <button class="btn-secondary dist-ans" data-ans="no">No, Different</button>
            </div>
          </div>
        `;
        stage.querySelectorAll(".dist-ans").forEach((b) => {
          b.addEventListener("click", () => {
            phase = "recall";
            paintGrid();
          });
        });
      } else {
        stage.innerHTML = `
          <div class="card stack-md" style="text-align:center;">
            <h3>Recall Phase — Click the 4 Positions You Memorized (${picked.size}/4)</h3>
            <div style="display:grid; grid-template-columns:repeat(4, 58px); gap:8px; justify-content:center;">
              ${Array.from({ length: 16 }, (_, i) => `
                <button class="gm-cell" data-i="${i}" style="height:58px; border-radius:10px; border:2px solid ${picked.has(i) ? "var(--green)" : "var(--border)"}; background:${picked.has(i) ? "var(--green-soft)" : "var(--bg)"}; color:var(--text); font-size:1.2rem; cursor:pointer;">
                  ${picked.has(i) ? "●" : ""}
                </button>
              `).join("")}
            </div>
            <div class="row-wrap" style="justify-content:center;">
              <button class="btn-primary" id="gm-submit">Submit Recall</button>
              <button class="btn-secondary btn-sm" id="gm-next">New Grid →</button>
            </div>
            <div id="gm-msg"></div>
          </div>
        `;
        stage.querySelectorAll(".gm-cell").forEach((btn) => {
          btn.addEventListener("click", () => {
            const i = Number(btn.dataset.i);
            if (picked.has(i)) picked.delete(i);
            else if (picked.size < 4) picked.add(i);
            paintGrid();
          });
        });
        stage.querySelector("#gm-next").addEventListener("click", () => renderGridMemory(stage));
        stage.querySelector("#gm-submit").addEventListener("click", () => {
          const hits = [...picked].filter((i) => targetSet.has(i)).length;
          const ok = hits === 4;
          if (ok) updateScore("grid");
          stage.querySelector("#gm-msg").innerHTML = `<div class="callout ${ok ? "good" : "warn"}">${ok ? "✅ 4/4 Perfect Recall!" : `You matched ${hits}/4. Try grouping dots into a geometric shape next round!`}</div>`;
        });
      }
    }

    paintGrid();
  }

  function renderMotionGame(stage) {
    // Generate a 5x5 grid with guaranteed BFS path from (0,0) to (4,4)
    function genBoard() {
      while (true) {
        const walls = new Set();
        for (let r = 0; r < 5; r++) {
          for (let c = 0; c < 5; c++) {
            if ((r === 0 && c === 0) || (r === 4 && c === 4)) continue;
            if (Math.random() < 0.28) walls.add(`${r},${c}`);
          }
        }
        // BFS for shortest path
        const q = [[0, 0, 0]];
        const seen = new Set(["0,0"]);
        let par = -1;
        while (q.length) {
          const [r, c, d] = q.shift();
          if (r === 4 && c === 4) {
            par = d;
            break;
          }
          for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < 5 && nc >= 0 && nc < 5 && !walls.has(`${nr},${nc}`) && !seen.has(`${nr},${nc}`)) {
              seen.add(`${nr},${nc}`);
              q.push([nr, nc, d + 1]);
            }
          }
        }
        if (par >= 8 && par <= 14) return { walls, par };
      }
    }

    const { walls, par } = genBoard();
    let pos = [0, 0];
    let moves = 0;

    function paintMotion() {
      const won = pos[0] === 4 && pos[1] === 4;
      stage.innerHTML = `
        <div class="card stack-md" style="text-align:center;">
          <div>
            <h3>Motion Challenge — Plan the Shortest Route (Optimal Par: ${par} moves)</h3>
            <p class="muted" style="margin:0;">Move 🔵 to 🏁 without wasting steps. Moves taken: <strong>${moves}</strong></p>
          </div>
          <div style="display:grid; grid-template-columns:repeat(5, 52px); gap:6px; justify-content:center;">
            ${Array.from({ length: 25 }, (_, idx) => {
              const r = Math.floor(idx / 5), c = idx % 5;
              const isMe = r === pos[0] && c === pos[1];
              const isGoal = r === 4 && c === 4;
              const isWall = walls.has(`${r},${c}`);
              return `
                <div style="height:52px; border-radius:9px; border:1px solid var(--border); background:${isWall ? "var(--bg-soft)" : isGoal ? "var(--green-soft)" : "var(--bg)"}; display:grid; place-items:center; font-size:1.25rem;">
                  ${isMe ? "🔵" : isGoal ? "🏁" : isWall ? "🧱" : ""}
                </div>
              `;
            }).join("")}
          </div>
          ${
            won
              ? `<div class="callout good">✅ Reached Goal in ${moves} moves (Par: ${par})! ${moves <= par ? "Optimal Master!" : "Try again to match Par!"}</div>`
              : `
            <div class="row-wrap" style="justify-content:center;">
              <button class="btn-secondary mot-btn" data-dr="-1" data-dc="0">↑ Up</button>
              <button class="btn-secondary mot-btn" data-dr="1" data-dc="0">↓ Down</button>
              <button class="btn-secondary mot-btn" data-dr="0" data-dc="-1">← Left</button>
              <button class="btn-secondary mot-btn" data-dr="0" data-dc="1">→ Right</button>
            </div>
          `
          }
          <div class="row-wrap" style="justify-content:center;">
            <button class="btn-secondary btn-sm" id="mot-reset">Reset Same Board</button>
            <button class="btn-primary btn-sm" id="mot-new">New Motion Board →</button>
          </div>
        </div>
      `;

      stage.querySelectorAll(".mot-btn").forEach((b) => {
        b.addEventListener("click", () => {
          const nr = pos[0] + Number(b.dataset.dr);
          const nc = pos[1] + Number(b.dataset.dc);
          if (nr >= 0 && nr < 5 && nc >= 0 && nc < 5 && !walls.has(`${nr},${nc}`)) {
            pos = [nr, nc];
            moves += 1;
            if (pos[0] === 4 && pos[1] === 4) updateScore("motion");
            paintMotion();
          }
        });
      });
      stage.querySelector("#mot-reset").addEventListener("click", () => {
        pos = [0, 0];
        moves = 0;
        paintMotion();
      });
      stage.querySelector("#mot-new").addEventListener("click", () => renderMotionGame(stage));
    }

    paintMotion();
  }

  renderArena();
}

function mountCapgemini10YrVault(container) {
  let eraFilter = "All";
  let catFilter = "All";
  let studyAllMode = false;
  const openSolIds = new Set();
  const pickedMap = {};
  let codeIdx = 0;
  let codeLang = APP_STATE.progress.preferredLang === "cpp" ? "cpp" : "python";

  function getSolvedSet() {
    return new Set(APP_STATE.progress.capgeminiSolved || []);
  }

  function paint() {
    const solvedSet = getSolvedSet();
    const eras = ["All", ...CAPGEMINI_10YR_TIMELINE.map((e) => e.era)];
    const cats = ["All", ...new Set(CAPGEMINI_10YR_PYQS.map((q) => q.category))];
    const filtered = CAPGEMINI_10YR_PYQS.filter((q) => {
      if (eraFilter !== "All" && q.era !== eraFilter) return false;
      if (catFilter !== "All" && q.category !== catFilter) return false;
      return true;
    });
    const codeProb = CAPGEMINI_CODING_PYQS[codeIdx];

    container.innerHTML = `
      <div class="hero-banner" style="margin-bottom:16px;">
        <div class="row-wrap" style="justify-content:space-between;">
          <div>
            <span class="badge green">10-YEAR ARCHIVE (2017–2026) • ${solvedSet.size}/${CAPGEMINI_10YR_PYQS.length} PYQs SOLVED</span>
            <h2 style="margin-top:8px;">Past 10 Years Capgemini Questions &amp; Step-by-Step Traces</h2>
            <p class="muted" style="margin:0; max-width:820px;">Traced across CoCubes (2017–19), Online Pseudocode &amp; Games (2020–22), and Exceller + AI Literacy + Coding (2023–26).</p>
          </div>
          <div class="row-wrap">
            <button type="button" class="btn-sm ${!studyAllMode ? "btn-primary" : "btn-secondary"}" id="cg10-prac-btn">🧪 Practice Mode</button>
            <button type="button" class="btn-sm ${studyAllMode ? "btn-primary" : "btn-secondary"}" id="cg10-study-btn">📖 Study All Traces + Short Notes</button>
            <button type="button" class="btn-sm btn-primary" id="cg10-launch-55m">💎 55-Q Full Mock →</button>
          </div>
        </div>
      </div>

      <div id="cg-full-papers-slot" style="margin-bottom:18px;"></div>

      <div class="grid-3" style="margin-bottom:16px;">
        ${CAPGEMINI_10YR_TIMELINE.map((e) => {
          const cnt = CAPGEMINI_10YR_PYQS.filter((q) => q.era === e.era).length;
          const act = eraFilter === e.era;
          return `
            <div class="card gate-year-pill ${act ? "active" : ""}" data-era="${escapeHtml(e.era)}" role="button" tabindex="0">
              <div class="row-wrap" style="justify-content:space-between;">
                <span class="badge amber">${escapeHtml(e.era)}</span>
                <span class="badge">${cnt} PYQs</span>
              </div>
              <h4 style="margin:8px 0 4px;">${escapeHtml(e.patternName)}</h4>
              <div class="muted" style="font-size:0.8rem; margin-bottom:4px;">${escapeHtml(e.weightageFocus)}</div>
              <div style="font-size:0.82rem;"><strong>Focus:</strong> ${escapeHtml(e.takeaway)}</div>
            </div>
          `;
        }).join("")}
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="row-wrap" style="justify-content:space-between;">
          <div class="row-wrap">
            <span class="muted" style="font-size:0.8rem; font-weight:700;">ERA:</span>
            ${eras.map((er) => `<button type="button" class="btn-sm ${eraFilter === er ? "btn-primary" : "btn-secondary"} cg10-era-btn" data-er="${escapeHtml(er)}">${escapeHtml(er)}</button>`).join("")}
          </div>
          <div class="row-wrap">
            <span class="muted" style="font-size:0.8rem; font-weight:700;">TOPIC:</span>
            ${cats.map((ct) => `<button type="button" class="btn-sm ${catFilter === ct ? "btn-primary" : "btn-secondary"} cg10-cat-btn" data-ct="${escapeHtml(ct)}">${escapeHtml(ct)}</button>`).join("")}
          </div>
        </div>
      </div>

      <div class="stack-md" style="margin-bottom:22px;">
        ${filtered
          .map((q, idx) => {
            const picked = pickedMap[q.id];
            const isOpen = studyAllMode || openSolIds.has(q.id);
            const isSolved = solvedSet.has(q.id);
            return `
            <div class="card gate-pyq-card">
              <div class="row-wrap" style="justify-content:space-between; margin-bottom:10px;">
                <div class="row-wrap">
                  <span class="badge amber">${escapeHtml(q.era)}</span>
                  <span class="badge">${escapeHtml(q.category)}</span>
                  <span class="muted" style="font-size:0.8rem;">#${idx + 1} • ${escapeHtml(q.yearTag)}</span>
                </div>
                ${isSolved ? `<span class="badge green">✓ Solved</span>` : ""}
              </div>
              <div class="code-block" style="font-family:var(--font-mono); font-size:0.91rem; white-space:pre-wrap; line-height:1.58;">${formatRichText(q.question)}</div>
              <div class="stack-sm" style="margin-top:10px;">
                ${q.options
                  .map((opt, oi) => {
                    const cls = picked !== undefined ? (oi === q.answerIndex ? " correct" : oi === picked ? " wrong" : "") : "";
                    return `<button type="button" class="quiz-option cg10-opt${cls}" data-qid="${q.id}" data-oi="${oi}"><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</button>`;
                  })
                  .join("")}
              </div>
              <div class="row-wrap" style="justify-content:space-between; margin-top:10px;">
                <button type="button" class="btn-secondary btn-sm cg10-sol-btn" data-qid="${q.id}">
                  ${isOpen ? "▲ Hide Step-by-Step Trace" : "📖 Reveal Trick & Step-by-Step Trace"}
                </button>
              </div>
              ${
                isOpen
                  ? `<div class="gate-solution-box">
                      <div style="font-weight:700; color:var(--green); margin-bottom:6px;">✅ Answer: ${String.fromCharCode(65 + q.answerIndex)}. ${escapeHtml(q.options[q.answerIndex])}</div>
                      <div class="short-notes-box" style="margin-bottom:8px;">
                        <div class="study-eyebrow indigo">⚡ Fast Exam Trick</div>
                        <div style="font-size:0.88rem;">${formatRichText(q.shortNote)}</div>
                      </div>
                      <ol style="margin:0; padding-left:20px; font-size:0.87rem;">
                        ${q.stepByStep.map((s) => `<li style="margin-bottom:4px;">${formatRichText(s)}</li>`).join("")}
                      </ol>
                    </div>`
                  : ""
              }
            </div>
          `;
          })
          .join("")}
      </div>

      <div class="card stack-md">
        <div class="row-wrap" style="justify-content:space-between;">
          <div>
            <span class="badge green">LIVE CODING PYQ SANDBOX (PYTHON 3 / C++17)</span>
            <h3 style="margin:6px 0 2px;">Most Repeated Capgemini Coding Round Problems</h3>
            <p class="muted" style="margin:0; font-size:0.85rem;">Solve these ${CAPGEMINI_CODING_PYQS.length} classic Capgemini coding PYQs live to build zero-panic confidence.</p>
          </div>
          <select id="cg-code-lang" style="width:auto;">
            <option value="python" ${codeLang === "python" ? "selected" : ""}>Python 3</option>
            <option value="cpp" ${codeLang === "cpp" ? "selected" : ""}>C++17</option>
          </select>
        </div>
        <div class="row-wrap">
          ${CAPGEMINI_CODING_PYQS.map((p, i) => `<button type="button" class="btn-sm ${i === codeIdx ? "btn-primary" : "btn-secondary"} cg-code-pick" data-ci="${i}">${escapeHtml(p.title)}</button>`).join("")}
        </div>
        <div class="callout">${escapeHtml(codeProb.description)}</div>
        <textarea class="code-editor" id="cg-code-ed" spellcheck="false" style="min-height:165px;">${escapeHtml(codeProb.starter[codeLang])}</textarea>
        <div class="row-wrap">
          <button type="button" class="btn-primary" id="cg-code-run">▶ Run Test Cases</button>
          <button type="button" class="btn-secondary btn-sm" id="cg-code-sol">👁 Load Clean Solution</button>
          <button type="button" class="btn-secondary btn-sm" id="cg-code-rst">↺ Reset</button>
        </div>
        <div id="cg-code-out" class="stack-sm"></div>
      </div>
    `;

    container.querySelector("#cg10-prac-btn")?.addEventListener("click", () => { studyAllMode = false; paint(); });
    container.querySelector("#cg10-study-btn")?.addEventListener("click", () => { studyAllMode = true; paint(); });
    container.querySelector("#cg10-launch-55m")?.addEventListener("click", () => switchTab("mocks"));
    container.querySelectorAll(".gate-year-pill").forEach((card) => {
      card.addEventListener("click", () => {
        eraFilter = eraFilter === card.dataset.era ? "All" : card.dataset.era;
        paint();
      });
    });
    container.querySelectorAll(".cg10-era-btn").forEach((b) => {
      b.addEventListener("click", () => { eraFilter = b.dataset.er; paint(); });
    });
    container.querySelectorAll(".cg10-cat-btn").forEach((b) => {
      b.addEventListener("click", () => { catFilter = b.dataset.ct; paint(); });
    });
    container.querySelectorAll(".cg10-sol-btn").forEach((b) => {
      b.addEventListener("click", () => {
        if (openSolIds.has(b.dataset.qid)) openSolIds.delete(b.dataset.qid);
        else openSolIds.add(b.dataset.qid);
        paint();
      });
    });
    container.querySelectorAll(".cg10-opt").forEach((b) => {
      b.addEventListener("click", () => {
        const qid = b.dataset.qid;
        const chosen = Number(b.dataset.oi);
        const q = CAPGEMINI_10YR_PYQS.find((x) => x.id === qid);
        if (!q) return;
        pickedMap[qid] = chosen;
        openSolIds.add(qid);
        if (chosen === q.answerIndex) {
          const s = getSolvedSet();
          const fresh = !s.has(qid);
          s.add(qid);
          APP_STATE.progress.capgeminiSolved = Array.from(s);
          saveProgress();
          if (fresh) {
            const r = b.getBoundingClientRect();
            burstCelebration(r.left + r.width / 2, Math.max(80, r.top));
            showToast("Correct! Trace revealed below.");
          }
        }
        paint();
      });
    });

    container.querySelectorAll(".cg-code-pick").forEach((b) => {
      b.addEventListener("click", () => { codeIdx = Number(b.dataset.ci); paint(); });
    });
    container.querySelector("#cg-code-lang")?.addEventListener("change", (e) => { codeLang = e.target.value; paint(); });
    container.querySelector("#cg-code-sol")?.addEventListener("click", () => {
      container.querySelector("#cg-code-ed").value = codeProb.solution[codeLang];
    });
    container.querySelector("#cg-code-rst")?.addEventListener("click", () => {
      container.querySelector("#cg-code-ed").value = codeProb.starter[codeLang];
    });
    container.querySelector("#cg-code-run")?.addEventListener("click", async () => {
      const out = container.querySelector("#cg-code-out");
      out.innerHTML = `<div class="callout">Running test cases...</div>`;
      const data = await runCodeSmart({
        language: codeLang,
        code: container.querySelector("#cg-code-ed").value,
        testCases: codeProb.testCases,
      });
      if (data.compileError) {
        out.innerHTML = `<div class="callout bad"><pre class="code-block">${escapeHtml(data.compileError)}</pre></div>`;
        return;
      }
      if (data.allPassed) showToast(`Passed all tests for ${codeProb.title}!`);
      out.innerHTML = `
        <div class="callout ${data.allPassed ? "good" : "warn"}"><strong>${data.allPassed ? "✅ ALL CAPGEMINI CODING TESTS PASSED!" : `Passed ${data.passedCount || 0}/${data.totalCount || 0}`}</strong></div>
        ${(data.results || [])
          .map((r) => `<div class="test-result-row ${r.passed ? "pass" : "fail"}">Input: ${escapeHtml(r.input.trim())} | Expected: ${escapeHtml(r.expected)} | Got: ${escapeHtml(r.actual || "(empty)")}</div>`)
          .join("")}
      `;
    });

    const cgVaultSlot = container.querySelector("#cg-full-papers-slot");
    if (cgVaultSlot && !cgVaultSlot.dataset.mounted) {
      cgVaultSlot.dataset.mounted = "1";
      mountFullPapersVault(cgVaultSlot, {
        tracks: ["capgemini"],
        defaultTrack: "capgemini",
        heading: "Complete Capgemini Archive: 6 CoCubes Papers (2017–2023) + Pseudocode + AI Literacy + 785 Core Tech",
      });
    }
  }

  paint();
}

export function renderCapgeminiModule(root) {
  let subtab = "start";
  let dbgIdx = 0;
  let dbgLang = "python";
  let aicIdx = 0;

  function draw() {
    root.innerHTML = `
      <div class="subtabs">
        <button class="subtab ${subtab === "start" ? "active" : ""}" data-st="start">🔥 0. Learn Concepts (From Zero)</button>
        <button class="subtab ${subtab === "pyq10" ? "active" : ""}" data-st="pyq10">📜 10-Yr PYQs (${CAPGEMINI_10YR_PYQS.length}) + Coding</button>
        <button class="subtab ${subtab === "journey" ? "active" : ""}" data-st="journey">5-Stage Framework</button>
        <button class="subtab ${subtab === "s1" ? "active" : ""}" data-st="s1">1. English Comm</button>
        <button class="subtab ${subtab === "s2ai" ? "active" : ""}" data-st="s2ai">2A. AI Literacy (20 Qs)</button>
        <button class="subtab ${subtab === "s2tech" ? "active" : ""}" data-st="s2tech">2B. Tech &amp; PYQs</button>
        <button class="subtab ${subtab === "s3" ? "active" : ""}" data-st="s3">3. Debugging Lab</button>
        <button class="subtab ${subtab === "s4" ? "active" : ""}" data-st="s4">4. AI-Assisted Coding</button>
        <button class="subtab ${subtab === "s5" ? "active" : ""}" data-st="s5">5. Cognitive Games</button>
      </div>
      <div id="cg-body"></div>
    `;

    root.querySelectorAll(".subtab").forEach((b) => {
      b.addEventListener("click", () => {
        subtab = b.dataset.st;
        draw();
      });
    });

    const body = root.querySelector("#cg-body");

    if (subtab === "start") {
      const doneCount = CAPGEMINI_CONCEPTS_FROM_ZERO.filter((c) => isLessonDone(c.id)).length;
      body.innerHTML = `
        <div class="hero-banner" style="margin-bottom:18px;">
          <div class="row-wrap" style="justify-content:space-between;">
            <div>
              <span class="badge green" id="cg-zero-badge">SHORT EXAM RUNWAY? START HERE • ${doneCount}/${CAPGEMINI_CONCEPTS_FROM_ZERO.length} SAVED IN SHORT NOTES</span>
              <h2 style="margin-top:8px;">Capgemini Zero-to-Offer Fast-Track + Auto Short Notes</h2>
              <p class="muted" style="margin:0; max-width:800px;">
                Built specifically for tight prep timelines: understand each high-weightage Capgemini concept from absolute zero with concrete traces, then click <strong>"✓ Mark Completed &amp; Save Short Note"</strong> so every finished concept stays pinned on your <strong>Short Notes</strong> page for instant last-hour review.
              </p>
            </div>
            <div class="row-wrap">
              <button type="button" class="btn-primary" id="cg-jump-pyq10">📜 Practice 10-Yr PYQs →</button>
              <button type="button" class="btn-secondary" id="cg-jump-cheats">📌 Open My Short Notes →</button>
            </div>
          </div>
          <div class="grid-3" style="margin-top:14px;">
            <div class="callout" style="margin:0;"><strong>Priority 1 (Must-Crack):</strong> Concepts 1–2 (Bitwise, Shifts, Loops, Recursion Stack) clear mass elimination.</div>
            <div class="callout" style="margin:0;"><strong>Priority 2 (Exceller Core):</strong> Concepts 4–7 (DSA/OOPs, Cloud IaaS/PaaS/SaaS, SQL/TLS, Stage 4 Prompting).</div>
            <div class="callout good" style="margin:0;"><strong>Priority 3 (Speed + Offer):</strong> Concept 3 (5 Cognitive Games heuristics) + Concept 8 (Coding PYQ templates).</div>
          </div>
        </div>
        <div id="cg-zero-concepts-slot"></div>
      `;

      body.querySelector("#cg-jump-pyq10")?.addEventListener("click", () => {
        subtab = "pyq10";
        draw();
      });
      body.querySelector("#cg-jump-cheats")?.addEventListener("click", () => switchTab("cheats"));
      mountStudyGuideDeck(body.querySelector("#cg-zero-concepts-slot"), "capgemini", {
        heading: "8 Capgemini Concepts From Zero (Click Complete -> Auto-Pins to Short Notes!)",
        onToggleComplete: () => {
          const b = body.querySelector("#cg-zero-badge");
          if (b) {
            const c = CAPGEMINI_CONCEPTS_FROM_ZERO.filter((x) => isLessonDone(x.id)).length;
            b.textContent = `SHORT EXAM RUNWAY? START HERE • ${c}/${CAPGEMINI_CONCEPTS_FROM_ZERO.length} SAVED IN SHORT NOTES`;
          }
        },
      });
    } else if (subtab === "pyq10") {
      mountCapgemini10YrVault(body);
    } else if (subtab === "journey") {
      const stageButtons = [
        [{ target: "s1", label: "Open Stage 1 Practice →" }],
        [
          { target: "s2ai", label: "2A. AI Literacy (20 Qs) →" },
          { target: "s2tech", label: "2B. Tech & PYQs →" },
        ],
        [{ target: "s3", label: "Open Stage 3 Debugging Lab →" }],
        [{ target: "s4", label: "Open Stage 4 AI Prompt Coach →" }],
        [{ target: "s5", label: "Play All 5 Cognitive Games →" }],
      ];
      body.innerHTML = `
        <div class="callout warn" style="margin-bottom:16px;">
          <strong>Official Capgemini Exceller Framework (From Your Deck):</strong>
          <div style="margin-top:4px;">${escapeHtml(CAPGEMINI_FRAMEWORK.ruleBanner)}</div>
        </div>
        <div class="stack-md">
          ${CAPGEMINI_FRAMEWORK.stages
            .map(
              (s, si) => `
            <div class="card">
              <div class="row-wrap" style="justify-content:space-between;">
                <span class="badge">${escapeHtml(s.num)}</span>
                <span class="badge amber">${escapeHtml(s.time)}</span>
              </div>
              <h3 style="margin:8px 0 4px;">${escapeHtml(s.name)}</h3>
              <p style="margin:0 0 12px;">${escapeHtml(s.detail)}</p>
              <div class="row-wrap">
                ${(stageButtons[si] || [])
                  .map(
                    (b) => `<button type="button" class="btn-primary btn-sm cg-jump-btn" data-st="${b.target}">${b.label}</button>`
                  )
                  .join("")}
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      `;
      body.querySelectorAll(".cg-jump-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          subtab = btn.dataset.st;
          draw();
        });
      });
    } else if (subtab === "s1") {
      body.innerHTML = `
        <div class="grid-2" style="margin-bottom:18px;">
          <div class="card stack-sm">
            <h3>Stage 1A: Read Aloud &amp; Repeat-Sentence Audio Trainer</h3>
            <p class="muted" style="font-size:0.86rem;">Capgemini plays sentences aloud and asks you to repeat verbatim or read clearly. Click Play below to practice Repeat-Sentence listening!</p>
            ${CAPGEMINI_STAGE1_ENGLISH.repeatSentences
              .map(
                (sent, i) => `
              <div style="border:1px solid var(--border); border-radius:9px; padding:10px; background:var(--bg);">
                <div class="row-wrap" style="justify-content:space-between;">
                  <strong>Audio Prompt #${i + 1}</strong>
                  <button class="btn-secondary btn-sm speak-sent-btn" data-text="${escapeHtml(sent)}">🔊 Play Sentence</button>
                </div>
                <details style="margin-top:6px; font-size:0.85rem;">
                  <summary style="cursor:pointer; color:var(--text-muted);">Reveal text after repeating</summary>
                  <div style="margin-top:4px;">"${escapeHtml(sent)}"</div>
                </details>
              </div>
            `
              )
              .join("")}
            <div class="callout good" style="font-size:0.85rem;">
              <strong>Read Aloud Practice:</strong> "${escapeHtml(CAPGEMINI_STAGE1_ENGLISH.readAloud[0])}"
            </div>
          </div>

          <div class="card stack-sm">
            <h3>Stage 1B: 40-Second Spoken Prompt</h3>
            <ul style="padding-left:18px; margin:0;">
              ${CAPGEMINI_STAGE1_ENGLISH.spokenPrompts.map((p) => `<li style="margin-bottom:8px;">${escapeHtml(p)}</li>`).join("")}
            </ul>
            <div class="callout">Head to <strong>Presentation &amp; JAM</strong> or <strong>GD Studio</strong> anytime to record and hear your own mic playback!</div>
          </div>
        </div>
        <div id="cg-eng-quiz"></div>
        <div class="card" style="margin-top:18px;">
          <span class="badge amber">WRITTEN ENGLISH TEST (WET) • ESSAY TEMPLATES</span>
          <h3 style="margin:6px 0 10px;">Model Capgemini 160-Word Essays (PEEL Format)</h3>
          <div class="stack-md">
            ${CAPGEMINI_WET_ESSAYS.map(
              (es) => `
              <div class="callout" style="margin:0;">
                <div class="row-wrap" style="justify-content:space-between; margin-bottom:4px;">
                  <strong>${escapeHtml(es.title)}</strong>
                  <span class="badge">${escapeHtml(es.structure)}</span>
                </div>
                <p style="margin:0; font-size:0.88rem; line-height:1.6;">${escapeHtml(es.sample)}</p>
              </div>
            `
            ).join("")}
          </div>
        </div>
      `;

      body.querySelectorAll(".speak-sent-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(btn.dataset.text);
            u.rate = 0.95;
            window.speechSynthesis.speak(u);
          } else {
            showToast("Browser Speech Synthesis unavailable; reveal the text to read aloud.");
          }
        });
      });

      mountRepeatableQuiz(body.querySelector("#cg-eng-quiz"), CAPGEMINI_STAGE1_ENGLISH.englishQuiz, "Capgemini English Written Practice");
    } else if (subtab === "s2ai") {
      body.innerHTML = `
        <div class="grid-2" style="margin-bottom:18px;">
          ${CAPGEMINI_AI_LITERACY_NOTES.map(
            (n) => `
            <div class="card">
              <h3>${escapeHtml(n.title)}</h3>
              <ul style="padding-left:18px; margin:0; font-size:0.9rem;">
                ${n.points.map((p) => `<li style="margin-bottom:6px;">${escapeHtml(p)}</li>`).join("")}
              </ul>
            </div>
          `
          ).join("")}
        </div>
        <div id="cg-ail-quiz"></div>
      `;
      mountRepeatableQuiz(body.querySelector("#cg-ail-quiz"), CAPGEMINI_AI_LITERACY_QUIZ, "Capgemini Stage 2 • AI Literacy Assessment");
    } else if (subtab === "s2tech") {
      body.innerHTML = `
        <div class="stack-md" style="margin-bottom:18px;">
          ${CAPGEMINI_TECH_NOTES.map(
            (n) => `
            <div class="card">
              <h3>${escapeHtml(n.title)}</h3>
              <ul style="padding-left:18px; margin:0; font-size:0.9rem;">
                ${n.points.map((p) => `<li style="margin-bottom:6px;">${escapeHtml(p)}</li>`).join("")}
              </ul>
            </div>
          `
          ).join("")}
        </div>
        <div id="cg-tech-quiz"></div>
      `;
      mountRepeatableQuiz(body.querySelector("#cg-tech-quiz"), CAPGEMINI_TECH_QUIZ, "Capgemini Stage 2 • Technical & PYQ Assessment");
    } else if (subtab === "s3") {
      const ch = CAPGEMINI_DEBUG_CHALLENGES[dbgIdx];
      body.innerHTML = `
        <div class="card" style="margin-bottom:16px;">
          <span class="badge">STAGE 3 • ~20 MINS • 4-STEP FLOW</span>
          <h3 style="margin:6px 0;">1. Review → 2. Identify Bug (Syntax / Logic / Runtime) → 3. Fix → 4. Validate Edge Cases</h3>
          <div class="row-wrap">
            ${CAPGEMINI_DEBUG_CHALLENGES.map(
              (c, i) => `<button class="btn-sm ${i === dbgIdx ? "btn-primary" : "btn-secondary"} dbg-pick" data-i="${i}">${escapeHtml(c.title)}</button>`
            ).join("")}
          </div>
        </div>

        <div class="card stack-md">
          <div class="row-wrap" style="justify-content:space-between;">
            <div>
              <span class="badge amber">${escapeHtml(ch.bugType)}</span>
              <h3 style="margin:6px 0 0;">${escapeHtml(ch.title)}</h3>
            </div>
            <select id="dbg-lang" style="width:auto;">
              <option value="python" ${dbgLang === "python" ? "selected" : ""}>Python 3</option>
              <option value="cpp" ${dbgLang === "cpp" ? "selected" : ""}>C++17 (g++)</option>
            </select>
          </div>
          <p style="margin:0;">${escapeHtml(ch.description)}</p>
          <div class="callout">${escapeHtml(ch.hint)}</div>
          <textarea class="code-editor" id="dbg-editor" spellcheck="false">${escapeHtml(ch.buggy[dbgLang])}</textarea>
          <div class="row-wrap">
            <button class="btn-primary" id="dbg-run">▶ Test Debugged Code</button>
            <button class="btn-secondary btn-sm" id="dbg-reset">↺ Reset Buggy Code</button>
          </div>
          <div id="dbg-out" class="stack-sm"></div>
        </div>
      `;

      body.querySelectorAll(".dbg-pick").forEach((b) => {
        b.addEventListener("click", () => {
          dbgIdx = Number(b.dataset.i);
          draw();
        });
      });
      body.querySelector("#dbg-lang").addEventListener("change", (e) => {
        dbgLang = e.target.value;
        draw();
      });
      body.querySelector("#dbg-reset").addEventListener("click", () => {
        body.querySelector("#dbg-editor").value = ch.buggy[dbgLang];
      });
      body.querySelector("#dbg-run").addEventListener("click", async () => {
        const out = body.querySelector("#dbg-out");
        out.innerHTML = `<div class="callout">Testing your fix...</div>`;
        const data = await runCodeSmart({
          language: dbgLang,
          code: body.querySelector("#dbg-editor").value,
          testCases: ch.testCases,
        });
        if (data.compileError) {
          out.innerHTML = `<div class="callout bad"><pre class="code-block">${escapeHtml(data.compileError)}</pre></div>`;
          return;
        }
        out.innerHTML = `
          <div class="callout ${data.allPassed ? "good" : "warn"}"><strong>${data.allPassed ? "✅ BUG FIXED & ALL EDGE CASES VALIDATED!" : `Passed ${data.passedCount}/${data.totalCount}`}</strong></div>
          ${(data.results || [])
            .map(
              (r) => `<div class="test-result-row ${r.passed ? "pass" : "fail"}">Test #${r.index} (${escapeHtml(r.input.trim())}): Expected ${escapeHtml(r.expected)} | Got ${escapeHtml(r.actual || "(empty)")}</div>`
            )
            .join("")}
        `;
      });
    } else if (subtab === "s4") {
      const task = CAPGEMINI_AI_CODING_TASKS[aicIdx];
      body.innerHTML = `
        <div class="card" style="margin-bottom:16px;">
          <span class="badge">STAGE 4 • AI-ASSISTED CODING COACH</span>
          <h3 style="margin:6px 0;">Do's &amp; Don'ts From Your Capgemini Deck</h3>
          <div class="grid-2" style="font-size:0.88rem;">
            <div class="callout good"><strong>DO:</strong> Frame inputs, outputs, constraints &amp; edge cases BEFORE prompting. Review and test generated code!</div>
            <div class="callout bad"><strong>DON'T:</strong> Write "write the code", paste sample numbers as constraints, or blindly copy-paste AI output!</div>
          </div>
          <div class="row-wrap" style="margin-top:8px;">
            ${CAPGEMINI_AI_CODING_TASKS.map(
              (t, i) => `<button class="btn-sm ${i === aicIdx ? "btn-primary" : "btn-secondary"} aic-pick" data-i="${i}">${escapeHtml(t.title)}</button>`
            ).join("")}
          </div>
        </div>

        <div class="card stack-md">
          <h3>${escapeHtml(task.title)}</h3>
          <p style="margin:0;">${escapeHtml(task.problem)}</p>
          <div class="muted" style="font-size:0.86rem;">${escapeHtml(task.sampleText)}</div>
          <div>
            <strong>Step 1 — Write a Structured Prompt for the AI Assistant:</strong>
            <textarea id="aic-prompt" style="min-height:95px; margin-top:6px;" placeholder="Specify: (1) Input & output types, (2) Size constraints / O(N) complexity target, (3) Edge cases (empty, all duplicates), (4) Algorithm plan (e.g. HashMap / Stack)..."></textarea>
          </div>
          <button class="btn-primary" id="aic-grade-btn">Evaluate My Prompt &amp; Unlock Scaffolded Code →</button>
          <div id="aic-eval-out" class="stack-md"></div>
        </div>
      `;

      body.querySelectorAll(".aic-pick").forEach((b) => {
        b.addEventListener("click", () => {
          aicIdx = Number(b.dataset.i);
          draw();
        });
      });

      body.querySelector("#aic-grade-btn").addEventListener("click", () => {
        const text = body.querySelector("#aic-prompt").value.trim().toLowerCase();
        const out = body.querySelector("#aic-eval-out");
        if (text.length < 15 || text === "write the code" || text === "solve this") {
          out.innerHTML = `<div class="callout bad">❌ Capgemini rejects vague one-liners! Include Inputs/Outputs, Constraints (e.g. O(N), 10^5), Edge Cases (empty/none), and your Approach!</div>`;
          return;
        }
        const checks = [
          { label: "Inputs & Outputs", ok: task.requiredConcepts.io.some((k) => text.includes(k)) },
          { label: "Constraints / Complexity", ok: task.requiredConcepts.constraints.some((k) => text.includes(k)) },
          { label: "Edge Cases", ok: task.requiredConcepts.edgeCases.some((k) => text.includes(k)) },
          { label: "Algorithm Plan", ok: task.requiredConcepts.approach.some((k) => text.includes(k)) },
        ];
        const score = checks.filter((c) => c.ok).length * 25;
        out.innerHTML = `
          <div class="callout ${score >= 75 ? "good" : "warn"}">
            <strong>Prompt Quality Score: ${score}/100</strong>
            <div class="row-wrap" style="margin-top:6px;">
              ${checks.map((c) => `<span class="badge ${c.ok ? "green" : "red"}">${c.ok ? "✓" : "✗"} ${c.label}</span>`).join("")}
            </div>
          </div>
          <div style="border:1px solid var(--border); border-radius:10px; padding:14px; background:var(--bg);">
            <strong>Step 2 — AI Scaffolded Code (NOW REVIEW CAREFULLY BEFORE SUBMITTING!):</strong>
            <pre class="code-block">${escapeHtml(task.scaffoldCode)}</pre>
            <p style="margin:10px 0 6px;"><strong>${escapeHtml(task.reviewQuestion)}</strong></p>
            <div>
              ${task.reviewOptions
                .map((opt, oi) => `<button class="quiz-option aic-rev-opt" data-oi="${oi}">${escapeHtml(opt)}</button>`)
                .join("")}
            </div>
            <div id="aic-rev-fb"></div>
          </div>
        `;
        out.querySelectorAll(".aic-rev-opt").forEach((b) => {
          b.addEventListener("click", () => {
            const picked = Number(b.dataset.oi);
            out.querySelectorAll(".aic-rev-opt").forEach((btn, oi) => {
              btn.disabled = true;
              if (oi === task.reviewAnswerIndex) btn.classList.add("correct");
              else if (oi === picked) btn.classList.add("wrong");
            });
            out.querySelector("#aic-rev-fb").innerHTML = `<div class="callout ${picked === task.reviewAnswerIndex ? "good" : "warn"}">${picked === task.reviewAnswerIndex ? "✅ You caught the AI bug before submitting! That's exact Stage 4 mastery." : "❌ Always trace every branch and boundary return statement!"}</div>`;
          });
        });
      });
    } else {
      mountCognitiveGamesArena(body);
    }
  }

  draw();
}
