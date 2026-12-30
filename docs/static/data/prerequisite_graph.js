// Canonical Prerequisite Knowledge Graph (Doignon & Falmagne Knowledge Space Theory + Ausubel Anchors)
// Maps foundational building blocks, parent dependencies, 60s micro-refreshers, and readiness gate checks.

export const PREREQ_DOMAINS = [
  { id: "psychology", label: "Student Psychology & Learning", badge: "Cognitive Science" },
  { id: "math", label: "Quant, Logic & Math", badge: "Numeracy & Proofs" },
  { id: "english", label: "English & Verbal", badge: "Language Core" },
  { id: "coding", label: "Coding, DSA & Logic", badge: "Problem Solving" },
  { id: "cs", label: "Core CS & Systems", badge: "OS / DBMS / CN / COA" },
  { id: "ai", label: "AI, ML & GenAI", badge: "Modern AI" },
];

export const PREREQ_NODES = [
  // ── TIER 0 ROOTS ──────────────────────────────────────────────────────────
  {
    id: "psy-working-memory",
    title: "Working Memory Limits & Chunking",
    domain: "psychology",
    tier: 0,
    requires: [],
    estimatedTime: "60 sec",
    deepTab: "learnstudio",
    whyItMatters: "Without chunking, trying to memorize 12 raw syntax rules at once overflows your 4-slot working memory and causes blankouts.",
    advanceOrganizer: "Think of RAM vs Hard Drive: Working Memory is your tiny 4-slot CPU scratchpad, while Long-Term Memory is your huge SSD.",
    microLesson: [
      "Cognitive Load Theory (Sweller): novice working memory holds ONLY ~4 unlinked items at once.",
      "Chunking groups scattered symbols into 1 named pattern (e.g. `1-9-4-7-2-0-2-7` -> 2 chunks `1947` + `2027`).",
      "Once a schema enters Long-Term Memory, retrieving it takes ONLY 1 working-memory slot instead of 10!",
    ],
    workedExample: "Compare memorizing `c-o-n-s-e-n-s-u-s` (9 letters) vs 2 root chunks: `CON (together) + SENSUS (feel)` -> permanent recall in 1 try.",
    gateCheck: {
      question: "Why does cramming a dense 20-formula sheet in one fast read leave you blank in the exam hall?",
      options: [
        "Because Long-Term Memory is too small to store formulas",
        "Because unchunked items overflow ~4-slot working memory before encoding into structured schemas",
        "Because reading silently uses the eyes instead of ears",
        "Because sleep erases schemas created after noon",
      ],
      answerIndex: 1,
      explanation: "Working memory saturates around ~4 unlinked chunks; grouping via analogies and micro-segments lets concepts consolidate cleanly.",
    },
  },
  {
    id: "math-fractions",
    title: "Fractions ↔ Percent & Base Anchors",
    domain: "math",
    tier: 0,
    requires: [],
    estimatedTime: "60 sec",
    deepTab: "aptitude",
    whyItMatters: "Speed in Percentages, Profit-Loss, DI, and Compound Interest collapses if you multiply awkward decimals instead of clean fractions.",
    advanceOrganizer: "Think of Percentages as slices of one whole pizza (`100% = 1`, `50% = 1/2`, `25% = 1/4`, `12.5% = 1/8`).",
    microLesson: [
      "Core speed anchors: `1/6 = 16.67%`, `1/7 = 14.28%`, `1/8 = 12.5%`, `1/9 = 11.11%`, `1/11 = 9.09%`, `1/12 = 8.33%`.",
      "Percent change ALWAYS divides by the STARTING (OLD) value: `(New - Old) / Old * 100`.",
      "If A exceeds B by `1/k` (`+25% = +1/4`), B is smaller than A by `1/(k+1)` (`-1/5 = -20%`).",
    ],
    workedExample: "Find `37.5%` of `640`: recognize `37.5% = 3 * 12.5% = 3/8` -> `(640 / 8) * 3 = 80 * 3 = 240` in 2 seconds!",
    gateCheck: {
      question: "A value rises by 25% (+1/4). By what exact percentage must it DROP to return to the original value?",
      options: ["25%", "20%", "16.67%", "33.33%"],
      answerIndex: 1,
      explanation: "Jump up by `+1/4` (`4 -> 5`). Drop back from new base `5` to `4` is `-1/5 = -20%` (`1/(k+1)` rule!).",
    },
  },
  {
    id: "logic-sets-venn",
    title: "Sets, Overlaps & Venn Certainty",
    domain: "math",
    tier: 0,
    requires: [],
    estimatedTime: "60 sec",
    deepTab: "reasoning",
    whyItMatters: "Syllogisms, DBMS joins, SQL `GROUP BY` subsets, and Probability intersections ALL fail when 'Some' or 'Only A Few' is misinterpreted.",
    advanceOrganizer: "Picture two transparent hula-hoops (`A` and `B`). Statements tell us which overlaps are forced vs merely possible.",
    microLesson: [
      "`All A are B` puts circle A INSIDE circle B — it NEVER means `All B are A`!",
      "`Some A are B` guarantees AT LEAST ONE shared element (`A ∩ B ≠ ∅`) — wait, it also allows `All A are B` as a valid possibility!",
      "In exams, a DEFINITE conclusion must stay TRUE in EVERY valid Venn diagram; a POSSIBILITY needs just ONE valid diagram.",
    ],
    workedExample: "'All laptops are devices. Some devices are phones.' Minimal circles keep `laptops` and `phones` disjoint inside `devices`, so 'Some laptops are phones' fails definite truth!",
    gateCheck: {
      question: "If 'All servers are Linux machines' is strictly true, which statement MUST ALWAYS be true?",
      options: [
        "All Linux machines are servers",
        "Some Linux machines are servers",
        "No Linux machines are non-servers",
        "Some servers are Windows machines",
      ],
      answerIndex: 1,
      explanation: "Since circle `Servers` sits inside non-empty `Linux`, at least that `Servers` slice of `Linux` consists of servers (`Some Linux are servers`).",
    },
  },
  {
    id: "eng-pos",
    title: "Parts of Speech & Clause Skeleton",
    domain: "english",
    tier: 0,
    requires: [],
    estimatedTime: "60 sec",
    deepTab: "english",
    whyItMatters: "Every tense trap, preposition error, and confusing fill-in-the-blank becomes transparent the moment you spot Noun vs Verb vs Adjective vs Adverb slots.",
    advanceOrganizer: "Just like `type` checks in code (`int` vs `string`), English blanks accept ONLY a specific grammatical slot before or after neighbors.",
    microLesson: [
      "NOUN/PRONOUN answers WHO/WHAT (`the/a + ___`, subjects & objects). ADJECTIVE describes a noun (`effective strategy`).",
      "VERB carries action or state (`will ___`, `is ___ing`). ADVERB answers HOW/WHEN/HOW MUCH (`runs quickly`, often ends `-ly`).",
      "Linking sensory verbs (`feel, look, seem, sound`) describe state -> take an ADJECTIVE (`feels good`), NOT an adverb!",
    ],
    workedExample: "`no measurable _____`: adjective `measurable` modifies a missing NOUN slot -> picks noun `effect` (NOT verb `affect` or adjective `effective`).",
    gateCheck: {
      question: "Which word grammatically fits the slot `'The refactor produced an _______ improvement in speed'`?",
      options: ["quickly", "dramatically", "immediate", "accelerate"],
      answerIndex: 2,
      explanation: "Sitting right between article `'an'` and noun `'improvement'`, the blank modifies a noun -> needs ADJECTIVE `'immediate'` (`an` + vowel sound!).",
    },
  },
  {
    id: "code-state-loop",
    title: "Variables, Indexes & Loop Dry-Run Trace",
    domain: "coding",
    tier: 0,
    requires: [],
    estimatedTime: "60 sec",
    deepTab: "coding",
    whyItMatters: "Nearly half of Capgemini/TCS coding rejections happen from simple 0-based index off-by-one bugs (`< n` vs `<= n`) or tracing loops in your head.",
    advanceOrganizer: "Think of a CPU loop trace as keeping a clean 3-column paper ledger `(i | arr[i] | ans)` updated line by line.",
    microLesson: [
      "Zero-based arrays of length `N` occupy valid indexes `0` through `N - 1` (`range(N)` in Python, `i < N` in C++/JS).",
      "NEVER mutate/append a mutable default `[]` in Python signatures, and ALWAYS trace at least 3 loop iterations (`i=0, 1, N-1`) on paper.",
      "Boundary cases (`[]`, `[x]`, all negatives, sorted reverse) catch 90% of silent wrong-answer submissions.",
    ],
    workedExample: "`for (int i = 1; i <= n; i *= 2)` runs for `1, 2, 4, 8...` -> hits `~log2(n)` steps (`O(log n)`), NOT `n` steps!",
    gateCheck: {
      question: "An array `nums` has `N = 6` items (`indices 0..5`). Which loop safely visits ALL items backwards with zero out-of-bounds error?",
      options: [
        "for (i = N; i >= 0; i--)",
        "for (i = N - 1; i >= 0; i--)",
        "for (i = N - 1; i > 0; i--)",
        "for (i = 0; i <= N; i++)",
      ],
      answerIndex: 1,
      explanation: "Starts at last valid slot `N - 1` (`5`) and stops cleanly after `i = 0` (`i >= 0`). Option A reads invalid `nums[6]`; C skips index `0`!",
    },
  },
  {
    id: "cs-coa-toc",
    title: "Binary Bits, Memory Units & Formal States",
    domain: "cs",
    tier: 0,
    requires: [],
    estimatedTime: "60 sec",
    deepTab: "gate25",
    whyItMatters: "Cache Tag/Index/Offset bits, IPv4 subnet masks, signed 2's complement overflow, and Finite Automata ALL sit directly on powers-of-2 bit math.",
    advanceOrganizer: "Think of `k` binary switches/wires: they can name exactly `2^k` distinct slots (`0` through `2^k - 1`).",
    microLesson: [
      "`1 KB = 2^10 B`, `1 MB = 2^20 B`, `1 GB = 2^30 B`. To address `M` locations, you need `log2(M)` address bits.",
      "`n`-bit 2's complement signed range: `-2^(n-1)` to `+2^(n-1) - 1` (8-bit = `-128 .. +127`).",
      "A Deterministic Finite Automaton (DFA) tracks finite memory (remainders/parity) -> Regular Languages; PDA adds 1 stack -> CFLs.",
    ],
    workedExample: "Cache has `256` sets (`256 = 2^8`) and `64 B` blocks (`64 = 2^6`) -> needs `8 Index bits` + `6 Offset bits`.",
    gateCheck: {
      question: "A byte-addressable CPU has 4 KB memory pages (`4096 bytes`). How many bits encode the page OFFSET inside one page?",
      options: ["10 bits", "12 bits", "16 bits", "4 bits"],
      answerIndex: 1,
      explanation: "`4 KB = 4 * 1024 = 2^2 * 2^10 = 2^12 bytes` -> `log2(2^12) = 12` page-offset bits!",
    },
  },

  // ── TIER 1 BUILDERS ───────────────────────────────────────────────────────
  {
    id: "psy-advance-org",
    title: "Ausubel Advance Organizers & Schema Hooks",
    domain: "psychology",
    tier: 1,
    requires: ["psy-working-memory"],
    estimatedTime: "60 sec",
    deepTab: "learnstudio",
    whyItMatters: "Reading isolated facts fails because the brain has no 'coat hook' to hang them on.",
    advanceOrganizer: "Before unpacking 50 moving boxes in a dark garage, first put up the labeled room signs (`Kitchen / Desk / Tools`).",
    microLesson: [
      "David Ausubel: 'The single most important factor influencing learning is what the learner ALREADY knows.'",
      "Expository Organizers map brand-new concepts via clean analogies; Comparative Organizers highlight similarities/differences vs old topics.",
      "Progressive Differentiation: teach the broad mental skeleton FIRST, then attach crisp details underneath.",
    ],
    workedExample: "Before memorizing TCP congestion flags, bridge via Highway Traffic Meter: slow ramp-up (Slow Start) -> gentle cruise (AIMD) -> sharp brake on packet drop!",
    gateCheck: {
      question: "When should you use a Comparative Advance Organizer?",
      options: [
        "Only after finishing every mock exam",
        "When the student already knows a related topic (e.g., SQL SQLite before MongoDB) to highlight similarities and traps",
        "When forcing rote memorization without examples",
        "Only for visual artists, never for STEM",
      ],
      answerIndex: 1,
      explanation: "Comparative organizers connect new knowledge explicitly to an existing schema (`compare SQL vs NoSQL`) to stop concept confusion.",
    },
  },
  {
    id: "psy-active-recall",
    title: "Active Recall, SM-2 & Negative Suggestion Shield",
    domain: "psychology",
    tier: 1,
    requires: ["psy-working-memory"],
    estimatedTime: "60 sec",
    deepTab: "memory",
    whyItMatters: "Passive highlighting creates fluency illusions while MCQ guessing accidentally burns false options into memory unless every wrong option is explicitly refuted.",
    advanceOrganizer: "Muscles grow on the pull/push effort, not watching a trainer lift! Memory strengthens on retrieval + contrasting why distractors lose.",
    microLesson: [
      "Ebbinghaus Curve drops ~70% in 48h without spaced recall (`1d -> 4d -> 10d+`).",
      "Hypercorrection Effect: high-confidence errors feel memorable when corrected immediately cleanly.",
      "Negative Suggestion Neutralization (Roediger): always review WHY wrong distractors fail AND when they WOULD be valid!",
    ],
    workedExample: "Don't just click `'Mitigate -> Alleviate'`. Read `'Why NOT Aggravate -> opposite (worsen); When use Alleviate -> pain/anxiety'`.",
    gateCheck: {
      question: "What causes the 'Negative Suggestion Effect' in multiple-choice practice?",
      options: [
        "Studying too early in the morning",
        "Exposing learners to plausible wrong distractors without explicitly explaining WHY each wrong option fails",
        "Using large readable typography",
        "Practicing spaced repetition across 7 days",
      ],
      answerIndex: 1,
      explanation: "Exposure to plausible lures leaves trace familiarity with wrong words/numbers unless feedback debunks them directly.",
    },
  },
  {
    id: "psy-worked-faded",
    title: "Sweller Worked-to-Faded Example Ladder",
    domain: "psychology",
    tier: 1,
    requires: ["psy-working-memory", "psy-advance-org"],
    estimatedTime: "60 sec",
    deepTab: "learnstudio",
    whyItMatters: "Throwing absolute beginners into blank coding editors or hard puzzles too early triggers unproductive frustration; keeping worked examples too long creates dependency.",
    advanceOrganizer: "Think of Bicycle Training Wheels: Watch step-by-step balance -> pedal with 1 training wheel removed (Faded) -> ride solo!",
    microLesson: [
      "Worked-Example Effect: Studying a crystal-clear solved solution first halves time-to-schema for novices.",
      "Faded Worked Examples: Remove ONLY the final 1–2 reasoning steps next so working memory completes the key bridge actively.",
      "Expertise Reversal: Once fluent, fade hints to 0% and run pure timed mocks to test automaticity.",
    ],
    workedExample: "ML Fill-in-Blanks show clean surrounding PyTorch/Sklearn setup and fade JUST `scaler.fit_transform(X_train)` for active recall!",
    gateCheck: {
      question: "What is the optimal next step RIGHT AFTER a beginner studies 1 complete Worked Example?",
      options: [
        "Immediately read 12 more complete solutions passively",
        "Solve a Faded Worked Example where only the final crucial step is left blank for active completion",
        "Jump straight into an unassisted 3-hour competitive contest",
        "Re-copy the exact worked solution word-for-word",
      ],
      answerIndex: 1,
      explanation: "Faded examples bridge passive observation -> solo problem solving cleanly without overflowing working memory.",
    },
  },
  {
    id: "math-ratios",
    title: "Ratios, Proportions & Successive Multiplier",
    domain: "math",
    tier: 1,
    requires: ["math-fractions"],
    estimatedTime: "60 sec",
    deepTab: "aptitude",
    whyItMatters: "Ratio multipliers replace long algebra variables across Profit-Loss, Partnerships, Mixtures, and Data Interpretation.",
    advanceOrganizer: "Ratio `3 : 5` simply locks relative proportions: scale both parts by ONE common multiplier `x` (`3x, 5x`).",
    microLesson: [
      "Merging `A:B` and `B:C` -> equalize middle link `B` via LCM (e.g. `A:B = 2:3`, `B:C = 4:5` -> multiply to `8:12:15`).",
      "Multiply-factor shortcut: `+20%` followed by `-10%` multiplies directly: `1.20 * 0.90 = 1.08 -> +8%`.",
      "Dishonest / mixture weighting multiplies actual delivered quantity vs billed price.",
    ],
    workedExample: "`A:B = 3:5`, `LCM(3x, 5x) = 225`: coprime `3 & 5` -> `LCM = 15x = 225 -> x = 15`, smaller = `3 * 15 = 45`!",
    gateCheck: {
      question: "An item price first increases by 50% (+1/2) and then gets a 20% discount (-1/5). What is the net percentage change?",
      options: ["+30%", "+20%", "+25%", "+10%"],
      answerIndex: 1,
      explanation: "`1.5 * 0.8 = 1.20` -> net `+20%`! (Never simply add `50 - 20 = 30%`, because 20% cuts from `150`, not `100`.)",
    },
  },
  {
    id: "math-rate-time",
    title: "Rates, Work-Efficiency & Relative Speed",
    domain: "math",
    tier: 1,
    requires: ["math-fractions", "math-ratios"],
    estimatedTime: "60 sec",
    deepTab: "aptitude",
    whyItMatters: "Turns Time & Work, Pipes & Cisterns, Boats, and Trains into simple whole-number mental math using LCM + `5/18`.",
    advanceOrganizer: "Picture work as eating chocolates (`Total Chocolates = LCM of individual days`); faster workers eat more units/day!",
    microLesson: [
      "Efficiency = Total Work / Time. Adding helpers adds Efficiencies; leaking pipes SUBTRACT efficiency.",
      "`km/h -> m/s`: multiply by `5/18` (`54 km/h = 15 m/s`, `72 km/h = 20 m/s`). Reverse `m/s -> km/h`: multiply `18/5`.",
      "Moving trains/boats: Opposite directions ADD speeds (`u+v`); Same direction SUBTRACTS (`|u-v|`). Equal distances use Harmonic Mean `2uv/(u+v)`!",
    ],
    workedExample: "A=`20d`, B=`30d`. Total = `LCM(20,30)=60` units -> A=`3/d`, B=`2/d`, together = `5/d` -> `60/5 = 12` days!",
    gateCheck: {
      question: "You drive from A to B at 40 km/h and return the EXACT same route at 60 km/h. What is your average speed?",
      options: ["50 km/h", "48 km/h", "45 km/h", "52 km/h"],
      answerIndex: 1,
      explanation: "Equal distances never average arithmetically to `50`! Use `2*40*60 / (40+60) = 4800 / 100 = 48 km/h`.",
    },
  },
  {
    id: "math-counting",
    title: "Combinatorics: Multiplication, nPr vs nCr",
    domain: "math",
    tier: 1,
    requires: ["math-fractions"],
    estimatedTime: "60 sec",
    deepTab: "aptitude",
    whyItMatters: "Every probability numerator/denominator AND algorithm branching factor depends on counting choices without double-counting.",
    advanceOrganizer: "Use AND = Multiply choices (`independent slots`); OR = Add mutually exclusive branches!",
    microLesson: [
      "`Order Matters` (arrangements, seats, strings) -> `nPr = n! / (n-r)!`. `Selection Only` (committees, handshakes) -> `nCr = n! / (r!(n-r)!)`.",
      "'Together' rule: glue constrained items into ONE mega-block (`multiply by internal permutations!`).",
      "'Never together' / Gaps: arrange safe items first, then choose among `(k + 1)` alternating slots!",
    ],
    workedExample: "How many handshakes among 10 engineers (each greets every other once)? Order doesn't matter -> `C(10, 2) = (10 * 9) / 2 = 45`!",
    gateCheck: {
      question: "A team of 3 must be SELECTED from 6 developers (no captain/order roles). Which formula applies?",
      options: ["6^3 = 216", "P(6, 3) = 120", "C(6, 3) = 20", "6! = 720"],
      answerIndex: 2,
      explanation: "Selecting an unordered group divides out `3! = 6` duplicate orderings -> `C(6,3) = (6*5*4)/(3*2*1) = 20`.",
    },
  },
  {
    id: "math-linalg",
    title: "Vectors, Dot Products, Rank & Eigenvalues",
    domain: "math",
    tier: 1,
    requires: ["math-ratios", "math-algebra-lines"],
    estimatedTime: "60 sec",
    deepTab: "advmathcs",
    whyItMatters: "Powers PCA, Transformer Attention (`Q·K^T`), Vector Search (Cosine similarity), and GATE Engineering/DA Math.",
    advanceOrganizer: "A matrix transforms space (stretches/rotates grid lines). Vectors aligned cleanly with eigenvector axes ONLY scale by `λ` without twisting!",
    microLesson: [
      "Dot product `a · b = Σ a_i b_i = ||a|| ||b|| cos θ`: measures alignment (`0` = perpendicular orthogonal!).",
      "Matrix rank = number of linearly independent rows/columns. If `det(A) = 0`, `A` collapses dimension & has NO inverse (at least one `λ = 0`)!",
      "Trace = sum of eigenvalues (`Σ λ_i`); Determinant = product of eigenvalues (`Π λ_i`).",
    ],
    workedExample: "For `A = [[3, 1], [0, 5]]` (upper triangular), eigenvalues lie directly on main diagonal: `λ = 3, 5` -> Trace=`8`, Det=`15`!",
    gateCheck: {
      question: "If two non-zero embedding vectors `u` and `v` have dot product `u · v = 0`, what does that mean geometrically?",
      options: [
        "They point in identical directions (cos θ = 1)",
        "They are orthogonal (90° apart, unrelated axes)",
        "They are exact negatives (180° opposite)",
        "Both vectors equal all zeros",
      ],
      answerIndex: 1,
      explanation: "`u · v = ||u|| ||v|| cos(90°) = 0`, signaling 90° perpendicular independence.",
    },
  },
  {
    id: "math-calculus",
    title: "Derivatives, Chain Rule & Gradient Intuition",
    domain: "math",
    tier: 1,
    requires: ["math-ratios", "math-algebra-lines"],
    estimatedTime: "60 sec",
    deepTab: "advmathcs",
    whyItMatters: "Backpropagation, Gradient Descent (`θ := θ - α ∇L`), Logistic loss updates, and Maxima/Minima in GATE ALL stand on the Chain Rule!",
    advanceOrganizer: "Imagine walking foggy hills to reach the lowest valley (`Loss = 0`): derivative measures slope right under your boots so you step downhill!",
    microLesson: [
      "Derivative `f'(x)` gives instantaneous slope/rate of change; zero slope (`f'(x) = 0`) locates valleys/peaks (`f''(x) > 0` = local minimum!).",
      "Chain Rule (`d(f(g(x)))/dx = f'(g(x)) · g'(x)`) simply multiplies sensitivity across linked gears (layers in Backprop!).",
      "Partial derivative `∂L/∂w` nudges ONLY `w` while freezing every other parameter temporarily.",
    ],
    workedExample: "To minimize `L(w) = (w - 3)^2`, `dL/dw = 2(w - 3)`. Setting `= 0` yields optimal `w = 3`; at `w = 5`, gradient `+4` steps left!",
    gateCheck: {
      question: "Why does Gradient Descent update weights with `- η * ∂L/∂w` (SUBTRACTING the gradient)?",
      options: [
        "Because `+ ∂L/∂w` points UP uphill toward higher error, so moving opposite descends toward minimum loss",
        "Because negative weights always train faster in PyTorch",
        "To flip every matrix determinant positive",
        "To convert Cross-Entropy into Accuracy automatically",
      ],
      answerIndex: 0,
      explanation: "The gradient always points along steepest ASCENT; reversing `-∇L` walks downhill to minimize Loss.",
    },
  },
  {
    id: "logic-deduction",
    title: "Constraint Chains, Trees & Coordinate Logic",
    domain: "math",
    tier: 1,
    requires: ["logic-sets-venn"],
    estimatedTime: "60 sec",
    deepTab: "reasoning",
    whyItMatters: "Seating arrangements, Blood Relations, Directions, and Capgemini Cognitive Games collapse under mental guesswork yet become effortless with anchors.",
    advanceOrganizer: "Treat logic puzzles like solving Sudoku: NEVER hold permutations in working memory — pin the rigid constraint FIRST and sketch a coordinate grid!",
    microLesson: [
      "Seating/Ordering: Start with FIXED seats or largest chains (`A sits 3rd left of B`), saving negative rules (`C ≠ corners`) for pruning.",
      "Family Trees: Vertical lines = generations (`Parent ↑ / Child ↓`); `=` = spouse; `+ / -` = gender (never assume gender from names!).",
      "Directions: Map `North +Y, East +X`, then Pythagorean distance `sqrt(dx^2 + dy^2)` cleanly!",
    ],
    workedExample: "Walk 5m North `(0,5)`, 12m East `(12,5)` -> straight-line displacement = `sqrt(12^2 + 5^2) = 13m NE`.",
    gateCheck: {
      question: "In circular seating facing inward, moving '2nd to the LEFT' of an anchor seat moves you:",
      options: [
        "2 seats Counter-Clockwise",
        "2 seats Clockwise (from viewer looking down at the table)",
        "Directly across 180 degrees always",
        "Outward facing away from center",
      ],
      answerIndex: 1,
      explanation: "If you sit facing the center (`12 o'clock looking down`), your LEFT hand points toward `2, 3 o'clock` (Clockwise!).",
    },
  },
  {
    id: "eng-tenses",
    title: "12 Tenses Timeline & Time Anchor Signals",
    domain: "english",
    tier: 1,
    requires: ["eng-pos"],
    estimatedTime: "60 sec",
    deepTab: "english",
    whyItMatters: "Stops confusing `Simple Past` (`went yesterday`) vs `Present Perfect` (`have gone`) vs `Past Perfect` (`had left before you arrived`).",
    advanceOrganizer: "Draw ONE horizontal timeline (`Past <-- NOW --> Future`): time-signal words (`yesterday`, `since`, `before`) select the tense automatically!",
    microLesson: [
      "Dead finished time anchor (`yesterday, ago, in 2023`) -> ALWAYS `Simple Past V2` (NEVER `has/have V3`!).",
      "Still running right up to NOW (`since Monday`, `for 3 years`) -> ALWAYS `has/have been V-ing` (NOT `is working`).",
      "Two past events where ONE happened earlier -> Earlier gets `had + V3` (`Past Perfect`), later gets `V2`!",
    ],
    workedExample: "`The train HAD already LEFT (earlier!) before we REACHED (later V2) the station.`",
    gateCheck: {
      question: "Fix: `'I have graduated from B.Tech in 2025.'` Which version is grammatically correct?",
      options: [
        "I am graduating in 2025 yesterday.",
        "I graduated from B.Tech in 2025.",
        "I have been graduating in 2025.",
        "I had graduated in 2025.",
      ],
      answerIndex: 1,
      explanation: "Finished past time stamp `'in 2025'` requires Simple Past (`graduated`), not Present Perfect (`have graduated`).",
    },
  },
  {
    id: "eng-agreement",
    title: "Subject-Verb Agreement Traps (Proximity & Head Noun)",
    domain: "english",
    tier: 1,
    requires: ["eng-pos"],
    estimatedTime: "60 sec",
    deepTab: "english",
    whyItMatters: "Accounts for nearly half of all Capgemini, TCS, Accenture & Deloitte Error-Spotting Verbal questions.",
    advanceOrganizer: "Cross out noisy prepositional phrases (`along with his team`, `of the servers`) to spot the TRUE singular/plural Subject Head before matching the verb!",
    microLesson: [
      "`Along with / As well as / Together with`: Verb agrees strictly with the FIRST subject (`The CEO, along with directors, IS...`).",
      "`Neither...nor / Either...or`: Verb matches the NEAREST subject after `nor/or` (`Neither he nor they WERE...`).",
      "`One of the + PLURAL Noun + SINGULAR Verb` (`One of my friends LIVES...`), whereas `Each / Everyone / Either` ALWAYS takes Singular verb!",
    ],
    workedExample: "`The speed of all responses HAS improved` -> head noun is `speed` (singular), ignore `responses`!",
    gateCheck: {
      question: "Pick the exact correct verb: `'Neither the manager nor the interns _____ notified yet.'`",
      options: ["was", "is", "were", "has been"],
      answerIndex: 2,
      explanation: "Proximity Rule with `'Neither...nor'`: match the nearer subject `'interns'` (plural) -> `'were'`!",
    },
  },
  {
    id: "eng-vocab-roots",
    title: "Roots, Contrast Clues & Tone Connotation",
    domain: "english",
    tier: 1,
    requires: ["eng-pos"],
    estimatedTime: "60 sec",
    deepTab: "verbal",
    whyItMatters: "Lets you decode unseen SAT/GRE/TCS words accurately and separate near-twins (`Credible vs Credulous`, `Alleviate vs Aggravate`).",
    advanceOrganizer: "Notice directional signal words (`Despite, Although, Yet` -> flip tone!; `Because, Since, Consequently` -> same-direction tone!).",
    microLesson: [
      "Step 1 Check Signal: `'Despite setbacks, Priya stayed ___'` -> negative setback flips to POSITIVE trait (`resilient`, NOT `apathetic`).",
      "Step 2 Use Latin/Greek Roots: `CRED`=believe, `MAL`=bad, `BENE`=good, `A-`=without (`apathy`), `AMBI`=both (`ambiguous`).",
      "Step 3 Distinguish Twins by Target: People are `credulous`; evidence is `credible`. Risk is `mitigated`; pain is `alleviated`.",
    ],
    workedExample: "`EPI` (upon/for) + `HEMERA` (day) -> `Ephemeral` = lasting only a day / short-lived!",
    gateCheck: {
      question: "In `'Although the API looked fragile, its failover queue proved unexpectedly _____'`, what TONE must fill the blank?",
      options: [
        "Negative/weak (matching `fragile`)",
        "Positive/strong (flipped by contrast word `Although`)",
        "Random technical jargon",
        "Must be an adverb ending `-ly`",
      ],
      answerIndex: 1,
      explanation: "`Although` guarantees a sharp contrast against `fragile` -> needs positive adjective (`resilient / robust`).",
    },
  },
  {
    id: "code-complexity",
    title: "Time & Space Complexity (Big-O vs 10^8 Rule)",
    domain: "coding",
    tier: 1,
    requires: ["code-state-loop", "math-algebra-lines", "math-fractions"],
    estimatedTime: "60 sec",
    deepTab: "coding",
    whyItMatters: "Writing `O(N^2)` when `N = 10^5` causes instant Time Limit Exceeded (TLE) even if your logic handles every sample test cleanly.",
    advanceOrganizer: "Competitive judges run roughly `~10^8` simple operations per second: match max `N` in constraints to pick your algorithm BEFORE typing code!",
    microLesson: [
      "`N <= 20` -> backtracking `2^N` ok. `N <= 10^3` -> `O(N^2)` (`10^6` ops) ok. `N = 10^5` -> MUST use `O(N log N)` or `O(N)`!",
      "Sequential blocks ADD (`O(N + M)`), nested loops on dependent ranges MULTIPLY (`O(N * M)`), halving search space = `O(log N)`.",
      "Trading `O(N)` HashMap/Set RAM drops `O(N^2)` duplicate scans down to `O(N)` fast passes!",
    ],
    workedExample: "`Two Sum` with unsorted `N = 10^5`: nested pair loop = `10^10` ops (TLE!); HashMap `seen` = `10^5` ops (`5ms`!).",
    gateCheck: {
      question: "For constraint `N = 2 * 10^5`, which worst-case time complexity risks a 1-second Time Limit Exceeded (TLE)?",
      options: ["O(N)", "O(N log N)", "O(N^2)", "O(1)"],
      answerIndex: 2,
      explanation: "`(2 * 10^5)^2 = 4 * 10^10` operations — 400× over the ~10^8 operations/sec limit!",
    },
  },
  {
    id: "code-recursion",
    title: "Recursion Call Stack, Base Case & Memoization",
    domain: "coding",
    tier: 1,
    requires: ["code-state-loop"],
    estimatedTime: "60 sec",
    deepTab: "coding",
    whyItMatters: "Trees, Graphs (DFS), Divide & Conquer, Backtracking, and Dynamic Programming are literally impossible to master deeply without trusting the Recursion Leap.",
    advanceOrganizer: "Imagine delegating a giant stack of cards: solve ONLY the tiny bottom Base Case yourself, shrink by 1, and trust your recursive twin to return the rest!",
    microLesson: [
      "Every valid recursion needs: (1) Smallest terminating Base Case (stops StackOverflow), (2) Strictly smaller subproblem step.",
      "Each nested call pushes its own local variables onto the Call Stack (`space = max recursion depth`).",
      "Dynamic Programming simply caches repeated recursive subproblems (`memo[state]`) OR fills bottom-up!",
    ],
    workedExample: "Computing `fib(5)` calls `fib(3)` twice and `fib(2)` thrice without caching (`O(2^N)`). Adding `memo[n]` drops to `O(N)`!",
    gateCheck: {
      question: "What causes a `RecursionError` / Stack Overflow in an otherwise logically valid recurrence equation?",
      options: [
        "Using integers instead of floats",
        "Missing or unreachable Base Case so the call chain never shrinks to termination",
        "Returning an array instead of printing",
        "Calling a function only once inside `main`",
      ],
      answerIndex: 1,
      explanation: "Without a reachable Base Case pushing stack unwinding, stack memory fills up and crashes.",
    },
  },
  {
    id: "cs-dbms-sql",
    title: "Relational Keys, Joins, Group By & ACID",
    domain: "cs",
    tier: 1,
    requires: ["logic-sets-venn", "code-state-loop"],
    estimatedTime: "60 sec",
    deepTab: "advmathcs",
    whyItMatters: "Backend interviews (Prodesk IT, Capgemini, GATE) constantly test `WHERE vs HAVING`, `N+1 queries`, Candidate Keys `(X)+`, and Isolation traps.",
    advanceOrganizer: "Picture tables as clean Excel tabs connected ONLY by verified ID columns (`Foreign Keys`), filtered in strict pipeline order.",
    microLesson: [
      "SQL Evaluation Order: `FROM/JOIN` -> `WHERE` (row filter BEFORE grouping) -> `GROUP BY` -> `HAVING` (filter groups AFTER `COUNT/SUM`) -> `SELECT` -> `ORDER BY`!",
      "Closure `(X)+` finds Candidate Keys: any attribute absent from ALL RHS of functional dependencies MUST live in EVERY candidate key.",
      "N+1 Trap in ORMs (`Django/Hibernate`): looping `200` child lookups makes `201` SQL queries; solve via `JOIN` (`select_related`)!",
    ],
    workedExample: "Find departments with `> 5` earners above `₹50k`: filter rows first (`WHERE sal > 50000`), group (`GROUP BY dept`), THEN filter groups (`HAVING COUNT(*) > 5`).",
    gateCheck: {
      question: "Why does `SELECT dept, COUNT(*) FROM emp WHERE COUNT(*) > 3 GROUP BY dept` throw a SQL syntax error?",
      options: [
        "`COUNT(*)` is not valid in SELECT",
        "`WHERE` runs BEFORE rows are grouped, so aggregate filters like `COUNT(*) > 3` belong in `HAVING`",
        "`GROUP BY` must always come before `FROM`",
        "`emp` needs two Primary Keys first",
      ],
      answerIndex: 1,
      explanation: "`WHERE` filters raw individual rows; `HAVING` filters grouped aggregate buckets AFTER `GROUP BY`.",
    },
  },
  {
    id: "cs-os-mem",
    title: "Processes, Threads, Deadlocks & Paging",
    domain: "cs",
    tier: 1,
    requires: ["cs-coa-toc", "code-state-loop"],
    estimatedTime: "60 sec",
    deepTab: "advmathcs",
    whyItMatters: "Core foundation for GATE OS, concurrency bugs, Belady's Anomaly (`FIFO`), and latency tuning.",
    advanceOrganizer: "Think of a Process as a locked HOUSE (own private memory address space), and Threads as roommates inside sharing the SAME kitchen (heap + globals)!",
    microLesson: [
      "Threads share Code, Data/Heap, and open files, yet each keeps its own private Registers & Stack!",
      "Coffman Deadlock needs ALL 4: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait (break ANY ONE like lock ordering to prevent deadlock!).",
      "Virtual Paging translates `Virtual Page -> Physical Frame`: cache recent lookups in fast `TLB` (`EMATT = h*(TLB+M) + (1-h)*(TLB+2M)`).",
    ],
    workedExample: "Non-stack FIFO page replacement can suffer MORE page faults when frames jump from 3 -> 4 (Belady's Anomaly); LRU never does!",
    gateCheck: {
      question: "Which memory region is PRIVATE to each individual thread rather than shared across threads in the same process?",
      options: [
        "Global static variables",
        "Heap (`malloc / new`) memory",
        "Thread Call Stack & CPU Registers",
        "Open OS file descriptors",
      ],
      answerIndex: 2,
      explanation: "Each thread runs independent function calls, so Stack & Registers MUST stay private while Heap/Globals/Code are shared.",
    },
  },
  {
    id: "cs-cn-http",
    title: "OSI/TCP Layers, Handshake, REST vs gRPC & Subnetting",
    domain: "cs",
    tier: 1,
    requires: ["cs-coa-toc", "code-state-loop"],
    estimatedTime: "60 sec",
    deepTab: "advmathcs",
    whyItMatters: "Tested heavily across Prodesk IT System Design (`REST/gRPC/WebSockets`), Capgemini Networking, and GATE CN (`Efficiency = Tt/(Tt+2Tp)`).",
    advanceOrganizer: "Packet headers wrap like nested courier envelopes: App Data -> TCP Port Envelope (`Transport`) -> IP Address Envelope (`Network`) -> MAC Frame (`Link`).",
    microLesson: [
      "TCP 3-Way Handshake (`SYN -> SYN-ACK -> ACK`) guarantees reliable ordered delivery; UDP skips handshake for low-latency streams/DNS.",
      "REST uses JSON over HTTP/1.1 cleanly for public browsers; gRPC uses binary Protobuf over HTTP/2 (~5x tighter for internal microservices); WebSockets keep duplex live streams!",
      "IP Subnet `/k` leaves `(32 - k)` host bits -> max usable hosts = `2^(32-k) - 2` (subtract Network & Broadcast).",
    ],
    workedExample: "Subnet `/26` leaves `32 - 26 = 6` host bits -> `2^6 = 64` total IPs -> `64 - 2 = 62` usable hosts!",
    gateCheck: {
      question: "Stop-and-Wait ARQ has transmission delay `Tt = 4 ms` and propagation delay `Tp = 10 ms`. Why is efficiency only `4 / 24 = 16.7%`?",
      options: [
        "Wait time includes BOTH forward data trip (`Tp`) and ACK return trip (`Tp`), totaling `Tt + 2*Tp = 24 ms`",
        "Packets travel backward twice automatically",
        "DNS blocks 83% of packets",
        "Only 16% of IPv4 bits hold headers",
      ],
      answerIndex: 0,
      explanation: "Sender sits idle waiting `2*Tp` round-trip propagation before sending packet #2: `η = Tt / (Tt + 2*Tp)`.",
    },
  },

  {
    id: "math-algebra-lines",
    title: "Number Line, Inequalities & y = mx + b",
    domain: "math",
    tier: 0,
    requires: [],
    estimatedTime: "45 sec",
    deepTab: "aptitude",
    whyItMatters: "Big-O growth curves, LeetCode constraints (-10^9 ≤ x ≤ 10^9), linear regression lines, and derivatives all sit directly on coordinates and slopes.",
    advanceOrganizer: "Slope `m` = how fast `y` rises for every `+1` step right on `x`.",
    microLesson: [
      "`y = mx + b`: `b` = starting height (`x=0`); `m` = step rise per `+1` right.",
      "Exponents rule: `10^4 × 10^4 = 10^8` (add exponents when multiplying same base!).",
      "Negative flip: multiplying an inequality by `-1` flips `<` to `>` (`-x < 3 -> x > -3`).",
    ],
    workedExample: "`y = 2x + 1`: at `x=0 -> 1`, `x=1 -> 3`, `x=2 -> 5` (constant jump `+2` every step!).",
    gateCheck: {
      question: "If `n ≤ 10^4` and your nested loop runs `n²` steps, how many total operations happen in worst case?",
      options: ["10^4", "2 × 10^4", "10^6", "10^8"],
      answerIndex: 3,
      explanation: "`(10^4)^2 = 10^(4×2) = 10^8` — right at the 1-second limit!",
    },
  },
  {
    id: "code-arrays-pointers",
    title: "Arrays, Indexing & Two Pointers",
    domain: "coding",
    tier: 1,
    requires: ["code-state-loop"],
    estimatedTime: "60 sec",
    deepTab: "grind169",
    whyItMatters: "Almost every string, sliding window, merge, and matrix problem moves two indices (`L`, `R`) instead of nested loops.",
    advanceOrganizer: "Two fingers sliding over numbered tiles `[0, 1, 2, ... n-1]` instead of checking every pair.",
    microLesson: [
      "Direct lookup `arr[i]` is **O(1)** because memory is contiguous.",
      "Two pointers (`L=0, R=n-1` or sliding window) shrink **O(n²)** scans to **O(n)**.",
      "Inclusive window size = **`R - L + 1`**.",
    ],
    workedExample: "Reverse `[1, 2, 3, 4]`: swap `arr[0]` & `arr[3]`, move `L++, R--`, swap `arr[1]` & `arr[2]` -> `[4, 3, 2, 1]`.",
    gateCheck: {
      question: "How many elements sit in an inclusive subarray from index `L = 2` to `R = 5`?",
      options: ["3", "4", "5", "7"],
      answerIndex: 1,
      explanation: "Indices `{2, 3, 4, 5}` -> `R - L + 1 = 5 - 2 + 1 = 4` elements.",
    },
  },
  {
    id: "code-bits",
    title: "Binary Bits, Masks & XOR Tricks",
    domain: "coding",
    tier: 1,
    requires: ["cs-coa-toc", "code-state-loop"],
    estimatedTime: "60 sec",
    deepTab: "capgemini",
    whyItMatters: "Powers Capgemini pseudocode output Qs and O(1)-space LeetCode classics (`Single Number`, `Counting Bits`).",
    advanceOrganizer: "8 light switches (`128 64 32 16 8 4 2 1`) turned ON (1) or OFF (0).",
    microLesson: [
      "`a ^ a = 0` and `a ^ 0 = a` -> XOR cancels every duplicate pair cleanly!",
      "`x & 1` checks odd/even; `x & (x - 1)` deletes the lowest set `1`-bit.",
      "`x << 1` multiplies by 2; `x >> 1` floor-divides by 2.",
    ],
    workedExample: "`[4, 1, 2, 1, 2]`: XOR all -> `4 ^ (1^1) ^ (2^2) = 4` in O(1) space!",
    gateCheck: {
      question: "What does `n & (n - 1)` compute for positive integer `n = 12` (`1100₂`)?",
      options: ["13", "8 (1000₂)", "4 (0100₂)", "0"],
      answerIndex: 1,
      explanation: "`1100 & 1011 = 1000₂ = 8` — clears the rightmost `1`-bit!",
    },
  },
  {
    id: "code-hashmap",
    title: "Hash Maps & Sets (O(1) Instant Lookup)",
    domain: "coding",
    tier: 1,
    requires: ["code-arrays-pointers", "code-complexity"],
    estimatedTime: "60 sec",
    deepTab: "grind169",
    whyItMatters: "Turns 'have I seen this before?' from an O(n) loop into a single O(1) jump — unlocking Two Sum, Anagrams, LRU.",
    advanceOrganizer: "Instead of checking 1,000 lockers one-by-one, a hash jumps straight to locker `#key`.",
    microLesson: [
      "Store `seen[value] = index` (or `freq[x] += 1`) as you walk once.",
      "Trade **O(n) extra space** to cut **O(n²)** time down to **O(n)**.",
      "Check `target - x in seen` BEFORE storing `x` so you never pair an element with itself!",
    ],
    workedExample: "Two Sum `[2,7,11,15], target=9`: at `7`, check `9 - 7 = 2 in seen` -> HIT `{2:0}` -> return `[0, 1]`!",
    gateCheck: {
      question: "In Two Sum using a Hash Map, why do we look up `target - x` BEFORE inserting `x`?",
      options: [
        "Hash maps reject inserts after lookups",
        "To avoid reusing the exact same element twice when `x * 2 == target`",
        "To sort keys automatically",
        "To save half the memory",
      ],
      answerIndex: 1,
      explanation: "If `target = 6` and `nums[0] = 3`, inserting `3` first would falsely match `index 0` with itself!",
    },
  },
  {
    id: "code-linked-list",
    title: "Linked Lists & Fast/Slow Runners",
    domain: "coding",
    tier: 1,
    requires: ["code-arrays-pointers"],
    estimatedTime: "60 sec",
    deepTab: "grind169",
    whyItMatters: "No index `arr[i]` exists here — every bug comes from losing `.next` before flipping arrows or skipping a dummy head.",
    advanceOrganizer: "Train cars linked by one-way hooks: always save `nxt` before unhooking!",
    microLesson: [
      "Reverse pattern: `nxt = cur.next; cur.next = prev; prev = cur; cur = nxt`.",
      "Dummy node `dummy = Node(0, head)` kills empty/head edge cases.",
      "Fast (`+2`) & Slow (`+1`) finds **middle node** AND detects **cycles** in O(1) space!",
    ],
    workedExample: "1→2→3→None: flipping pointers one-by-one gives None←1←2←3 (`prev` is new head `3`).",
    gateCheck: {
      question: "In reversing a singly linked list, what happens if you write `cur.next = prev` BEFORE saving `nxt = cur.next`?",
      options: [
        "Nothing changes",
        "You permanently lose the reference to the rest of the list",
        "The list automatically becomes doubly linked",
        "Runtime improves to O(1)",
      ],
      answerIndex: 1,
      explanation: "Overwriting `cur.next` first orphans all remaining nodes so your loop can't advance.",
    },
  },
  {
    id: "code-stack-queue",
    title: "Stacks (LIFO), Queues (FIFO) & Monotonic",
    domain: "coding",
    tier: 1,
    requires: ["code-arrays-pointers"],
    estimatedTime: "60 sec",
    deepTab: "grind169",
    whyItMatters: "Stacks power parentheses, DFS, calculator parsing & 'next greater'; Queues power BFS shortest paths & level-order trees.",
    advanceOrganizer: "Stack = pile of plates (Last In, First Out). Queue = ticket line (First In, First Out).",
    microLesson: [
      "Stack `push/pop/peek` = O(1) -> match nested brackets or undo recent actions.",
      "Queue (`deque`) `append/popleft` = O(1) -> explore rings wave-by-wave (BFS).",
      "Monotonic stack keeps values sorted inside so each element pushes & pops **once → O(n)**!",
    ],
    workedExample: "`([)]`: push `(`, push `[`, see `)` -> top is `[` ≠ `(` -> INVALID immediately!",
    gateCheck: {
      question: "Which data structure guarantees finding the shortest edge-count path in an unweighted graph?",
      options: ["LIFO Stack (DFS)", "FIFO Queue (BFS)", "Unsorted Array", "Singly Linked List"],
      answerIndex: 1,
      explanation: "Queue explores distance 0, then all distance 1, then all distance 2 — first hit is guaranteed shortest!",
    },
  },
  {
    id: "code-binary-search",
    title: "Binary Search & Halving Monotonic Space",
    domain: "coding",
    tier: 1,
    requires: ["code-arrays-pointers", "code-complexity"],
    estimatedTime: "60 sec",
    deepTab: "grind169",
    whyItMatters: "Whenever answers are sorted or follow `[F, F, F, T, T, T]`, cutting half every step finds the answer in ~20 steps out of 1,000,000!",
    advanceOrganizer: "Opening a dictionary straight in the middle: drop whichever half cannot contain the word.",
    microLesson: [
      "Always write `mid = low + (high - low) // 2` (prevents 32-bit overflow!).",
      "Works on **sorted arrays** AND **binary search on answer** (`min speed / capacity`).",
      "`while low <= high` shrinks range strictly every step (no infinite loop!).",
    ],
    workedExample: "`[2,5,8,12,16,23]`, target `16`: mid=8 (<16 → right half) → mid=16 HIT in **2 steps**!",
    gateCheck: {
      question: "Roughly how many comparisons does Binary Search need in a sorted array of 1,000,000 items?",
      options: ["~20", "~1,000", "~500,000", "~1,000,000"],
      answerIndex: 0,
      explanation: "`2^20 = 1,048,576`, so halving finds any target in at most 20 steps!",
    },
  },
  {
    id: "code-trees-bst",
    title: "Binary Trees, DFS/BFS & BST Ordering",
    domain: "coding",
    tier: 2,
    requires: ["code-recursion", "code-stack-queue"],
    estimatedTime: "60 sec",
    deepTab: "grind169",
    whyItMatters: "Unlocks ~25 Grind 169 problems (`Invert Tree`, `Max Depth`, `LCA`, `Validate BST`, `Level Order`).",
    advanceOrganizer: "Every node is a mini-tree: solve left child, solve right child, combine at root!",
    microLesson: [
      "Base case: `if not node: return 0 / None / True`.",
      "DFS = Recursion/Stack (`Pre: N-L-R`, `In: L-N-R`, `Post: L-R-N`). BFS = Queue (level by level).",
      "**BST Golden Rule:** `Inorder` traversal of a valid BST is ALWAYS **strictly sorted**!",
    ],
    workedExample: "Height of tree = `1 + max(height(left), height(right))` (O(n) visits every node once).",
    gateCheck: {
      question: "Which DFS traversal prints all keys of a valid Binary Search Tree in ascending sorted order?",
      options: ["Preorder (Root-Left-Right)", "Inorder (Left-Root-Right)", "Postorder (Left-Right-Root)", "Reverse Level Order"],
      answerIndex: 1,
      explanation: "In a BST, `left < root < right`, so visiting Left → Root → Right outputs strictly sorted values.",
    },
  },
  {
    id: "code-graphs",
    title: "Graphs: Adjacency List, Visited & Topo Sort",
    domain: "coding",
    tier: 2,
    requires: ["code-trees-bst", "code-hashmap"],
    estimatedTime: "60 sec",
    deepTab: "grind169",
    whyItMatters: "Powers grids (`Number of Islands`, `Rotting Oranges`), prerequisites (`Course Schedule`), and shortest paths.",
    advanceOrganizer: "A Graph is a Tree that allows **cycles** — so always keep a `visited` set!",
    microLesson: [
      "Adjacency list `adj[u].append(v)` uses **O(V + E)** memory.",
      "Grids are implicit graphs with 4 moves: `(1,0), (-1,0), (0,1), (0,-1)`.",
      "Cycle / Dependency order (`Course Schedule`): Kahn's BFS using **`indegree == 0`** queue!",
    ],
    workedExample: "Mark `visited.add(nxt)` right when **pushing** into BFS queue (not popping)!",
    gateCheck: {
      question: "In BFS on a graph with cycles, when should you mark a neighbor node as `visited`?",
      options: [
        "Right before pushing it into the queue",
        "After the entire BFS finishes",
        "Only if it has zero outgoing edges",
        "Never — queues remove duplicates automatically",
      ],
      answerIndex: 0,
      explanation: "Marking on enqueue prevents the same node from entering the queue multiple times in cyclic graphs.",
    },
  },
  {
    id: "code-dp",
    title: "Dynamic Programming (State, Choice & Memo)",
    domain: "coding",
    tier: 2,
    requires: ["code-recursion", "code-hashmap"],
    estimatedTime: "60 sec",
    deepTab: "grind169",
    whyItMatters: "Turns exponential **O(2^n)** recursion (`Climbing Stairs`, `Coin Change`, `House Robber`, `Edit Distance`) into fast **O(n)** / **O(n·W)** tables!",
    advanceOrganizer: "DP = Recursion + Notebook: never solve the exact same subproblem twice!",
    microLesson: [
      "3-step formula: **(1) Define `dp[i]` meaning**, **(2) Transition choice**, **(3) Base case**.",
      "Top-Down = recursion + `@cache`. Bottom-Up = loop filling `dp[0..n]` array.",
      "If `dp[i]` only reads `dp[i-1]` & `dp[i-2]`, keep just 2 variables (**O(1)** space)!",
    ],
    workedExample: "Climbing Stairs: `dp[0]=1, dp[1]=1, dp[i] = dp[i-1] + dp[i-2]` -> `[1, 1, 2, 3, 5, 8]`!",
    gateCheck: {
      question: "What TWO properties signal a problem is solvable with Dynamic Programming?",
      options: [
        "Sorted array & distinct elements",
        "Overlapping subproblems & optimal substructure",
        "Fixed string length & ASCII only",
        "Only prime numbers allowed",
      ],
      answerIndex: 1,
      explanation: "If the optimal answer combines optimal sub-answers AND those subproblems repeat, DP caches them cleanly.",
    },
  },
  {
    id: "code-heap-pq",
    title: "Heaps / Priority Queues (Top-K & Merge K)",
    domain: "coding",
    tier: 2,
    requires: ["code-trees-bst", "code-complexity"],
    estimatedTime: "60 sec",
    deepTab: "grind169",
    whyItMatters: "Cracks `K Closest`, `Merge K Sorted Lists`, `Task Scheduler`, `Median from Data Stream`, and `Smallest Range`!",
    advanceOrganizer: "Min-Heap keeps the **smallest item on top** in O(1) peek, O(log k) push/pop.",
    microLesson: [
      "For **Top K largest**, keep a **MIN-heap of size K** (evict smallest when size > K!).",
      "Python's `heapq` is a MIN-heap — negate values (`-x`) for a Max-Heap!",
      "Cuts **O(n log n)** sorting down to **O(n log k)**.",
    ],
    workedExample: "Top 2 of `[3, 9, 1, 7]`: keep `[7, 9]` after evicting `1` and `3`!",
    gateCheck: {
      question: "To keep the Top K LARGEST numbers from a stream efficiently, which heap should you maintain?",
      options: ["Min-Heap of size K", "Max-Heap of size K", "Unsorted list of size K", "Stack of size K"],
      answerIndex: 0,
      explanation: "A Min-Heap puts the weakest member of the Top-K at the root so bigger arrivals evict it in O(log k)!",
    },
  },
  {
    id: "code-trie",
    title: "Trie (Prefix Tree for Word Search)",
    domain: "coding",
    tier: 2,
    requires: ["code-trees-bst", "code-hashmap"],
    estimatedTime: "50 sec",
    deepTab: "grind169",
    whyItMatters: "Answers autocomplete, prefix checks, and `Word Search II` in **O(L)** word length regardless of dictionary size!",
    advanceOrganizer: "Shared prefixes (`car`, `cat`, `card`) reuse the exact same branch `c → a`.",
    microLesson: [
      "Each node stores `children = {}` (char → node) and `isEnd = False`.",
      "Insert/Search/StartsWith each walk `L` chars → strictly **O(L)** time!",
      "`isEnd` separates prefix `'ca'` from complete word `'cat'`.",
    ],
    workedExample: "Insert `'cat'` & `'car'`: `root → c → a → {t*, r*}`.",
    gateCheck: {
      question: "Why does every Trie node store a boolean `isEnd` flag?",
      options: [
        "To sort children alphabetically",
        "To distinguish a complete inserted word from a mere prefix of a longer word",
        "To limit depth to 26",
        "To prevent cycles",
      ],
      answerIndex: 1,
      explanation: "If `'carpet'` is inserted, `'car'` exists as a path — `isEnd` tells `search('car')` whether `'car'` itself was added.",
    },
  },
  // ── TIER 2 APPLIED & ADVANCED ─────────────────────────────────────────────
  {
    id: "math-probability",
    title: "Conditional Probability, Bayes & Expectation",
    domain: "math",
    tier: 2,
    requires: ["math-counting", "math-fractions"],
    estimatedTime: "60 sec",
    deepTab: "advmathcs",
    whyItMatters: "Directly drives GATE DA, ML classification (`P(Disease|+Test)` traps), and Naive Bayes / Probabilistic reasoning.",
    advanceOrganizer: "Conditioning `'Given B happened'` shrinks your whole universe strictly down to circle `B` as the new 100% denominator!",
    microLesson: [
      "`P(A|B) = P(A ∩ B) / P(B)`. NEVER flip `P(A|B)` directly to `P(B|A)` without base rates (`Bayes Theorem`)!",
      "`Bayes`: `P(Cause | Evidence) = [P(Evidence | Cause) * P(Cause)] / P(Evidence)` (Prior × Likelihood / Evidence).",
      "Linearity of Expectation (`E[X + Y] = E[X] + E[Y]`) holds ALWAYS — even when `X` and `Y` are dependent!",
    ],
    workedExample: "Disease rarity = `1%`, Test sensitivity = `99%`, False positive = `5%`. Positive test doesn't mean 99% sick: True Pos `0.99%` vs False Pos `4.95%` -> actual `P(Sick|+) ≈ 16.7%`!",
    gateCheck: {
      question: "A fair die is rolled and you are TOLD the result is EVEN (`{2, 4, 6}`). What is `P(Result > 3 | Even)`?",
      options: ["1/6", "1/2", "2/3", "1/3"],
      answerIndex: 2,
      explanation: "Conditioning shrinks sample space to `{2, 4, 6}` (size 3). Inside that subset, `{4, 6}` exceed 3 -> `2/3`!",
    },
  },
  {
    id: "code-hashing-ds",
    title: "HashMaps, Trees, Graphs & Dynamic Programming Roots",
    domain: "coding",
    tier: 2,
    requires: ["code-complexity", "code-recursion"],
    estimatedTime: "60 sec",
    deepTab: "coding",
    whyItMatters: "Solves 70%+ of Tier-1 product OAs (Two Sum, LRU Cache, Level-Order BFS, Shortest Paths, DP state tables).",
    advanceOrganizer: "Pick the Data Structure by what question you ask most: Fast exact lookup -> `HashMap`; Ordered/Next min -> `Heap / BST`; Connected hops -> `BFS/DFS Graph`; Overlapping choices -> `DP`.",
    microLesson: [
      "HashMap trades `O(N)` space for average `O(1)` lookup/insert (`unordered_map` / Python `dict` / JS `Map`).",
      "`LRU Cache`: Pair HashMap (`O(1)` find) + Doubly Linked List (`O(1)` move/evict oldest) (`OrderedDict` / JS `Map`).",
      "`DP` = Recursive Choice + State (`idx, rem`) + `Memoization` or Bottom-Up table!",
    ],
    workedExample: "BFS uses FIFO `Queue` to guarantee shortest path on unweighted graphs; DFS uses Recursion/`Stack` for components & cycles!",
    gateCheck: {
      question: "Which structure pair enables an LRU Cache to support BOTH `get(key)` and `put(key, val)` in `O(1)` average time?",
      options: [
        "Binary Search Tree + Bubble Sort",
        "HashMap (fast O(1) lookup) + Doubly Linked List (O(1) recency move/eviction)",
        "Array + Linear Scan",
        "Priority Queue + Stack",
      ],
      answerIndex: 1,
      explanation: "HashMap jumps straight to any list node in `O(1)`, and Doubly Linked List unlinks/re-attaches to front in `O(1)`.",
    },
  },
  {
    id: "ai-ml-basics",
    title: "Features, Data Leakage & Bias-Variance Tradeoff",
    domain: "ai",
    tier: 2,
    requires: ["math-probability", "math-linalg", "math-calculus"],
    estimatedTime: "60 sec",
    deepTab: "aiml",
    whyItMatters: "Prevents #1 beginner ML bug (scaling BEFORE splitting train/test) and diagnoses Underfitting vs Overfitting cleanly.",
    advanceOrganizer: "Think of Overfitting like memorizing past mock answers word-for-word without understanding: `99%` train score, `52%` on unseen live exams!",
    microLesson: [
      "Zero Leakage Rule: ALWAYS `train_test_split` FIRST, call `scaler.fit_transform(X_train)`, and ONLY `scaler.transform(X_test)`!",
      "High Bias (`Underfitting`): model too simple -> bad on BOTH Train & Val. High Variance (`Overfitting`): huge gap (`Train 98%`, `Val 64%`).",
      "Imbalanced datasets (`99% negative`) lie via plain `Accuracy` -> measure `Precision`, `Recall`, `F1`, and `PR-AUC`!",
    ],
    workedExample: "Calling `StandardScaler().fit_transform(X_all)` BEFORE splitting leaks `X_test` mean & variance into training normalization!",
    gateCheck: {
      question: "Your ML model achieves 99.1% training accuracy yet collapses to 61.0% validation accuracy. Which issue dominates?",
      options: [
        "High Bias (Underfitting) — add polynomial features",
        "High Variance (Overfitting) — gather more data, add regularization / Dropout, or simplify capacity",
        "Learning rate is 0.0 identically",
        "Zero variance across all features",
      ],
      answerIndex: 1,
      explanation: "Near-perfect Train + poor unseen Val proves the model memorized training noise (`Overfitting / High Variance`).",
    },
  },
  {
    id: "ai-vectors-llm",
    title: "Embeddings, Transformers, Attention & Decoding",
    domain: "ai",
    tier: 2,
    requires: ["ai-ml-basics", "math-linalg"],
    estimatedTime: "60 sec",
    deepTab: "aiatlas",
    whyItMatters: "Demystifies HOW GPT/Gemini models understand context via `Q·K^T`, why `Temperature=0` is needed for agents, and why vector spaces break if models mismatch.",
    advanceOrganizer: "Self-Attention lets every word in a sentence look across all neighbors (`Who does 'it' refer to?`) via weighted Query-Key similarity!",
    microLesson: [
      "Embeddings place semantically related sentences near each other (`Cosine Similarity`), yet MUST use the SAME model at index & query time.",
      "Scaled Dot-Product Attention computes `softmax((Q * K^T) / sqrt(d_k)) * V`, connecting distant tokens in parallel.",
      "`Temperature -> 0` picks deterministic top JSON/code tokens; higher temperature flattens randomness and invites hallucinations.",
    ],
    workedExample: "Because `'The trophy did not fit the suitcase because IT was too big'`, Attention links `'IT'` heavily to `'trophy'` via learned Q-K patterns!",
    gateCheck: {
      question: "When calling an LLM to generate strict production SQL queries or JSON tool arguments, why should `temperature` stay near `0.0`?",
      options: [
        "To make responses maximally creative and poetic",
        "To keep next-token selection deterministic, repeatable, and syntactically faithful",
        "To force embeddings into 2 dimensions",
        "To bypass vector databases entirely",
      ],
      answerIndex: 1,
      explanation: "Deterministic `temperature = 0.0` picks highest-probability schema tokens reliably instead of sampling syntax errors.",
    },
  },
  {
    id: "ai-rag-agents",
    title: "RAG Grounding, Chunking & Agentic Tool Loops",
    domain: "ai",
    tier: 2,
    requires: ["ai-vectors-llm", "cs-cn-http"],
    estimatedTime: "60 sec",
    deepTab: "aiatlas",
    whyItMatters: "Directly tested in Capgemini Exceller Stage 2 (`AI Literacy`) AND Prodesk IT JD-3 (`11–26 LPA Agentic AI integrations`).",
    advanceOrganizer: "Base LLM = closed-book memory; **RAG** = open-book lookup from live PDFs; **Agentic AI** = LLM holding tools (Search/SQL/Code) inside a Think->Act->Inspect loop!",
    microLesson: [
      "RAG (`Retrieve -> Augment -> Generate`) updates knowledge in seconds when policies change daily, without retraining weights.",
      "Hybrid Search (`BM25 Keyword + Vector`) fixes exact SKU/error-code misses; `Fetch 20 -> Cross-Encoder Rerank Top 4` stops 'Lost in the Middle'.",
      "Agentic AI plans steps, invokes structured JSON tools/APIs, reads error outputs, and retries/terminates cleanly.",
    ],
    workedExample: "An HR policy assistant embeds updated 2026 PDFs nightly into `pgvector` so answers always cite the exact current page!",
    gateCheck: {
      question: "A company's pricing & warranty PDFs change every Friday. Why choose RAG over Fine-Tuning weights?",
      options: [
        "Fine-Tuning cannot change writing style",
        "RAG updates factual docs cheaply in minutes with verifiable source citations, whereas retraining is expensive and stale immediately",
        "RAG removes the need for any vector similarity or prompts",
        "Fine-Tuning runs faster in the browser",
      ],
      answerIndex: 1,
      explanation: "RAG excels at fast-changing facts & citations; Fine-Tuning/LoRA excels at consistent format, domain tone, or specialized style.",
    },
  },
];

