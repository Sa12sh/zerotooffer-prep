// Interactive Step-by-Step Visualizers for EVERY Prerequisite Node (Zero-Dep SVG + DOM)
// Every visualization is straight-to-the-point: 1-line mental model + clickable steps / live controls!

import { escapeHtml } from "./app.js?v=1798647396";

function getVizSpec(nodeId) {
  switch (nodeId) {
    case "math-fractions":
      return {
        title: "Interactive Pizza / Bar Anchor (+25% → −20% Return)",
        steps: [
          {
            label: "Base = 4 slices (100%)",
            caption: "Start with 4 equal blocks. 1 block = 1/4 = 25%.",
            html: `<div style="display:flex; gap:6px;">${[0,1,2,3].map(() => `<div style="flex:1; height:36px; border-radius:6px; background:rgba(99,102,241,0.55); border:1px solid var(--accent); display:grid; place-items:center; font-size:0.75rem; font-weight:700;">25%</div>`).join("")}</div>`,
          },
          {
            label: "Jump UP +25% (+1/4) → 5 slices",
            caption: "Added 1 slice onto old base 4. Now the value is 5 slices.",
            html: `<div style="display:flex; gap:6px;">${[0,1,2,3].map(() => `<div style="flex:1; height:36px; border-radius:6px; background:rgba(99,102,241,0.55); border:1px solid var(--accent); display:grid; place-items:center; font-size:0.75rem;">25%</div>`).join("")}<div style="flex:1; height:36px; border-radius:6px; background:rgba(16,185,129,0.55); border:2px solid var(--green); display:grid; place-items:center; font-size:0.75rem; font-weight:700;">+1</div></div>`,
          },
          {
            label: "Drop BACK from 5 → 4 is −1/5 = −20%!",
            caption: "Divide the removed 1 slice by the NEW base (5), NOT 4 → −20%!",
            html: `<div style="display:flex; gap:6px;">${[0,1,2,3].map(() => `<div style="flex:1; height:36px; border-radius:6px; background:rgba(99,102,241,0.55); border:1px solid var(--accent); display:grid; place-items:center; font-size:0.75rem;">20%</div>`).join("")}<div style="flex:1; height:36px; border-radius:6px; background:rgba(244,63,94,0.35); border:2px dashed var(--rose); display:grid; place-items:center; font-size:0.75rem; font-weight:700;">−20%</div></div>`,
          },
        ],
      };

    case "math-ratios":
    case "math-rate-time":
      return {
        title: "LCM Chocolate Bar Method (A = 10d, B = 15d)",
        steps: [
          {
            label: "Pick LCM(10, 15) = 30 Chocolates",
            caption: "Avoid ugly fractions (1/10 + 1/15)! Pretend total work = 30 units.",
            html: `<div style="font-family:var(--font-mono); font-size:0.86rem; padding:10px; background:var(--bg); border-radius:8px;">Total Work = LCM(10, 15) = <strong>30 chocolates</strong><br/>A eats: 30 / 10 = <strong>3 / day</strong><br/>B eats: 30 / 15 = <strong>2 / day</strong></div>`,
          },
          {
            label: "Combine Daily Speed: 3 + 2 = 5 / day",
            caption: "A + B working together finish 5 units every single day.",
            html: `<div style="display:flex; gap:4px; align-items:center;"><div style="flex:3; height:32px; background:rgba(99,102,241,0.6); border-radius:6px; display:grid; place-items:center; font-size:0.78rem; font-weight:700;">A: 3/day</div><div style="flex:2; height:32px; background:rgba(16,185,129,0.6); border-radius:6px; display:grid; place-items:center; font-size:0.78rem; font-weight:700;">B: 2/day</div><span style="padding-left:8px; font-weight:700;">= 5/day</span></div>`,
          },
          {
            label: "30 ÷ 5 = 6 Days Done!",
            caption: "Each day fills 1/6 of the bar. Zero fractions, done in 3 seconds.",
            html: `<div style="display:grid; grid-template-columns:repeat(6,1fr); gap:4px;">${[1,2,3,4,5,6].map((d) => `<div style="height:34px; border-radius:6px; background:rgba(16,185,129,0.45); border:1px solid var(--green); display:grid; place-items:center; font-size:0.74rem; font-weight:700;">D${d}: +5</div>`).join("")}</div>`,
          },
        ],
      };

    case "logic-sets-venn":
    case "logic-deduction":
      return {
        title: "Venn Certainty Checker (All A ⊂ B, Some B are C)",
        steps: [
          {
            label: "Rule: All A inside B",
            caption: "Every dot of A sits strictly inside B → 'Some B are A' is ALWAYS true!",
            html: `<svg viewBox="0 0 280 110" width="100%" style="max-height:115px;"><circle cx="110" cy="55" r="46" fill="rgba(99,102,241,0.22)" stroke="#818cf8" stroke-width="2"/><circle cx="100" cy="55" r="24" fill="rgba(16,185,129,0.35)" stroke="#34d399" stroke-width="2"/><text x="96" y="60" font-size="12" fill="currentColor" font-weight="700" text-anchor="middle">A</text><text x="139" y="59" font-size="12" fill="currentColor" font-weight="700">B</text></svg>`,
          },
          {
            label: "Add 'Some B are C' (Minimal Overlap)",
            caption: "C only MUST touch B — it does NOT have to touch A! So 'Some A are C' is NOT definite.",
            html: `<svg viewBox="0 0 280 110" width="100%" style="max-height:115px;"><circle cx="105" cy="55" r="44" fill="rgba(99,102,241,0.2)" stroke="#818cf8" stroke-width="2"/><circle cx="88" cy="55" r="22" fill="rgba(16,185,129,0.35)" stroke="#34d399" stroke-width="2"/><circle cx="176" cy="55" r="38" fill="rgba(245,158,11,0.22)" stroke="#fbbf24" stroke-width="2"/><text x="88" y="60" font-size="12" fill="currentColor" font-weight="700" text-anchor="middle">A</text><text x="118" y="34" font-size="11" fill="currentColor" font-weight="700">B</text><text x="188" y="59" font-size="12" fill="currentColor" font-weight="700">C</text><text x="143" y="99" font-size="10" fill="#fbbf24" text-anchor="middle">B∩C ok, A∩C empty!</text></svg>`,
          },
        ],
      };

    case "math-algebra-lines":
    case "code-complexity":
      return {
        title: "Growth Curve SVG: Why O(n²) TLEs at n = 10⁵",
        steps: [
          {
            label: "Compare O(1), O(log n), O(n), O(n²)",
            caption: "10⁸ ops ≈ 1 second limit. At n = 10⁵: O(n log n) ≈ 1.7×10⁶ ✅ vs O(n²) = 10¹⁰ ❌ TLE!",
            html: `<svg viewBox="0 0 280 120" width="100%" style="max-height:125px;"><line x1="28" y1="100" x2="265" y2="100" stroke="currentColor" opacity="0.35"/><line x1="28" y1="100" x2="28" y2="12" stroke="currentColor" opacity="0.35"/><path d="M 28 96 L 260 96" stroke="#34d399" stroke-width="2.2" fill="none"/><path d="M 28 96 Q 90 80 260 72" stroke="#22d3ee" stroke-width="2.2" fill="none"/><path d="M 28 96 L 260 36" stroke="#fbbf24" stroke-width="2.2" fill="none"/><path d="M 28 96 Q 80 92 125 14" stroke="#fb7185" stroke-width="2.6" fill="none"/><text x="235" y="92" font-size="9" fill="#34d399">O(1)</text><text x="215" y="68" font-size="9" fill="#22d3ee">O(log n)</text><text x="220" y="34" font-size="9" fill="#fbbf24">O(n)</text><text x="129" y="21" font-size="9" fill="#fb7185" font-weight="700">O(n²) TLE!</text></svg>`,
          },
          {
            label: "Constraint → Max Allowed Big-O Cheat",
            caption: "Always check constraints BEFORE coding: `n ≤ 20 → O(2ⁿ)`, `n ≤ 5000 → O(n²)`, `n ≤ 10⁵ → O(n log n)`, `n ≤ 10⁷ → O(n)`.",
            html: `<div style="display:grid; grid-template-columns:repeat(4,1fr); gap:6px; font-size:0.76rem; text-align:center;">
              <div style="padding:7px; border-radius:7px; background:rgba(244,63,94,0.16); border:1px solid var(--rose);"><strong>n ≤ 20</strong><br/>O(2ⁿ) DFS</div>
              <div style="padding:7px; border-radius:7px; background:rgba(245,158,11,0.16); border:1px solid var(--amber);"><strong>n ≤ 5000</strong><br/>O(n²)</div>
              <div style="padding:7px; border-radius:7px; background:rgba(99,102,241,0.16); border:1px solid var(--accent);"><strong>n ≤ 10⁵</strong><br/>O(n log n)</div>
              <div style="padding:7px; border-radius:7px; background:rgba(16,185,129,0.16); border:1px solid var(--green);"><strong>n ≤ 10⁷</strong><br/>O(n) / O(log n)</div>
            </div>`,
          },
        ],
      };

    case "code-state-loop":
    case "code-arrays-pointers":
      return {
        title: "Two Pointers / Sliding Window Trace ([2, 4, 6, 8, 10])",
        steps: [
          {
            label: "Start: L = 0 (2), R = 4 (10) → Sum = 12",
            caption: "Target = 14. Since 12 < 14 on sorted array, move LEFT finger right (L++).",
            html: renderArrViz([2, 4, 6, 8, 10], { 0: "L", 4: "R" }, "sum = 2 + 10 = 12 < 14 → move L++"),
          },
          {
            label: "Move L → 1 (4), R = 4 (10) → Sum = 14 ✅ HIT!",
            caption: "Found in 2 steps instead of checking all 10 pairs — O(n)!",
            html: renderArrViz([2, 4, 6, 8, 10], { 1: "L", 4: "R" }, "sum = 4 + 10 = 14 == TARGET ✅", true),
          },
        ],
      };

    case "code-hashmap":
      return {
        title: "Hash Map O(1) Jump (Two Sum: [2, 7, 11, 15], target = 9)",
        steps: [
          {
            label: "i = 0, x = 2 → need 9 − 2 = 7",
            caption: "7 is NOT in seen{}. Store seen[2] = 0.",
            html: `${renderArrViz([2, 7, 11, 15], { 0: "i" }, "need = 7 (miss) → store {2: 0}")}<div style="margin-top:6px; font-family:var(--font-mono); font-size:0.8rem; color:var(--accent-hover);">seen = { 2 → idx 0 }</div>`,
          },
          {
            label: "i = 1, x = 7 → need 9 − 7 = 2 ✅ HIT!",
            caption: "Direct O(1) bucket jump finds 2 at index 0 → return [0, 1]!",
            html: `${renderArrViz([2, 7, 11, 15], { 1: "i" }, "need = 2 in seen! → return [0, 1] ✅", true)}<div style="margin-top:6px; font-family:var(--font-mono); font-size:0.8rem; color:var(--green);">seen = { 2 → idx 0 } ⚡ O(1) HIT!</div>`,
          },
        ],
      };

    case "code-linked-list":
      return {
        title: "In-Place Pointer Flip (Save next FIRST!)",
        steps: [
          {
            label: "Start: prev=null, cur=1 → 2 → 3",
            caption: "Hook points right. Save nxt = cur.next (2) BEFORE flipping!",
            html: `<div style="display:flex; align-items:center; gap:6px; justify-content:center; font-family:var(--font-mono); font-size:0.85rem;"><span class="badge">prev=null</span><span style="padding:6px 10px; border:2px solid var(--accent); border-radius:8px; font-weight:700;">cur: 1</span><span>→</span><span style="padding:6px 10px; border:1px solid var(--green); border-radius:8px;">nxt: 2</span><span>→</span><span style="padding:6px 10px; border:1px solid var(--border); border-radius:8px;">3</span></div>`,
          },
          {
            label: "Flip cur.next = prev (null ← 1) | 2 → 3",
            caption: "Safe! We didn't lose node 2 because `nxt` held it.",
            html: `<div style="display:flex; align-items:center; gap:6px; justify-content:center; font-family:var(--font-mono); font-size:0.85rem;"><span class="badge">null</span><span>←</span><span style="padding:6px 10px; border:2px solid var(--green); border-radius:8px; font-weight:700;">prev: 1</span><span style="color:var(--rose);">✕</span><span style="padding:6px 10px; border:2px solid var(--accent); border-radius:8px;">cur: 2</span><span>→</span><span style="padding:6px 10px; border:1px solid var(--border); border-radius:8px;">3</span></div>`,
          },
          {
            label: "Done: null ← 1 ← 2 ← 3 (head = 3)",
            caption: "All arrows flipped in O(n) time & O(1) extra space!",
            html: `<div style="display:flex; align-items:center; gap:6px; justify-content:center; font-family:var(--font-mono); font-size:0.85rem;"><span class="badge">null</span><span>←</span><span style="padding:6px 10px; border:1px solid var(--green); border-radius:8px;">1</span><span>←</span><span style="padding:6px 10px; border:1px solid var(--green); border-radius:8px;">2</span><span>←</span><span style="padding:6px 10px; border:2px solid var(--green); border-radius:8px; font-weight:700;">3 (new head)</span></div>`,
          },
        ],
      };

    case "code-stack-queue":
      return {
        title: "LIFO Stack Trace: Valid Parentheses '([{}])'",
        steps: [
          { label: "Push '(', then '[', then '{'", caption: "Last opened bracket ALWAYS sits on TOP.", html: `<div style="display:flex; flex-direction:column-reverse; gap:4px; align-items:center;">${["(", "[", "{"].map((ch, i) => `<div style="width:100px; text-align:center; padding:5px; border-radius:6px; border:1px solid ${i===2?"var(--amber)":"var(--accent)"}; background:rgba(99,102,241,0.2); font-family:var(--font-mono); font-weight:700;">${ch}${i===2?" ← TOP":""}</div>`).join("")}</div>` },
          { label: "See '}' → Matches TOP '{' → POP!", caption: "Popped! Next TOP is '['.", html: `<div style="display:flex; flex-direction:column-reverse; gap:4px; align-items:center;">${["(", "["].map((ch, i) => `<div style="width:100px; text-align:center; padding:5px; border-radius:6px; border:1px solid ${i===1?"var(--green)":"var(--accent)"}; background:rgba(16,185,129,0.2); font-family:var(--font-mono); font-weight:700;">${ch}${i===1?" ← TOP":""}</div>`).join("")}</div>` },
          { label: "Pop ']', Pop '(' → Stack EMPTY ✅ VALID!", caption: "Empty stack at the end = balanced parentheses!", html: `<div class="callout good" style="margin:0; text-align:center;"><strong>Stack = [ ] (Empty) → VALID!</strong></div>` },
        ],
      };

    case "code-binary-search":
      return {
        title: "Halving Search Space (Target = 16)",
        steps: [
          { label: "low=0, high=5 → mid=2 (val=8 < 16)", caption: "Drop left half [2, 5, 8] completely in ONE step!", html: renderArrViz([2, 5, 8, 12, 16, 23], { 0: "L", 2: "M", 5: "H" }, "8 < 16 → low = mid + 1 = 3") },
          { label: "low=3, high=5 → mid=4 (val=16 == 16) ✅", caption: "FOUND in 2 checks! (1,000,000 items takes just ~20 checks.)", html: renderArrViz([2, 5, 8, 12, 16, 23], { 3: "L", 4: "M✓", 5: "H" }, "16 == 16 → RETURN INDEX 4 ✅", true) },
        ],
      };

    case "code-recursion":
      return {
        title: "Call Stack Tower: fib(3) + Memoization",
        steps: [
          { label: "Push down: fib(3) → fib(2) → fib(1)", caption: "Stack grows DOWN until hitting base case `fib(1) = 1`.", html: `<div style="display:flex; flex-direction:column; gap:4px; font-family:var(--font-mono); font-size:0.82rem; align-items:center;"><div style="padding:5px 16px; border:1px solid var(--accent); border-radius:6px;">fib(3) waits for fib(2) + fib(1)</div><div style="padding:5px 16px; border:1px solid var(--accent); border-radius:6px;">fib(2) waits for fib(1) + fib(0)</div><div style="padding:5px 16px; border:2px solid var(--green); border-radius:6px; font-weight:700;">fib(1) = 1 (BASE CASE!)</div></div>` },
          { label: "Pop back up & cache memo[2] = 1", caption: "Without memoization, fib(n) explodes to O(2ⁿ). With memo cache → O(n)!", html: `<div style="display:flex; gap:8px; justify-content:center; font-family:var(--font-mono); font-size:0.82rem;"><span class="badge green">memo[0]=0</span><span class="badge green">memo[1]=1</span><span class="badge green">memo[2]=1</span><span class="badge amber">fib(3) = 1+1 = 2</span></div>` },
        ],
      };

    case "code-trees-bst":
    case "code-hashing-ds":
      return {
        title: "BST Inorder (Sorted!) vs BFS Level-Order",
        steps: [
          { label: "DFS Inorder (L → Root → R): 2, 4, 6, 8, 10", caption: "Always prints a valid BST in strictly sorted order!", html: `<svg viewBox="0 0 260 118" width="100%" style="max-height:125px;"><line x1="130" y1="22" x2="75" y2="60" stroke="currentColor" opacity="0.45"/><line x1="130" y1="22" x2="185" y2="60" stroke="currentColor" opacity="0.45"/><line x1="75" y1="60" x2="45" y2="96" stroke="currentColor" opacity="0.45"/><line x1="75" y1="60" x2="105" y2="96" stroke="currentColor" opacity="0.45"/><circle cx="130" cy="22" r="15" fill="rgba(99,102,241,0.35)" stroke="#818cf8" stroke-width="2"/><circle cx="75" cy="60" r="15" fill="rgba(99,102,241,0.35)" stroke="#818cf8" stroke-width="2"/><circle cx="185" cy="60" r="15" fill="rgba(16,185,129,0.3)" stroke="#34d399" stroke-width="2"/><circle cx="45" cy="96" r="15" fill="rgba(16,185,129,0.3)" stroke="#34d399" stroke-width="2"/><circle cx="105" cy="96" r="15" fill="rgba(16,185,129,0.3)" stroke="#34d399" stroke-width="2"/><text x="130" y="27" text-anchor="middle" font-size="11" fill="currentColor" font-weight="700">8</text><text x="75" y="65" text-anchor="middle" font-size="11" fill="currentColor" font-weight="700">4</text><text x="185" y="65" text-anchor="middle" font-size="11" fill="currentColor" font-weight="700">10</text><text x="45" y="101" text-anchor="middle" font-size="11" fill="currentColor" font-weight="700">2</text><text x="105" y="101" text-anchor="middle" font-size="11" fill="currentColor" font-weight="700">6</text></svg>` },
          { label: "BFS Queue Level-by-Level: [8] → [4, 10] → [2, 6]", caption: "Reads top row to bottom row using a FIFO queue.", html: `<div style="display:flex; gap:8px; justify-content:center;"><span class="badge">Lvl 0: 8</span><span>→</span><span class="badge amber">Lvl 1: 4, 10</span><span>→</span><span class="badge green">Lvl 2: 2, 6</span></div>` },
        ],
      };

    case "code-graphs":
      return {
        title: "BFS Wave Ripple (Shortest Path + Visited Set)",
        steps: [
          { label: "Wave 0: Start at A (Queue=[A], Visited={A})", caption: "Always mark visited right when pushing into queue!", html: `<svg viewBox="0 0 260 90" width="100%" style="max-height:95px;"><line x1="40" y1="45" x2="115" y2="20" stroke="currentColor" opacity="0.4"/><line x1="40" y1="45" x2="115" y2="70" stroke="currentColor" opacity="0.4"/><line x1="115" y1="20" x2="210" y2="45" stroke="currentColor" opacity="0.4"/><line x1="115" y1="70" x2="210" y2="45" stroke="currentColor" opacity="0.4"/><circle cx="40" cy="45" r="16" fill="rgba(16,185,129,0.55)" stroke="#34d399" stroke-width="2"/><circle cx="115" cy="20" r="14" fill="var(--bg)" stroke="currentColor" opacity="0.6"/><circle cx="115" cy="70" r="14" fill="var(--bg)" stroke="currentColor" opacity="0.6"/><circle cx="210" cy="45" r="14" fill="var(--bg)" stroke="currentColor" opacity="0.6"/><text x="40" y="50" text-anchor="middle" font-size="11" fill="currentColor" font-weight="700">A:0</text><text x="115" y="24" text-anchor="middle" font-size="11" fill="currentColor">B</text><text x="115" y="74" text-anchor="middle" font-size="11" fill="currentColor">C</text><text x="210" y="50" text-anchor="middle" font-size="11" fill="currentColor">D</text></svg>` },
          { label: "Wave 1: Neighbors B, C (dist=1) → Wave 2: D (dist=2 ✅)", caption: "First time D is reached guarantees shortest edge count = 2!", html: `<svg viewBox="0 0 260 90" width="100%" style="max-height:95px;"><line x1="40" y1="45" x2="115" y2="20" stroke="#34d399" stroke-width="2"/><line x1="40" y1="45" x2="115" y2="70" stroke="#34d399" stroke-width="2"/><line x1="115" y1="20" x2="210" y2="45" stroke="#fbbf24" stroke-width="2"/><line x1="115" y1="70" x2="210" y2="45" stroke="currentColor" opacity="0.3"/><circle cx="40" cy="45" r="16" fill="rgba(16,185,129,0.55)" stroke="#34d399" stroke-width="2"/><circle cx="115" cy="20" r="15" fill="rgba(99,102,241,0.45)" stroke="#818cf8" stroke-width="2"/><circle cx="115" cy="70" r="15" fill="rgba(99,102,241,0.45)" stroke="#818cf8" stroke-width="2"/><circle cx="210" cy="45" r="16" fill="rgba(245,158,11,0.5)" stroke="#fbbf24" stroke-width="2"/><text x="40" y="50" text-anchor="middle" font-size="10" fill="currentColor" font-weight="700">A:0</text><text x="115" y="24" text-anchor="middle" font-size="10" fill="currentColor" font-weight="700">B:1</text><text x="115" y="74" text-anchor="middle" font-size="10" fill="currentColor" font-weight="700">C:1</text><text x="210" y="50" text-anchor="middle" font-size="10" fill="currentColor" font-weight="700">D:2</text></svg>` },
        ],
      };

    case "code-dp":
      return {
        title: "DP Table Fill: Climbing Stairs dp[i] = dp[i−1] + dp[i−2]",
        steps: [
          { label: "Seed Base Cases: dp[0]=1, dp[1]=1", caption: "Every DP table starts from trivial base answers.", html: renderArrViz(["1", "1", "?", "?", "?"], { 0: "base", 1: "base" }, "Step 0: Fill base cases first") },
          { label: "Fill dp[2] = dp[1] + dp[0] = 2", caption: "Add previous two cached cells instead of recursing again!", html: renderArrViz(["1", "1", "2", "?", "?"], { 0: "+", 1: "+", 2: "=2" }, "dp[2] = 1 + 1 = 2") },
          { label: "Fill dp[3]=3, dp[4]=5 ✅ O(n)!", caption: "Zero repeated work! Only keep 2 vars for O(1) space.", html: renderArrViz(["1", "1", "2", "3", "5"], { 2: "+", 3: "+", 4: "=5" }, "dp[4] = 2 + 3 = 5 ways!", true) },
        ],
      };

    case "code-heap-pq":
      return {
        title: "Min-Heap of Size K=2 (Finding Top 2 Largest in [3,9,1,7])",
        steps: [
          { label: "Push 3, 9 → Heap [3, 9]", caption: "Root always holds the SMALLEST of the kept K items.", html: `<div style="text-align:center; font-family:var(--font-mono);"><span class="badge amber">Root (min): 3</span> — <span class="badge">9</span></div>` },
          { label: "Push 7 → [3, 9, 7] → Evict smallest (3) → [7, 9] ✅", caption: "Root (3) popped in O(log K). Remaining heap holds the exact Top 2!", html: `<div style="text-align:center; font-family:var(--font-mono);"><span class="badge red">Evicted: 3</span> → <span class="badge green">Top 2 Kept: [7, 9]</span></div>` },
        ],
      };

    case "code-trie":
      return {
        title: "Prefix Sharing: 'cat' & 'car' Share 2 Nodes",
        steps: [
          {
            label: "Shared Branch: root → c → a → { t*, r* }",
            caption: "* marks isEnd=True so search('ca') returns False while startsWith('ca') returns True!",
            html: `<div style="display:flex; gap:6px; align-items:center; justify-content:center; font-family:var(--font-mono); font-size:0.84rem;"><span class="badge">root</span>→<span class="badge">c</span>→<span class="badge amber">a</span>→<div style="display:flex; flex-direction:column; gap:3px;"><span class="badge green">t* (cat)</span><span class="badge green">r* (car)</span></div></div>`,
          },
        ],
      };

    case "code-bits":
    case "cs-coa-toc":
      return {
        title: "Bitwise Switchboard: n=12 (1100₂) & n−1=11 (1011₂)",
        steps: [
          { label: "n & (n − 1) clears lowest 1-bit!", caption: "1100 & 1011 = 1000 (8). Loop runs only as many times as there are 1-bits!", html: `<div style="font-family:var(--font-mono); font-size:0.86rem; background:var(--bg); padding:10px; border-radius:8px; text-align:center;">n = <strong>1 1 0 0</strong> (12)<br/>n−1 = <strong>1 0 1 1</strong> (11)<br/>───────────────<br/>AND = <strong style="color:var(--green);">1 0 0 0</strong> (8)</div>` },
          { label: "XOR Cancels Pairs: 4 ^ 1 ^ 2 ^ 1 ^ 2 = 4", caption: "x ^ x = 0 and x ^ 0 = x — order doesn't matter!", html: `<div style="text-align:center; font-family:var(--font-mono); font-size:0.85rem;">4 ^ (1^1) ^ (2^2) = 4 ^ 0 ^ 0 = <strong style="color:var(--green);">4 ✅</strong></div>` },
        ],
      };

    case "math-counting":
    case "math-probability":
      return {
        title: "Bayes 100-People Intuition (1% Disease, 99% Accurate Test)",
        steps: [
          { label: "Start with 100 People: 1 Sick, 99 Healthy", caption: "Most students guess 99% — watch what happens with the base rate!", html: `<div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; font-size:0.82rem; text-align:center;"><div class="callout good" style="margin:0;"><strong>1 Sick</strong><br/>Tests + : <strong>1</strong></div><div class="callout warn" style="margin:0;"><strong>99 Healthy</strong><br/>1% False + : <strong>~1</strong></div></div>` },
          { label: "Positive Test → ~1 True + vs ~1 False + ≈ 50%!", caption: "P(Sick | +) = TP / (TP + FP) ≈ 1 / (1 + 1) = 50% (NOT 99%!).", html: `<div class="callout" style="margin:0; text-align:center; font-size:0.86rem;"><strong>P(Sick | +) = 0.0099 / (0.0099 + 0.0099) = 50%!</strong></div>` },
        ],
      };

    case "math-linalg":
    case "math-calculus":
      return {
        title: "Gradient Descent Ball on f(x) = x² (w := w − lr · grad)",
        steps: [
          { label: "At x = 2 → Slope 2x = +4 (Steep Right!)", caption: "Subtract slope → move LEFT toward minimum x = 0.", html: `<svg viewBox="0 0 260 100" width="100%" style="max-height:105px;"><path d="M 30 15 Q 130 155 230 15" fill="none" stroke="#818cf8" stroke-width="2.5"/><circle cx="195" cy="48" r="7" fill="#fbbf24"/><text x="195" y="34" font-size="10" fill="#fbbf24" text-anchor="middle">x=2, slope=+4 → go LEFT</text></svg>` },
          { label: "Step: x = 2 − 0.25·(4) = 1.0 → Closer to 0!", caption: "Too big learning rate overshoots; too small crawls slowly.", html: `<svg viewBox="0 0 260 100" width="100%" style="max-height:105px;"><path d="M 30 15 Q 130 155 230 15" fill="none" stroke="#818cf8" stroke-width="2.5"/><circle cx="163" cy="73" r="7" fill="#34d399"/><text x="130" y="96" font-size="10" fill="#34d399" text-anchor="middle">minimum x = 0 (slope = 0 ✅)</text></svg>` },
        ],
      };

    case "cs-dbms-sql":
      return {
        title: "SQL JOIN Visual (Employees ⋈ Departments)",
        steps: [
          { label: "INNER JOIN = Only Matching Rows", caption: "Drops Intern (dept=NULL) and empty Dept 4.", html: `<div style="display:flex; justify-content:center; gap:6px; font-size:0.8rem;"><span class="badge green">Aarav ↔ Eng</span><span class="badge green">Meera ↔ ML</span><span class="badge red">Intern dropped</span></div>` },
          { label: "LEFT JOIN = ALL Left Rows (Unmatched = NULL)", caption: "Keeps Intern cleanly with dept_name = NULL!", html: `<div style="display:flex; justify-content:center; gap:6px; font-size:0.8rem;"><span class="badge green">Aarav ↔ Eng</span><span class="badge green">Meera ↔ ML</span><span class="badge amber">Intern ↔ NULL</span></div>` },
        ],
      };

    case "cs-os-mem":
      return {
        title: "Virtual Page → Physical Frame + Deadlock Cycle",
        steps: [
          { label: "Paging Table Stops External Fragmentation", caption: "Any free RAM frame backs any virtual page (fixed size!).", html: `<div style="display:flex; gap:10px; justify-content:center; align-items:center; font-size:0.82rem; font-family:var(--font-mono);"><span class="badge">Page 0</span>→<span class="badge green">Frame 5</span> &nbsp;|&nbsp; <span class="badge">Page 1</span>→<span class="badge green">Frame 2</span></div>` },
          { label: "Break Circular Wait = Zero Deadlock!", caption: "If P1→R1→P2→R2→P1 forms a cycle, impose global lock order.", html: `<div style="text-align:center; font-size:0.82rem; font-family:var(--font-mono);"><span class="badge amber">P1</span> waits <span class="badge red">R2</span> (held by <span class="badge amber">P2</span>) ↔ waits <span class="badge red">R1</span></div>` },
        ],
      };

    case "cs-cn-http":
      return {
        title: "TCP 3-Way Handshake (Reliable Connection Setup)",
        steps: [
          { label: "Client → Server: SYN  |  Server → Client: SYN-ACK", caption: "Both sides confirm sequence numbers before data flows.", html: `<div style="display:flex; gap:8px; justify-content:center; font-family:var(--font-mono); font-size:0.82rem;"><span class="badge">Client</span><span>—SYN→</span><span class="badge amber">Server</span><span>—SYN-ACK→</span><span class="badge">Client</span></div>` },
          { label: "Client → Server: ACK → ESTABLISHED ✅", caption: "Data transfers cleanly. UDP skips handshake for raw speed (video/DNS).", html: `<div style="display:flex; gap:8px; justify-content:center; font-family:var(--font-mono); font-size:0.82rem;"><span class="badge green">ESTABLISHED</span><span>→ HTTP / gRPC / WebSocket</span></div>` },
        ],
      };

    case "ai-ml-basics":
    case "ai-vectors-llm":
    case "ai-rag-agents":
      return {
        title: "End-to-End RAG & Agentic Pipeline Flow",
        steps: [
          { label: "Query → Embed → Top-K Chunks (Vector + BM25)", caption: "Retrieve verified docs BEFORE asking the LLM to write a word!", html: `<div style="display:flex; gap:6px; flex-wrap:wrap; justify-content:center; font-size:0.8rem;"><span class="badge">1. Query</span>→<span class="badge amber">2. Embed</span>→<span class="badge green">3. Top-K Chunks</span>→<span class="badge">4. Rerank</span></div>` },
          { label: "Grounded Prompt → LLM → Cited Answer ✅", caption: "Low temperature + context citations slashes hallucinations without retraining!", html: `<div class="callout good" style="margin:0; text-align:center; font-size:0.82rem;"><strong>Fix Hallucination:</strong> Improve Chunking + Hybrid Rerank + Grounding Prompt</div>` },
        ],
      };

    case "eng-tenses":
    case "eng-pos":
    case "eng-agreement":
    case "eng-vocab-roots":
      return {
        title: "English Tense Timeline SVG (Trigger Words!)",
        steps: [
          {
            label: "Earlier Past → Past → NOW → Future",
            caption: "'yesterday/ago' → Simple Past V2 | 'since/for/yet' → has/have + V3 | 2 past events → earlier gets HAD + V3!",
            html: `<svg viewBox="0 0 280 80" width="100%" style="max-height:85px;"><line x1="15" y1="45" x2="265" y2="45" stroke="currentColor" stroke-width="2" opacity="0.5"/><circle cx="48" cy="45" r="6" fill="#fbbf24"/><circle cx="105" cy="45" r="6" fill="#fb7185"/><line x1="168" y1="22" x2="168" y2="68" stroke="#34d399" stroke-width="2.5"/><circle cx="232" cy="45" r="6" fill="#818cf8"/><text x="48" y="29" text-anchor="middle" font-size="8.5" fill="#fbbf24">HAD+V3</text><text x="105" y="65" text-anchor="middle" font-size="8.5" fill="#fb7185">V2 (ago)</text><text x="168" y="16" text-anchor="middle" font-size="9" fill="#34d399" font-weight="700">NOW (has/have+V3)</text><text x="232" y="29" text-anchor="middle" font-size="8.5" fill="#818cf8">will+V1</text></svg>`,
          },
          {
            label: "Subject-Verb Rule: 'One of ... HAS' | 'Neither A nor B → B'",
            caption: "Cover ', along with ...,' with your thumb! Match verb to head subject (except OR/NOR → closer!).",
            html: `<div style="display:flex; gap:6px; flex-wrap:wrap; justify-content:center; font-size:0.79rem;"><span class="badge green">Does + HAVE</span><span class="badge green">One of + pl → HAS</span><span class="badge amber">The number → HAS</span><span class="badge amber">A number → HAVE</span></div>`,
          },
        ],
      };

    default:
      return {
        title: "4-Slot Working Memory Visual (Sweller)",
        steps: [
          { label: "Unchunked: 8 loose letters overflow RAM!", caption: "Hard to recall under exam pressure: [C] [O] [N] [S] [E] [N] [T]", html: `<div style="display:flex; gap:4px; justify-content:center;">${["C","O","N","S","E","N","S","U"].map((c) => `<span style="padding:5px 7px; border:1px solid var(--rose); border-radius:5px; font-size:0.78rem;">${c}</span>`).join("")}</div>` },
          { label: "Chunked: 2 Meaning Blocks = 1 Easy Slot ✅", caption: "Group into root patterns so exam retrieval is effortless.", html: `<div style="display:flex; gap:8px; justify-content:center;"><span class="badge green">CON (together)</span> + <span class="badge green">SENSUS (feel)</span> = CONSENSUS</div>` },
        ],
      };
  }
}

