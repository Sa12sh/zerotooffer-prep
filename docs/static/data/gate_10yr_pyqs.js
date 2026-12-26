// 10-Year Traceable GATE CSE (2017–2026) & GATE Data Science + AI (2024–2026) Vault.
// Note on exam history: GATE CSE ran all 10 years (2017–2026); GATE DA launched as a dedicated paper in 2024 (2024–2026).

export const GATE_OFFICIAL_PDF_VOLUMES = [
  {
    id: "go-cs-v1",
    title: "GATEOverflow CSE Complete Vol. 1 PDF",
    scope: "Gen Aptitude, Discrete Math, Digital Logic, COA, C & Data Structures (30+ Years Official Key Compendium)",
    tag: "1,000+ Official Qs Free",
    url: "https://github.com/GATEOverflow/GO-PDFs/releases/download/gatecse-2027/filter1_volume1.pdf"
  },
  {
    id: "go-cs-v2",
    title: "GATEOverflow CSE Complete Vol. 2 PDF",
    scope: "Algorithms, TOC, Compiler Design, Operating Systems, DBMS & Computer Networks (Official Keys + Community Proofs)",
    tag: "Full Core CS PDF",
    url: "https://github.com/GATEOverflow/GO-PDFs/releases/download/gatecse-2027/filter1_volume2.pdf"
  },
  {
    id: "go-da-full",
    title: "GATEOverflow DA Complete Book PDF (DS + AI/ML)",
    scope: "All Official GATE DA Papers & Solutions: Probability, Linear Algebra, Calculus, Python DSA, DBMS, ML & AI",
    tag: "Complete GATE DA",
    url: "https://github.com/GATEOverflow/GO-PDFs/releases/download/gateda-2027/da.pdf"
  },
  {
    id: "go-em-full",
    title: "GATE Engineering Mathematics Compendium PDF",
    scope: "Discrete Math, Linear Algebra, Calculus & Probability across all official GATE papers",
    tag: "All Math PYQs",
    url: "https://github.com/GATEOverflow/GO-PDFs/releases/download/gate-2027-common/em.pdf"
  },
  {
    id: "go-apt-full",
    title: "GATE General Aptitude Volume 1 PDF",
    scope: "Quant, Analytical Reasoning & Verbal GA 15-mark scoring questions across streams",
    tag: "15-Mark GA Prep",
    url: "https://github.com/GATEOverflow/GO-PDFs/releases/download/cat-2026/aptitude-volume1.pdf"
  },
  {
    id: "practice-pyq-db",
    title: "PracticePYQ Interactive 1,600+ GATE DB",
    scope: "Filter official GATE CS & DA questions year-by-year and subject-by-subject interactively",
    tag: "1,600+ Interactive DB",
    url: "https://practicepyq.com/"
  }
];

export const GATE_10YR_INDEX = [
  {
    year: 2026,
    institute: "IIT Guwahati",
    streams: ["CS (Set 1 & 2)", "DA (Data Science & AI)"],
    daAvailable: true,
    focus: "LL(1) & NFA-DFA bounds, Orthogonal PCA eigenvectors, Centering matrix Rayleigh quotient",
    officialUrl: "https://gate2026.iitg.ac.in/",
    archiveUrl: "https://gateoverflow.in/previous-years"
  },
  {
    year: 2025,
    institute: "IIT Roorkee",
    streams: ["CS (Set 1 & 2)", "DA (Data Science & AI)"],
    daAvailable: true,
    focus: "Virtual address page-table sizing, TCP handshake flags, Naive Bayes error & Matrix polynomials",
    officialUrl: "https://gate2025.iitr.ac.in/",
    archiveUrl: "https://gateoverflow.in/previous-years"
  },
  {
    year: 2024,
    institute: "IISc Bengaluru",
    streams: ["CS (Set 1 & 2)", "DA (Inaugural Year!)"],
    daAvailable: true,
    focus: "CIDR aggregation, OS mandatory context-switch MSQ, Markov chains & Naive Bayes parameters",
    officialUrl: "https://gate2024.iisc.ac.in/",
    archiveUrl: "https://gateoverflow.in/previous-years"
  },
  {
    year: 2023,
    institute: "IIT Kanpur",
    streams: ["CS"],
    daAvailable: false,
    focus: "Thread context switch MSQ, Pipelining NAT, Persistent HTTP + Pipelining RTT & Universal Hashing",
    officialUrl: "https://gate.iitk.ac.in/",
    archiveUrl: "https://gateoverflow.in/previous-years"
  },
  {
    year: 2022,
    institute: "IIT Kharagpur",
    streams: ["CS"],
    daAvailable: false,
    focus: "LRU fault ratio NAT, Branch predictor CPI speedup & LALR(1) vs LR(1) conflict theorems",
    officialUrl: "https://gate.iitkgp.ac.in/",
    archiveUrl: "https://gateoverflow.in/previous-years"
  },
  {
    year: 2021,
    institute: "IIT Bombay",
    streams: ["CS (Set 1 & 2 • First MSQ Year)"],
    daAvailable: false,
    focus: "Pipeline register latch timing & LL(1) parsing table derivations",
    officialUrl: "https://www.iitb.ac.in/",
    archiveUrl: "https://gateoverflow.in/previous-years"
  },
  {
    year: 2020,
    institute: "IIT Delhi",
    streams: ["CS"],
    daAvailable: false,
    focus: "B+ Tree index disk I/O depth, Complete-graph MST weight & MST edge-addition complexity",
    officialUrl: "https://gate.iitd.ac.in/",
    archiveUrl: "https://gateoverflow.in/previous-years"
  },
  {
    year: 2019,
    institute: "IIT Madras",
    streams: ["CS"],
    daAvailable: false,
    focus: "Conditional fork() process tree count & Randomized Quicksort worst-split probability",
    officialUrl: "https://www.iitm.ac.in/",
    archiveUrl: "https://gateoverflow.in/previous-years"
  },
  {
    year: 2018,
    institute: "IIT Guwahati",
    streams: ["CS"],
    daAvailable: false,
    focus: "TCP Slow Start RTT doubling, ER cardinality/total-participation, Cache Tag bits & MST multiplicity",
    officialUrl: "https://www.iitg.ac.in/",
    archiveUrl: "https://gateoverflow.in/previous-years"
  },
  {
    year: 2017,
    institute: "IIT Roorkee",
    streams: ["CS (Set 1 & 2)"],
    daAvailable: false,
    focus: "2-way LRU conflict misses NAT, Wound-Wait concurrency guarantees & BST height bounds",
    officialUrl: "https://www.iitr.ac.in/",
    archiveUrl: "https://gateoverflow.in/previous-years"
  }
];