export const PREREQ_NODE_MAP = Object.fromEntries(PREREQ_NODES.map((n) => [n.id, n]));

// Smart multi-rule resolver: works cleanly for explicit `.prereqs` OR any topic/question text across all 96 papers + quizzes
export function resolvePrerequisitesBySignals(signalsText = "", explicitIds = null) {
  if (Array.isArray(explicitIds) && explicitIds.length) {
    return explicitIds.filter((id) => Boolean(PREREQ_NODE_MAP[id]));
  }
  const s = String(signalsText || "").toLowerCase();
  const picked = [];
  const add = (id) => {
    if (PREREQ_NODE_MAP[id] && !picked.includes(id)) picked.push(id);
  };

  if (/memory|ebbinghaus|sm-2|psychology|chunking|ausubel|cognitive load|feynman|forgetting|working memory/.test(s)) {
    add("psy-working-memory");
    add("psy-active-recall");
  }
  if (/rag|vector|embedding|llm|transformer|attention|genai|agent|prompt|hallucination|lora|mcp/.test(s)) {
    add("ai-vectors-llm");
    if (/rag|agent|chunk|rerank|tool|mcp/.test(s)) add("ai-rag-agents");
  } else if (/\bml\b|machine learning|gradient|loss|overfit|leakage|sklearn|pytorch|neural|regression|classification|kmeans|pca|svm/.test(s)) {
    add("ai-ml-basics");
    add("math-probability");
  }
  if (/bayes|probabilit|random variable|expectation|normal distribution|conditional/.test(s)) {
    add("math-probability");
    add("math-counting");
  }
  if (/permut|combinat|pnc|handshake|arrange|nCr|nPr/.test(s)) {
    add("math-counting");
  }
  if (/eigen|matrix|matrices|vector|rank|determinant|linear algebra/.test(s)) {
    add("math-linalg");
  }
  if (/calcul|deriv|integral|limit|maxima|minima|chain rule|gradient/.test(s)) {
    add("math-calculus");
  }
  if (/percent|profit|loss|discount|compound|simple interest|si\/ci|fraction|ratio|average|alligation/.test(s)) {
    add("math-fractions");
    add("math-ratios");
  }
  if (/time & work|time and work|pipe|cistern|train|boat|speed|distance|lcm|hcf|remainder|unit digit|number system/.test(s)) {
    add("math-fractions");
    add("math-rate-time");
  }
  if (/syllog|venn|set theory|discrete|relation|graph planar|euler/.test(s)) {
    add("logic-sets-venn");
  }
  if (/blood relation|seating|direction|coding-decoding|series|puzzle|reasoning/.test(s)) {
    add("logic-deduction");
  }
  if (/tense|since|for|perfect|conditional|passive|reported|will have/.test(s)) {
    add("eng-tenses");
    add("eng-pos");
  }
  if (/agreement|neither|nor|either|along with|one of the|error spotting|parallel|preposition/.test(s)) {
    add("eng-agreement");
    add("eng-pos");
  }
  if (/vocab|synonym|antonym|root|cloze|word|para-jumble|reading comprehension|idiom|verbal|english|affect|effect|credible/.test(s)) {
    add("eng-vocab-roots");
    add("eng-pos");
  }
  if (/dynamic program|\bdp\b|coin change|climb|robber|knapsack|lis\b|lcs\b|edit distance|word break|partition equal|memoiz/.test(s)) {
    add("code-dp");
  }
  if (/\btrie\b|prefix tree|autocomplete|word search ii/.test(s)) {
    add("code-trie");
  }
  if (/\bheap\b|priority queue|top k|k closest|kth largest|merge k|median from|smallest range/.test(s)) {
    add("code-heap-pq");
  }
  if (/\bgraph\b|island|rotting orange|course schedule|topological|clone graph|dijkstra|shortest path|flood fill|word ladder/.test(s)) {
    add("code-graphs");
  }
  if (/\bbst\b|binary tree|binary search tree|inorder|preorder|postorder|lowest common ancestor|\blca\b|invert.*tree|max.*depth|diameter/.test(s)) {
    add("code-trees-bst");
  }
  if (/binary search|rotated sorted|first bad version|time based key/.test(s)) {
    add("code-binary-search");
  }
  if (/linked list|cycle|reverse.*list|merge two sorted|lru cache/.test(s)) {
    add("code-linked-list");
  }
  if (/stack|queue|parenthes|valid paren|monotonic|rpn|min stack|daily temp|histogram|trapping rain/.test(s)) {
    add("code-stack-queue");
  }
  if (/hash|two sum|anagram|ransom|contains duplicate|subarray sum|longest consecutive/.test(s)) {
    add("code-hashmap");
  }
  if (/\bbit\b|bitwise|xor|single number|counting bits|reverse bits|number of 1 bits|add binary/.test(s)) {
    add("code-bits");
  }
  if (/sliding window|two pointer|palindrome|container with most water|3sum|sort colors|interval/.test(s)) {
    add("code-arrays-pointers");
  }
  if (/recurs|backtrack|fibonacci|recurrence|master theorem|merge sort|quick sort|subset|permutation|combination/.test(s)) {
    add("code-recursion");
  }
  if (/big-o|complexity|tle|pseudo|loop|array|string|python|java|c\+\+|react|django|flask|javascript|event loop|debug/.test(s)) {
    if (!picked.length) add("code-arrays-pointers");
    add("code-complexity");
  }
  if (/\bos\b|operating|thread|process|deadlock|paging|page fault|fifo|lru|scheduling|tlb|semaphore|belady/.test(s)) {
    add("cs-os-mem");
  }
  if (/dbms|sql|normal form|bcnf|b\+|candidate key|acid|transaction|join|select|having|postgres|mongodb|redis|orm/.test(s)) {
    add("cs-dbms-sql");
  }
  if (/network|\bcn\b|tcp|udp|http|grpc|websocket|subnet|ip|osi|dns|stop-and-wait|arq|routing/.test(s)) {
    add("cs-cn-http");
  }
  if (/coa|cache|pipeline|2's complement|digital|toc|compiler|sdd|automata|dcfl|cfl|context-free/.test(s)) {
    add("cs-coa-toc");
  }

  if (!picked.length) {
    add("psy-advance-org");
    add("code-state-loop");
  }
  return picked.slice(0, 3);
}

