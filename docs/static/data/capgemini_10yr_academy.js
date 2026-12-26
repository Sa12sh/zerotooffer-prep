// 10-Year Capgemini Hiring Prep (2017–2026): Pattern Timeline, Zero-to-Hero Concepts,
// Past 10 Years Solved PYQs (Pseudocode, CS/Cloud/DBMS/Security, English, AI Literacy) & Runnable Coding PYQs.

export const CAPGEMINI_10YR_TIMELINE = [
  {
    era: "2017–2019",
    patternName: "CoCubes / Core CS & C Pseudocode Era",
    weightageFocus: "Quant Aptitude + Logical + Verbal + C Output/Bitwise Pseudocode + Basic SQL/DS",
    takeaway: "Heavy focus on bitwise `& | ^ << >>`, pointer/loop dry runs, recursion tracing, and foundational CS MCQs."
  },
  {
    era: "2020–2022",
    patternName: "Online Eliminatory Pseudocode + Game-Based Aptitude Era",
    weightageFocus: "Pseudocode Elimination (30 Qs) + English Comm + 4 Cognitive Games + Behavioural",
    takeaway: "Pseudocode became the #1 mass elimination gate alongside Switch, Digit, Grid Memory & Motion Challenge games."
  },
  {
    era: "2023–2026",
    patternName: "Capgemini Exceller 5-Stage + AI & Coding Era",
    weightageFocus: "English Comm (~30m) + AI Literacy & Tech MCQs + Debugging + AI-Assisted/Classical Coding + Cognitive Games",
    takeaway: "Cloud (IaaS/PaaS/SaaS), Network Security, OOPs, DBMS, GenAI/RAG/Prompting & 2 String/Array coding problems decide selection."
  }
];

