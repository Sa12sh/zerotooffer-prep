// Comprehensive Detailed Study Guides & 2-Minute Short Notes across EVERY domain in ZeroToOffer.
// Organized so both individual subject tabs and the Searchable Short Notes Vault stay 100% in sync.

import { APTITUDE_LESSONS, REASONING_LESSONS } from "./aptitude_reasoning.js?v=1798552472";
import { CAPGEMINI_CONCEPTS_FROM_ZERO } from "./capgemini_10yr_academy.js?v=1798552472";
import { CODING_FOUNDATIONS } from "./coding_cs.js?v=1798552472";
import { ENGLISH_MASTERY_CONCEPTS } from "./english_mastery.js?v=1798552472";

export const MODULE_STUDY_GUIDES = {
  capgemini: CAPGEMINI_CONCEPTS_FROM_ZERO,
  english: ENGLISH_MASTERY_CONCEPTS,
  aptitude: [
    {
      id: "sg-apt-core",
      topic: "Number System, HCF/LCM & Remainder Tricks",
      badge: "Quant Foundation",
      detailedConcept: [
        "Every placement quant problem tests speed under arithmetic pressure rather than deep theory. Whenever two numbers have remainder r when dividing A and B by M, think modular arithmetic: (a * b) mod m = ((a mod m) * (b mod m)) mod m.",
        "For HCF and LCM word problems ('greatest number dividing A, B leaving remainders r1, r2'), take HCF(A - r1, B - r2). For 'smallest number divisible by A, B, C leaving same remainder r', take LCM(A, B, C) + r.",
        "Unit digit cycles repeat at most every 4 powers (a^(4k+r) has same unit digit as a^r for k>=1, using 4 when remainder is 0): e.g., 2^1=2, 2^2=4, 2^3=8, 2^4=6, then repeats."
      ],
      workedExample: "Find unit digit of 7^2025: Divide 2025 by 4 -> remainder 1 (since 2024 is divisible by 4). So 7^2025 ends in 7^1 = 7.",
      shortNotes: [
        "LCM(a, b) * HCF(a, b) = a * b (valid ONLY for 2 numbers, not 3!)",
        "Trailing zeros in n! = floor(n/5) + floor(n/25) + floor(n/125) + ...",
        "Unit cycle lengths: {0,1,5,6} -> always same; {4,9} -> cycle 2; {2,3,7,8} -> cycle 4",
        "Sum of first n naturals = n(n+1)/2; Sum of squares = n(n+1)(2n+1)/6"
      ],
      trap: "Trap: 0 is divisible by every non-zero integer, and 1 is NEITHER prime NOR composite (2 is the only even prime)."
    },
    {
      id: "sg-apt-pct-pl",
      topic: "Percentages, Profit-Loss & SI/CI Mastery",
      badge: "High Frequency",
      detailedConcept: [
        "Always anchor percentages on fractions: 1/6 = 16.67%, 1/7 = 14.28%, 1/8 = 12.5%, 1/9 = 11.11%, 1/11 = 9.09%, 1/12 = 8.33%. Converting 37.5% to 3/8 eliminates 90% of decimals.",
        "In Profit & Loss, profit/loss% is ALWAYS computed on Cost Price (CP) unless explicitly stated on Selling Price (SP). Discount% is ALWAYS applied on Marked Price (MP): SP = MP * (1 - d/100) = CP * (1 + p/100).",
        "Successive percentage changes a% then b% DO NOT add simply to (a+b)% because the second change acts on the updated base; the net % change is a + b + (a*b)/100."
      ],
      workedExample: "Price increases +25% then decreases -20%: net change = +25 - 20 + (25 * -20)/100 = +5 - 5 = 0% (back to original!).",
      shortNotes: [
        "If A is x% more than B, B is [x / (100 + x)] * 100 % less than A",
        "Selling two items at same SP, one at +x% profit & one at -x% loss -> ALWAYS loss of (x/10)^2 %",
        "Ratio formula: CP / MP = (100 - Discount%) / (100 + Profit%)",
        "Difference between CI and SI for 2 years at rate r%: CI - SI = P * (r / 100)^2"
      ],
      trap: "Trap: Dishonest shopkeeper giving 800g instead of 1000g gains Profit = (200 / 800) * 100 = 25% (NOT 20%!). Divide by actual weight delivered."
    },
    {
      id: "sg-apt-tsw",
      topic: "Time & Work, Pipes & Speed-Distance-Trains",
      badge: "Round-1 Staple",
      detailedConcept: [
        "Avoid fractions in Time & Work using the Chocolate Method: let Total Work = LCM(days). Then each person's Efficiency = Work / Days (units/day). Combined rate = sum of efficiencies (emptying pipe has negative efficiency).",
        "In Time-Speed-Distance (TSD), never forget unit conversion: km/h to m/s multiply by 5/18; m/s to km/h multiply by 18/5.",
        "When a train of length L passes a pole/standing man, distance = L. When it passes a platform or second train of length P, total distance covered = L + P; relative speed is (S1 + S2) opposite or |S1 - S2| same direction."
      ],
      workedExample: "A takes 10d, B takes 15d. Total chocolates = LCM(10,15) = 30. A eats 3/d, B eats 2/d -> Together = 5/d -> 30/5 = 6 days.",
      shortNotes: [
        "Equal-distance Average Speed = 2*u*v / (u + v) (harmonic mean, NEVER (u+v)/2!)",
        "Boat downstream speed = b + s; upstream = b - s -> Boat b = (D+U)/2, Stream s = (D-U)/2",
        "Work formula when workers/hours change: (M1 * D1 * H1) / W1 = (M2 * D2 * H2) / W2",
        "Circular track of length L, same dir: first meet in L / |u-v|; opposite dir: L / (u+v)"
      ],
      trap: "Trap: Average speed is Total Distance / Total Time. Only use 2uv/(u+v) when the TWO distances traveled are equal!"
    },
    {
      id: "sg-apt-pnc",
      topic: "Permutations, Combinations & Probability",
      badge: "TCS / GATE Core",
      detailedConcept: [
        "Permutations (nPr = n!/(n-r)!) care about ORDER (arrangements, PINs, rankings). Combinations (nCr = n!/(r!(n-r)!)) DO NOT care about order (selecting a committee, handshakes).",
        "For 'AT LEAST ONE' probability questions, almost always compute the complement: P(at least 1) = 1 - P(none). This turns 5 cases into 1 line.",
        "Circular arrangement of n distinct items = (n - 1)! if clockwise differs from counter-clockwise; divide by 2 -> (n-1)!/2 for necklaces/garlands where flipping over gives the same object."
      ],
      workedExample: "Bag has 4 Red, 6 Blue balls. Draw 2: P(at least 1 Red) = 1 - C(6,2)/C(10,2) = 1 - 15/45 = 2/3.",
      shortNotes: [
        "'Always together' -> Tie group into 1 mega-block, multiply by internal permutations!",
        "'Never together' -> Arrange others first, insert restricted items in (k + 1) gaps!",
        "Conditional Prob: P(A|B) = P(A and B)/P(B); Independent: P(A and B) = P(A)*P(B)",
        "Identical distribution ('stars & bars'): n identical items into r distinct bins = C(n+r-1, r-1)"
      ],
      trap: "Trap: Mutually exclusive (P(A∩B)=0) vs Independent (P(A∩B)=P(A)P(B)). Non-empty mutually exclusive events CANNOT be independent!"
    }
  ],

  reasoning: [
    {
      id: "sg-rea-syllog",
      topic: "Syllogisms, Blood Relations & Direction Sense",
      badge: "Deductive Logic",
      detailedConcept: [
        "Syllogisms fail when people read 'Some A are B' like everyday English. In logic exams, 'All A are B' does NOT mean 'All B are A'. Draw minimum-overlap Venn circles first, then check if a conclusion holds in EVERY valid diagram.",
        "For Blood Relations, sketch a strict family-tree notation: vertical line for parent->child, horizontal '=' for marriage, single '-' for siblings, '+' for male, '-' for female. Never trace backwards in your head.",
        "Direction problems reduce to clean (x, y) coordinates: Start at (0,0), track Net East-West (dx) and Net North-South (dy), then final distance = sqrt(dx^2 + dy^2)."
      ],
      workedExample: "Walk 6m North (+y=6), turn Right (East) walk 8m (+x=8). Distance from start = sqrt(6^2 + 8^2) = 10m North-East.",
      shortNotes: [
        "'Only a few A are B' -> Means BOTH 'Some A are B' AND 'Some A are NOT B'",
        "Either-Or Pair Rule: Same subject+predicate, BOTH individually false/doubtful, one positive + one negative ('Some/No' or 'All/Some not')",
        "Clock hands meet every 65 + 5/11 mins -> 11 times in 12 hrs, 22 times in 24 hrs",
        "Angle between hour (H) and minute (M) hands: |30*H - 5.5*M| (take <= 180 deg)"
      ],
      trap: "Trap: Never assume gender from a name (e.g. 'Kiran' or 'A' is cousin) unless explicitly defined by 'brother/sister/father/mother'!"
    },
    {
      id: "sg-rea-seating",
      topic: "Seating Arrangements, Clocks & Data Sufficiency",
      badge: "Capgemini / Accenture",
      detailedConcept: [
        "Circular facing CENTER: your Right moves counter-clockwise (anticlockwise), Left moves clockwise. Facing OUTWARD reverses this! Always pick the clue mentioning definite relative gaps ('2nd to the right of X') first.",
        "Data Sufficiency NEVER asks you to finish calculating the exact number if you already proved a unique value exists — AND remember 'NO' can be a definite sufficient answer ('Is x > 5?' Statement 1 says 'x = 2' -> Definitely NO -> Sufficient!).",
        "Calendar odd-days anchor: 100 yrs = 5 odd days, 200 yrs = 3, 300 yrs = 1, 400 yrs = 0. Leap year every 4 years except centuries not divisible by 400 (1900 NOT leap, 2000 IS leap)."
      ],
      workedExample: "What angle at 3:40? |30*3 - 5.5*40| = |90 - 220| = 130 degrees.",
      shortNotes: [
        "Two-case split in seating: if clue has 2 symmetric options, clone Diagram-A & Diagram-B early — one dies quickly",
        "Statement I alone vs II alone ALWAYS test separately BEFORE combining I + II",
        "If x^2 = 16 in Data Sufficiency -> x = +4 or -4 (NOT unique -> Insufficient unless x > 0 given!)",
        "Cube painted on all 6 faces, cut into n×n×n small cubes: 0 faces=(n-2)^3, 1=6(n-2)^2, 2=12(n-2), 3=8 corners"
      ],
      trap: "Trap in Data Sufficiency: Using leftover knowledge from Statement 1 while checking Statement 2 alone! Reset your brain before reading Statement 2."
    }
  ],

  verbal: [
    {
      id: "sg-vrb-grammar",
      topic: "Sentence Correction, Para-Jumbles & Critical Reading",
      badge: "Verbal & Communication",
      detailedConcept: [
        "Most placement grammar error-spotting boils down to 5 high-frequency checks: Subject-Verb Agreement (ignore prepositional phrases like 'along with', 'as well as'), Parallelism ('not only X but also Y'), Pronoun Case/Antecedent agreement, Dangling Modifiers, and Conditional Verb Tenses.",
        "For Para-Jumbles (organizing 4-5 shuffled sentences), NEVER read from top to bottom blindly. Hunt for Mandatory Pairs: Noun->Pronoun ('Dr. Rao discovered... She showed'), Acronym->Full Form, Cause->Transition word ('However', 'Therefore', 'Consequently'), and Chronology.",
        "For Reading Comprehension (RC), identify the author's tone (critical, analytical, optimistic, neutral) and main thesis in the first & last sentences before diving into detail."
      ],
      workedExample: "Neither the manager nor the developers (was/were) happy -> Proximity rule checks nearest subject 'developers' (plural) -> WERE happy.",
      shortNotes: [
        "Subject connectors ('as well as, along with, together with'): Verb follows the FIRST subject",
        "'Neither/Nor, Either/Or, Not only/But also': Verb follows the NEAREST subject",
        "Inverted negative openers ('Hardly had... when', 'No sooner did... than', 'Scarcely had... when')",
        "Dangling modifier check: Subject right AFTER comma MUST be doing the opening participle ('Walking down the street, I saw...' NOT '...the tree was seen')"
      ],
      trap: "Trap: 'One of the students who IS/ARE...' -> Relative pronoun 'who' refers to 'students' (plural), so use plural verb ARE! Compare with 'One of the students IS absent' -> singular IS."
    }
  ],

  coding: [
    {
      id: "sg-dsa-patterns",
      topic: "10 Core DSA Patterns (Arrays, Sliding Window, Two Pointers, Hashing)",
      badge: "25+ LPA Coding Core",
      detailedConcept: [
        "Never solve coding problems by memorizing solutions — recognize which of the 10 reusable templates applies based on the input constraints! If N <= 10^5, an O(N^2) nested loop WILL TLE (~10^10 ops), so you need O(N) or O(N log N).",
        "Sliding Window turns brute-force O(N^2) subarray/substring scans into O(N): maintain [L..R] window state, expand R every iteration, and shrink L while window invalidates (fixed size k or variable length with monotonic condition like non-negative sums).",
        "Hashing converts O(N) linear membership search into O(1) average lookup (Two Sum complements, Prefix Sum + Map for subarray sum = K with negatives, grouping anagrams by canonical count signature)."
      ],
      workedExample: "Count subarrays summing to K (with negatives): Keep running prefix sum P and freq map `{0: 1}`. At each step add `freq[P - K]` to answer, then increment `freq[P]` -> O(N) time & space.",
      shortNotes: [
        "Sorted array / Pair / Palindrome / 3Sum -> Two Pointers (converging L=0, R=n-1 or slow/fast)",
        "Contiguous Subarray / Substring -> Sliding Window (if all +ve) OR PrefixSum + HashMap (if negatives allowed)",
        "Next Greater / Smaller Element / Histogram -> Monotonic Stack in O(N)",
        "Search on Answer Space (Min capacity / Max min-distance) -> Binary Search when check(mid) is monotonic!"
      ],
      trap: "Trap: Sliding Window fails if array contains NEGATIVE numbers (shrinking L doesn't monotonically decrease sum)! Switch to PrefixSum + HashMap."
    },
    {
      id: "sg-dsa-trees-graphs-dp",
      topic: "Trees, Heaps, Graphs (BFS/DFS/Dijkstra) & Dynamic Programming",
      badge: "Product Interview Bar",
      detailedConcept: [
        "Every Binary Tree recursion follows one clean pattern: ask Left subtree and Right subtree what info they return (height, diameter pair, BST min/max bounds, LCA match), combine at root, return upward.",
        "Heaps (Priority Queue) maintain top-K in O(N log K): use a MIN-heap of size K to find the K LARGEST elements (evict smallest when size > K), and a MAX-heap of size K for K SMALLEST!",
        "Graph algorithms split cleanly: Unweighted Shortest Path = BFS O(V+E); Cycle/Connected Components/Topological Sort = DFS or Kahn's BFS (in-degree == 0); Weighted Non-Negative Shortest Path = Dijkstra O((V+E) log V); Negative Edges = Bellman-Ford O(VE).",
        "Dynamic Programming = Recursion + Memoization when subproblems overlap + Optimal Substructure holds. Always write: (1) State definition `dp[i]` in plain English, (2) Base case, (3) Transition recurrence."
      ],
      workedExample: "0/1 Knapsack vs Unbounded: In 1D space-optimized DP over weights w, iterate w BACKWARDS (`W..wt[i]`) for 0/1 (use each item once), iterate FORWARDS (`wt[i]..W`) for Unbounded!",
      shortNotes: [
        "Inorder traversal of a BST ALWAYS yields sorted ascending order!",
        "Topological Sort exists IF AND ONLY IF graph is a DAG (Directed Acyclic Graph)",
        "Dijkstra FAILS with negative edge weights (greedy finalization breaks!); Bellman-Ford handles negatives & detects negative cycles",
        "1D DP templates: House Robber / Climb Stairs | 2D Grid/LCS/Edit Distance | Subset Sum / Coin Change"
      ],
      trap: "Trap: Top-K Largest uses a MIN-heap (NOT Max-heap!) of size K so the Kth-largest threshold sits right at heap.peek() in O(1)!"
    },
    {
      id: "sg-oops-design",
      topic: "OOPs 4 Pillars, Runtime Polymorphism & LLD Essentials",
      badge: "CS Interview Favourite",
      detailedConcept: [
        "Encapsulation bundles data + methods while hiding private fields behind getters/validators. Abstraction hides implementation complexity behind interfaces/abstract classes so callers depend on contracts, not details.",
        "Compile-time Polymorphism (Method Overloading: same name, different parameter types/count resolved statically). Runtime Polymorphism (Method Overriding: parent reference holds child object, resolved dynamically via vtable/dynamic dispatch).",
        "Composition ('HAS-A', e.g., Car has an Engine) is preferred over deep Inheritance ('IS-A') because composition decouples components and makes unit mocking trivial."
      ],
      workedExample: "In Java/C++ (with `virtual`), `Animal a = new Dog(); a.speak();` runs `Dog.speak()` at runtime, whereas accessing a field `a.x` binds statically to `Animal.x`!",
      shortNotes: [
        "SOLID S=Single Resp, O=Open/Closed, L=Liskov Sub, I=Interface Seg, D=Dependency Inversion",
        "Abstract class can have state/constructors; Interface defines behavior contracts (multiple inheritance safe)",
        "C++ Trap: Always make base class destructor `virtual` when deleting derived object via base pointer -> prevents memory leak!",
        "Singleton (thread-safe double-checked locking), Factory, Strategy, Observer = Top 4 fresher patterns"
      ],
      trap: "Trap: Overloading vs Overriding — changing ONLY return type is NOT valid overloading and causes a compile error!"
    }
  ],

  advmathcs: [
    {
      id: "sg-os-deep",
      topic: "Operating Systems: CPU Scheduling, Virtual Memory, Deadlocks & Sync",
      badge: "GATE + Core CS",
      detailedConcept: [
        "CPU Scheduling minimizes Turnaround Time (CT - AT) and Waiting Time (TAT - BT). SJF/SRTF gives optimal minimum average waiting time among non-idling schedulers but risks starvation; Round Robin guarantees fairness via time quantum q (huge q -> FCFS, tiny q -> high context-switch overhead).",
        "Processes have isolated virtual address spaces (separate Page Tables, heaps, files); Threads inside ONE process share Code, Data, Heap, Open Files, and Page Table Base Register (PTBR), keeping only their OWN Registers, Program Counter (PC), and Stack Pointer (SP).",
        "Virtual Memory breaks logical addresses into [Virtual Page Number (VPN) | Page Offset]. Offset bits = log2(Page Size). Number of Page Table Entries = 2^(VPN bits) — determined by LOGICAL address space, NEVER physical RAM size!",
        "4 Necessary Coffman Conditions for Deadlock: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait. Break ANY ONE to prevent deadlock. Banker's Algorithm avoids deadlock by only granting requests keeping a Safe Sequence."
      ],
      workedExample: "32-bit Virtual Address, 24-bit Physical Address, 4 KB (2^12 B) pages -> Offset = 12 bits, VPN = 32 - 12 = 20 bits -> Max PTEs = 2^20 (1M entries). Physical frames = 2^(24-12) = 2^12.",
      shortNotes: [
        "EMAT (Effective Memory Access Time) with TLB: h*(TLB + MM) + (1-h)*(TLB + 2*MM)",
        "Belady's Anomaly (more frames -> more faults!) happens in FIFO & Random, NEVER in LRU or Optimal (stack algorithms)",
        "Binary Semaphore (`wait/signal`): mutual exclusion | Counting Semaphore (`value = N`): resource pool / producer-consumer",
        "`fork()` in unconditional n-iteration loop creates 2^n total processes and (2^n - 1) child processes"
      ],
      trap: "Trap: Page table entries count depends ONLY on Virtual Address bits & Page Size (NOT Physical Address bits, which decide PTE width / number of frames)!"
    },
    {
      id: "sg-dbms-deep",
      topic: "DBMS & SQL: Normal Forms (1NF->BCNF), B+ Trees, ACID & Schedules",
      badge: "GATE + Backend Core",
      detailedConcept: [
        "SQL Logical Execution Order differs completely from written order: FROM/JOIN -> WHERE (filters rows BEFORE grouping) -> GROUP BY -> HAVING (filters groups AFTER aggregation) -> SELECT -> DISTINCT -> ORDER BY -> LIMIT.",
        "Normalization eliminates insertion/update/deletion anomalies: 1NF (atomic values), 2NF (no partial dependency: proper subset of Candidate Key -> non-prime), 3NF (for every FD X->Y: X is Superkey OR Y is prime attribute), BCNF (for every non-trivial FD X->Y: X MUST be Superkey). BCNF is always lossless-join, though not always dependency-preserving; 3NF is ALWAYS both!",
        "B+ Trees store ONLY routing keys in internal nodes (higher branching factor -> shorter height -> fewer disk I/Os!) and keep ALL record pointers + linked-list siblings at leaves for fast range queries.",
        "Conflict Serializability: Build Precedence Graph (edges Ti -> Tj for conflicting R-W, W-R, W-W ops on same data item). Schedule is conflict serializable IFF precedence graph has NO CYCLE!"
      ],
      workedExample: "B+ tree internal node order p with 4096 B block, 8 B block ptr, 12 B key: 8*p + 12*(p-1) <= 4096 -> 20p <= 4108 -> max p = 205 children per node!",
      shortNotes: [
        "ACID: Atomicity (all/nothing, Undo log), Consistency, Isolation (locks/MVCC), Durability (Redo WAL)",
        "Strict 2PL (hold exclusive locks till commit) prevents cascading aborts & guarantees conflict serializability",
        "SQL 3-Valued Logic: `col = NULL` is ALWAYS UNKNOWN (falsy in WHERE); ALWAYS write `IS NULL`!",
        "DELETE logs rows & triggers (DML, rollbackable) vs TRUNCATE deallocates pages fast (DDL) vs DROP removes table schema"
      ],
      trap: "Trap: `COUNT(*)` counts rows including NULLs, whereas `COUNT(col)` SKIPS NULLs! Also HAVING can filter aggregates (`SUM(x) > 100`), WHERE CANNOT."
    },
    {
      id: "sg-cn-deep",
      topic: "Computer Networks: CIDR Subnetting, TCP Congestion & HTTP/DNS/TLS",
      badge: "Systems + GATE Core",
      detailedConcept: [
        "CIDR Subnetting (`IP / N`): First `N` bits are fixed Network Prefix; remaining `h = 32 - N` bits belong to Hosts inside that block. Block size = `2^(32 - N)` total IPs, usable hosts = `2^(32 - N) - 2` (subtract network address .all-0s and broadcast .all-1s).",
        "To merge (summarize) contiguous subnets into a supernet, write the diverging octet in binary! Example: `10.12.2.0` (2 = `00000010`) and `10.12.3.0` (3 = `00000011`) share the first 7 bits of octet 3 -> `8 + 8 + 7 = /23` -> `10.12.2.0/23`!",
        "TCP ensures reliable in-order byte stream via 3-way handshake (SYN, SYN-ACK, ACK), sequence numbers, sliding window flow control (`rwnd`), and congestion control (`cwnd`). In Slow Start, `cwnd` increases by 1 MSS per ACK -> **doubles every RTT** until `ssthresh`, then enters Congestion Avoidance (+1 MSS per RTT)."
      ],
      workedExample: "`192.168.4.0/26`: Host bits = 32 - 26 = 6 -> Block size = 64. Subnets: .0-.63, .64-.127, .128-.191, .192-.255. Usable hosts/subnet = 62.",
      shortNotes: [
        "Sliding Window Efficiency = N / (1 + 2a), where N = sender window, a = T_prop / T_trans",
        "Ports: HTTP 80, HTTPS 443, SSH 22, DNS 53 (UDP query / TCP zone), SMTP 25, DHCP 67/68",
        "ARP resolves IP -> MAC (Layer 2 broadcast on LAN); DNS resolves Domain -> IP (UDP 53)",
        "TCP sequence wraps -> sliding window max seq space: Go-Back-N `<= 2^k - 1`, Selective Repeat `<= 2^(k-1)`"
      ],
      trap: "Trap: In TCP Slow Start, students often think `cwnd` doubles on EVERY ACK — wrong! It adds +1 MSS per ACK, which sums to doubling over ONE full RTT."
    },
    {
      id: "sg-math-la-prob",
      topic: "Linear Algebra, Calculus & Probability (GATE DA + CS + ML Backbone)",
      badge: "Math Core",
      detailedConcept: [
        "An n×n matrix A transforms space. Vectors unchanged in direction satisfy `A v = λ v` (eigenvectors `v != 0`, eigenvalues `λ`). Two magical shortcuts eliminate 90% of algebra: Trace(A) = sum of eigenvalues, Determinant(A) = product of eigenvalues. And if `A` has eigenvalue `λ`, polynomial matrix `p(A)` has eigenvalue `p(λ)`!",
        "Real Symmetric matrices (`A^T = A`, like covariance matrices in PCA!) have ONLY real eigenvalues AND eigenvectors from distinct eigenvalues are ALWAYS orthogonal (`90 deg`). By the Rayleigh Quotient theorem, `max_{||x||=1} x^T A x = λ_max(A)`.",
        "Rank-Nullity Theorem (`rank(A) + nullity(A) = cols(A)`) tells you instantly when `Ax = 0` has non-trivial (infinitely many) solutions: whenever `nullity(A) > 0`, i.e., `0` is an eigenvalue or `det(A) = 0`!"
      ],
      workedExample: "Markov Expectation (GATE DA): Expected throws of fair coin/die until pattern 'EE' (even twice): State 0 `v0 = 1 + 0.5*v1 + 0.5*v0 => v0 = 2 + v1`; State 1 `v1 = 1 + 0.5*(0) + 0.5*v0` => Solve: `v0 = 6`!",
      shortNotes: [
        "Projection/Centering matrix (`P^2 = P`, e.g., `I - (1/n)11^T`): eigenvalues can ONLY be 0 or 1!",
        "Bayes' Theorem: Posterior `P(Y|X) ∝ Likelihood P(X|Y) * Prior P(Y)`",
        "Expectation linear ALWAYS: `E[aX + bY] = aE[X] + bE[Y]` (even if dependent!); Variance `Var(aX) = a^2 Var(X)`",
        "SVD exists for ANY m×n matrix: `A = U Σ V^T`, where `U, V` orthogonal & `σ_i = sqrt(λ_i(A^T A))`"
      ],
      trap: "Trap: `Var(X - Y) = Var(X) + Var(Y)` when independent — you ADD variances, NEVER subtract them (`(-1)^2 = +1`)!"
    }
  ],

  aiml: [
    {
      id: "sg-aiml-core",
      topic: "Supervised vs Unsupervised ML, Regularization & Bias-Variance",
      badge: "AI/ML Foundations",
      detailedConcept: [
        "Bias is error from overly rigid assumptions (Underfitting: high train & test error, e.g. fitting a line to quadratic curve). Variance is sensitivity to noise in training rows (Overfitting: ~0 train error, awful test error). Total Expected Error = Bias^2 + Variance + Irreducible Noise.",
        "Regularization penalizes huge weights to curb Variance: Ridge (`L2: λ Σ w_i^2`) shrinks all weights smoothly toward 0 (great for correlated features); Lasso (`L1: λ Σ |w_i|`) pushes weak weights to EXACT ZERO (automatic feature selection!).",
        "Naive Bayes predicts `argmax_y P(y) Π P(x_i | y)` assuming features are conditionally independent given class `y` (generative model, very data-efficient: only `2K + 1` params for K binary features in 2-class!)."
      ],
      workedExample: "Logistic Regression outputs probability `p = σ(w·x + b) = 1 / (1 + e^-z)` trained by minimizing Binary Cross-Entropy (never MSE, which is non-convex for sigmoid!).",
      shortNotes: [
        "Data Leakage Guard: ALWAYS split train/test FIRST -> `fit_transform(X_train)` -> ONLY `.transform(X_test)`!",
        "Generative models (Naive Bayes, GMM, VAE) learn `P(X,Y)` | Discriminative (LogReg, SVM, Neural Nets) learn `P(Y|X)`",
        "Bagging (Random Forest -> parallel trees -> reduces VARIANCE) vs Boosting (XGBoost/AdaBoost -> sequential residual fixes -> reduces BIAS)",
        "PCA maximizes projected variance along orthogonal eigenvectors of centered Covariance Matrix `X^T X / n`"
      ],
      trap: "Trap: Tree-based models (Decision Tree, Random Forest, XGBoost) DO NOT need feature scaling (`StandardScaler`), whereas Linear/Logistic/SVM/KNN/K-Means/Neural Nets REQUIRE scaling!"
    },
    {
      id: "sg-dl-genai",
      topic: "Neural Networks, Backprop, Transformers & LLM/RAG Architecture",
      badge: "GenAI & 25 LPA AI",
      detailedConcept: [
        "A Deep Network alternates linear layers `Z = W X + b` with non-linear activations (`ReLU(x)=max(0,x)`, `GELU`). Without non-linearity, stacking 100 linear layers collapses into ONE single linear matrix!",
        "Transformers replaced sequential RNNs using Scaled Dot-Product Self-Attention: `Attention(Q,K,V) = softmax((Q K^T) / sqrt(d_k)) V`. Scaling by `sqrt(d_k)` stops large dot products from pushing softmax into zero-gradient flat zones.",
        "RAG (Retrieval-Augmented Generation) grounds an LLM in fresh/private facts without retraining weights: (1) Chunk docs -> (2) Embed chunks into vectors (Vector DB) -> (3) Hybrid/cosine top-K retrieve for user query -> (4) Rerank & stuff into system prompt -> (5) Generate cited answer."
      ],
      workedExample: "LoRA Fine-Tuning instead of updating full 4096×4096 weights `W` (16.7M params), freezes `W` and trains low-rank `A (4096×8)` + `B (8×4096)` = 65K params (>250× parameter reduction!).",
      shortNotes: [
        "PyTorch 5-Step Loop: `zero_grad()` -> `out = model(x)` -> `loss = crit(out, y)` -> `loss.backward()` -> `step()`",
        "Vanishing Gradients fix: ReLU/GELU + Residual Skip Connections (`x + F(x)`) + LayerNorm/BatchNorm",
        "When to use Prompting vs RAG vs Fine-Tuning: Tone/Format -> Prompt; Private/Live Facts -> RAG; Domain Style/Speed -> LoRA Fine-Tune",
        "MCP (Model Context Protocol) standardizes how LLMs discover tools/resources safely vs fragile custom glue"
      ],
      trap: "Trap: During evaluation in PyTorch, omitting `model.eval()` and `with torch.no_grad():` leaves Dropout active and wastes GPU RAM tracking unused gradients!"
    }
  ],

  gate25: [
    {
      id: "sg-gate-coa-toc",
      topic: "COA (Pipelining & Cache) + TOC & Compiler Design Shortcuts",
      badge: "GATE CS High-Weightage",
      detailedConcept: [
        "Instruction Pipelining divides each instruction into k stages. Pipeline clock cycle = `max(stage delays) + inter-stage latch delay`. Executing n independent instructions without stalls takes `(k + n - 1)` cycles (steady-state throughput approaches 1 instruction/cycle, speedup approaches `k`).",
        "Cache Mapping breaks Physical Address into `[Tag | Set Index (or Line Index) | Block Offset]`. Offset bits = `log2(Block Size)`. Number of Sets = `Total Cache Blocks / Associativity`. Tag bits = `Physical Addr Bits - Index Bits - Offset Bits`. Increasing associativity cuts conflict misses at the cost of parallel tag comparators.",
        "Chomsky Hierarchy strict containment: Regular (DFA/NFA/RegEx) ⊂ DCFL (DPDA, deterministic) ⊂ CFL (NPDA, CFG) ⊂ CSL ⊂ Recursive (Decidable TM) ⊂ Recursively Enumerable (Halting TM). Regular languages are closed under EVERYTHING (union, intersect, complement, Kleene star, reversal); CFLs are NOT closed under Intersection or Complement!",
        "Parser Power Hierarchy: `LL(1) < LR(0) < SLR(1) < LALR(1) < CLR(1)`. Merging LR(1) states to build LALR(1) can introduce Shift-Reduce conflicts, NEVER new Reduce-Reduce conflicts!"
      ],
      workedExample: "5-stage pipeline `[150, 120, 150, 160, 140]` ns + 5 ns register delay -> Cycle = `max(stages)+5 = 165 ns`. For 100 instructions: `(5 + 100 - 1) * 165 = 104 * 165 = 17,160 ns`!",
      shortNotes: [
        "Ambiguous grammar can NEVER be LL(1) or LR(k)!",
        "Left-recursive grammar can NEVER be LL(1) — eliminate left recursion & left-factor first",
        "6-state NFA converts to DFA with AT MOST 2^6 = 64 states (so minimal DFA can NEVER have >= 65 states!)",
        "IEEE-754 Single Precision (32-bit): 1 Sign | 8 Exponent (Bias 127) | 23 Mantissa (value `(-1)^S * 1.M * 2^(E-127)`)"
      ],
      trap: "Trap: Decidable != Recognizable (RE)! Halting problem `H_TM` is RE (semi-decidable) but NOT Decidable, whereas its complement `complement(H_TM)` is NOT even RE!"
    }
  ]
};