export const GATE_10YR_PYQS = [
  // ==================== 2026 ====================
  {
    id: "g26-cs-1",
    year: 2026,
    stream: "CS",
    paperTag: "GATE CS 2026 (IIT Guwahati)",
    subject: "TOC & Compilers",
    type: "MSQ",
    marks: 2,
    question: "Let M be a Non-deterministic Finite Automaton (NFA) with 6 states over a finite alphabet. Which of the following CANNOT be the number of states in an equivalent minimal Deterministic Finite Automaton (DFA)?",
    options: ["1", "32", "65", "128"],
    answerIndices: [2, 3],
    shortNote: "An n-state NFA converts via Subset Construction to a DFA of at most 2^n states; minimization never adds states.",
    stepByStep: [
      "Step 1: Subset (powerset) construction builds subsets of the 6 NFA states -> maximum reachable states = 2^6 = 64.",
      "Step 2: DFA state minimization only merges indistinguishable states -> minimal DFA state count MUST lie in [1, 64].",
      "Step 3: 1 (e.g., Σ* language) and 32 are <= 64 and achievable. Both 65 and 128 exceed 64, so BOTH are impossible."
    ],
    trap: "Traps students into picking only 128 — GATE MSQs award 0 partial credit if 65 is missed!"
  },
  {
    id: "g26-cs-2",
    year: 2026,
    stream: "CS",
    paperTag: "GATE CS 2026 (IIT Guwahati)",
    subject: "TOC & Compilers",
    type: "MCQ",
    marks: 1,
    question: "Which one of the following statements is TRUE regarding LL(1) parsers?",
    options: [
      "An LL(1) parser uses backtracking during derivation",
      "For a grammar to be LL(1), it must be left-recursive",
      "For a grammar to be LL(1), it must be left-factored",
      "LL(1) parsers are strictly more powerful than SLR(1) parsers"
    ],
    answerIndex: 2,
    shortNote: "LL(1) is predictive (no backtracking), forbids left recursion, requires left factoring, and is strictly weaker than SLR(1).",
    stepByStep: [
      "(A) False: LL(1) uses a deterministic parsing table with 1 lookahead symbol — zero backtracking.",
      "(B) False: Left recursion (A -> Aα | β) puts a top-down LL(1) parser into infinite recursion.",
      "(C) TRUE: Shared prefixes across productions (A -> αβ | αγ) force lookahead clashes unless left-factored.",
      "(D) False: LL(1) ⊂ SLR(1) — bottom-up SLR parsers handle left-recursive grammars cleanly."
    ],
    trap: "Confusing 'left-recursive' (strictly forbidden) with 'left-factored' (mandatory)."
  },
  {
    id: "g26-da-1",
    year: 2026,
    stream: "DA",
    paperTag: "GATE DA 2026 (IIT Guwahati)",
    subject: "AI/ML & Linear Algebra",
    type: "NAT",
    marks: 1,
    question: "Principal Component Analysis (PCA) is applied to reduce a dataset from 100 features to 10 principal components. What is the angle (in degrees) between the 1st principal component direction and the 10th principal component direction?",
    natAnswer: 90,
    natMin: 90,
    natMax: 90,
    shortNote: "PCA eigenvectors of the real symmetric covariance matrix Σ = (1/n) X^T X are mutually orthogonal -> 90 degrees apart.",
    stepByStep: [
      "Step 1: After mean-centering data X, the sample covariance matrix Σ is real and symmetric (Σ^T = Σ).",
      "Step 2: By the Spectral Theorem, eigenvectors of any real symmetric matrix along principal directions form an orthonormal basis.",
      "Step 3: Therefore w_1 · w_10 = 0 => cos(θ) = 0 => θ = 90 degrees."
    ],
    trap: "Don't overthink '1st vs 10th' ordering — ALL distinct principal directions are pairwise perpendicular (90 degrees)."
  },
  {
    id: "g26-da-2",
    year: 2026,
    stream: "DA",
    paperTag: "GATE DA 2026 Q.65 (IIT Guwahati)",
    subject: "AI/ML & Linear Algebra",
    type: "NAT",
    marks: 2,
    question: "Let 1 = (1, 1, ..., 1)^T in R^n (n >= 2), and let A = I_n - (1/n) * 1 * 1^T be the centering projection matrix. What is the maximum value of x^T A x over all unit vectors S = {x in R^n | x^T x = 1}?",
    natAnswer: 1,
    natMin: 1,
    natMax: 1,
    shortNote: "Max Rayleigh quotient x^T A x for ||x||=1 equals λ_max(A). Since A^2 = A (projection), eigenvalues are only 0 and 1!",
    stepByStep: [
      "Step 1: Verify A^2 = (I - (1/n)11^T)^2 = I - (2/n)11^T + (1/n^2)1(1^T 1)1^T = I - (2/n)11^T + (1/n)11^T = A.",
      "Step 2: Any idempotent matrix (A^2 = A) satisfies λ^2 = λ => eigenvalues can ONLY be 0 or 1.",
      "Step 3: Since n >= 2, choose any unit vector x with sum of components 0 (e.g. [1, -1, 0, ...]/√2). Then 1^T x = 0 -> Ax = x -> λ = 1 exists.",
      "Step 4: By Rayleigh Quotient theorem, max_{||x||=1} x^T A x = λ_max(A) = 1."
    ],
    trap: "Computing n×n determinants by hand instead of recognizing idempotence A^2 = A."
  },

  // ==================== 2025 ====================
  {
    id: "g25-cs-1",
    year: 2025,
    stream: "CS",
    paperTag: "GATE CS 2025 Set 1 (IIT Roorkee)",
    subject: "Operating Systems",
    type: "MCQ",
    marks: 1,
    question: "Consider a demand paging system with 32-bit logical address, 20-bit physical address, and page size 2048 bytes (byte-addressable). What is the maximum number of entries in a process's single-level page table?",
    options: ["2^21", "2^20", "2^11", "2^9"],
    answerIndex: 0,
    shortNote: "Page Table Entries = 2^(Logical Addr Bits - Offset Bits). Physical address bits determine RAM frame count & PTE width, NOT table length!",
    stepByStep: [
      "Step 1: Page size = 2048 bytes = 2^11 bytes => Page Offset = 11 bits.",
      "Step 2: Logical (Virtual) address = 32 bits => Virtual Page Number (VPN) = 32 - 11 = 21 bits.",
      "Step 3: Maximum virtual pages = 2^21, so a single-level page table holds 2^21 entries."
    ],
    trap: "Distractor 2^9 (= 2^(20-11)) counts PHYSICAL frames, NOT page table entries!"
  },
  {
    id: "g25-cs-2",
    year: 2025,
    stream: "CS",
    paperTag: "GATE CS 2025 (IIT Roorkee)",
    subject: "Computer Networks",
    type: "MCQ",
    marks: 1,
    question: "During a standard TCP 3-way handshake, packets P1 (client -> server), P2 (server -> client), and P3 (client -> server) are exchanged. What are the (SYN, ACK) flag values in (P1, P2, P3)?",
    options: [
      "P1(SYN=1,ACK=0) • P2(SYN=1,ACK=1) • P3(SYN=0,ACK=1)",
      "P1(SYN=1,ACK=1) • P2(SYN=1,ACK=1) • P3(SYN=0,ACK=1)",
      "P1(SYN=1,ACK=0) • P2(SYN=0,ACK=1) • P3(SYN=0,ACK=1)",
      "P1(SYN=1,ACK=0) • P2(SYN=1,ACK=0) • P3(SYN=1,ACK=1)"
    ],
    answerIndex: 0,
    shortNote: "TCP 3-way handshake: SYN (1,0) -> SYN-ACK (1,1) -> ACK (0,1).",
    stepByStep: [
      "Step 1 (P1 - SYN): Client initiates connection with SYN=1, nothing to acknowledge yet (ACK=0).",
      "Step 2 (P2 - SYN-ACK): Server ACKs client's ISN (ACK=1) AND sends its own ISN (SYN=1).",
      "Step 3 (P3 - ACK): Client confirms server's ISN with SYN=0, ACK=1. Connection is ESTABLISHED."
    ],
    trap: "Leaving SYN=1 enabled on the final packet P3 after client ISN was already sent."
  },
  {
    id: "g25-da-1",
    year: 2025,
    stream: "DA",
    paperTag: "GATE DA 2025 (IIT Roorkee)",
    subject: "AI/ML & Linear Algebra",
    type: "MCQ",
    marks: 1,
    question: "Let A be an n×n real matrix whose every row sums to 1, and define B = A^3 - 2A^2 + A. Which statement about Bx = 0 is ALWAYS true?",
    options: [
      "Bx = 0 has no solution",
      "Bx = 0 has a unique trivial solution",
      "Bx = 0 has infinitely many solutions",
      "Bx = 0 has exactly two solutions"
    ],
    answerIndex: 2,
    shortNote: "Row sums = c => c is an eigenvalue with eigenvector [1,1,...,1]^T! And p(A) maps λ -> p(λ).",
    stepByStep: [
      "Step 1: If every row of A sums to 1, then A · 1 = 1 · 1, so λ = 1 is an eigenvalue of A with eigenvector v = [1, 1, ..., 1]^T.",
      "Step 2: Apply polynomial p(λ) = λ^3 - 2λ^2 + λ = λ(λ - 1)^2: Bv = p(1)v = 1(1 - 1)^2 v = 0.",
      "Step 3: Since a non-zero vector v satisfies Bx = 0, every scalar multiple c·v satisfies Bx = 0 => infinitely many solutions."
    ],
    trap: "A homogeneous linear system Bx = 0 ALWAYS has at least x = 0 ('no solution' is impossible), and nullity >= 1 guarantees infinite solutions."
  },
  {
    id: "g25-da-2",
    year: 2025,
    stream: "DA",
    paperTag: "GATE DA 2025 (IIT Roorkee)",
    subject: "AI/ML & Probability",
    type: "NAT",
    marks: 2,
    question: "A Naive Bayes classifier solves a two-class problem (y1, y2) with priors P(y1) = 1/3, P(y2) = 2/3, and likelihoods P(x | y1) = 3/4, P(x | y2) = 1/4 for a feature vector x. Using Bayes optimal classification, what is the probability of misclassifying x? (Round to 2 decimals)",
    natAnswer: 0.4,
    natMin: 0.39,
    natMax: 0.41,
    shortNote: "Bayes MAP picks argmax_y P(x|y)P(y); Misclassification probability at x equals the SMALLER normalized posterior!",
    stepByStep: [
      "Step 1: Unnormalized posteriors (joints): P(x, y1) = (3/4)(1/3) = 3/12 = 1/4; P(x, y2) = (1/4)(2/3) = 2/12 = 1/6.",
      "Step 2: Total marginal evidence P(x) = 3/12 + 2/12 = 5/12.",
      "Step 3: Normalized posteriors: P(y1 | x) = (3/12)/(5/12) = 3/5 = 0.60; P(y2 | x) = (2/12)/(5/12) = 2/5 = 0.40.",
      "Step 4: Bayes classifier outputs y1 (0.60 > 0.40). True label is y2 with probability 0.40 => Misclassification prob = 0.40."
    ],
    trap: "Reporting the unnormalized joint 2/12 = 0.17 instead of dividing by P(x) = 5/12."
  },

  // ==================== 2024 ====================
  {
    id: "g24-cs-1",
    year: 2024,
    stream: "CS",
    paperTag: "GATE CS 2024 Set 2 (IISc Bengaluru)",
    subject: "Computer Networks",
    type: "MCQ",
    marks: 1,
    question: "Which one of the following CIDR prefixes EXACTLY represents the IP address range 10.12.2.0 to 10.12.3.255?",
    options: ["10.12.2.0/23", "10.12.2.0/24", "10.12.0.0/22", "10.12.2.0/22"],
    answerIndex: 0,
    shortNote: "Convert differing octet to binary to find shared bits: 2 = 00000010, 3 = 00000011 -> 7 shared bits -> 8+8+7 = /23.",
    stepByStep: [
      "Step 1: Range covers two contiguous /24 blocks: 10.12.2.0–255 (256 IPs) and 10.12.3.0–255 (256 IPs) = 512 IPs total.",
      "Step 2: 512 = 2^9 => 9 host bits => prefix length = 32 - 9 = /23.",
      "Step 3: 3rd octet 2 = 00000010 ends in 0 on the 23rd bit, so 10.12.2.0/23 aligns cleanly from .2.0 through .3.255."
    ],
    trap: "10.12.2.0/22 spans 1024 IPs (.0.0 to .3.255) and isn't aligned at bit 22."
  },
  {
    id: "g24-cs-2",
    year: 2024,
    stream: "CS",
    paperTag: "GATE CS 2024 Set 2 Q.25 (IISc Bengaluru)",
    subject: "Operating Systems",
    type: "MSQ",
    marks: 1,
    question: "Consider a process P running on a CPU. Which of the following events will ALWAYS trigger a context switch that moves P to a non-running state?",
    options: [
      "P makes a blocking system call to read a block of data from disk",
      "P tries to access a page in swap space, resulting in a page fault",
      "An interrupt is raised by disk to deliver data requested by another process",
      "A timer interrupt is raised by hardware"
    ],
    answerIndices: [0, 1],
    shortNote: "Mandatory state exit: synchronous blocking I/O or swap page fault. External/timer interrupts MAY resume P on CPU.",
    stepByStep: [
      "(A) ALWAYS moves P to Blocked state waiting for slow disk DMA completion.",
      "(B) ALWAYS causes a major page fault — OS moves P to Blocked state while swapping the page in.",
      "(C) False: OS services ISR for another process and scheduler may immediately resume P.",
      "(D) False: On timer tick, if P's time quantum remains or Ready Queue is empty, P continues running!"
    ],
    trap: "Assuming a hardware timer interrupt ALWAYS preempts P off the CPU."
  },
  {
    id: "g24-da-1",
    year: 2024,
    stream: "DA",
    paperTag: "GATE DA 2024 (IISc Bengaluru)",
    subject: "AI/ML & Probability",
    type: "NAT",
    marks: 2,
    question: "A fair 6-sided die is thrown repeatedly independently. What is the expected number of throws needed until two CONSECUTIVE even numbers appear?",
    natAnswer: 6,
    natMin: 6,
    natMax: 6,
    shortNote: "Markov chain for consecutive 'EE' with p = 1/2 gives E0 = 1/p + 1/p^2 = 2 + 4 = 6!",
    stepByStep: [
      "Step 1: P(Even) = 3/6 = 1/2. Let v0 = expected throws from start; v1 = expected remaining throws after 1 Even.",
      "Step 2: From Start: v0 = 1 + 0.5*v1 + 0.5*v0 => 0.5*v0 = 1 + 0.5*v1 => v0 = 2 + v1.",
      "Step 3: After 1 Even: v1 = 1 + 0.5*(0) + 0.5*v0 (2nd Even finishes, Odd resets to v0).",
      "Step 4: Substitute v0 = 2 + v1: v1 = 1 + 0.5(2 + v1) = 2 + 0.5*v1 => v1 = 4 => v0 = 6."
    ],
    trap: "Confusing consecutive even ('EE' = 6) with total 2 non-consecutive evens (= 4)."
  },
  {
    id: "g24-da-2",
    year: 2024,
    stream: "DA",
    paperTag: "GATE DA 2024 (IISc Bengaluru)",
    subject: "AI/ML & Probability",
    type: "MCQ",
    marks: 1,
    question: "For a 2-class task with K binary-valued attributes (K > 2), how many independent probability parameters must a Naive Bayes classifier estimate?",
    options: ["2^K + 1", "2K + 1", "K + 1", "4K + 2"],
    answerIndex: 1,
    shortNote: "1 class prior P(Y=1) + 2 conditional Bernoulli parameters per feature (given Y=0 and Y=1) = 2K + 1.",
    stepByStep: [
      "Step 1: Binary class prior Y in {0, 1} uses 1 parameter: P(Y=1), since P(Y=0) = 1 - P(Y=1).",
      "Step 2: Conditional independence assumes P(X_1..X_K | Y) factors cleanly: each binary attribute needs P(X_i=1 | Y=0) and P(X_i=1 | Y=1) = 2 params per feature.",
      "Step 3: Total parameters = 2K + 1."
    ],
    trap: "Joint table without conditional independence would explode to 2^(K+1) - 1 parameters."
  },
  {
    id: "g24-da-3",
    year: 2024,
    stream: "DA",
    paperTag: "GATE DA 2024 Q.13 (IISc Bengaluru)",
    subject: "AI/ML & Linear Algebra",
    type: "MCQ",
    marks: 1,
    question: "Consider the 2×2 real matrix M = [[2, -1], [3, 1]]. Which statement accurately describes the eigenvalues of M?",
    options: [
      "Both eigenvalues are positive real numbers",
      "One eigenvalue is positive and the other is negative",
      "The eigenvalues are complex conjugates with non-zero imaginary part",
      "Zero is an eigenvalue of M"
    ],
    answerIndex: 2,
    shortNote: "For 2×2 matrix M, λ^2 - tr(M)λ + det(M) = 0 -> check discriminant Δ = tr(M)^2 - 4·det(M)!",
    stepByStep: [
      "Step 1: Trace(M) = 2 + 1 = 3. Determinant(M) = (2)(1) - (-1)(3) = 2 + 3 = 5.",
      "Step 2: Characteristic equation: λ^2 - 3λ + 5 = 0.",
      "Step 3: Discriminant Δ = 3^2 - 4(1)(5) = 9 - 20 = -11 < 0 => eigenvalues are complex conjugates (3 ± i√11)/2."
    ],
    trap: "Only REAL SYMMETRIC matrices (M = M^T) guarantee real eigenvalues; general real matrices can have complex pairs!"
  },
  {
    id: "g24-da-4",
    year: 2024,
    stream: "DA",
    paperTag: "GATE DA 2024 (IISc Bengaluru)",
    subject: "AI/ML & Linear Algebra",
    type: "MCQ",
    marks: 1,
    question: "Which matches (p: PCA, q: Naive Bayes, r: Logistic Regression) correctly with (i: Discriminative, ii: Dimensionality Reduction, iii: Generative)?",
    options: [
      "p -> ii, q -> iii, r -> i",
      "p -> ii, q -> i, r -> iii",
      "p -> iii, q -> ii, r -> i",
      "p -> i, q -> iii, r -> ii"
    ],
    answerIndex: 0,
    shortNote: "PCA = Dimensionality Reduction; Naive Bayes = Generative (models P(x|y)P(y)); Logistic Regression = Discriminative (models P(y|x)).",
    stepByStep: [
      "p (PCA): Unsupervised orthogonal variance projection -> Dimensionality Reduction (ii).",
      "q (Naive Bayes): Learns class-conditional likelihood P(X|Y) + prior P(Y) -> Generative model (iii).",
      "r (Logistic Regression): Directly parameterizes conditional posterior P(Y|X) -> Discriminative model (i)."
    ],
    trap: "Mistaking Naive Bayes for discriminative because we mostly use it for classification."
  },

  // ==================== 2023 ====================
  {
    id: "g23-cs-1",
    year: 2023,
    stream: "CS",
    paperTag: "GATE CS 2023 Q.33 (IIT Kanpur)",
    subject: "Computer Organization",
    type: "NAT",
    marks: 1,
    question: "A 3-stage pipelined processor has stage delays 10 ns, 20 ns, and 14 ns respectively, with zero register overhead and zero hazards. One instruction is fetched every cycle. Total time (in ns) to execute 100 instructions is ______.",
    natAnswer: 2040,
    natMin: 2040,
    natMax: 2040,
    shortNote: "Clock cycle T_p = max(stage delays) = 20 ns; Total cycles for n instructions in k stages = k + n - 1.",
    stepByStep: [
      "Step 1: Pipeline clock period T_p = max(10, 20, 14) = 20 ns.",
      "Step 2: Total cycles = k + n - 1 = 3 + 100 - 1 = 102 cycles.",
      "Step 3: Total execution time = 102 × 20 ns = 2040 ns."
    ],
    trap: "Calculating 100 × (10+20+14) = 4400 ns (non-pipelined) or forgetting the (k - 1) fill cycles -> 2000 ns."
  },
  {
    id: "g23-cs-2",
    year: 2023,
    stream: "CS",
    paperTag: "GATE CS 2023 (IIT Kanpur)",
    subject: "Operating Systems",
    type: "MSQ",
    marks: 1,
    question: "Which one or more of the following must be saved during a context switch from thread T1 to thread T2 belonging to the SAME process?",
    options: [
      "Page table base register (PTBR)",
      "Stack pointer",
      "Program counter",
      "General purpose registers"
    ],
    answerIndices: [1, 2, 3],
    shortNote: "Threads of ONE process SHARE Code, Data, Heap, Open Files & PTBR; only SP, PC, and Registers are private per thread.",
    stepByStep: [
      "(A) NOT saved: Both threads operate inside the same process virtual address space & page table (PTBR stays identical!).",
      "(B) SAVED: Each thread runs its own call stack.",
      "(C) SAVED: Each thread points to its own next instruction.",
      "(D) SAVED: Live ALU/GPR register values belong per-thread."
    ],
    trap: "Selecting PTBR — PTBR only switches across different PROCESSES."
  },
  {
    id: "g23-cs-3",
    year: 2023,
    stream: "CS",
    paperTag: "GATE CS 2023 (IIT Kanpur)",
    subject: "Algorithms & DS",
    type: "MCQ",
    marks: 1,
    question: "An adversary chooses k keys (k > m) trying to maximize collisions in an m-slot hash table. Which strategy best protects against the adversary?",
    options: [
      "Fixed Division method h(k) = k mod m",
      "Fixed Multiplication method with irrational constant A",
      "Universal hashing (random hash function chosen from a universal family at runtime)",
      "Division when k is prime, else Multiplication"
    ],
    answerIndex: 2,
    shortNote: "Any fixed deterministic hash function can be reverse-engineered; Universal Hashing randomizes h at runtime so worst-case collusion fails.",
    stepByStep: [
      "Step 1: Any deterministic hash function allows an adversary to generate k keys all hashing to slot 0 -> Θ(k) lookup time.",
      "Step 2: Universal Hashing samples h randomly at startup so Pr[h(x)=h(y)] <= 1/m for any x != y.",
      "Step 3: Expected collisions remain O(1 + k/m) regardless of adversarial key values."
    ],
    trap: "Thinking complex irrational constants stop adversaries — deterministic constants can still be pre-computed."
  },
  {
    id: "g23-cs-4",
    year: 2023,
    stream: "CS",
    paperTag: "GATE CS 2023 Q.52 (IIT Kanpur)",
    subject: "Computer Networks",
    type: "MSQ",
    marks: 2,
    question: "Clicking a URL with empty DNS cache triggers a 3-tier iterative DNS lookup (3 RTT total). Base HTML links 10 small objects on the same server. Which minimum elapsed total times are CORRECT?",
    options: [
      "7 RTT with non-persistent HTTP without parallel connections",
      "8 RTT with persistent HTTP without pipelining",
      "9 RTT with non-persistent HTTP allowing 5 parallel TCP connections",
      "6 RTT with persistent HTTP with pipelining"
    ],
    answerIndices: [2, 3],
    shortNote: "3 RTT (DNS) + 2 RTT (HTML TCP+GET) = 5 RTT base. Persistent+Pipelining adds +1 RTT -> 6 RTT. 5-parallel non-persistent adds 2 batches * 2 RTT -> 9 RTT.",
    stepByStep: [
      "Step 1: 3-level iterative DNS = 3 RTT. HTML fetch (1 RTT TCP SYN/ACK + 1 RTT GET) = 2 RTT => 5 RTT base.",
      "Step 2 (D): Persistent + Pipelining sends all 10 object GETs back-to-back over existing connection -> +1 RTT => 6 RTT (TRUE).",
      "Step 3 (C): Non-persistent 5 parallel TCP -> Batch 1 (5 objects = 2 RTT) + Batch 2 (5 objects = 2 RTT) => 5 + 4 = 9 RTT (TRUE).",
      "Step 4 (A, B False): Non-persistent serial takes 5 + 20 = 25 RTT; Persistent without pipelining takes 5 + 10 = 15 RTT."
    ],
    trap: "Forgetting non-persistent connections pay TCP handshake (1 RTT) + HTTP fetch (1 RTT) = 2 RTT per object wave."
  },

  // ==================== 2022 ====================
  {
    id: "g22-cs-1",
    year: 2022,
    stream: "CS",
    paperTag: "GATE CS 2022 Q.64 (IIT Kharagpur)",
    subject: "Operating Systems",
    type: "NAT",
    marks: 2,
    question: "A demand paging system has 4 page frames (initially empty) and uses LRU replacement on: 7, 2, 7, 3, 2, 5, 3, 4, 6, 7, 7, 1, 5, 6, 1 (15 references). Find the page fault ratio (faults / 15) up to 2 decimals.",
    natAnswer: 0.6,
    natMin: 0.58,
    natMax: 0.62,
    shortNote: "Simulate 4-frame LRU step by step -> 9 faults out of 15 references => 9/15 = 0.60.",
    stepByStep: [
      "7(M), 2(M), 7(H), 3(M), 2(H), 5(M) -> cache [7, 3, 2, 5], 4 faults.",
      "3(H), 4(M evict 7), 6(M evict 2), 7(M evict 5), 7(H) -> cache [3, 4, 6, 7], 7 faults.",
      "1(M evict 3), 5(M evict 4), 6(H), 1(H) -> 9 total faults out of 15 references.",
      "Page fault ratio = 9 / 15 = 0.60."
    ],
    trap: "Entering integer fault count 9 instead of page fault RATIO 0.60!"
  },
  {
    id: "g22-cs-2",
    year: 2022,
    stream: "CS",
    paperTag: "GATE CS 2022 (IIT Kharagpur)",
    subject: "Computer Organization",
    type: "NAT",
    marks: 2,
    question: "A 5-stage RISC CPU has ideal CPI = 1 and 30% branch instructions. X1 stalls 2 cycles on every branch. X2 adds an 80%-accurate predictor (0 stall if right, 2-cycle penalty on misprediction) at the same clock rate. Compute speedup of X2 over X1 (2 decimals).",
    natAnswer: 1.43,
    natMin: 1.42,
    natMax: 1.45,
    shortNote: "Equal clocks => Speedup = CPI_X1 / CPI_X2. Mispredict prob = 1 - Accuracy = 0.20.",
    stepByStep: [
      "Step 1: X1 stalls 2 cycles on all 30% branches => CPI_X1 = 1 + 0.30 × 2 = 1.60.",
      "Step 2: X2 mispredicts 1 - 0.80 = 20% of branches => CPI_X2 = 1 + 0.30 × 0.20 × 2 = 1.12.",
      "Step 3: Speedup = 1.60 / 1.12 = 1.4285... ≈ 1.43."
    ],
    trap: "Multiplying by accuracy 0.80 instead of misprediction penalty rate 0.20!"
  },
  {
    id: "g22-cs-3",
    year: 2022,
    stream: "CS",
    paperTag: "GATE CS 2022 (IIT Kharagpur)",
    subject: "TOC & Compilers",
    type: "MCQ",
    marks: 1,
    question: "Which statement is ALWAYS TRUE regarding bottom-up CLR(1) and LALR(1) parsers?",
    options: [
      "Merging CLR(1) states to construct LALR(1) NEVER introduces a new Shift-Reduce conflict",
      "Merging CLR(1) states to construct LALR(1) NEVER introduces a new Reduce-Reduce conflict",
      "LALR(1) always accepts strictly more languages than CLR(1)",
      "Ambiguous grammars can still be SLR(1) without conflicts"
    ],
    answerIndex: 0,
    shortNote: "Merging same-core CLR(1) states CANNOT create Shift-Reduce conflicts (shift depends only on core!) — it CAN create Reduce-Reduce conflicts!",
    stepByStep: [
      "Step 1: Suppose merged LALR(1) state has a Shift on 'a' and Reduce [A->α·, a]. Since merged states share identical LR(0) cores, the original CLR(1) state containing [A->α·, a] ALSO contained [B->β·aγ] -> so CLR(1) ALREADY had that SR conflict!",
      "Step 2: Conversely, merging {[A->α·, a], [B->β·, b]} with {[A->α·, b], [B->β·, a]} creates a brand-new Reduce-Reduce conflict on a and b!",
      "Step 3: Therefore Option (A) is ALWAYS TRUE."
    ],
    trap: "Classic reversed theorem — memorize: LALR merging can add RR conflicts, NEVER SR conflicts!"
  },

  // ==================== 2021 ====================
  {
    id: "g21-cs-1",
    year: 2021,
    stream: "CS",
    paperTag: "GATE CS 2021 Set 1 (IIT Bombay)",
    subject: "Computer Organization",
    type: "NAT",
    marks: 2,
    question: "A 5-stage pipeline has stage delays 150, 120, 150, 160, and 140 ns. Inter-stage pipeline registers add 5 ns delay each. Total time (in ns) to execute 100 independent instructions with no stalls is ______.",
    natAnswer: 17160,
    natMin: 17160,
    natMax: 17160,
    shortNote: "T_p = max(stage delay) + latch delay = 160 + 5 = 165 ns; Cycles = 5 + 100 - 1 = 104.",
    stepByStep: [
      "Step 1: Clock period T_p = max(150, 120, 150, 160, 140) + 5 = 165 ns.",
      "Step 2: Cycles needed for n = 100 instructions on k = 5 stages = (5 + 100 - 1) = 104 cycles.",
      "Step 3: Total time = 104 × 165 = 17,160 ns."
    ],
    trap: "Forgetting the +5 ns register delay or using 100 cycles instead of 104."
  },
  {
    id: "g21-cs-2",
    year: 2021,
    stream: "CS",
    paperTag: "GATE CS 2021 Set 1 (IIT Bombay)",
    subject: "TOC & Compilers",
    type: "MCQ",
    marks: 1,
    question: "When building an LL(1) predictive parsing table for production A -> α, in which columns M[A, t] should A -> α be placed if α can derive ε (α =>* ε)?",
    options: [
      "Only columns in FIRST(α) - {ε}",
      "Columns in FIRST(α) - {ε} AND every terminal b in FOLLOW(A) (including $ if in FOLLOW(A))",
      "Only columns in FOLLOW(A)",
      "All terminal columns except $"
    ],
    answerIndex: 1,
    shortNote: "Nullable productions (α =>* ε) expand wherever FIRST(α) matches OR lookahead is in FOLLOW(A)!",
    stepByStep: [
      "Step 1: Place A -> α in M[A, a] for each terminal a in FIRST(α) - {ε}.",
      "Step 2: Whenever ε is in FIRST(α), α can vanish to empty string so A ends right before FOLLOW(A); thus also place A -> α in M[A, b] for every b in FOLLOW(A) (including $ if $ in FOLLOW(A))."
    ],
    trap: "Missing '$' when ε is nullable at start symbol S's FOLLOW set."
  },

  // ==================== 2020 ====================
  {
    id: "g20-cs-1",
    year: 2020,
    stream: "CS",
    paperTag: "GATE CS 2020 (IIT Delhi)",
    subject: "DBMS & SQL",
    type: "NAT",
    marks: 2,
    question: "A B+ tree index uses 4 KB (4096 B) disk blocks, 12-byte search key, and 8-byte block pointers. A file has 1,000,000 records (1 record per data block). What is the minimum number of disk block accesses needed to retrieve a record by key?",
    natAnswer: 4,
    natMin: 4,
    natMax: 4,
    shortNote: "Internal node capacity: 8p + 12(p-1) <= 4096 -> order p = 205. 205^3 = 8.6M > 1M => 3 index levels + 1 data block = 4 disk I/Os.",
    stepByStep: [
      "Step 1: Internal node with order p holds p block pointers and (p - 1) search keys: 8p + 12(p - 1) <= 4096 => 20p <= 4108 => max order p = 205.",
      "Step 2: Minimum height h of B+ tree to index 1,000,000 keys at max fan-out 205: level 1 = 1 root, level 2 <= 205 nodes, level 3 <= 205^2 = 42,025 leaves? Wait: 205^2 * 204 leaf keys ~ 8.6M > 1M! Wait — even 3 index levels (Root -> Internal -> Leaf) easily holds 1M keys!",
      "Step 3: Traversing Root (1) + Internal (1) + Leaf (1) = 3 index block accesses, PLUS 1 disk access to fetch actual data record block = 4."
    ],
    trap: "Returning tree height 3 and forgetting the +1 final hop from B+ leaf pointer to the actual record block!"
  },
  {
    id: "g20-cs-2",
    year: 2020,
    stream: "CS",
    paperTag: "GATE CS 2020 (IIT Delhi)",
    subject: "Algorithms & DS",
    type: "NAT",
    marks: 2,
    question: "Consider complete weighted graph G = (V, E) with V = {v1, v2, ..., v100} where every edge (vi, vj) has weight |i - j|. What is the total weight of a Minimum Spanning Tree of G?",
    natAnswer: 99,
    natMin: 99,
    natMax: 99,
    shortNote: "Consecutive vertices (vi, vi+1) each cost |i - (i+1)| = 1 (minimum possible!). 99 unit edges form a valid spanning path -> MST weight = 99.",
    stepByStep: [
      "Step 1: For distinct indices i != j, the smallest possible edge weight |i - j| is 1.",
      "Step 2: Picking the 99 chain edges (v1,v2), (v2,v3), ..., (v99,v100) connects all 100 vertices cleanly with no cycles.",
      "Step 3: Any spanning tree of 100 vertices needs 99 edges each >= 1, so 99 × 1 = 99 is provably minimum."
    ],
    trap: "Trying to apply Kruskal/Prim on all C(100,2) = 4950 edges instead of noticing edge weight lower bound >= 1."
  },
  {
    id: "g20-cs-3",
    year: 2020,
    stream: "CS",
    paperTag: "GATE CS 2020 (IIT Delhi)",
    subject: "Algorithms & DS",
    type: "MCQ",
    marks: 2,
    question: "Let G = (V, E) be a weighted undirected graph and T be an MST maintained as adjacency lists. When a new weighted edge (u, v) is added to G, what is the worst-case time complexity to check if T is STILL an MST?",
    options: ["Θ(|E| + |V|)", "Θ(|E| · |V|)", "Θ(|E| log |V|)", "Θ(|V|)"],
    answerIndex: 3,
    shortNote: "Adding (u,v) creates a unique cycle in T! Scan the u-v path in tree T (O(|V|) edges!) to check if w(u,v) >= max edge weight on that path.",
    stepByStep: [
      "Step 1: A tree T has exactly |V| - 1 edges.",
      "Step 2: By the MST Cycle Property, adding edge (u, v) beats T if and only if w(u, v) < w_max on the unique u->v path inside T.",
      "Step 3: BFS/DFS inside T ONLY (ignoring remaining edges of G!) traverses <= |V| - 1 edges -> Θ(|V|) time."
    ],
    trap: "Running full Kruskal/Prim from scratch in Θ(|E| log |V|) instead of scanning ONLY tree T!"
  },

  // ==================== 2019 ====================
  {
    id: "g19-cs-1",
    year: 2019,
    stream: "CS",
    paperTag: "GATE CS 2019 (IIT Madras)",
    subject: "Operating Systems",
    type: "NAT",
    marks: 2,
    question: "In C on Unix: `for (i = 0; i < 10; i++) if (i % 2 == 0) fork();`. How many TOTAL CHILD processes are created?",
    natAnswer: 31,
    natMin: 31,
    natMax: 31,
    shortNote: "fork() executes only on i = 0, 2, 4, 6, 8 (5 times). Total processes = 2^5 = 32; Child processes = 32 - 1 = 31.",
    stepByStep: [
      "Step 1: `i % 2 == 0` holds strictly 5 times during loop 0..9 (i = 0, 2, 4, 6, 8).",
      "Step 2: Every active process continues through subsequent loop stages, doubling total process count on each fork(): 1 -> 2 -> 4 -> 8 -> 16 -> 32 = 2^5 total processes.",
      "Step 3: Subtract the 1 original parent process => 32 - 1 = 31 child processes created."
    ],
    trap: "Two classic errors: entering 2^10 - 1 = 1023 (ignoring `if (i%2==0)`) OR entering 32 (forgetting to exclude the parent!)."
  },
  {
    id: "g19-cs-2",
    year: 2019,
    stream: "CS",
    paperTag: "GATE CS 2019 (IIT Madras)",
    subject: "Algorithms & DS",
    type: "NAT",
    marks: 1,
    question: "An array of n = 25 distinct elements is sorted using Randomized Quicksort where pivot is chosen uniformly at random. What is the probability that the pivot ends up creating the WORST-CASE split (0 and 24 elements) in the first round?",
    natAnswer: 0.08,
    natMin: 0.075,
    natMax: 0.085,
    shortNote: "Worst split (sizes 0 and n-1) occurs IFF either the minimum or maximum element is picked as pivot => Prob = 2 / n.",
    stepByStep: [
      "Step 1: Choosing the smallest element produces subarrays of sizes 0 and n-1.",
      "Step 2: Choosing the largest element produces subarrays of sizes n-1 and 0.",
      "Step 3: Out of n = 25 equally likely elements, 2 give worst split => Prob = 2 / 25 = 0.08."
    ],
    trap: "Returning 1/25 = 0.04 and forgetting BOTH min and max create maximally unbalanced 0/(n-1) splits."
  },

  // ==================== 2018 ====================
  {
    id: "g18-cs-1",
    year: 2018,
    stream: "CS",
    paperTag: "GATE CS 2018 (IIT Guwahati)",
    subject: "Computer Networks",
    type: "MCQ",
    marks: 1,
    question: "Consider TCP Slow Start statements: (i) cwnd increases by 2 MSS per ACK; (ii) cwnd doubles on every ACK; (iii) cwnd increases by 1 MSS every RTT; (iv) cwnd approximately doubles every RTT. Which option is correct?",
    options: [
      "Only (ii) and (iii) are true",
      "Only (i) and (iii) are true",
      "Only (iv) is true",
      "Only (i) and (iv) are true"
    ],
    answerIndex: 2,
    shortNote: "In Slow Start, each ACK adds +1 MSS to cwnd -> across one full RTT of W segments, cwnd grows from W to 2W (doubles every RTT!).",
    stepByStep: [
      "(i) False: cwnd increments by 1 MSS (not 2 MSS) on each ACK.",
      "(ii) False: Increment is additive per ACK (+1 MSS), NOT doubling per single ACK.",
      "(iii) False: +1 MSS per RTT describes Congestion Avoidance (linear phase), NOT Slow Start.",
      "(iv) TRUE: Receiving W ACKs inside 1 RTT adds W MSS -> cwnd doubles exponentially once per RTT."
    ],
    trap: "Confusing 'per ACK' growth (+1 MSS) with 'per RTT' aggregate growth (doubles)."
  },
  {
    id: "g18-cs-2",
    year: 2018,
    stream: "CS",
    paperTag: "GATE CS 2018 (IIT Guwahati)",
    subject: "DBMS & SQL",
    type: "MCQ",
    marks: 1,
    question: "In an ER diagram, R is a many-to-one relationship from entity set E1 to E2. Both E1 and E2 participate totally in R, and |E1| > |E2|. Which statement is ALWAYS true?",
    options: [
      "Every entity in E1 is associated with AT LEAST TWO entities in E2",
      "Every entity in E1 is associated with EXACTLY ONE entity in E2",
      "Every entity in E2 is associated with AT MOST ONE entity in E1",
      "R is necessarily a one-to-one relationship"
    ],
    answerIndex: 1,
    shortNote: "Many-to-One (E1 -> E2) = at most 1 in E2; Total participation of E1 = at least 1 in E2 => Combined = EXACTLY 1!",
    stepByStep: [
      "Step 1: Many-to-one (N:1 from E1 to E2) means each E1 entity maps to AT MOST 1 entity in E2 (a mathematical function E1 -> E2).",
      "Step 2: Total participation of E1 guarantees every E1 entity participates AT LEAST once.",
      "Step 3: At most 1 AND at least 1 = EXACTLY ONE entity in E2 for every entity in E1."
    ],
    trap: "By Pigeonhole Principle some E2 maps to >= 2 in E1 (opposite of option C!), while E1 ALWAYS maps to exactly 1 in E2."
  },
  {
    id: "g18-cs-3",
    year: 2018,
    stream: "CS",
    paperTag: "GATE CS 2018 (IIT Guwahati)",
    subject: "Computer Organization",
    type: "MCQ",
    marks: 1,
    question: "A byte-addressable computer has a physical address space of 2^P bytes, cache data capacity of 2^N bytes, block size of 2^M bytes, and K-way set associativity. How many bits are required for the Cache TAG field?",
    options: [
      "P - N + log2(K)",
      "P - N - log2(K)",
      "P - M + log2(K)",
      "N - M - log2(K)"
    ],
    answerIndex: 0,
    shortNote: "Offset = M bits; Cache blocks = 2^(N-M); Sets = 2^(N-M)/K -> Index = N - M - log2(K). Block size M cancels out cleanly in Tag = P - N + log2(K)!",
    stepByStep: [
      "Step 1: Total physical address bits = log2(2^P) = P bits.",
      "Step 2: Block offset bits = log2(2^M) = M bits. Total cache lines = 2^N / 2^M = 2^(N - M).",
      "Step 3: Number of sets = Lines / K = 2^(N - M) / K => Set Index bits = N - M - log2(K).",
      "Step 4: Tag bits = P - (Index + Offset) = P - (N - M - log2(K) + M) = P - N + log2(K)."
    ],
    trap: "Including M inside the final Tag expression — notice M always cancels between Index and Offset!"
  },

  // ==================== 2017 ====================
  {
    id: "g17-cs-1",
    year: 2017,
    stream: "CS",
    paperTag: "GATE CS 2017 Set 1 (IIT Roorkee)",
    subject: "Computer Organization",
    type: "NAT",
    marks: 2,
    question: "A 2-way set-associative cache has 256 blocks using LRU replacement. The main memory block sequence (0, 128, 256, 128, 0, 128, 256, 128, 1, 129, 257, 129, 1, 129, 257, 129) is executed 10 times. How many total CONFLICT misses occur?",
    natAnswer: 76,
    natMin: 76,
    natMax: 76,
    shortNote: "256 blocks / 2-way = 128 sets! First iteration has 3 compulsory misses per set (0,128,256 & 1,129,257), leaving 4 conflict misses in Iter 1 + 8 per Iter 2..10 = 76.",
    stepByStep: [
      "Step 1: Sets = 256 / 2 = 128 sets (Set Index = block mod 128). {0, 128, 256} map to Set 0 (3 blocks fighting for 2 ways!); {1, 129, 257} map to Set 1.",
      "Step 2: Iteration 1 on Set 0: 0(comp), 128(comp), 256(comp, evict 0), 128(HIT), 0(CONFLICT #1 evict 256), 128(HIT), 256(CONFLICT #2 evict 0), 128(HIT) => 2 conflict misses (+ 2 symmetric in Set 1 = 4 conflict misses in Iter 1).",
      "Step 3: Iterations 2..10 (9 rounds): Set 0 starts with [256, 128] loaded -> accesses 0(M), 128(H), 256(M), 128(H), 0(M), 128(H), 256(M), 128(H) = 4 conflict misses per round (+ 4 in Set 1 = 8/round).",
      "Step 4: Total conflict misses = 4 + (9 × 8) = 76."
    ],
    trap: "Total misses = 82 (6 compulsory + 76 conflict), NOT 76 — carefully read whether the question asks TOTAL misses vs CONFLICT misses!"
  },
  {
    id: "g17-cs-2",
    year: 2017,
    stream: "CS",
    paperTag: "GATE CS 2017 Set 1 (IIT Roorkee)",
    subject: "DBMS & SQL",
    type: "MCQ",
    marks: 1,
    question: "Transaction T1 holds a lock on item R and T2 requests a conflicting lock. Rule: if TS(T2) < TS(T1) then T1 is aborted and restarted with the SAME timestamp; else T2 waits (Wound-Wait). Which property holds?",
    options: [
      "Deadlock-free, but NOT starvation-free",
      "Starvation-free, but NOT deadlock-free",
      "Both deadlock-free and starvation-free",
      "Neither deadlock-free nor starvation-free"
    ],
    answerIndex: 2,
    shortNote: "Wound-Wait AND Wait-Die (when restarted tx keeps SAME original timestamp!) are BOTH deadlock-free AND starvation-free.",
    stepByStep: [
      "Step 1 (Deadlock-free): Wait edges strictly follow timestamp order (only younger TS waits for older TS). Monotonic ordering forbids wait-for cycles -> ZERO deadlock.",
      "Step 2 (Starvation-free): Every time T1 restarts, it keeps its ORIGINAL (smaller) timestamp, growing strictly older relative to newly arriving transactions.",
      "Step 3: Only finitely many older transactions exist ahead of T1, so T1 eventually becomes oldest and CANNOT be killed -> ZERO starvation."
    ],
    trap: "Crucial catch: restarting with a NEW timestamp WOULD cause starvation; preserving the SAME timestamp prevents starvation!"
  },
  {
    id: "g17-cs-3",
    year: 2017,
    stream: "CS",
    paperTag: "GATE CS 2017 Set 2 (IIT Roorkee)",
    subject: "Algorithms & DS",
    type: "MCQ",
    marks: 1,
    question: "Let T be a Binary Search Tree with 15 nodes (height of a single-node tree is defined as 0). What are the minimum and maximum possible heights of T?",
    options: [
      "4 and 15 respectively",
      "3 and 14 respectively",
      "4 and 14 respectively",
      "3 and 15 respectively"
    ],
    answerIndex: 1,
    shortNote: "With root at height 0: Min height = floor(log2 N), Max height (skewed chain) = N - 1.",
    stepByStep: [
      "Step 1 (Minimum Height): Balanced binary tree with 15 nodes fills levels 0 (1), 1 (2), 2 (4), 3 (8) -> 1+2+4+8 = 15 nodes => height = 3 (= floor(log2 15)).",
      "Step 2 (Maximum Height): Right- or left-skewed linear chain of 15 nodes has 14 edges => height = 15 - 1 = 14."
    ],
    trap: "Always verify height base convention! Single node height = 0 gives (3, 14); single node height = 1 would shift both by +1 to (4, 15)."
  },

  // ==================== EXPANDED SUBJECT COVERAGE (C, Digital Logic, TOC, Compiler, Discrete, GA, AI Search, ML) ====================
  {
    id: "g20-cs-c1",
    year: 2020,
    stream: "CS",
    paperTag: "GATE CS 2020 (IIT Delhi)",
    subject: "Algorithms & DS",
    type: "NAT",
    marks: 2,
    question: "Consider the C functions:\nint fun1(int n) { static int i = 0; if (n > 0) { ++i; fun1(n - 1); } return i; }\nint fun2(int n) { static int i = 0; if (n > 0) { i = i + fun1(n); fun2(n - 1); } return i; }\nWhat integer is returned by `fun2(5)`?",
    natAnswer: 55,
    natMin: 55,
    natMax: 55,
    shortNote: "`static int i` inside `fun1` is initialized ONLY once for the entire program — its value accumulates across separate `fun1` calls!",
    stepByStep: [
      "Step 1: Trace calls from `fun2(5)`: calls `fun1(5)` (increments `fun1.i` 5 times -> 5), then `fun2(4)`.",
      "Step 2: `fun1(4)` starts with `fun1.i = 5` and adds 4 -> returns 9; similarly `fun1(3)->12`, `fun1(2)->14`, `fun1(1)->15`.",
      "Step 3: `fun2.i` accumulates `5 + 9 + 12 + 14 + 15 = 55`."
    ],
    trap: "Resetting `static int i = 0` inside `fun1` back to 0 on every outer call gives `5+4+3+2+1 = 15` (wrong!)."
  },
  {
    id: "g20-cs-c2",
    year: 2020,
    stream: "CS",
    paperTag: "GATE CS 2020 (IIT Delhi)",
    subject: "Algorithms & DS",
    type: "NAT",
    marks: 1,
    question: "In C: `int a[4][5] = {{1,2,3,4,5}, {6,7,8,9,10}, {11,12,13,14,15}, {16,17,18,19,20}};` What is printed by `printf(\"%d\", *(*(a + **a + 2) + 3));`?",
    natAnswer: 19,
    natMin: 19,
    natMax: 19,
    shortNote: "Collapse `*(ptr + k)` to `ptr[k]` cleanly! `**a` is `a[0][0] = 1`, so expression reduces to `a[1 + 2][3] = a[3][3]`.",
    stepByStep: [
      "Step 1: `**a` = `*(*a)` = `a[0][0]` = `1`.",
      "Step 2: Substitute: `*(*(a + 1 + 2) + 3)` = `*(*(a + 3) + 3)`.",
      "Step 3: `*(a + 3)` points to row index 3 -> `a[3][3]` = `19` (0-indexed!)."
    ],
    trap: "Using 1-based row/column indexing gives column `3` in row `3` wrong — C arrays are ALWAYS 0-indexed!"
  },
  {
    id: "g21-cs-c3",
    year: 2021,
    stream: "CS",
    paperTag: "GATE CS 2021 Set 2 (IIT Bombay)",
    subject: "Algorithms & DS",
    type: "NAT",
    marks: 2,
    question: "Consider C function:\nint f(int x, int y) { if (x==1 || y==1) return 1; if (x==y) return x; if (x>y) return f(x-y, y); return f(x, y-x); }\nWhat does `f(15, 255)` return?",
    natAnswer: 15,
    natMin: 15,
    natMax: 15,
    shortNote: "Repeated subtraction recursion computes Euclid's `GCD(x, y)`! Check `255 % 15 = 0` -> converges directly at `15`.",
    stepByStep: [
      "Step 1: Notice `f` subtracts the smaller integer from the larger until both equal `GCD(x, y)`.",
      "Step 2: `255 = 15 × 17`, so subtracting 15 repeatedly sixteen times leaves `f(15, 15) = 15`."
    ],
    trap: "Subtracting by hand blindly 16 times wastes 45 seconds — recognize Euclidean subtraction immediately!"
  },
  {
    id: "g23-dl-1",
    year: 2023,
    stream: "CS",
    paperTag: "GATE CS 2023 Q.45 (IIT Kanpur)",
    subject: "Computer Organization",
    type: "MCQ",
    marks: 2,
    question: "Consider two IEEE-754 single-precision floating point numbers `P = 0xC1800000` and `Q = 0x3F5C2EF4`. What is `P × Q` in IEEE-754 single precision?",
    options: ["0x404C2EF4", "0x405C2EF4", "0xC15C2EF4", "0xC14C2EF4"],
    answerIndex: 2,
    shortNote: "Multiply signs (XOR), ADD unbiased exponents, multiply `1.M_P × 1.M_Q`! Notice `P = -16 = -2^4` has `M_P = 0` cleanly!",
    stepByStep: [
      "Step 1: Unpack `P = C1800000`: sign = `1` (neg), biased exp `10000011_2 = 131` (true exp `131 - 127 = 4`), mantissa = `0` => `P = -1.0 × 2^4`.",
      "Step 2: Unpack `Q = 3F5C2EF4`: sign = `0` (pos), biased exp `01111110_2 = 126` (true exp `-1`), mantissa = `5C2EF4`.",
      "Step 3: Multiply: sign = `1 XOR 0 = 1` (starts with `C` or `8`+), true exp = `4 + (-1) = 3` (biased `3 + 127 = 130 = 10000010_2`), mantissa stays `1.0 × 1.5C2EF4 = 1.5C2EF4`!",
      "Step 4: Pack `[1][10000010][101 1100 0010 1110 1111 0100]` in hex nibbles = `1100 0001 0101 ...` = `0xC15C2EF4`."
    ],
    trap: "Notice converting `P` to decimal only works cleanly here because `P`'s mantissa bits are all 0 (`1.0 × 2^4`), so `Q`'s mantissa stays IDENTICAL (`5C2EF4`)!"
  },
  {
    id: "g18-dl-1",
    year: 2018,
    stream: "CS",
    paperTag: "GATE CS 2018 Q.49 (IIT Guwahati)",
    subject: "Computer Organization",
    type: "NAT",
    marks: 2,
    question: "For Boolean function `F(P,Q,R,S) = Σm(0, 2, 5, 7, 9, 11) + d(3, 8, 10, 12, 14)`, how many Essential Prime Implicants (EPIs) exist?",
    natAnswer: 3,
    natMin: 3,
    natMax: 3,
    shortNote: "Don't-cares `d(...)` NEVER create extra required minterms — only real minterms `m(...)` require coverage to prove an EPI!",
    stepByStep: [
      "Step 1: Minterm `0 (0000)` is ONLY inside prime implicant quad `{0, 2, 8, 10}` (`Q'S'`) => EPI #1.",
      "Step 2: Minterm `5 (0101)` is ONLY inside prime implicant pair `{5, 7}` (`P'QS`) because 13 and 15 are 0 => EPI #2.",
      "Step 3: Minterm `9 (1001)` is ONLY inside prime implicant quad `{8, 9, 10, 11}` (`PQ'`) => EPI #3. Together all 6 minterms are covered -> 3 EPIs."
    ],
    trap: "Creating an unnecessary quad `{8,10,12,14}` solely from don't-cares!"
  },
  {
    id: "g25-da-b1",
    year: 2025,
    stream: "DA",
    paperTag: "GATE DA 2025 Q.31 (IIT Roorkee)",
    subject: "AI/ML & Probability",
    type: "NAT",
    marks: 2,
    question: "Box-1 has (2 black, 1 white), Box-2 has (1 black, 2 white), Box-3 has (3 black, 3 white). Box priors: P(B1)=1/2, P(B2)=1/6, P(B3)=1/3. A box is chosen at random and 1 white ball is drawn. Find P(Box-2 | White). (2 decimals)",
    natAnswer: 0.25,
    natMin: 0.24,
    natMax: 0.26,
    shortNote: "Bayes Rule: P(B2 | W) = [P(B2)P(W|B2)] / Σ_i [P(Bi)P(W|Bi)].",
    stepByStep: [
      "Step 1: Joint White probabilities: B1 -> (1/2)*(1/3) = 1/6; B2 -> (1/6)*(2/3) = 1/9; B3 -> (1/3)*(3/6) = 1/6.",
      "Step 2: Total P(White) = 1/6 + 1/9 + 1/6 = 2/6 + 1/9 = 3/9 + 1/9 = 4/9.",
      "Step 3: P(Box-2 | W) = (1/9) / (4/9) = 1/4 = 0.25."
    ],
    trap: "Assuming equal prior `1/3` per box when explicit uneven priors `1/2, 1/6, 1/3` were given."
  },
  {
    id: "g24-da-b2",
    year: 2024,
    stream: "DA",
    paperTag: "GATE DA 2024 Q.64 (IISc Bengaluru)",
    subject: "AI/ML & Probability",
    type: "NAT",
    marks: 2,
    question: "In a 4-node Bayesian Network (`U -> V`, `U -> W`, and `V, W -> Z`), CPTs give: P(U=1)=0.5, P(V=1|U=1)=0.5, P(W=1|U=1)=1.0, and P(Z=1|V=1,W=1)=0.5. Compute the joint probability P(U=1, V=1, W=1, Z=1).",
    natAnswer: 0.125,
    natMin: 0.124,
    natMax: 0.126,
    shortNote: "Bayesian Network Factorization: P(X_1..X_n) = Π_i P(X_i | Parents(X_i)).",
    stepByStep: [
      "Step 1: Chain factorizes cleanly by DAG parents: P(U,V,W,Z) = P(U) · P(V|U) · P(W|U) · P(Z|V,W).",
      "Step 2: Substitute all =1 values: 0.5 × 0.5 × 1.0 × 0.5 = 0.125."
    ],
    trap: "Multiplying extra unused CPT rows (`U=0`, `V=0`) instead of evaluating ONLY parents at `1`."
  },
  {
    id: "g24-da-ai1",
    year: 2024,
    stream: "DA",
    paperTag: "GATE DA 2024 (IISc Bengaluru)",
    subject: "AI/ML & Linear Algebra",
    type: "MCQ",
    marks: 1,
    question: "Let `h1(n)` and `h2(n)` be two non-negative ADMISSIBLE heuristics (`0 <= h1(n) <= h*(n)` and `0 <= h2(n) <= h*(n)`) for A* graph search. Which derived heuristic is ALWAYS guaranteed to remain admissible?",
    options: [
      "h1(n) + h2(n)",
      "max(h1(n), h2(n))",
      "h1(n) × h2(n)",
      "2 × max(h1(n), h2(n))"
    ],
    answerIndex: 1,
    shortNote: "Admissible means `h(n) <= true cost h*(n)` for every node! If both `h1, h2 <= h*`, their `max` (and `min` or average) is ALWAYS `<= h*`!",
    stepByStep: [
      "Step 1: Suppose `h1(n) = 4, h2(n) = 4` and exact cost `h*(n) = 5` (both admissible).",
      "Step 2: Sum = `8 > 5` (inadmissible!), Product = `16 > 5` (inadmissible!), `2*max = 8 > 5` (inadmissible!).",
      "Step 3: Since both `h1 <= h*` and `h2 <= h*`, `max(h1, h2) <= h*` ALWAYS holds AND tightly dominates both!"
    ],
    trap: "Picking `h1 + h2` thinking stronger heuristics add cleanly — summing admissible heuristics often overestimates `h*` and breaks A* optimality!"
  },
  {
    id: "g25-da-sql",
    year: 2025,
    stream: "DA",
    paperTag: "GATE DA 2025 Q.33 Pattern (IIT Roorkee)",
    subject: "DBMS & SQL",
    type: "NAT",
    marks: 1,
    question: "Relation `Loan(id, branch, amount)` has 5 rows: `(1,'SR Nagar',1200)`, `(2,'SR Nagar',2000)`, `(3,'Madhapur',2500)`, `(4,'Banjara',3000)`, `(5,'Madhapur',2100)`. How many rows are returned by:\n`SELECT id FROM Loan WHERE amount > (SELECT MAX(amount) FROM Loan WHERE branch='SR Nagar');`",
    natAnswer: 3,
    natMin: 3,
    natMax: 3,
    shortNote: "Inner scalar subquery evaluates ONCE (`MAX = 2000`), then outer `WHERE` filters strictly `amount > 2000`.",
    stepByStep: [
      "Step 1: Inner subquery filters `branch = 'SR Nagar'` -> rows {1200, 2000} -> `MAX(amount) = 2000`.",
      "Step 2: Outer query selects rows with `amount > 2000` -> ids 3 (2500), 4 (3000), 5 (2100) => 3 rows."
    ],
    trap: "Using `>=` instead of `>` accidentally includes `2000` (`4` rows instead of `3`)."
  },
  {
    id: "g24-da-dt",
    year: 2024,
    stream: "DA",
    paperTag: "GATE DA 2024 ML Core (IISc Bengaluru)",
    subject: "AI/ML & Probability",
    type: "NAT",
    marks: 2,
    question: "A 4-sample dataset has 2 Positive and 2 Negative labels. Splitting on binary feature `F` creates Left child `(2 Pos, 0 Neg)` and Right child `(0 Pos, 2 Neg)`. Compute `InformationGain(Y, F)` in bits (log base 2).",
    natAnswer: 1,
    natMin: 1,
    natMax: 1,
    shortNote: "Information Gain = `H(Parent) - WeightedSum(H(Children))`. Even 50/50 split has max binary entropy `H = 1.0 bit`; pure leaf has `H = 0`!",
    stepByStep: [
      "Step 1: Parent entropy `H(2/4, 2/4) = -(0.5 log2 0.5 + 0.5 log2 0.5) = 1.0` bit.",
      "Step 2: Left child is pure `(2,0)` -> `H = 0`; Right child is pure `(0,2)` -> `H = 0`.",
      "Step 3: `IG = 1.0 - (0.5 * 0 + 0.5 * 0) = 1.0` bit."
    ],
    trap: "Confusing Gini Impurity (`0.5`) with Shannon Entropy (`1.0`)."
  },
  {
    id: "g26-da-opt",
    year: 2026,
    stream: "DA",
    paperTag: "GATE DA 2026 Optimization Drill",
    subject: "AI/ML & Linear Algebra",
    type: "NAT",
    marks: 2,
    question: "Consider minimizing `f(x) = x^2 - 6x + 14` via Gradient Descent starting at `x_0 = 0` with step size (learning rate) `α = 0.2`. What is `x_2` after 2 iterations? (Exact decimals)",
    natAnswer: 1.92,
    natMin: 1.91,
    natMax: 1.93,
    shortNote: "GD update: `x_{t+1} = x_t - α · f'(x_t)`. Compute `f'(x) = 2x - 6` cleanly at each iterate.",
    stepByStep: [
      "Step 1: Gradient `f'(x) = 2x - 6`.",
      "Step 2: At `x_0 = 0`, `f'(0) = -6` => `x_1 = 0 - 0.2(-6) = 1.2`.",
      "Step 3: At `x_1 = 1.2`, `f'(1.2) = 2(1.2) - 6 = -3.6` => `x_2 = 1.2 - 0.2(-3.6) = 1.2 + 0.72 = 1.92`."
    ],
    trap: "Adding instead of subtracting the gradient (`0 + (-1.2)` moves UP the convex bowl away from minimum `x* = 3`!)."
  },
  {
    id: "g21-dm-1",
    year: 2021,
    stream: "CS",
    paperTag: "GATE CS 2021 Discrete Math Drill",
    subject: "Algorithms & DS",
    type: "NAT",
    marks: 1,
    question: "A simple connected planar graph has `V = 12` vertices and `E = 22` edges. Into how many regions (faces) `F` does it divide the plane?",
    natAnswer: 12,
    natMin: 12,
    natMax: 12,
    shortNote: "Euler's Planar Graph Formula: `V - E + F = 2` (always includes the unbounded outer region!).",
    stepByStep: [
      "Step 1: Apply `V - E + F = 2` for a connected planar graph.",
      "Step 2: `12 - 22 + F = 2` => `-10 + F = 2` => `F = 12` faces."
    ],
    trap: "Forgetting the infinite outer face -> subtracting 1 wrongly (`11` instead of `12`)."
  },
  {
    id: "g19-algo-2",
    year: 2019,
    stream: "CS",
    paperTag: "GATE CS 2019 Recurrence Drill",
    subject: "Algorithms & DS",
    type: "MCQ",
    marks: 2,
    question: "Solve the divide-and-conquer recurrence `T(n) = 2T(n/2) + n log2(n)` (with `T(1) = 1`):",
    options: ["Θ(n log n)", "Θ(n log^2 n)", "Θ(n^2)", "Θ(n)"],
    answerIndex: 1,
    shortNote: "Extended Master Theorem Case 2: if `f(n) = Θ(n^(log_b a) · log^k n)`, solution adds 1 power -> `Θ(n^(log_b a) · log^(k+1) n)`!",
    stepByStep: [
      "Step 1: `a = 2, b = 2 => n^(log_2 2) = n^1`.",
      "Step 2: Compare `f(n) = n · (log n)^1` with `n^1`: exact Case 2 match with `k = 1`.",
      "Step 3: `T(n) = Θ(n · log^(1+1) n) = Θ(n log^2 n)`."
    ],
    trap: "Trying Master Case 3 blindly (`n log n` is NOT polynomially larger than `n^1` by any `n^ε`, `ε > 0`!)."
  },
  {
    id: "g22-toc-dcfl",
    year: 2022,
    stream: "CS",
    paperTag: "GATE CS 2022 TOC Closure Drill",
    subject: "TOC & Compilers",
    type: "MCQ",
    marks: 1,
    question: "Which formal language class is CLOSED under Complement yet NOT closed under Union or Intersection?",
    options: [
      "Regular Languages",
      "Context-Free Languages (CFL)",
      "Deterministic Context-Free Languages (DCFL)",
      "Recursive Languages"
    ],
    answerIndex: 2,
    shortNote: "DCFLs can flip accept/non-accept states cleanly (`closed under Complement`) — yet intersecting `{a^n b^n c^m}` and `{a^m b^n c^n}` escapes CFL completely!",
    stepByStep: [
      "Regular & Recursive languages are closed under Union, Intersection AND Complement.",
      "General CFLs are closed under Union, NOT under Intersection or Complement.",
      "DCFLs (accepted by DPDA) ARE closed under Complement cleanly, NOT under Union or Intersection."
    ],
    trap: "Assuming Complement closure automatically implies Union closure — De Morgan requires Intersection closure too!"
  },
  {
    id: "g23-cd-sdd",
    year: 2023,
    stream: "CS",
    paperTag: "GATE CS 2023 Compiler SDD Drill",
    subject: "TOC & Compilers",
    type: "MCQ",
    marks: 1,
    question: "Which statement accurately differentiates S-attributed vs L-attributed Syntax-Directed Definitions (SDD)?",
    options: [
      "S-attributed allows only synthesized attributes (works bottom-up with LR parsers); L-attributed also permits inherited attributes strictly from parent or left siblings",
      "L-attributed attributes may freely depend on right siblings",
      "S-attributed uses inherited attributes from children",
      "L-attributed cannot be evaluated during DFS parse-tree traversal"
    ],
    answerIndex: 0,
    shortNote: "S-attributed ⊂ L-attributed! Bottom-up `LR` loves S-attributed (postorder evaluation); top-down `LL` supports L-attributed in one left-to-right DFS pass.",
    stepByStep: [
      "S-attributed SDD depends strictly on children's synthesized attributes.",
      "L-attributed SDD permits synthesized attributes AND inherited attributes depending only on parent or siblings to the LEFT."
    ],
    trap: "Thinking right-sibling dependencies are valid in L-attributed (`L` literally stands for Left-to-right!)."
  },
  {
    id: "g25-ga-1",
    year: 2025,
    stream: "CS",
    paperTag: "GATE 2025 General Aptitude",
    subject: "General Aptitude",
    type: "NAT",
    marks: 1,
    question: "Find the positive real value of `x` satisfying `log2(x) + log2(x - 2) = 3`.",
    natAnswer: 4,
    natMin: 4,
    natMax: 4,
    shortNote: "Combine logs (`log a + log b = log(ab)`), then verify argument positivity (`x > 2`) before accepting roots!",
    stepByStep: [
      "Step 1: `log2(x(x - 2)) = 3` => `x(x - 2) = 2^3 = 8`.",
      "Step 2: `x^2 - 2x - 8 = 0` => `(x - 4)(x + 2) = 0` -> `x = 4` or `x = -2`.",
      "Step 3: Domain requires `x > 2` -> `x = 4` only."
    ],
    trap: "Accepting negative root `-2` without checking log domain (`log(-2)` is undefined over reals!)."
  },
  {
    id: "g26-ga-2",
    year: 2026,
    stream: "CS",
    paperTag: "GATE 2026 General Aptitude",
    subject: "General Aptitude",
    type: "NAT",
    marks: 1,
    question: "The arithmetic mean of 5 observations is 24. If one observation recorded as 16 is corrected to 26, what is the updated mean?",
    natAnswer: 26,
    natMin: 26,
    natMax: 26,
    shortNote: "Mean Delta Shortcut: `NewMean = OldMean + (NetChange / N)` = `24 + (26 - 16)/5 = 26`!",
    stepByStep: [
      "Step 1: Net sum increase = `26 - 16 = +10`.",
      "Step 2: Divide +10 evenly across 5 items => `+2` to average -> `24 + 2 = 26`."
    ],
    trap: "Adding `(26 - 16)` without dividing by N=5."
  },
  {
    id: "g24-cs-tree",
    year: 2024,
    stream: "CS",
    paperTag: "GATE CS 2024 Graph Span Drill",
    subject: "Algorithms & DS",
    type: "NAT",
    marks: 2,
    question: "A connected undirected simple graph has `N = 10` vertices and `E = 15` edges. How many minimum edges MUST be removed so every cycle disappears while keeping all 10 vertices connected?",
    natAnswer: 6,
    natMin: 6,
    natMax: 6,
    shortNote: "Cycle Rank / Nullity of a connected graph = `E - (N - 1)` = chords outside a Spanning Tree.",
    stepByStep: [
      "Step 1: A connected acyclic graph spanning all `N = 10` vertices is a tree, having `N - 1 = 9` edges.",
      "Step 2: Number of cycle edges to remove = `15 - 9 = 6`."
    ],
    trap: "Removing `E - N = 5` leaves 10 edges -> guarantees at least one cycle still exists!"
  }
];