export const CAPGEMINI_CONCEPTS_FROM_ZERO = [
  {
    id: "cg-c1",
    topic: "1. Pseudocode & Bitwise Operators in 3 Minutes (&, |, ^, <<, >>)",
    badge: "Capgemini #1 Elimination Gate",
    detailedConcept: [
      "Capgemini Pseudocode tries to scare beginners with symbols like `^`, `&`, `|`, `<<`, `>>`. You do NOT need to fear them — convert any small number (0–15) into 4 binary bits using weights `[8, 4, 2, 1]` on your fingers!",
      "Three golden bitwise rules: (1) `&` (AND): 1 ONLY if BOTH bits are 1. (2) `|` (OR): 1 if EITHER bit is 1. (3) `^` (XOR — 'Strictly Different'): 1 ONLY when bits are DIFFERENT! Huge shortcut: `x ^ x = 0` and `x ^ 0 = x`.",
      "Two golden shift rules: Left shift `x << k` multiplies `x` by `2^k` (e.g. `3 << 2 = 3 * 4 = 12`). Right shift `x >> k` integer-divides `x` by `2^k` (e.g. `2 >> 4 = floor(2/16) = 0`). Arithmetic `/` between Integers ALWAYS drops the decimal (`7 / 2 = 3`, NOT `3.5`)."
    ],
    workedExample: "Evaluate `p = 4 (100), q = 2 (010), r = 1 (001)`: `s = (p & q) | (r + 1)` -> `(4 & 2)` gives `000` (0), `(r + 1)` gives `2 (010)`, so `0 | 2 = 2`!",
    shortNotes: [
      "8-4-2-1 Binary Finger Weights: `5 = 0101`, `6 = 0110`, `7 = 0111`, `10 = 1010`",
      "XOR (`^`) = same bits give 0, different bits give 1 (`a ^ a = 0`, even count of XOR cancels!)",
      "Left Shift `x << k = x * 2^k` | Right Shift `x >> k = floor(x / 2^k)`",
      "Integer division ALWAYS truncates decimals (`15 / 4 = 3`) & `MOD` gives remainder (`15 MOD 4 = 3`)"
    ],
    trap: "Trap: Watch `||` vs `|`: in `if (a == 0 || ++b > 5)`, short-circuit OR SKIPS `++b` whenever left side is True, leaving `b` unchanged!"
  },
  {
    id: "cg-c2",
    topic: "2. Loop Dry-Run Tables, do-while & Recursion Unwinding",
    badge: "Pseudocode Accuracy",
    detailedConcept: [
      "Never run loops inside your head when nervous — draw a 3-line Trace Table on rough paper (`i | cond | print`). Checking boundary `<` vs `<=` and `do-while` vs `while` stops 95% of off-by-one bugs (`do-while` ALWAYS runs the body at least once BEFORE testing condition!).",
      "In Recursion, a function pauses at its recursive call and puts that call on the Stack. Any line written AFTER the recursive call (`print y` after `solve(x + 2, y)`) does NOT vanish — it runs on the way BACK UP (unwinding phase)!",
      "Watch the keyword `static` (or global variable) inside a recursive function: unlike normal local variables that reset per call, a `static` variable has ONLY ONE shared copy in memory across every recursive call!"
    ],
    workedExample: "`solve(3, 5)` does `if(x < 5) solve(x+2, y); print y;`: Call 1 pauses at `solve(5,5)` -> Call 2 prints `5` and returns -> Call 1 resumes and prints `5` -> Output: `5 5`!",
    shortNotes: [
      "`for i = 1 to 5` (inclusive = 5 runs) vs `for i = 0; i < 5; i++` (5 runs: 0..4)",
      "`do { ... } while(cond)` executes body AT LEAST ONCE even if `cond` is initially False",
      "Code BEFORE recursive call prints top-down; code AFTER recursive call prints bottom-up!",
      "`static` local variable is initialized ONLY ONCE and keeps updated value across all calls"
    ],
    trap: "Trap: `continue` skips remaining lines of the CURRENT iteration and jumps to loop update, whereas `break` exits the innermost loop completely!"
  },
  {
    id: "cg-c3",
    topic: "3. Beating All 5 Capgemini Cognitive Games in Under 6 Minutes",
    badge: "Stage 5 • Adaptive Games",
    detailedConcept: [
      "Capgemini Game-Based Aptitude does NOT test textbook math — it tests accuracy + adaptive composure under short timers (often 6–12 mins per game). Random clicking drops your difficulty tier and destroys your score, whereas steady calm solving boosts you into higher-scoring levels!",
      "For Switch Challenge, ignore 3 shapes at first — track JUST the first symbol from Input -> Output to kill 2 or 3 wrong codes immediately, then check symbol #2! For Digit Challenge (`? * ? +/- ? = Target`), pick the two multiplying numbers FIRST to land near the target, then adjust with the last digit (strict BODMAS applies!).",
      "For Grid Memory, NEVER memorize coordinates as text ('row 2 col 4') because the symmetry interruption wipes text memory. Instead, mentally draw a polygon, triangle, or letter (`L`, `T`, `Z`) connecting the glowing dots! For Motion Challenge, trace backwards 2 steps from the target hole before moving."
    ],
    workedExample: "Digit Challenge `? * ? + ? = 29` with unused `[1..9]`: Estimate near 29 -> pick `6 * 4 = 24`, leftover `+ 5 = 29` (`6, 4, 5` -> done in 3 seconds!).",
    shortNotes: [
      "Switch Challenge: Track 1st symbol from Input to Output -> eliminates 75% of options fast",
      "Digit Challenge: Always obey BODMAS (`*` before `+ / -`), pick factors near target first!",
      "Grid Challenge: Connect glowing dots into shapes (`L`, triangle, square) to survive distraction tasks",
      "Motion Challenge: Trace 2 moves BACKWARDS from destination hole to avoid trapping the ball"
    ],
    trap: "Trap: Guessing fast on wrong moves drops your adaptive tier — steady 85%+ accuracy outperforms frantic guessing every single time!"
  },
  {
    id: "cg-c4",
    topic: "4. Core DSA, OOPs & Complexity (Top Capgemini CS PYQs)",
    badge: "Stage 2B • Core CS",
    detailedConcept: [
      "Capgemini Technical MCQs test fundamentals cleanly: know WHICH data structure solves which problem and its worst-case vs average Big-O. Stack = LIFO (recursion call stack, DFS, balanced parentheses, undo). Queue = FIFO (BFS level-order traversal, CPU scheduling ready queue).",
      "In Trees: Inorder traversal (`Left -> Root -> Right`) of a Binary Search Tree ALWAYS yields elements in sorted ascending order. Preorder copies a tree; Postorder safely deletes/frees nodes children-first. A Min/Max Heap gives `O(1)` peek and `O(log n)` insert/extract.",
      "In OOPs, compile-time polymorphism = Method Overloading (same name, different params) resolved by compiler. Runtime polymorphism = Method Overriding (`virtual` in C++ / interface dispatch in Java) resolved dynamically by the actual object type at runtime."
    ],
    workedExample: "How many comparisons worst-case for Binary Search in a sorted array of 1024 elements? `ceil(log2(1024)) + 1 = 10 + 1 = 11` checks maximum (vs 1024 linear)!.",
    shortNotes: [
      "Sorting speeds: Merge Sort `O(n log n)` worst-case & STABLE; QuickSort avg `O(n log n)`, worst `O(n^2)` (sorted array)",
      "Queue using 2 Stacks: push `O(1)`, amortized pop `O(1)` (move stack1 -> stack2 only when stack2 empty)",
      "Abstract Class (can have state + constructors, single extend) vs Interface (contract, multiple implement)",
      "C++ Virtual Destructor in Base class prevents memory leaks when deleting Derived via Base pointer"
    ],
    trap: "Trap: Changing ONLY return type (`int foo()` vs `double foo()`) is a COMPILE ERROR, NOT method overloading!"
  },
  {
    id: "cg-c5",
    topic: "5. Cloud (IaaS / PaaS / SaaS), Docker, Git & HTTP Status Codes",
    badge: "Exceller 2023–2026 Staple",
    detailedConcept: [
      "Never confuse Cloud Service Models — use Pizza-as-a-Service: Traditional On-Prem = cook everything at home; IaaS (AWS EC2, Azure VM) = rent raw servers/OS kitchen infrastructure, YOU manage runtime + app; PaaS (Heroku, App Engine, Elastic Beanstalk) = just upload your code, provider handles OS + scaling; SaaS (Gmail, Salesforce, Docs) = ready software in browser.",
      "Scalability = adding capacity for expected growth (Vertical = bigger single machine RAM/CPU; Horizontal = adding more machines behind a Load Balancer). Elasticity = automatically scaling UP AND DOWN in real time as traffic spikes and drops!",
      "Docker Containers package your app + exact library versions and SHARE the host OS kernel (tiny MBs, boots in milliseconds) — unlike Virtual Machines (Hypervisor) which bundle a full guest OS kernel (GBs, slow boot)."
    ],
    workedExample: "API receives valid JSON syntax `{email: 'bad'}`, fails authentication vs missing permission: `401 Unauthorized` means missing/invalid login token; `403 Forbidden` means logged in, NOT allowed!",
    shortNotes: [
      "IaaS (rent VM/infra: EC2) < PaaS (deploy code only: Heroku) < SaaS (use ready app: Gmail)",
      "HTTP Status Codes: `200` OK, `201` Created, `400` Bad Input, `401` Unauthenticated, `403` No Permission, `404` Not Found, `500` Server Bug",
      "REST `GET` (idempotent read), `PUT` (idempotent full replace), `POST` (create/non-idempotent), `DELETE` (remove)",
      "Docker = lightweight shared-kernel process isolation vs VM = full separate Guest OS via Hypervisor"
    ],
    trap: "Trap: `401 Unauthorized` actually means 'Unauthenticated' (who are you? log in first), while `403 Forbidden` means 'I know who you are, and access is denied'!"
  },
  {
    id: "cg-c6",
    topic: "6. DBMS, SQL Commands & Network Security Essentials",
    badge: "DBMS + Security PYQs",
    detailedConcept: [
      "Know SQL command families cold: DDL (`CREATE, ALTER, DROP, TRUNCATE`) auto-commits and alters schema/allocations; DML (`SELECT, INSERT, UPDATE, DELETE`) manipulates rows inside transactions and CAN be rolled back (`ROLLBACK`). `TRUNCATE` clears all rows fast with no `WHERE`; `DELETE` logs row-by-row and supports `WHERE`.",
      "Logical SQL execution order runs BEFORE `SELECT`: `FROM/JOIN` -> `WHERE` (filters raw rows) -> `GROUP BY` -> `HAVING` (filters grouped buckets/aggregates!) -> `SELECT` -> `ORDER BY` -> `LIMIT`. Always test `NULL` using `IS NULL`, never `= NULL`!",
      "Network Security Core: CIA Triad = Confidentiality (Encryption keeps secrets private: AES/TLS), Integrity (SHA-256 Hashing/HMAC catches tampering), Availability (Redundancy/DDoS protection keeps service up). TLS/HTTPS uses Asymmetric RSA/ECDH ONCE for handshake key exchange, then fast Symmetric AES for all payload data!"
    ],
    workedExample: "Want departments having avg salary > 60,000: Write `SELECT dept_id, AVG(salary) FROM employees GROUP BY dept_id HAVING AVG(salary) > 60000;` (`WHERE AVG(...)` crashes!).",
    shortNotes: [
      "ACID: Atomicity (all/none via Undo), Consistency, Isolation (locks/MVCC), Durability (saved after crash via WAL)",
      "3NF (no transitive FD on non-prime attributes) vs BCNF (every determinant LHS MUST be a Superkey)",
      "SQL Injection (`' OR 1=1 --`) prevention = ALWAYS use Parameterized Queries / Prepared Statements!",
      "Symmetric Encryption (AES — same key, fast data) vs Asymmetric (RSA — public/private key pair, handshake/signatures)"
    ],
    trap: "Trap: `COUNT(*)` counts every row INCLUDING NULLs, whereas `COUNT(column)` IGNORES NULL values in that column!"
  },
  {
    id: "cg-c7",
    topic: "7. Capgemini AI Literacy + Stage 4 AI-Assisted Prompt Mastery",
    badge: "Stages 2A & 4 Edge",
    detailedConcept: [
      "Stage 2A (20 AI Literacy MCQs) checks whether you actually understand modern AI concepts without hype: LLMs predict the next token given context window; Temperature controls randomness (`0` = deterministic/factual, high = creative); Hallucination = confident fabricated output when model guesses beyond grounded context.",
      "Know when to pick Prompting vs RAG vs Fine-Tuning: Prompting changes instructions/examples cheaply; RAG (Retrieval-Augmented Generation) injects fresh/private company docs into context at query time to cite facts & cut hallucinations; Fine-Tuning/LoRA adapts style or domain patterns in weights.",
      "Stage 4 (AI-Assisted Coding) fails students who write lazy prompts (`'solve this problem'`), paste sample test numbers as hard constraints (`'n = 4'`), or blindly submit buggy AI output without tracing boundary cases (`empty list`, `single item`, `zeros/negatives`)."
    ],
    workedExample: "Winning Stage 4 Prompt Template: `'Write Python 3 reading N <= 10^5 integers; return frequency map in O(N) time, O(N) space; handle N=0 cleanly without crash; verify edge case when all elements match.'`",
    shortNotes: [
      "LLM Temperature `0.0–0.2` for code/math/RAG facts vs `0.7+` for brainstorming",
      "RAG = Vector Search (private/live docs) -> Context Augmentation -> Grounded Generation (no retraining!)",
      "Responsible AI risks: Training data bias, PII leakage, prompt injection & over-reliance without human review",
      "Stage 4 4-Part Prompt Checklist: (1) I/O format, (2) Size/O(N) constraints, (3) Edge cases, (4) Algorithm plan"
    ],
    trap: "Trap: In Capgemini Stage 4, pasting sample input numbers as limits (e.g. 'assume array length is 5') fails hidden test cases and triggers rubric penalties!"
  },
  {
    id: "cg-c8",
    topic: "8. Top Capgemini Coding PYQ Templates (Strings, Arrays & Matrices)",
    badge: "Coding Round Blueprint",
    detailedConcept: [
      "Capgemini coding rounds rarely ask exotic dynamic programming — 80% of drives repeat clean String parsing, Frequency Counting, Linear Array Scans, and 2D Matrix boundary loops!",
      "Always follow the 3-Step Fresher Coding Pattern: (1) Parse input cleanly (`input().split()`), (2) Run `O(N)` pass with a small helper variable/array/dict, (3) Handle edge cases (`empty string`, `single char count = 1`, `no matching element -> -1`).",
      "Master these 4 classic Capgemini PYQs cold (`Move # to Front`, `Run-Length Compression aaabbcccc -> a3b2c4`, `Dealership Tyres 4*cars + 2*bikes`, `First Non-Repeating Char`). Once these 4 patterns click, variations feel easy!"
    ],
    workedExample: "Compress `'aaabbcccc'`: track `count = 1`; whenever `s[i] == s[i-1]` increment `count`, else append `s[i-1] + str(count)` and reset `count = 1`. Don't forget final group `s[-1] + str(count)` after the loop!",
    shortNotes: [
      "Move char `X` to front in `O(N)`: build two buckets (`matching` + `others`) -> concatenate (`hashes + others`)",
      "Run-Length Compress: iterate `i = 1..n-1` comparing `s[i] == s[i-1]`, AND append final run AFTER loop ends!",
      "Spiral Matrix: maintain 4 shrinking bounds `top <= bottom` & `left <= right`; re-check `if top <= bottom` before bottom row",
      "Frequency problems (`first unique`, `anagram`, `count chars`): build `freq = {}` in Pass 1 (`O(N)`), answer in Pass 2 (`O(N)`)"
    ],
    trap: "Trap in Run-Length Compression & Subarray loops: forgetting to flush the LAST group after the loop finishes drops the trailing character count!"
  }
];