export function resolveTopicPrerequisites(topicObj = {}, fallbackDomain = "") {
  const signal = [
    fallbackDomain,
    topicObj.domain,
    topicObj.category,
    topicObj.badge,
    topicObj.topic,
    topicObj.title,
    topicObj.tagline,
    ...(topicObj.shortNotes || []).slice(0, 2),
  ].join(" ");
  return resolvePrerequisitesBySignals(signal, topicObj.prereqs);
}

export function resolveQuestionPrerequisites(q = {}, contextHint = "") {
  const signal = [
    contextHint,
    q.section,
    q.topic,
    q.category,
    q.tag,
    q.paperTag,
    q.question,
  ].join(" ");
  return resolvePrerequisitesBySignals(signal, q.prereqs).slice(0, 2);
}

// Recursive ancestor resolver: returns full ordered chain [Tier 0 Bedrock -> Tier 1 Foundation -> Tier 2 -> Target]
export function getRecursivePrereqChain(nodeIds = []) {
  const seeds = (Array.isArray(nodeIds) ? nodeIds : [nodeIds]).filter((id) => Boolean(PREREQ_NODE_MAP[id]));
  const visited = new Set();
  const visiting = new Set();
  const ordered = [];

  function dfs(id) {
    if (visited.has(id) || visiting.has(id)) return;
    const node = PREREQ_NODE_MAP[id];
    if (!node) return;
    visiting.add(id);
    for (const parentId of node.requires || []) {
      dfs(parentId);
    }
    visiting.delete(id);
    visited.add(id);
    ordered.push(node);
  }

  for (const sid of seeds) dfs(sid);
  return ordered;
}