// Unified flat list feeding the Searchable Exam Shortcut & Complete Short Notes Library
export const COMPLETE_SHORT_NOTES_CATALOG = Object.entries(MODULE_STUDY_GUIDES).flatMap(([domain, items]) =>
  items.map((item) => ({
    domain,
    ...item,
  }))
);

// Normalized lookup across BOTH Deep Study Guides AND base Foundation Lessons so completing ANY concept puts it in Short Notes!
export const ALL_PINNABLE_SHORT_NOTES = [
  ...COMPLETE_SHORT_NOTES_CATALOG,
  ...APTITUDE_LESSONS.map((l) => ({
    id: l.id,
    domain: "aptitude",
    topic: l.title,
    badge: `Quant Lesson • ${l.level || "From Zero"}`,
    detailedConcept: [l.bigIdea, ...(l.fromScratch || [])],
    workedExample: l.workedExample
      ? `${l.workedExample.question} -> ${(l.workedExample.steps || []).join(" ")}`
      : "",
    shortNotes: [l.bigIdea, ...(l.fromScratch || []).slice(0, 3)],
    trap: l.trap || "",
  })),
  ...REASONING_LESSONS.map((l) => ({
    id: l.id,
    domain: "reasoning",
    topic: l.title,
    badge: "Reasoning Lesson",
    detailedConcept: [l.bigIdea, ...(l.steps || [])],
    workedExample: l.example || "",
    shortNotes: [l.bigIdea, ...(l.steps || []).slice(0, 3)],
    trap: "",
  })),
  ...CODING_FOUNDATIONS.map((f) => ({
    id: f.id,
    domain: "coding",
    topic: f.title,
    badge: `Coding Base • ${f.level || "Zero"}`,
    detailedConcept: [f.summary, ...(f.points || [])],
    workedExample: f.miniTrace || "",
    shortNotes: [f.summary, ...(f.points || []).slice(0, 3)],
    trap: "",
  })),
];