export const CAPGEMINI_10YR_PYQS = [
  // ---------- 2017–2019 Era ----------
  {
    id: "cgp-17-1",
    era: "2017–2019",
    yearTag: "Capgemini 2017–2018 PYQ",
    category: "Pseudocode",
    question: "What will be printed?\nInteger x = 0, y = 5, z = 10\nif (x == 0 || ++y > 5)\n    z = y\nPrint y, z",
    options: ["6, 6", "5, 5", "5, 10", "6, 5"],
    answerIndex: 1,
    shortNote: "Logical OR (`||`) short-circuits! Since left side `x == 0` is already True, right side `++y > 5` is NEVER executed.",
    stepByStep: [
      "Step 1: Evaluate left side of `||`: `x == 0` is `0 == 0` -> TRUE.",
      "Step 2: Short-circuit rule: when LHS of `||` is True, RHS (`++y > 5`) is completely skipped!",
      "Step 3: Inside `if`, `z = y` sets `z = 5` while `y` remained `5` => Prints `5, 5`."
    ]
  },
  {
    id: "cgp-18-1",
    era: "2017–2019",
    yearTag: "Capgemini 2018 PYQ",
    category: "Pseudocode",
    question: "Find output (bitwise operators `&` and `|`):\nInteger p = 4, q = 2, r = 1, s\ns = (p & q) | (r + 1)\nPrint s",
    options: ["0", "2", "3", "5"],
    answerIndex: 1,
    shortNote: "4 = `100`, 2 = `010`: `4 & 2 = 0`. `(r + 1) = 2 (010)`. `0 | 2 = 2`.",
    stepByStep: [
      "Step 1: Convert `p = 4` (`100`) and `q = 2` (`010`). Bitwise AND `100 & 010 = 000` (0).",
      "Step 2: `r + 1 = 1 + 1 = 2` (`010`).",
      "Step 3: Bitwise OR `000 | 010 = 010` => `2`."
    ]
  },
  {
    id: "cgp-19-1",
    era: "2017–2019",
    yearTag: "Capgemini 2019 PYQ",
    category: "Pseudocode",
    question: "Predict output (integer division & right shift):\nInteger a, b = 2, c = 8\na = c / b\nc = b >> a\nPrint c",
    options: ["3", "1", "0", "4"],
    answerIndex: 2,
    shortNote: "Right shift `x >> a` integer-divides `x` by `2^a`: `2 >> 4 = floor(2 / 16) = 0`.",
    stepByStep: [
      "Step 1: `a = c / b = 8 / 2 = 4`.",
      "Step 2: `c = 2 >> 4`: binary `0010` shifted right 4 places clears every bit -> `0`."
    ]
  },
  {
    id: "cgp-19-2",
    era: "2017–2019",
    yearTag: "Capgemini 2019 PYQ",
    category: "Core CS & Cloud",
    question: "Which tree traversal of a Binary Search Tree (BST) ALWAYS produces elements in sorted ascending order?",
    options: ["Preorder", "Inorder", "Postorder", "Level-order (BFS)"],
    answerIndex: 1,
    shortNote: "Inorder = Left -> Root -> Right, matching `left < root < right` BST invariant -> sorted output.",
    stepByStep: [
      "In a BST, all keys in Left subtree < Root < all keys in Right subtree.",
      "Visiting Left completely, then Root, then Right guarantees strictly sorted ascending order."
    ]
  },
  {
    id: "cgp-19-3",
    era: "2017–2019",
    yearTag: "Capgemini 2019 PYQ",
    category: "Core CS & Cloud",
    question: "How many comparisons does Binary Search need AT MOST to search a sorted array of 1024 distinct elements?",
    options: ["1024", "512", "11", "20"],
    answerIndex: 2,
    shortNote: "Worst-case Binary Search checks <= `floor(log2 N) + 1`: `log2(1024) + 1 = 10 + 1 = 11`.",
    stepByStep: [
      "Each comparison cuts search interval in half: 1024 -> 512 -> 256 -> ... -> 1.",
      "Since `2^10 = 1024`, after 10 halvings 1 element remains, needing at most 11 checks."
    ]
  },

  // ---------- 2020–2022 Era ----------
  {
    id: "cgp-20-1",
    era: "2020–2022",
    yearTag: "Capgemini 2020 PYQ",
    category: "Pseudocode",
    question: "What is printed?\nInteger value = 1, n = 45\nwhile (value <= n)\n    value = value << 1\nend while\nPrint value",
    options: ["32", "45", "64", "90"],
    answerIndex: 2,
    shortNote: "`value << 1` doubles `value` every step (`1 -> 2 -> 4 -> 8 -> 16 -> 32 -> 64`) until `value > 45`.",
    stepByStep: [
      "Powers of 2: 1<=45->2, 2<=45->4, 4<=45->8, 8<=45->16, 16<=45->32, 32<=45->64.",
      "Now `64 <= 45` is False -> exits loop and prints `64`."
    ]
  },
  {
    id: "cgp-20-2",
    era: "2020–2022",
    yearTag: "Capgemini 2020 PYQ",
    category: "Pseudocode",
    question: "Trace the function:\nInteger solve(Integer p, Integer q)\n    Integer val\n    while (q != 0)\n        val = p MOD q\n        p = q\n        q = val\n    return p\nOutput of solve(15, 4):",
    options: ["3", "4", "1", "0"],
    answerIndex: 2,
    shortNote: "Classic Euclidean GCD algorithm! `gcd(15, 4) = gcd(4, 3) = gcd(3, 1) = gcd(1, 0) = 1`.",
    stepByStep: [
      "Iter 1: `val = 15 % 4 = 3` -> `p = 4, q = 3`.",
      "Iter 2: `val = 4 % 3 = 1` -> `p = 3, q = 1`.",
      "Iter 3: `val = 3 % 1 = 0` -> `p = 1, q = 0` -> terminates & returns `1`."
    ]
  },
  {
    id: "cgp-21-1",
    era: "2020–2022",
    yearTag: "Capgemini 2021 PYQ",
    category: "Pseudocode",
    question: "What does `solve(3, 5)` print?\nInteger solve(Integer x, Integer y)\n    if (x < 5)\n        solve(x + 2, y)\n    end if\n    print y\nEnd function",
    options: ["5", "5 5", "3 5", "Infinite loop"],
    answerIndex: 1,
    shortNote: "Every stack frame executes statements AFTER the `if` on return! Two frames execute `print y`.",
    stepByStep: [
      "Call 1 (`x=3, y=5`): `3 < 5` is True -> pauses before `print y`, invokes Call 2 (`x=5, y=5`).",
      "Call 2 (`x=5, y=5`): `5 < 5` is False -> prints `5` and returns to Call 1.",
      "Call 1 resumes after `end if` -> prints `5` => Output: `5 5`."
    ]
  },
  {
    id: "cgp-21-2",
    era: "2020–2022",
    yearTag: "Capgemini 2021 PYQ",
    category: "Pseudocode",
    question: "What is printed after bitwise XOR swap?\nInteger a = 5, b = 3\na = a ^ b\nb = a ^ b\na = a ^ b\nPrint a, b",
    options: ["5, 3", "3, 5", "6, 5", "0, 0"],
    answerIndex: 1,
    shortNote: "XOR triple-step swaps `a` and `b` in-place without a temporary variable!",
    stepByStep: [
      "`a = 5^3 = 101^011 = 110 (6)`.",
      "`b = 6^3 = 110^011 = 101 (5)`.",
      "`a = 6^5 = 110^101 = 011 (3)` -> prints `3, 5`."
    ]
  },
  {
    id: "cgp-22-1",
    era: "2020–2022",
    yearTag: "Capgemini 2022 PYQ",
    category: "Pseudocode",
    question: "In C, `static int d = 1;` persists across recursive calls:\nvoid count(int n) {\n  static int d = 1;\n  printf(\"%d %d \", n, d);\n  d++;\n  if (n > 1) count(n - 1);\n  printf(\"%d \", d);\n}\nOutput for `count(3)`:",
    options: [
      "3 1 2 2 1 3 4 4 4",
      "3 1 2 1 1 1 2 2 2",
      "3 1 2 2 1 3 2 3 4",
      "3 1 2 2 1 3 3 2 1"
    ],
    answerIndex: 0,
    shortNote: "`static int d` has ONE shared memory cell! When recursion unwinds, `d` already equals `4` for every returning frame!",
    stepByStep: [
      "count(3): prints `3 1`, `d=2`, calls count(2).",
      "count(2): prints `2 2`, `d=3`, calls count(1).",
      "count(1): prints `1 3`, `d=4`, base case reached -> prints `d` = `4`.",
      "Unwinding count(2) & count(3) each print current shared `d` = `4` -> `3 1 2 2 1 3 4 4 4`."
    ]
  },
  {
    id: "cgp-22-2",
    era: "2020–2022",
    yearTag: "Capgemini 2022 PYQ",
    category: "Pseudocode",
    question: "What will be printed?\nInteger p = 1, q = 2, r = 0\nr = (p ^ q) + (p & q)\nPrint r",
    options: ["0", "2", "3", "4"],
    answerIndex: 2,
    shortNote: "`1 (01) ^ 2 (10) = 3`, `1 & 2 = 0`, sum = `3`. (Identity: `a + b = (a^b) + 2*(a&b)`).",
    stepByStep: [
      "`p ^ q = 01 ^ 10 = 11 (3)`.",
      "`p & q = 01 & 10 = 00 (0)` -> `3 + 0 = 3`."
    ]
  },
  {
    id: "cgp-22-3",
    era: "2020–2022",
    yearTag: "Capgemini 2022 PYQ",
    category: "DBMS & Security",
    question: "Which difference between SQL `DELETE` and `TRUNCATE` is TRUE?",
    options: [
      "TRUNCATE allows a `WHERE` filter; DELETE does not",
      "DELETE is DML (row-by-row logged, supports WHERE & rollback); TRUNCATE is DDL (deallocates all pages)",
      "TRUNCATE fires `ON DELETE` row triggers for every tuple",
      "DELETE permanently drops the table schema itself"
    ],
    answerIndex: 1,
    shortNote: "DELETE = DML (filtered, triggers, rollbackable); TRUNCATE = DDL (all rows, fast); DROP = removes schema.",
    stepByStep: [
      "DELETE scans and logs each removed tuple, fires triggers, and allows `WHERE` filtering.",
      "TRUNCATE resets table data pages cleanly as DDL without removing table columns/schema."
    ]
  },

  // ---------- 2023–2026 Exceller Era ----------
  {
    id: "cgp-23-1",
    era: "2023–2026",
    yearTag: "Capgemini Exceller 2023 PYQ",
    category: "Pseudocode",
    question: "What is output?\nInteger i = 3\ndo\n    print (i + 3)\n    i = i - 1\nwhile (i != 0)",
    options: ["6 5 4 3", "6 5 4", "5 4 3", "6 5"],
    answerIndex: 1,
    shortNote: "`do-while` runs when `i = 3, 2, 1` and stops cleanly as soon as `i` becomes `0`.",
    stepByStep: [
      "Iter 1 (`i=3`): prints 6, `i=2` (!=0).",
      "Iter 2 (`i=2`): prints 5, `i=1` (!=0).",
      "Iter 3 (`i=1`): prints 4, `i=0` (loop stops) -> `6 5 4`."
    ]
  },
  {
    id: "cgp-23-2",
    era: "2023–2026",
    yearTag: "Capgemini Exceller 2023 PYQ",
    category: "Core CS & Cloud",
    question: "Which cloud service model provides ready-to-use software over the internet without user management of OS, runtime, or servers (e.g., Gmail, Salesforce)?",
    options: ["IaaS", "PaaS", "SaaS", "Bare Metal Hosting"],
    answerIndex: 2,
    shortNote: "SaaS (Software as a Service) = vendor manages EVERYTHING down to the application.",
    stepByStep: [
      "IaaS (AWS EC2): rent VM/network; PaaS (Heroku): deploy code only; SaaS (Gmail/Salesforce): ready end-user app."
    ]
  },
  {
    id: "cgp-24-1",
    era: "2023–2026",
    yearTag: "Capgemini Exceller 2024 PYQ",
    category: "DBMS & Security",
    question: "Which HTTP status code specifically indicates an authenticated user is logged in cleanly, yet lacks permission to access an admin endpoint?",
    options: ["400 Bad Request", "401 Unauthorized", "403 Forbidden", "502 Bad Gateway"],
    answerIndex: 2,
    shortNote: "`401` = identity missing/invalid token; `403` = identity verified, permission denied.",
    stepByStep: [
      "400 = malformed syntax; 401 = login needed; 403 = forbidden role/ACL; 502 = upstream proxy failure."
    ]
  },
  {
    id: "cgp-24-2",
    era: "2023–2026",
    yearTag: "Capgemini Exceller 2024 PYQ",
    category: "Core CS & Cloud",
    question: "Which Sorting algorithm stays `O(n log n)` EVEN in the worst case and preserves equal-key relative order (stable)?",
    options: ["Quick Sort", "Selection Sort", "Merge Sort", "Heap Sort"],
    answerIndex: 2,
    shortNote: "Merge Sort is `O(n log n)` worst-case + stable; Heap Sort is `O(n log n)` NOT stable; QuickSort is `O(n^2)` worst.",
    stepByStep: [
      "Merge Sort always splits halves evenly -> guaranteed `O(n log n)` and stable tie-breaking."
    ]
  },
  {
    id: "cgp-25-1",
    era: "2023–2026",
    yearTag: "Capgemini Exceller 2025 PYQ",
    category: "DBMS & Security",
    question: "During HTTPS (TLS) setup, why are BOTH asymmetric and symmetric encryption used?",
    options: [
      "Asymmetric exchanges a fast shared session key safely; Symmetric encrypts bulk traffic quickly",
      "Asymmetric compresses HTTP headers while Symmetric validates DNS records",
      "Symmetric exchanges public keys while Asymmetric hashes URLs",
      "Browsers cannot run symmetric ciphers inside hardware"
    ],
    answerIndex: 0,
    shortNote: "RSA/ECDH handshake establishes trust + session key once; AES encrypts megabytes 1000× faster!",
    stepByStep: [
      "Asymmetric crypto solves key distribution over untrusted internet; Symmetric AES handles high-throughput traffic."
    ]
  },
  {
    id: "cgp-25-2",
    era: "2023–2026",
    yearTag: "Capgemini Exceller 2025 PYQ",
    category: "English & Verbal",
    question: "Spot the error: (A) Each of the shortlisted candidates / (B) have submitted / (C) their debugging assessment / (D) on time.",
    options: ["(A)", "(B)", "(C)", "(D)"],
    answerIndex: 1,
    shortNote: "`Each / Every / Either / Neither` (followed by `of + plural noun`) ALWAYS takes a SINGULAR verb (`has submitted`)!",
    stepByStep: [
      "Head subject is singular pronoun `Each` (not `candidates` inside prepositional phrase `of ...`) -> `has submitted`."
    ]
  },
  {
    id: "cgp-26-1",
    era: "2023–2026",
    yearTag: "Capgemini Exceller 2026 PYQ",
    category: "AI & Coding Review",
    question: "In Capgemini Stage 4 (AI-Assisted Coding), which prompt mistake causes automatic rubric deductions / hidden-test failure?",
    options: [
      "Specifying expected O(N) time complexity and empty-input handling",
      "Typing exact numbers from Sample Input (`array size is always 4`) as problem constraints",
      "Tracing the AI-generated loop for off-by-one boundary bugs before running",
      "Defining input types, return format, and duplicate-element behavior"
    ],
    answerIndex: 1,
    shortNote: "NEVER hardcode sample input sizes into prompts — specify general constraint bounds (e.g. `1 <= N <= 10^5`)!",
    stepByStep: [
      "Official Capgemini Exceller guidelines explicitly warn against copying sample values as fixed problem constraints."
    ]
  },
  {
    id: "cgp-26-2",
    era: "2023–2026",
    yearTag: "Capgemini Exceller 2026 PYQ",
    category: "AI & Coding Review",
    question: "A company wants its internal support chatbot to answer accurately using today's newly uploaded PDF policies WITHOUT retraining the 70B LLM. Best technique?",
    options: [
      "Increase model temperature to 1.5",
      "Retrieval-Augmented Generation (RAG) with chunked policy embeddings",
      "Full pre-training from scratch daily",
      "Remove system prompt guardrails"
    ],
    answerIndex: 1,
    shortNote: "RAG dynamically retrieves fresh/private documents at inference time — zero model retraining needed!",
    stepByStep: [
      "RAG embeds policy PDFs into a vector store, fetches top-K relevant snippets per query, and grounds LLM answers with citations."
    ]
  },

  // ---------- Expanded Deep Multi-Era Capgemini Question Bank (#21..#42) ----------
  {
    id: "cgp-17-2",
    era: "2017–2019",
    yearTag: "Capgemini 2017 PYQ",
    category: "Pseudocode",
    question: "What is printed?\nInteger a = 5, b = 3, c = 2\nif ((a > b) && (b++ > 3))\n    c = c + 1\nPrint a, b, c",
    options: ["5, 4, 3", "5, 4, 2", "5, 3, 3", "5, 3, 2"],
    answerIndex: 1,
    shortNote: "Post-increment `b++ > 3` compares BEFORE incrementing! `3 > 3` is FALSE, yet `b` STILL becomes `4`!",
    stepByStep: [
      "Step 1: LHS `(5 > 3)` is True -> must evaluate RHS because operator is `&&`.",
      "Step 2: Post-increment evaluates `b > 3` (`3 > 3` = FALSE), then increments `b` to `4`.",
      "Step 3: Condition is False, so `c` stays `2` -> Output: `5, 4, 2`."
    ]
  },
  {
    id: "cgp-17-3",
    era: "2017–2019",
    yearTag: "Capgemini 2017 PYQ",
    category: "Pseudocode",
    question: "Trace bitwise XOR & Left-Shift precedence:\nInteger x = 2, y = 5\ny = y ^ (x << 1)\nPrint y",
    options: ["1", "3", "7", "9"],
    answerIndex: 0,
    shortNote: "`2 << 1 = 4 (100)`, XOR with `5 (101)` flips only 1 bit -> `001` (`1`).",
    stepByStep: [
      "`x << 1 = 2 * 2 = 4` (`100_2`).",
      "`5 ^ 4 = 101_2 ^ 100_2 = 001_2 = 1`."
    ]
  },
  {
    id: "cgp-18-2",
    era: "2017–2019",
    yearTag: "Capgemini 2018 PYQ",
    category: "Pseudocode",
    question: "What will this loop print?\nInteger i\nfor (i = 1; i <= 5; i++)\n    if (i == 3) continue\n    print i",
    options: ["1 2", "1 2 4 5", "1 2 3 4 5", "1 2 4"],
    answerIndex: 1,
    shortNote: "`continue` skips ONLY the rest of iteration `i = 3` and continues cleanly with `4` and `5`.",
    stepByStep: ["i=1 prints 1; i=2 prints 2; i=3 hits `continue` (skips print); i=4,5 print 4 5."]
  },
  {
    id: "cgp-18-3",
    era: "2017–2019",
    yearTag: "Capgemini 2018 CoCubes PYQ",
    category: "Core CS & Cloud",
    question: "Which CPU scheduling algorithm minimizes average waiting time across all non-preemptive / preemptive processes (if burst lengths are known)?",
    options: ["Round Robin", "FCFS", "Shortest Job First / SRTF", "Priority Aging"],
    answerIndex: 2,
    shortNote: "SJF (non-preemptive) & SRTF (preemptive) are provably optimal for minimum average waiting time.",
    stepByStep: ["Serving short jobs first cuts downstream wait penalties for everyone waiting behind them."]
  },
  {
    id: "cgp-19-4",
    era: "2017–2019",
    yearTag: "Capgemini 2019 PYQ",
    category: "Core CS & Cloud",
    question: "Which data structure is used internally to convert an infix expression `(a + b) * c` to postfix AND evaluate recursion calls?",
    options: ["Queue", "Stack", "Binary Search Tree", "Hash Map"],
    answerIndex: 1,
    shortNote: "LIFO Stack handles expression operator precedence, balanced brackets & call frames.",
    stepByStep: ["Operator stack holds pending operators while call stack stores return frames in LIFO order."]
  },
  {
    id: "cgp-19-5",
    era: "2017–2019",
    yearTag: "Capgemini 2019 PYQ",
    category: "Quant & Reasoning",
    question: "A train 150 m long passes a standing pole in 10 seconds. How long will it take to pass a 300 m long platform at the same speed?",
    options: ["20 sec", "25 sec", "30 sec", "35 sec"],
    answerIndex: 2,
    shortNote: "Speed = `150 / 10 = 15 m/s`. Passing platform covers `Train + Platform = 150 + 300 = 450 m` -> `450 / 15 = 30s`!",
    stepByStep: ["v = 150/10 = 15 m/s; Time = (150 + 300) / 15 = 450 / 15 = 30 sec."]
  },
  {
    id: "cgp-20-3",
    era: "2020–2022",
    yearTag: "Capgemini 2020 PYQ",
    category: "Pseudocode",
    question: "Trace recursive return value for `f(4)`:\nInteger f(Integer n)\n    if (n <= 1) return 1\n    return n + f(n - 1)",
    options: ["4", "9", "10", "24"],
    answerIndex: 2,
    shortNote: "`f(4) = 4 + 3 + 2 + 1 = 10`.",
    stepByStep: ["f(1)=1 -> f(2)=3 -> f(3)=6 -> f(4)=10."]
  },
  {
    id: "cgp-20-4",
    era: "2020–2022",
    yearTag: "Capgemini 2020 PYQ",
    category: "Pseudocode",
    question: "Trace pointer / array indexing in C:\nint arr[] = {10, 20, 30, 40};\nint *p = arr;\nprintf(\"%d\", *(p + 2));",
    options: ["10", "20", "30", "Address of 30"],
    answerIndex: 2,
    shortNote: "`p` points to `arr[0]`; `*(p + 2)` = `arr[2]` = `30`.",
    stepByStep: ["Pointer arithmetic adds `2 * sizeof(int)` -> dereferences element index 2 (`30`)."]
  },
  {
    id: "cgp-21-3",
    era: "2020–2022",
    yearTag: "Capgemini 2021 PYQ",
    category: "Pseudocode",
    question: "What does `fun(13)` print (repeated mod-2 recursion)?\nvoid fun(int n) {\n  if (n == 0) return;\n  fun(n / 2);\n  printf(\"%d\", n % 2);\n}",
    options: ["1011", "1101", "1110", "13"],
    answerIndex: 1,
    shortNote: "Calling `fun(n/2)` BEFORE `printf(n%2)` reverses remainders -> prints exact BINARY representation (`13 = 1101`)!",
    stepByStep: ["13->6(rem 1)->3(rem 0)->1(rem 1)->0. Unwinds back up printing `1 1 0 1` -> `1101`."]
  },
  {
    id: "cgp-21-4",
    era: "2020–2022",
    yearTag: "Capgemini 2021 PYQ",
    category: "Pseudocode",
    question: "What is printed?\nInteger a = 7, b = 2\nInteger c = (a & b) + (a | b)\nPrint c",
    options: ["7", "8", "9", "5"],
    answerIndex: 2,
    shortNote: "Bitwise identity: `(a & b) + (a | b) = a + b` ALWAYS!! (`7 + 2 = 9`!)",
    stepByStep: ["`7=111, 2=010 -> 7&2=010(2), 7|2=111(7) -> 2 + 7 = 9`."]
  },
  {
    id: "cgp-21-5",
    era: "2020–2022",
    yearTag: "Capgemini 2021 PYQ",
    category: "DBMS & Security",
    question: "Which ACID property guarantees that once a bank transfer commits, its data survives even an immediate power crash?",
    options: ["Atomicity", "Consistency", "Isolation", "Durability"],
    answerIndex: 3,
    shortNote: "Durability persists committed state to non-volatile disk via Write-Ahead Logging (WAL).",
    stepByStep: ["Atomicity = all/none on rollback; Isolation = concurrent safety; Durability = crash survival."]
  },
  {
    id: "cgp-22-4",
    era: "2020–2022",
    yearTag: "Capgemini 2022 PYQ",
    category: "Core CS & Cloud",
    question: "Which networking device operates strictly at OSI Layer 2 (MAC forwarding) vs OSI Layer 3 (IP routing)?",
    options: [
      "Hub = Layer 3, Router = Layer 2",
      "Switch = Layer 2, Router = Layer 3",
      "Repeater = Layer 3, Switch = Layer 4",
      "Router = Layer 1, Firewall = Layer 2"
    ],
    answerIndex: 1,
    shortNote: "Switches inspect MAC frames (L2); Routers inspect IP packets across subnets (L3).",
    stepByStep: ["Hub/Repeater = L1 physical; Switch/Bridge = L2 Data Link; Router = L3 Network."]
  },
  {
    id: "cgp-22-5",
    era: "2020–2022",
    yearTag: "Capgemini 2022 PYQ",
    category: "Quant & Reasoning",
    question: "A takes 12 days and B takes 18 days to finish a microservice. Working together, how many days will they need?",
    options: ["6.5 days", "7.2 days", "8 days", "15 days"],
    answerIndex: 1,
    shortNote: "LCM Chocolate Method: Total = `LCM(12,18) = 36` units. A=3/d, B=2/d -> Together 5/d -> `36/5 = 7.2` days!",
    stepByStep: ["Work = 36; Combined speed = 3 + 2 = 5 units/day; Days = 36 / 5 = 7.2."]
  },
  {
    id: "cgp-23-3",
    era: "2023–2026",
    yearTag: "Capgemini Exceller 2023 PYQ",
    category: "Pseudocode",
    question: "Predict exact output:\nInteger n = 36, count = 0\nwhile (n > 1)\n    if (n % 2 == 0) n = n / 2\n    else n = n - 1\n    count = count + 1\nPrint count",
    options: ["5", "6", "7", "8"],
    answerIndex: 1,
    shortNote: "Trace cleanly: `36 -> 18 (1) -> 9 (2) -> 8 (3) -> 4 (4) -> 2 (5) -> 1 (6)`. Loop exits at `1 > 1` False -> prints `6`.",
    stepByStep: [
      "Step 1: `n=36` even -> `n=18`, `cnt=1`.",
      "Step 2: `n=18` even -> `n=9`, `cnt=2`.",
      "Step 3: `n=9` odd -> `n=8`, `cnt=3`.",
      "Step 4: `n=8 -> 4 (cnt=4) -> 2 (cnt=5) -> 1 (cnt=6)`. Now `1 > 1` is False -> prints `6`."
    ]
  },
  {
    id: "cgp-24-3",
    era: "2023–2026",
    yearTag: "Capgemini Exceller 2024 PYQ",
    category: "Core CS & Cloud",
    question: "Why does a Docker container typically start in milliseconds compared to minutes for a Virtual Machine?",
    options: [
      "Docker disables all CPU scheduling",
      "Containers share the host OS kernel instead of booting an entire separate Guest OS via a Hypervisor",
      "VMs cannot run Linux binaries",
      "Containers require special GPU virtualization"
    ],
    answerIndex: 1,
    shortNote: "Containers isolate processes via namespaces/cgroups on the host kernel — zero guest OS boot overhead.",
    stepByStep: ["VM = App + Bins + Full Guest OS kernel; Container = App + Bins sharing Host OS kernel."]
  },
  {
    id: "cgp-24-4",
    era: "2023–2026",
    yearTag: "Capgemini Exceller 2024 PYQ",
    category: "DBMS & Security",
    question: "In SQL, what is the critical functional difference between `WHERE` and `HAVING`?",
    options: [
      "`WHERE` filters groups after aggregation; `HAVING` filters rows first",
      "`WHERE` filters individual rows BEFORE `GROUP BY`; `HAVING` filters aggregated groups AFTER `GROUP BY`",
      "Both require `ORDER BY` to run",
      "Neither works with `COUNT(*)`"
    ],
    answerIndex: 1,
    shortNote: "Execution order: `FROM -> WHERE (rows) -> GROUP BY -> HAVING (aggregates) -> SELECT -> ORDER BY`.",
    stepByStep: ["Putting `WHERE AVG(salary) > 50000` throws an SQL error; aggregates belong in `HAVING`."]
  },
  {
    id: "cgp-25-3",
    era: "2023–2026",
    yearTag: "Capgemini Exceller 2025 PYQ",
    category: "Core CS & Cloud",
    question: "What is the time complexity of recurrence `T(n) = 2T(n/2) + n` (used in Merge Sort)?",
    options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"],
    answerIndex: 1,
    shortNote: "Master Theorem Case 2 (`n^(log_2 2) == n`): `Θ(n log n)`.",
    stepByStep: ["`log2(n)` levels each doing `n` merge work total -> `O(n log n)`."]
  },
  {
    id: "cgp-25-4",
    era: "2023–2026",
    yearTag: "Capgemini Exceller 2025 PYQ",
    category: "English & Verbal",
    question: "Choose the sentence FREE from preposition errors:",
    options: [
      "We discussed about the deployment failure in detail.",
      "She is good in debugging Java threads.",
      "Despite of being tired, he revised all Short Notes.",
      "We discussed the deployment failure in detail."
    ],
    answerIndex: 3,
    shortNote: "`Discuss` takes NO `about`; `good AT`; `Despite` takes NO `of`!",
    stepByStep: ["Say `discussed the failure`, `good AT debugging`, `Despite being tired`."]
  },
  {
    id: "cgp-25-5",
    era: "2023–2026",
    yearTag: "Capgemini Exceller 2025 PYQ",
    category: "Quant & Reasoning",
    question: "Statements: All developers are thinkers. Some thinkers are artists.\nConclusions: (I) Some developers are artists. (II) Some artists are thinkers.",
    options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
    answerIndex: 1,
    shortNote: "`Some thinkers are artists` always guarantees converse `Some artists are thinkers` — developers and artists need not overlap!",
    stepByStep: ["Draw minimum-overlap Venn circles: D strictly inside T, A overlaps only T -> I false, II true."]
  },
  {
    id: "cgp-26-3",
    era: "2023–2026",
    yearTag: "Capgemini Exceller 2026 PYQ",
    category: "Core CS & Cloud",
    question: "In Git version control, what is the key difference between `git merge` and `git rebase`?",
    options: [
      "`merge` preserves full branch history via a merge commit; `rebase` replays commits cleanly onto a linear tip (rewrite history)",
      "`rebase` deletes the remote repository",
      "`merge` only works offline",
      "Both produce identical SHA commit hashes"
    ],
    answerIndex: 0,
    shortNote: "Never `rebase` shared public branches teammates already pulled from; `rebase` shines on your private feature branch.",
    stepByStep: ["`merge` = diamond commit history; `rebase` = straight-line linear commit replay."]
  },
  {
    id: "cgp-26-4",
    era: "2023–2026",
    yearTag: "Capgemini Exceller 2026 PYQ",
    category: "DBMS & Security",
    question: "An attacker enters `' OR '1'='1` in a login box and dumps the database. Which defense eliminates SQL Injection?",
    options: [
      "Hiding input boxes with CSS",
      "Using Parameterized Queries / Prepared Statements (separating SQL structure from user data)",
      "Encoding URLs in Base64 on frontend only",
      "Disabling HTTPS"
    ],
    answerIndex: 1,
    shortNote: "Prepared statements bind parameters safely as literal data — input can never mutate SQL query syntax!",
    stepByStep: ["Always avoid string-concatenating user input directly into SQL queries (`SELECT ... + user_input`)."]
  },
  {
    id: "cgp-26-5",
    era: "2023–2026",
    yearTag: "Capgemini Exceller 2026 PYQ",
    category: "English & Verbal",
    question: "Select the word closest in meaning (Synonym) to PRAGMATIC:",
    options: ["Practical & realistic", "Reckless", "Overly theoretical", "Ambiguous"],
    answerIndex: 0,
    shortNote: "Pragmatic = dealing with things sensibly and practically rather than purely ideally.",
    stepByStep: ["Used commonly in Capgemini essays & HR feedback ('pragmatic engineering solution')."]
  }
];