export function getUnlockedChildren(nodeId) {
  return PREREQ_NODES.filter((n) => (n.requires || []).includes(nodeId));
}

export function resolveGrind169Prerequisites(item = {}) {
  const topic = String(item.topic || "").toLowerCase();
  const routines = (item.routines || []).map((r) => String(r).toLowerCase());
  const picked = [];
  const add = (id) => {
    if (PREREQ_NODE_MAP[id] && !picked.includes(id)) picked.push(id);
  };

  const topicMap = {
    "array": "code-arrays-pointers",
    "string": "code-arrays-pointers",
    "matrix": "code-arrays-pointers",
    "hash-table": "code-hashmap",
    "linked-list": "code-linked-list",
    "stack": "code-stack-queue",
    "queue": "code-stack-queue",
    "binary-search": "code-binary-search",
    "binary-tree": "code-trees-bst",
    "binary-search-tree": "code-trees-bst",
    "graph": "code-graphs",
    "dynamic-programming": "code-dp",
    "heap": "code-heap-pq",
    "trie": "code-trie",
    "recursion": "code-recursion",
    "binary": "code-bits",
    "math": "math-algebra-lines",
  };
  if (topicMap[topic]) add(topicMap[topic]);
  for (const rt of routines) {
    if (rt.includes("hash")) add("code-hashmap");
    if (rt.includes("sliding") || rt.includes("two-pointer")) add("code-arrays-pointers");
    if (rt.includes("binary-search")) add("code-binary-search");
    if (rt.includes("dynamic") || rt.includes("memo")) add("code-dp");
    if (rt.includes("dfs") || rt.includes("bfs") || rt.includes("topo")) add("code-graphs");
    if (rt.includes("heap")) add("code-heap-pq");
    if (rt.includes("bit")) add("code-bits");
    if (rt.includes("stack") || rt.includes("queue")) add("code-stack-queue");
  }
  if (!picked.length) add("code-arrays-pointers");
  return picked.slice(0, 2);
}