function renderArrViz(arr, pointers = {}, footer = "", ok = false) {
  return `
    <div style="display:flex; gap:6px; justify-content:center; flex-wrap:wrap;">
      ${arr
        .map((v, i) => {
          const p = pointers[i];
          const cls = p ? (ok ? "border:2px solid var(--green); background:rgba(16,185,129,0.22);" : "border:2px solid var(--accent); background:rgba(99,102,241,0.24);") : "border:1px solid var(--border); background:var(--bg);";
          return `<div style="text-align:center;">
            <div style="min-width:38px; padding:7px 8px; border-radius:7px; font-family:var(--font-mono); font-weight:700; font-size:0.86rem; ${cls}">${escapeHtml(String(v))}</div>
            <div style="font-size:0.68rem; margin-top:2px; font-weight:700; color:${p ? (ok ? "var(--green)" : "var(--accent-hover)") : "var(--text-muted)"};">${p ? escapeHtml(p) : `[${i}]`}</div>
          </div>`;
        })
        .join("")}
    </div>
    ${footer ? `<div style="text-align:center; margin-top:6px; font-family:var(--font-mono); font-size:0.78rem; color:${ok ? "var(--green)" : "var(--accent-hover)"};">${escapeHtml(footer)}</div>` : ""}
  `;
}