export const CAPGEMINI_WET_ESSAYS = [
  {
    title: "1. Impact of Generative AI on Software Engineering Freshers",
    structure: "160–200 Words • PEEL Template (Point -> Evidence -> Explanation -> Link)",
    sample:
      "Generative AI is reshaping how entry-level engineers build and verify software, shifting value away from memorizing boilerplate syntax toward strong fundamentals and careful code review. First, AI assistants accelerate initial scaffolding, unit-test creation, and documentation lookups, allowing small teams to ship prototypes significantly faster. However, speed without engineering judgment introduces hidden defects: generated snippets frequently miss edge cases such as empty arrays, concurrent race conditions, or SQL injection vectors. Consequently, hiring frameworks like Capgemini Exceller emphasize debugging, pseudocode tracing, and structured problem framing over blind copy-pasting. Freshers who pair solid data structures, system intuition, and clear communication with AI tools gain leverage, whereas relying solely on automated output weakens long-term reliability. Ultimately, generative AI serves best as a force multiplier for engineers who inspect every assumption thoroughly."
  },
  {
    title: "2. Hybrid Work vs Fully On-Site Culture for Early-Career Graduates",
    structure: "160–200 Words • Balanced Perspective",
    sample:
      "Hybrid work combines the focused deep-work autonomy of remote environments with the rapid mentorship essential for early-career graduates. During initial onboarding, on-site collaboration accelerates growth because freshers observe senior engineers debug live systems, participate organically in whiteboarding sessions, and build cross-team trust. At the same time, rigid five-day commuting drains time and energy that employees could invest in upskilling or uninterrupted coding blocks. A structured hybrid schedule—dedicating three overlapping office days to design reviews, sprint planning, and pair programming while keeping two remote days for execution—captures both benefits. Organizations adopting intentional communication norms achieve high accountability without sacrificing flexibility or developer wellbeing."
  }
];