export function renderPrereqVisualizerHtml(nodeId, uid) {
  const spec = getVizSpec(nodeId);
  const safeUid = escapeHtml(uid);
  return `
    <div class="prq-viz-box" data-viz-node="${escapeHtml(nodeId)}" data-viz-uid="${safeUid}" data-viz-step="0" style="margin:8px 0; padding:10px 12px; border-radius:10px; border:1px solid rgba(34,211,238,0.38); background:rgba(15,23,42,0.28);">
      <div class="row-wrap" style="justify-content:space-between; margin-bottom:6px; gap:6px;">
        <strong style="font-size:0.81rem; color:var(--cyan, #22d3ee);">🎬 ${escapeHtml(spec.title)}</strong>
        ${
          spec.steps.length > 1
            ? `<div class="row-wrap" style="gap:4px;">
                <button type="button" class="btn-secondary btn-sm prq-viz-prev" data-uid="${safeUid}" style="padding:2px 7px; font-size:0.72rem;">◀</button>
                <span class="badge" id="prq-viz-cnt-${safeUid}" style="font-size:0.68rem;">1 / ${spec.steps.length}</span>
                <button type="button" class="btn-primary btn-sm prq-viz-next" data-uid="${safeUid}" style="padding:2px 7px; font-size:0.72rem;">Next ▶</button>
              </div>`
            : `<span class="badge green" style="font-size:0.68rem;">Visual Map</span>`
        }
      </div>
      <div id="prq-viz-stage-${safeUid}">
        <div style="font-size:0.8rem; font-weight:700; margin-bottom:4px;">${escapeHtml(spec.steps[0].label)}</div>
        ${spec.steps[0].html}
        <div class="muted" style="font-size:0.76rem; margin-top:5px;">${escapeHtml(spec.steps[0].caption)}</div>
      </div>
    </div>
  `;
}

export function bindPrereqVisualizerHandlers(rootEl) {
  if (!rootEl) return;
  const paintStep = (box, nextIdx) => {
    const spec = getVizSpec(box.dataset.vizNode);
    const uid = box.dataset.vizUid;
    const clamped = ((nextIdx % spec.steps.length) + spec.steps.length) % spec.steps.length;
    box.dataset.vizStep = String(clamped);
    const st = spec.steps[clamped];
    const stage = box.querySelector(`#prq-viz-stage-${uid}`);
    const cnt = box.querySelector(`#prq-viz-cnt-${uid}`);
    if (cnt) cnt.textContent = `${clamped + 1} / ${spec.steps.length}`;
    if (stage) {
      stage.innerHTML = `<div style="font-size:0.8rem; font-weight:700; margin-bottom:4px;">${escapeHtml(st.label)}</div>${st.html}<div class="muted" style="font-size:0.76rem; margin-top:5px;">${escapeHtml(st.caption)}</div>`;
    }
  };
  rootEl.querySelectorAll(".prq-viz-prev").forEach((b) => {
    b.addEventListener("click", () => {
      const box = rootEl.querySelector(`.prq-viz-box[data-viz-uid="${b.dataset.uid}"]`);
      if (box) paintStep(box, Number(box.dataset.vizStep || 0) - 1);
    });
  });
  rootEl.querySelectorAll(".prq-viz-next").forEach((b) => {
    b.addEventListener("click", () => {
      const box = rootEl.querySelector(`.prq-viz-box[data-viz-uid="${b.dataset.uid}"]`);
      if (box) paintStep(box, Number(box.dataset.vizStep || 0) + 1);
    });
  });
}