export const CAPGEMINI_CODING_PYQS = [
  {
    id: "cg-code-1",
    title: "Move All '#' Characters to Front (Capgemini Top PYQ)",
    era: "2022–2026",
    difficulty: "Easy",
    pattern: "String Partitioning O(N)",
    description: "Given a string S (e.g. `Move#Hash#to#Front`), move every `#` character to the beginning of the string while preserving the exact relative order of all remaining characters.",
    starter: {
      python: "s = input().strip()\nhashes = ''\nothers = ''\n# Separate '#' and non-'#' characters\n\nprint(hashes + others)\n",
      cpp: "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s, h = \"\", o = \"\";\n    getline(cin, s);\n    // Separate '#' and other characters\n    cout << h + o;\n    return 0;\n}\n"
    },
    solution: {
      python: "s = input().strip()\nhashes = ''.join(c for c in s if c == '#')\nothers = ''.join(c for c in s if c != '#')\nprint(hashes + others)\n",
      cpp: "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s, h = \"\", o = \"\";\n    getline(cin, s);\n    for (char c : s) {\n        if (c == '#') h += c;\n        else o += c;\n    }\n    cout << h + o;\n    return 0;\n}\n"
    },
    testCases: [
      { input: "Move#Hash#to#Front\n", expected: "###MoveHashtoFront" },
      { input: "a##b#c\n", expected: "###abc" },
      { input: "Capgemini\n", expected: "Capgemini" }
    ]
  },
  {
    id: "cg-code-2",
    title: "String Run-Length Compression (aaabbcccc -> a3b2c4)",
    era: "2023–2026",
    difficulty: "Easy–Medium",
    pattern: "Two-Pointer / Linear Group Scan O(N)",
    description: "Given a lowercase string S, compress consecutive duplicate letters into `<char><count>` (e.g. `aaabbcccc` -> `a3b2c4`, `abc` -> `a1b1c1`).",
    starter: {
      python: "s = input().strip()\nif not s:\n    print('')\nelse:\n    out = []\n    cnt = 1\n    # Loop from index 1..len(s)-1 and remember last char!\n    \n    print(''.join(out))\n",
      cpp: "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; cin >> s;\n    string out = \"\"; int cnt = 1;\n    for (int i = 1; i <= (int)s.size(); i++) {\n        // Flush group cleanly at mismatch or end\n    }\n    cout << out;\n    return 0;\n}\n"
    },
    solution: {
      python: "s = input().strip()\nif not s:\n    print('')\nelse:\n    out = []\n    cnt = 1\n    for i in range(1, len(s)):\n        if s[i] == s[i - 1]:\n            cnt += 1\n        else:\n            out.append(s[i - 1] + str(cnt))\n            cnt = 1\n    out.append(s[-1] + str(cnt))\n    print(''.join(out))\n",
      cpp: "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; cin >> s;\n    string out = \"\"; int cnt = 1;\n    for (int i = 1; i <= (int)s.size(); i++) {\n        if (i < (int)s.size() && s[i] == s[i - 1]) cnt++;\n        else { out += s[i - 1] + to_string(cnt); cnt = 1; }\n    }\n    cout << out;\n    return 0;\n}\n"
    },
    testCases: [
      { input: "aaabbcccc\n", expected: "a3b2c4" },
      { input: "aabbbbeeeeffggg\n", expected: "a2b4e4f2g3" },
      { input: "abc\n", expected: "a1b1c1" }
    ]
  },
  {
    id: "cg-code-3",
    title: "Dealership Total Tyres Calculator",
    era: "2022–2026",
    difficulty: "Easy",
    pattern: "Math & Multi-Testcase I/O",
    description: "Given `T` dealerships on line 1, followed by `T` lines each containing `<cars> <bikes>`. Cars have 4 tyres and bikes have 2 tyres. Print space-separated total tyres per dealership.",
    starter: {
      python: "t = int(input())\nans = []\nfor _ in range(t):\n    c, b = map(int, input().split())\n    # Compute tyres\nprint(*ans)\n",
      cpp: "#include <iostream>\nusing namespace std;\nint main() {\n    int t; cin >> t;\n    for (int i = 0; i < t; i++) {\n        int c, b; cin >> c >> b;\n        cout << (4 * c + 2 * b) << (i + 1 < t ? \" \" : \"\");\n    }\n    return 0;\n}\n"
    },
    solution: {
      python: "t = int(input())\nans = []\nfor _ in range(t):\n    c, b = map(int, input().split())\n    ans.append(4 * c + 2 * b)\nprint(*ans)\n",
      cpp: "#include <iostream>\nusing namespace std;\nint main() {\n    int t; cin >> t;\n    for (int i = 0; i < t; i++) {\n        int c, b; cin >> c >> b;\n        cout << (4 * c + 2 * b) << (i + 1 < t ? \" \" : \"\");\n    }\n    return 0;\n}\n"
    },
    testCases: [
      { input: "3\n4 2\n4 0\n1 2\n", expected: "20 16 8" },
      { input: "2\n0 5\n3 1\n", expected: "10 14" }
    ]
  },
  {
    id: "cg-code-4",
    title: "Spiral Matrix Traversal (Clockwise Row-Col Peeling)",
    era: "2023–2026",
    difficulty: "Medium",
    pattern: "2D Boundary Shrink",
    description: "Given rows `R` and cols `C` on line 1, followed by `R` lines of `C` integers, print all elements in clockwise spiral order separated by spaces.",
    starter: {
      python: "r, c = map(int, input().split())\nmat = [list(map(int, input().split())) for _ in range(r)]\nres = []\n# Track top, bottom, left, right boundaries cleanly\n\nprint(*res)\n",
      cpp: "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    int r, c; cin >> r >> c;\n    vector<vector<int>> m(r, vector<int>(c));\n    for (int i=0;i<r;i++) for (int j=0;j<c;j++) cin >> m[i][j];\n    vector<int> res;\n    // Traverse spiral boundaries\n    for (int i=0;i<(int)res.size();i++) cout << res[i] << (i+1<(int)res.size()?\" \":\"\");\n    return 0;\n}\n"
    },
    solution: {
      python: "r, c = map(int, input().split())\nmat = [list(map(int, input().split())) for _ in range(r)]\nres = []\ntop, bottom, left, right = 0, r - 1, 0, c - 1\nwhile top <= bottom and left <= right:\n    for j in range(left, right + 1): res.append(mat[top][j])\n    top += 1\n    for i in range(top, bottom + 1): res.append(mat[i][right])\n    right -= 1\n    if top <= bottom:\n        for j in range(right, left - 1, -1): res.append(mat[bottom][j])\n        bottom -= 1\n    if left <= right:\n        for i in range(bottom, top - 1, -1): res.append(mat[i][left])\n        left += 1\nprint(*res)\n",
      cpp: "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    int r, c; cin >> r >> c;\n    vector<vector<int>> m(r, vector<int>(c));\n    for (int i=0;i<r;i++) for (int j=0;j<c;j++) cin >> m[i][j];\n    vector<int> res;\n    int top=0, bottom=r-1, left=0, right=c-1;\n    while (top<=bottom && left<=right) {\n        for (int j=left;j<=right;j++) res.push_back(m[top][j]);\n        top++;\n        for (int i=top;i<=bottom;i++) res.push_back(m[i][right]);\n        right--;\n        if (top<=bottom) { for (int j=right;j>=left;j--) res.push_back(m[bottom][j]); bottom--; }\n        if (left<=right) { for (int i=bottom;i>=top;i--) res.push_back(m[i][left]); left++; }\n    }\n    for (int i=0;i<(int)res.size();i++) cout << res[i] << (i+1<(int)res.size()?\" \":\"\");\n    return 0;\n}\n"
    },
    testCases: [
      { input: "3 3\n1 2 3\n4 5 6\n7 8 9\n", expected: "1 2 3 6 9 8 7 4 5" },
      { input: "2 4\n1 2 3 4\n5 6 7 8\n", expected: "1 2 3 4 8 7 6 5" }
    ]
  },
  {
    id: "cg-code-5",
    title: "Frequency of Each Element (First-Seen Order)",
    era: "2020–2026",
    difficulty: "Easy",
    pattern: "Ordered Hash Map O(N)",
    description: "Given `N` on line 1 and `N` space-separated integers on line 2, print `<val>:<count>` pairs in order of first appearance (classic repeated Capgemini PYQ!).",
    starter: {
      python: "n = int(input())\narr = list(map(int, input().split()))\nfreq = {}\n# Count frequency keeping first-seen order\n\nprint(' '.join(f'{k}:{v}' for k, v in freq.items()))\n",
      cpp: "#include <iostream>\n#include <vector>\n#include <unordered_map>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    vector<int> a(n), order;\n    unordered_map<int, int> cnt;\n    for (int i=0;i<n;i++) { cin >> a[i]; if (!cnt.count(a[i])) order.push_back(a[i]); cnt[a[i]]++; }\n    for (int i=0;i<(int)order.size();i++) cout << order[i] << \":\" << cnt[order[i]] << (i+1<(int)order.size()?\" \":\"\");\n    return 0;\n}\n"
    },
    solution: {
      python: "n = int(input())\narr = list(map(int, input().split()))\nfreq = {}\nfor x in arr:\n    freq[x] = freq.get(x, 0) + 1\nprint(' '.join(f'{k}:{v}' for k, v in freq.items()))\n",
      cpp: "#include <iostream>\n#include <vector>\n#include <unordered_map>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    vector<int> a(n), order;\n    unordered_map<int, int> cnt;\n    for (int i=0;i<n;i++) { cin >> a[i]; if (!cnt.count(a[i])) order.push_back(a[i]); cnt[a[i]]++; }\n    for (int i=0;i<(int)order.size();i++) cout << order[i] << \":\" << cnt[order[i]] << (i+1<(int)order.size()?\" \":\"\");\n    return 0;\n}\n"
    },
    testCases: [
      { input: "7\n1 2 3 3 4 1 1\n", expected: "1:3 2:1 3:2 4:1" },
      { input: "4\n5 5 5 5\n", expected: "5:4" }
    ]
  },
  {
    id: "cg-code-6",
    title: "Array Equilibrium Index (Prefix vs Suffix Sum)",
    era: "2022–2026",
    difficulty: "Easy–Medium",
    pattern: "Running Prefix Sum O(N)",
    description: "Given `N` and an array of `N` integers, print the FIRST 0-based index `i` where sum of elements to its left equals sum to its right (or `-1` if none exists).",
    starter: {
      python: "n = int(input())\na = list(map(int, input().split()))\ntotal = sum(a)\nleft = 0\nans = -1\n# Check total - left - a[i] == left\n\nprint(ans)\n",
      cpp: "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    vector<long long> a(n);\n    long long total = 0, left = 0;\n    for (int i=0;i<n;i++) { cin >> a[i]; total += a[i]; }\n    int ans = -1;\n    for (int i=0;i<n;i++) { if (left == total - left - a[i]) { ans = i; break; } left += a[i]; }\n    cout << ans;\n    return 0;\n}\n"
    },
    solution: {
      python: "n = int(input())\na = list(map(int, input().split()))\ntotal = sum(a)\nleft = 0\nans = -1\nfor i, x in enumerate(a):\n    if left == total - left - x:\n        ans = i\n        break\n    left += x\nprint(ans)\n",
      cpp: "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    vector<long long> a(n);\n    long long total = 0, left = 0;\n    for (int i=0;i<n;i++) { cin >> a[i]; total += a[i]; }\n    int ans = -1;\n    for (int i=0;i<n;i++) { if (left == total - left - a[i]) { ans = i; break; } left += a[i]; }\n    cout << ans;\n    return 0;\n}\n"
    },
    testCases: [
      { input: "7\n-7 1 5 2 -4 3 0\n", expected: "3" },
      { input: "3\n1 2 3\n", expected: "-1" }
    ]
  }
];
