export const CAPGEMINI_FRAMEWORK = {
  ruleBanner:
    "Official Capgemini Exceller 5-Stage Progression Rule: Assessments 2 to 5 are attempted in one sitting once you clear each eliminatory checkpoint. Any malpractice, phone use, external tools, or copying sample test numbers as constraints leads to disqualification.",
  stages: [
    {
      num: "Stage 1",
      name: "English Communication",
      time: "~30 mins (Eliminatory)",
      detail: "Tests Listening, Speaking, Reading, and Writing — read-aloud sentences, repeat-sentence audio, grammar/fillers, and 30–45s spoken responses.",
    },
    {
      num: "Stage 2",
      name: "Technical Module (2 Sections)",
      time: "~45 mins • 20 + 20 MCQs",
      detail: "Section 1: AI Literacy (GenAI, LLMs, Prompt Engineering, RAG, Agentic AI, Responsible AI). Section 2: Technical Assessment (Pseudocode, DSA incl. Trees/Graphs/2D DP, OOP, DBMS/SQL, REST/HTTP, Git, Cloud, Networking, Security, Agile, DevOps, Docker).",
    },
    {
      num: "Stage 3",
      name: "Debugging Assessment",
      time: "~20 mins • 1 Question (C, C++, Java)",
      detail: "4-Step Flow: 1. Review -> 2. Identify (syntax, logic, or runtime bug) -> 3. Fix -> 4. Validate edge cases.",
    },
    {
      num: "Stage 4",
      name: "AI-Assisted Coding",
      time: "Scaffolded AI Collaboration",
      detail: "Evaluates AI Literacy, Prompt Quality, Problem Solving, and Code Review. Never type vague one-liners like 'write the code'—frame inputs, outputs, constraints, and edge cases step-by-step!",
    },
    {
      num: "Stage 5",
      name: "Cognitive Assessments",
      time: "Motion (6m) • Grid (12m) • Logical (~25m) • Behavioral (25m)",
      detail: "Game-based & adaptive tests measuring planning, working memory, spatial attention, system thinking, and work behavior.",
    },
  ],
};

export const CAPGEMINI_STAGE1_ENGLISH = {
  readAloud: [
    "Automated testing ensures software quality by catching edge-case defects before code reaches production.",
    "Clear communication between engineering and product teams prevents ambiguous requirements from delaying releases.",
    "While artificial intelligence accelerates boilerplate coding, foundational problem-solving remains essential for every fresher.",
  ],
  repeatSentences: [
    "Please submit your debugging solution after validating all boundary test cases.",
    "Containerization packages an application alongside its dependencies so it runs reliably everywhere.",
    "Consistent daily practice reduces interview anxiety and sharpens analytical speed.",
  ],
  spokenPrompts: [
    "Describe a technical challenge or bug you solved recently and what you learned from it (speak for 40 seconds).",
    "Explain why teamwork matters more than working in isolation on a software project (speak for 40 seconds).",
    "If you had to learn a completely new programming tool in one week, how would you plan your days? (speak for 40 seconds).",
  ],
  englishQuiz: [
    {
      id: "ce1",
      topic: "Grammar • Prepositions",
      question: "The new microservice is compliant ______ all internal security policies.",
      options: ["to", "with", "for", "at"],
      answerIndex: 1,
      explanation: "'Compliant' pairs with 'with' (just like 'compatible with').",
    },
    {
      id: "ce2",
      topic: "Grammar • Error Spotting",
      question: "Spot the error: (A) Neither the frontend script / (B) nor the backend APIs / (C) was responding / (D) during the demo.",
      options: ["(A)", "(B)", "(C)", "(D)"],
      answerIndex: 2,
      explanation: "With 'Neither...nor', the verb agrees with the nearest subject ('APIs', plural) -> 'were responding' (C).",
    },
    {
      id: "ce3",
      topic: "Vocabulary",
      question: "Choose the closest synonym of AMBIGUOUS:",
      options: ["Precise", "Vague", "Permanent", "Transparent"],
      answerIndex: 1,
      explanation: "Ambiguous means unclear or open to multiple meanings = Vague.",
    },
    {
      id: "ce4",
      topic: "Grammar • Tenses",
      question: "By the time the deployment finished, the QA team ______ all smoke tests.",
      options: ["prepares", "had prepared", "is preparing", "will prepare"],
      answerIndex: 1,
      explanation: "Two past actions: the earlier action uses Past Perfect ('had prepared').",
    },
    {
      id: "ce5",
      topic: "Sentence Arrangement",
      question: "Arrange (P, Q, R, S): (P) before prompting AI / (Q) always clarify / (R) constraints and edge cases / (S) the inputs,",
      options: ["Q-S-R-P", "P-Q-R-S", "Q-R-S-P", "S-Q-R-P"],
      answerIndex: 0,
      explanation: "'Always clarify the inputs, constraints and edge cases before prompting AI.' -> Q-S-R-P.",
    },
    {
      id: "ce6",
      topic: "Vocabulary • Antonym",
      question: "Select the word OPPOSITE to RESILIENT:",
      options: ["Flexible", "Tough", "Fragile", "Persistent"],
      answerIndex: 2,
      explanation: "Resilient = bounces back quickly; opposite = Fragile.",
    },
  ],
};

export const CAPGEMINI_AI_LITERACY_NOTES = [
  {
    title: "1. AI Foundations, Foundation Models & LLMs (From Zero)",
    points: [
      "Artificial Intelligence (AI) = broad goal of machines doing smart tasks. Machine Learning (ML) = learning patterns from data instead of hardcoding `if/else` rules. Deep Learning = multi-layer neural networks.",
      "Generative AI (GenAI) creates NEW content (text, code, images) using Foundation Models trained on massive datasets (like GPT, Gemini, Claude).",
      "Large Language Models (LLMs) work by predicting the most probable next token (word piece). Because they predict tokens rather than checking a truth database, they can 'hallucinate' (invent confident-sounding wrong facts)!",
      "Context Window = maximum text (tokens) an LLM can read/remember in a single conversation.",
    ],
  },
  {
    title: "2. Prompt Engineering & AI Coding Productivity",
    points: [
      "Zero-Shot Prompt: asking directly without examples. Few-Shot Prompt: giving 2–3 input/output examples so the AI copies your exact format.",
      "Chain-of-Thought (CoT): asking the model to 'think step by step' before answering—drastically improves math & logic accuracy.",
      "A great technical prompt specifies 4 things: Role/Context + Exact Task + Constraints/Edge Cases + Output Format.",
      "Tools like GitHub Copilot / ChatGPT speed up boilerplate and unit tests, yet YOU remain responsible for security, edge cases, and verifying output.",
    ],
  },
  {
    title: "3. RAG, Agentic AI & Multi-Step Workflows",
    points: [
      "RAG (Retrieval-Augmented Generation): Instead of retraining an LLM on private company PDFs, RAG searches a vector database for relevant snippets and pastes them into the prompt so answers stay grounded & up-to-date!",
      "Agentic AI / AI Agents: Unlike a single chatbot reply, an agent plans multiple steps, calls external tools (code execution, web search, APIs, SQL databases), inspects errors, and iterates until the goal is solved.",
      "Fine-Tuning vs RAG: Use RAG for fresh/dynamic knowledge and citations; use Fine-Tuning to teach a specific style, format, or narrow behavior.",
    ],
  },
  {
    title: "4. Responsible AI, Bias & Evaluation",
    points: [
      "Training Bias: If historical hiring data favored one group, an unguarded AI model repeats that bias.",
      "PII & Security Risk: Never paste real customer passwords, API keys, or confidential data into public AI prompts!",
      "Output Validation: Always verify AI code with edge cases (empty input, 0, duplicates, large N) and verify factual claims against trusted sources.",
    ],
  },
];

export const CAPGEMINI_AI_LITERACY_QUIZ = [
  {
    id: "ail1",
    topic: "GenAI & LLMs",
    question: "Why can an LLM confidently generate a wrong library function name or fake citation?",
    options: [
      "Its hard drive is corrupted",
      "LLMs generate probable next tokens based on patterns rather than verifying a factual truth database (Hallucination)",
      "It always uses old Python 2 syntax",
      "It cannot process English grammar",
    ],
    answerIndex: 1,
    explanation: "Hallucination happens because LLMs predict statistically plausible token sequences, not guaranteed facts.",
  },
  {
    id: "ail2",
    topic: "RAG Fundamentals",
    question: "A company wants an AI assistant to answer employee HR policy questions using internal PDFs that update weekly, with minimal hallucination. What is the BEST approach?",
    options: [
      "Retrain a Foundation Model from scratch every week",
      "Use Retrieval-Augmented Generation (RAG) to fetch relevant PDF chunks into the prompt",
      "Increase temperature to 1.8",
      "Remove all system instructions",
    ],
    answerIndex: 1,
    explanation: "RAG dynamically retrieves fresh documents from a vector store at query time without expensive model retraining.",
  },
  {
    id: "ail3",
    topic: "Prompt Engineering",
    question: "Which prompting technique includes 2–3 sample Input -> Output pairs inside the prompt so the model follows a strict format?",
    options: ["Zero-shot prompting", "Few-shot prompting", "Token pruning", "Gradient clipping"],
    answerIndex: 1,
    explanation: "Few-shot prompting gives concrete examples inside the prompt to guide structure and behavior.",
  },
  {
    id: "ail4",
    topic: "Prompt Engineering",
    question: "What happens when you set LLM `temperature = 0` (or very low) for code generation or data extraction?",
    options: [
      "Outputs become random and creative",
      "Outputs become deterministic, focused, and consistent",
      "The context window doubles",
      "The model ignores system prompts",
    ],
    answerIndex: 1,
    explanation: "Low temperature picks high-probability tokens deterministically—ideal for coding and structured JSON.",
  },
  {
    id: "ail5",
    topic: "Agentic AI",
    question: "What distinguishes an Agentic AI workflow from a standard single-turn chatbot?",
    options: [
      "Agents only generate images",
      "Agents can autonomously plan multi-step actions, invoke tools/APIs, observe results, and iterate",
      "Agents never use LLMs",
      "Agents require zero validation",
    ],
    answerIndex: 1,
    explanation: "Agentic systems combine reasoning loops with tool calling, memory, and step-by-step error recovery.",
  },
  {
    id: "ail6",
    topic: "AI-Assisted Coding",
    question: "In Capgemini's AI-Assisted Coding Assessment, which prompt is MOST effective?",
    options: [
      "'Write the code'",
      "'Solve this using Python for [3, 5, 2] so output is 5'",
      "'Write an O(N) Python solution using a HashMap; input is an integer array up to 10^5, handle empty/negative values, return 0-based indices'",
      "'Give me the shortest 1-line trick without checking edge cases'",
    ],
    answerIndex: 2,
    explanation: "Structured prompts specify algorithm/complexity, constraints, types, and edge cases cleanly.",
  },
  {
    id: "ail7",
    topic: "Responsible AI",
    question: "Which item should you NEVER paste into a public generative AI chat?",
    options: [
      "A generic LeetCode problem description",
      "Production database passwords, API secret keys, or customer PII",
      "A syntax error message from a practice exercise",
      "A request to explain Big-O notation",
    ],
    answerIndex: 1,
    explanation: "Never leak credentials, API tokens, or Personally Identifiable Information (PII) into external tools.",
  },
  {
    id: "ail8",
    topic: "Responsible AI",
    question: "An AI resume-screening model trained on 10 years of biased historical hiring data starts rejecting qualified candidates from underrepresented colleges. What is the root cause?",
    options: ["Too much GPU memory", "Historical dataset bias amplified by the model", "Using RAG", "Low latency"],
    answerIndex: 1,
    explanation: "Models inherit and amplify patterns present in biased training data unless audited and mitigated.",
  },
  {
    id: "ail9",
    topic: "Foundation Models",
    question: "What is a 'token' in an LLM?",
    options: [
      "Always exactly one full paragraph",
      "A sub-word/word unit (~3/4 of an English word on average) that models read and generate",
      "A password hash",
      "A Docker container ID",
    ],
    answerIndex: 1,
    explanation: "LLMs break text into sub-word tokens (e.g., 'understanding' -> 'under' + 'stand' + 'ing').",
  },
  {
    id: "ail10",
    topic: "Prompt Structure",
    question: "Why does adding 'Explain your reasoning step by step before giving the final answer' (Chain-of-Thought) help?",
    options: [
      "It shrinks the model file size",
      "Intermediate reasoning steps reduce jumps in logic on math and multi-step problems",
      "It bypasses context limits",
      "It converts Python into C++",
    ],
    answerIndex: 1,
    explanation: "Chain-of-Thought decomposes hard reasoning into explicit intermediate tokens.",
  },
  {
    id: "ail11",
    topic: "RAG Architecture",
    question: "In a RAG system, what converts text chunks into numerical vectors so similar meanings can be searched?",
    options: ["SQL JOINs", "Embedding Model", "CSS Flexbox", "DHCP Server"],
    answerIndex: 1,
    explanation: "An Embedding Model maps text into dense vectors stored in a vector database for semantic similarity search.",
  },
  {
    id: "ail12",
    topic: "Output Validation",
    question: "After GitHub Copilot or an AI assistant generates a sorting/search function, what MUST you do next?",
    options: [
      "Submit immediately without reading",
      "Review the logic, check boundary conditions (empty array, duplicates, N=1), and test it",
      "Delete all variable names",
      "Copy sample input numbers into the return statement",
    ],
    answerIndex: 1,
    explanation: "Blindly submitting AI code causes hidden edge-case bugs and fails Capgemini's Review & Adapt criterion.",
  },
  {
    id: "ail13",
    topic: "Context Window",
    question: "What happens if your conversation exceeds an LLM's Context Window limit?",
    options: [
      "The model reboots Windows",
      "Earlier tokens/instructions drop out or get truncated, making the model forget early context",
      "The model runs 10× faster",
      "It automatically switches to SQL",
    ],
    answerIndex: 1,
    explanation: "Context window is the max token capacity (prompt + history + reply) an LLM can attend to at once.",
  },
  {
    id: "ail14",
    topic: "Prompt Structure",
    question: "What is the role of a 'System Prompt' compared to a 'User Prompt'?",
    options: [
      "System prompt sets persistent rules, persona, and constraints; User prompt is the specific per-turn task",
      "System prompt is only for images",
      "User prompt overrides security rules automatically",
      "They are identical",
    ],
    answerIndex: 0,
    explanation: "System prompts define high-level guardrails, tone, and output format across turns.",
  },
  {
    id: "ail15",
    topic: "GenAI Limitations",
    question: "Why do standard LLMs struggle with exact 8-digit multiplication or live stock prices WITHOUT tools?",
    options: [
      "They lack internet access and perform next-token prediction rather than exact arithmetic or live lookups",
      "Python doesn't support large numbers",
      "They only know C++",
      "They ignore numbers completely",
    ],
    answerIndex: 0,
    explanation: "Tool use (calculator, Python, search, RAG) bridges exact computation and real-time data gaps.",
  },
  {
    id: "ail16",
    topic: "Multi-Step AI Workflows",
    question: "In an agentic coding pipeline (Plan -> Implement -> Test -> Fix), what is the key advantage over single-shot code generation?",
    options: [
      "Zero tokens used",
      "Automated test feedback lets the agent catch and repair its own runtime/logic errors before completion",
      "No prompt is needed",
      "It skips compilation",
    ],
    answerIndex: 1,
    explanation: "Iterative feedback loops dramatically boost reliability compared to single-shot guessing.",
  },
  {
    id: "ail17",
    topic: "AI Evaluation",
    question: "Which metric checks if a RAG system's answer is actually supported by the retrieved source documents (no made-up claims)?",
    options: ["Disk Usage", "Groundedness / Faithfulness", "RGB Contrast", "FPS"],
    answerIndex: 1,
    explanation: "Faithfulness / Groundedness measures whether claims stick strictly to retrieved context.",
  },
  {
    id: "ail18",
    topic: "Copilot Productivity",
    question: "When using GitHub Copilot in an IDE, how do you get the highest quality function suggestions?",
    options: [
      "Leave files completely blank with no names",
      "Write clear function names, type hints, docstrings, and keep related files open for context",
      "Use single-letter names like `x`, `y`, `f`",
      "Turn off tests",
    ],
    answerIndex: 1,
    explanation: "Meaningful identifiers, type hints, and open context tabs guide AI completion accurately.",
  },
  {
    id: "ail19",
    topic: "Responsible AI",
    question: "What is 'Prompt Injection'?",
    options: [
      "Compressing a prompt to save money",
      "Malicious text hidden inside user input/documents trying to trick an AI agent into ignoring its instructions or leaking secrets",
      "Faster GPU inference",
      "Adding unit tests to Python",
    ],
    answerIndex: 1,
    explanation: "Prompt injection occurs when untrusted text hijacks LLM instructions—never trust untrusted input blindly!",
  },
  {
    id: "ail20",
    topic: "Foundation Models vs Fine-Tuning",
    question: "When should a team fine-tune a small model instead of just prompting a Frontier Foundation Model?",
    options: [
      "Never—fine-tuning is illegal",
      "When they need high-volume, low-latency output in a very specific format/domain where prompting alone falls short",
      "Whenever data changes every 5 minutes",
      "To store SQL passwords",
    ],
    answerIndex: 1,
    explanation: "Fine-tuning locks in consistent style/domain behavior and reduces prompt size/latency for repetitive tasks.",
  },
];

export const CAPGEMINI_TECH_NOTES = [
  {
    title: "1. Advanced DSA Mentioned in Slide 6 (Trees, Graphs, 2D DP — Zero-Fear Intuition)",
    points: [
      "Trees: Hierarchical nodes with a root. Binary Search Tree (BST): left child < node < right child. Traversals: Inorder (Left-Root-Right -> gives sorted order in BST!), Preorder (Root-Left-Right), Postorder (Left-Right-Root), Level Order (BFS using a Queue).",
      "Graphs: Nodes (vertices) + Edges. BFS uses a Queue (finds shortest path in unweighted graphs!). DFS uses Recursion/Stack (great for cycle detection & connected components / islands).",
      "2D Dynamic Programming: Used when a problem compares TWO strings/sequences (Longest Common Subsequence `dp[i][j]`) or moves on a Grid (`dp[r][c] = grid[r][c] + min(dp[r-1][c], dp[r][c-1])`) or 0/1 Knapsack (`dp[item][capacity]`).",
    ],
  },
  {
    title: "2. Software Engineering (REST APIs, HTTP Methods, Git)",
    points: [
      "HTTP Methods: `GET` (read data, safe & idempotent), `POST` (create new resource), `PUT` (replace entire resource), `PATCH` (partial update), `DELETE` (remove).",
      "HTTP Status Codes: `200 OK`, `201 Created`, `400 Bad Request` (client typo/validation), `401 Unauthorized` (missing/bad login), `403 Forbidden` (logged in, no permission), `404 Not Found`, `500 Internal Server Error`.",
      "Git Basics: `git clone` (copy repo), `git status` (check modified files), `git add .` (stage), `git commit -m 'msg'` (save snapshot), `git branch / checkout -b` (new branch), `git pull` (fetch+merge), `git push` (upload).",
    ],
  },
  {
    title: "3. Modern Engineering Awareness (Slide 4: API Keys vs Tokens, Cloud, Agile, DevOps, Docker)",
    points: [
      "API Key vs Auth Token (JWT/OAuth): An API Key identifies WHICH application/project is calling an API (static secret). A User Token (like JWT) proves WHO the logged-in user is, carries permissions/expiry, and expires quickly!",
      "Docker Awareness: A Docker Image is a read-only blueprint containing code + runtime + libraries. A Docker Container is a live running instance of that image—solving 'it works on my machine!'",
      "DevOps & CI/CD: Continuous Integration (auto-build & run tests on every commit) + Continuous Delivery/Deployment (auto-ship safely).",
      "Agile / Scrum: Short 1–4 week Sprints, Product Backlog (prioritized feature list), Daily Standup (15-min sync: what I did, what I'll do, blockers), Sprint Retrospective (what to improve).",
    ],
  },
];

export const CAPGEMINI_TECH_QUIZ = [
  {
    id: "ct1",
    topic: "Capgemini PYQ • Pseudocode",
    question: "What does this Capgemini PYQ pseudocode print?\nx = 5, y = 10\nfor i from 1 to 3:\n  if (i % 2 == 0): x = x + i\n  else: y = y - i\nprint(x + y)",
    options: ["11", "12", "13", "15"],
    answerIndex: 2,
    explanation: "i=1 (odd): y=9, x=5. i=2 (even): x=7, y=9. i=3 (odd): y=6, x=7. Sum x+y = 7+6 = 13.",
  },
  {
    id: "ct2",
    topic: "Capgemini PYQ • Bitwise",
    question: "What prints?\na = 7, b = 3\nprint((a ^ b) + (a & b))",
    options: ["7", "8", "10", "12"],
    answerIndex: 0,
    explanation: "7 = 111, 3 = 011. (7 ^ 3) = 100 = 4. (7 & 3) = 011 = 3. 4 + 3 = 7!",
  },
  {
    id: "ct3",
    topic: "DSA • Trees",
    question: "Which traversal of a Binary Search Tree (BST) prints all node values in sorted ascending order?",
    options: ["Preorder", "Inorder", "Postorder", "Level Order"],
    answerIndex: 1,
    explanation: "Inorder (Left -> Root -> Right) visits smaller left subtree first, root next, then larger right subtree -> sorted order!",
  },
  {
    id: "ct4",
    topic: "DSA • Graphs",
    question: "Which algorithm finds the shortest path (minimum edges) in an UNWEIGHTED graph?",
    options: ["Depth-First Search (DFS)", "Breadth-First Search (BFS) using a Queue", "QuickSort", "Inorder Traversal"],
    answerIndex: 1,
    explanation: "BFS explores level by level from the source using a Queue, guaranteeing the shortest unweighted path first.",
  },
  {
    id: "ct5",
    topic: "DSA • 2D Dynamic Programming",
    question: "You want to find the minimum-cost path from top-left (0,0) to bottom-right (R-1, C-1) moving only Right or Down on an R×C grid. Which state transition computes `dp[i][j]`?",
    options: [
      "grid[i][j] + min(dp[i-1][j], dp[i][j-1])",
      "grid[i][j] * dp[i+1][j+1]",
      "dp[i-1][j-1] only",
      "max(grid[0][0], grid[i][j])",
    ],
    answerIndex: 0,
    explanation: "You can only enter `(i, j)` from top `(i-1, j)` or left `(i, j-1)`, so pick the smaller cost of those two!",
  },
  {
    id: "ct6",
    topic: "REST APIs & HTTP",
    question: "A user tries to access `/admin/users` without logging in, and the server rejects them because authentication credentials are missing. Which HTTP status code applies?",
    options: ["200 OK", "401 Unauthorized", "404 Not Found", "502 Bad Gateway"],
    answerIndex: 1,
    explanation: "401 Unauthorized = missing/invalid authentication; 403 Forbidden = authenticated but lacks permission; 404 = resource doesn't exist.",
  },
  {
    id: "ct7",
    topic: "REST APIs & HTTP",
    question: "Which HTTP method is specifically meant for PARTIALLY updating an existing resource (e.g., updating only a user's phone number)?",
    options: ["GET", "POST", "PATCH", "DELETE"],
    answerIndex: 2,
    explanation: "PUT replaces the entire resource; PATCH applies a partial update.",
  },
  {
    id: "ct8",
    topic: "Git & Version Control",
    question: "Which Git command creates a new branch named `fix-bug` AND switches into it immediately?",
    options: ["git branch fix-bug", "git checkout -b fix-bug", "git commit -b fix-bug", "git push origin fix-bug"],
    answerIndex: 1,
    explanation: "`git checkout -b fix-bug` (or `git switch -c fix-bug`) creates and switches to the new branch.",
  },
  {
    id: "ct9",
    topic: "Docker & DevOps",
    question: "In Docker terminology, what is the difference between an Image and a Container?",
    options: [
      "An Image is a read-only template/package; a Container is a running instance of that Image",
      "A Container is stored on GitHub; an Image runs only in browsers",
      "They are identical",
      "Images only work on Linux while Containers are SQL tables",
    ],
    answerIndex: 0,
    explanation: "Like Class vs Object in OOP: Docker Image = blueprint, Docker Container = running instance.",
  },
  {
    id: "ct10",
    topic: "API Keys vs Tokens",
    question: "Why are short-lived Bearer/JWT Auth Tokens preferred over static API keys for logged-in user sessions?",
    options: [
      "Tokens carry user identity/claims and expire automatically to limit breach impact",
      "Tokens work without HTTPS",
      "API keys cannot be sent in headers",
      "Tokens compress images",
    ],
    answerIndex: 0,
    explanation: "Auth tokens represent an authenticated user session with scoped claims and short expiry.",
  },
  {
    id: "ct11",
    topic: "Cybersecurity",
    question: "In a login form, an attacker types `' OR '1'='1` into the username box to bypass authentication. What vulnerability is this, and how do you stop it?",
    options: [
      "XSS -> fix with CSS",
      "SQL Injection -> fix using Parameterized Queries / Prepared Statements",
      "DDoS -> fix with Flexbox",
      "ARP Spoofing -> fix with Git",
    ],
    answerIndex: 1,
    explanation: "Parameterized queries (`WHERE user = ?`) separate SQL structure from user input so injected quotes never execute as SQL.",
  },
  {
    id: "ct12",
    topic: "Agile & Scrum",
    question: "In Scrum, what is the purpose of the Sprint Retrospective held at the end of a sprint?",
    options: [
      "Demo features to external investors",
      "Reflect on what went well, what didn't, and how the team can improve its process next sprint",
      "Write unit tests for SQL",
      "Assign salaries",
    ],
    answerIndex: 1,
    explanation: "Sprint Review demos the product; Sprint Retrospective improves the team's workflow.",
  },
  {
    id: "ct13",
    topic: "Complexity & Hashing",
    question: "What is the average time complexity of inserting and looking up a key in a Hash Table (Python `dict` / C++ `unordered_map`), and what causes worst-case `O(N)`?",
    options: [
      "O(1) average; hash collisions degrade worst-case to O(N)",
      "O(log N) average; sorting causes O(N)",
      "O(N) average; recursion causes O(1)",
      "Always O(N²)",
    ],
    answerIndex: 0,
    explanation: "Good hash functions give O(1) average lookup; extreme hash collisions turn buckets into O(N) chains.",
  },
  {
    id: "ct14",
    topic: "DBMS & SQL",
    question: "Which SQL statement finds departments with MORE than 3 employees?",
    options: [
      "SELECT dept_id FROM employees WHERE COUNT(*) > 3;",
      "SELECT dept_id FROM employees GROUP BY dept_id HAVING COUNT(*) > 3;",
      "SELECT dept_id FROM employees ORDER BY COUNT(*) > 3;",
      "SELECT DISTINCT dept_id FROM employees WHERE dept_id > 3;",
    ],
    answerIndex: 1,
    explanation: "Aggregate conditions (`COUNT(*) > 3`) MUST go in `HAVING` after `GROUP BY`, never in `WHERE`!",
  },
  {
    id: "ct15",
    topic: "Networking",
    question: "What are the 3 packets exchanged during a TCP connection establishment (3-Way Handshake)?",
    options: [
      "GET -> POST -> 200 OK",
      "SYN -> SYN-ACK -> ACK",
      "DNS -> ARP -> HTTP",
      "FIN -> ACK -> RST",
    ],
    answerIndex: 1,
    explanation: "Client sends SYN -> Server replies SYN-ACK -> Client replies ACK.",
  },
  {
    id: "ct16",
    topic: "Capgemini PYQ • Pseudocode",
    question: "What prints?\nint a = 12, b = 5;\nprint(a >> 1)  // Bitwise right shift by 1",
    options: ["3", "6", "10", "24"],
    answerIndex: 1,
    explanation: "Right shift by 1 (`>> 1`) divides an integer by 2 (`12 / 2 = 6`). Left shift (`<< 1`) multiplies by 2!",
  },
  {
    id: "ct17",
    topic: "Capgemini PYQ • Recursion",
    question: "What is `f(3)`?\ndef f(n):\n  if n <= 0: return 1\n  return n * f(n - 1)",
    options: ["3", "6", "9", "1"],
    answerIndex: 1,
    explanation: "This computes 3! = 3 × 2 × 1 × 1 = 6.",
  },
  {
    id: "ct18",
    topic: "Client-Server & Cloud",
    question: "What is the main job of a Reverse Proxy / Load Balancer (like Nginx or AWS ALB) in front of backend servers?",
    options: [
      "Replace databases",
      "Distribute incoming client requests evenly across healthy servers and terminate SSL/TLS",
      "Compile C++ code inside browsers",
      "Increase CPU clock speed",
    ],
    answerIndex: 1,
    explanation: "Load balancers spread traffic across multiple instances for scalability and high availability.",
  },
  {
    id: "ct19",
    topic: "DSA • Sorting & Searching",
    question: "Which sorting algorithm guarantees `O(N log N)` worst-case time complexity (unlike QuickSort's `O(N²)` worst case)?",
    options: ["Bubble Sort", "Insertion Sort", "Merge Sort", "Selection Sort"],
    answerIndex: 2,
    explanation: "Merge Sort always divides in half and merges linearly -> guaranteed `O(N log N)` in best, average, and worst cases.",
  },
  {
    id: "ct20",
    topic: "OOPs • Capgemini Technical",
    question: "What happens if you declare a class method `private` in Java/C++?",
    options: [
      "Any external class can call it",
      "Only methods inside the SAME class can access it directly (Encapsulation)",
      "It runs twice as fast",
      "Subclasses inherit it as public",
    ],
    answerIndex: 1,
    explanation: "`private` restricts direct access to within the defining class, enforcing encapsulation.",
  },
];

export const CAPGEMINI_DEBUG_CHALLENGES = [
  {
    id: "dbg1",
    title: "Debug 1: Reverse a String / Palindrome Bug",
    bugType: "Logic + Case/Index Bug",
    description: "This function should print `Yes` if the lowercase word is a palindrome, else `No`. Right now it fails! Follow Capgemini's 4 steps: Review -> Identify -> Fix -> Validate.",
    testCases: [
      { input: "madam\n", expected: "Yes" },
      { input: "hello\n", expected: "No" },
      { input: "racecar\n", expected: "Yes" },
      { input: "a\n", expected: "Yes" },
    ],
    buggy: {
      python: "s = input().strip()\ni = 0\nj = len(s)  # Bug 1: out of bounds!\nok = True\nwhile i < j:\n    if s[i] != s[j]:\n        ok = False\n    i += 1\n    # Bug 2: forgot to move j!\nprint('Yes' if ok else 'No')\n",
      cpp: "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; cin >> s;\n    int i = 0, j = (int)s.size(); // Bug 1\n    bool ok = true;\n    while (i < j) {\n        if (s[i] != s[j]) ok = false;\n        i++;\n        // Bug 2: forgot j--\n    }\n    cout << (ok ? \"Yes\" : \"No\") << endl;\n    return 0;\n}\n",
    },
    hint: "1) Last valid index is `len(s) - 1`, NOT `len(s)`. 2) `j` must decrement (`j -= 1`) every iteration!",
  },
  {
    id: "dbg2",
    title: "Debug 2: Count Prime Numbers Up to N",
    bugType: "Boundary Bug (N=1) + Inner Loop Bounds",
    description: "Given N, print the count of prime numbers between 1 and N inclusive. Fix the 2 subtle bugs!",
    testCases: [
      { input: "10\n", expected: "4" },
      { input: "2\n", expected: "1" },
      { input: "1\n", expected: "0" },
    ],
    buggy: {
      python: "n = int(input().strip())\ncount = 0\nfor num in range(1, n + 1):  # Bug 1: 1 is NOT prime!\n    is_p = True\n    for d in range(2, int(num ** 0.5)):  # Bug 2: misses d = sqrt(num) like 2 for 4 and 3 for 9!\n        if num % d == 0:\n            is_p = False\n            break\n    if is_p:\n        count += 1\nprint(count)\n",
      cpp: "#include <iostream>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    int count = 0;\n    for (int num = 1; num <= n; num++) { // Bug 1: starts at 1 instead of 2!\n        bool isP = true;\n        for (int d = 2; d * d < num; d++) { // Bug 2: < instead of <= misses perfect squares like 4, 9!\n            if (num % d == 0) { isP = false; break; }\n        }\n        if (isP) count++;\n    }\n    cout << count << endl;\n    return 0;\n}\n",
    },
    hint: "1 is NOT prime (start at 2). Also check divisors up to `d * d <= num` (including `==` so squares like 4 and 9 aren't miscounted as prime!).",
  },
  {
    id: "dbg3",
    title: "Debug 3: Factorial & Zero Edge Case",
    bugType: "Accumulator Initialization + Edge Case",
    description: "Given N (0 <= N <= 15), print N! (`0! = 1`). Fix the broken starter code!",
    testCases: [
      { input: "5\n", expected: "120" },
      { input: "0\n", expected: "1" },
      { input: "1\n", expected: "1" },
    ],
    buggy: {
      python: "n = int(input().strip())\nans = 0  # Bug 1: multiplying by 0 stays 0!\nfor i in range(1, n):  # Bug 2: stops before n!\n    ans *= i\nprint(ans)\n",
      cpp: "#include <iostream>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    long long ans = 0; // Bug 1\n    for (int i = 1; i < n; i++) { // Bug 2\n        ans *= i;\n    }\n    cout << ans << endl;\n    return 0;\n}\n",
    },
    hint: "Initialize `ans = 1` (handles `0! = 1` too!) and loop `1` to `n` INCLUSIVE (`range(1, n + 1)` / `i <= n`).",
  },
  {
    id: "dbg4",
    title: "Debug 4: Second Largest with Negative Numbers",
    bugType: "Wrong Sentinel Value (0 fails on negatives!)",
    description: "Line 1: N. Line 2: N integers (may all be negative!). Print the maximum integer in the array.",
    testCases: [
      { input: "4\n-10 -3 -25 -7\n", expected: "-3" },
      { input: "3\n4 9 2\n", expected: "9" },
    ],
    buggy: {
      python: "n = int(input().strip())\narr = list(map(int, input().split()))\nbest = 0  # Bug: if all inputs are negative, returns 0 instead of max!\nfor x in arr:\n    if x > best:\n        best = x\nprint(best)\n",
      cpp: "#include <iostream>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    long long best = 0; // Bug: fails when all numbers are negative!\n    for (int i = 0; i < n; i++) {\n        long long x; cin >> x;\n        if (x > best) best = x;\n    }\n    cout << best << endl;\n    return 0;\n}\n",
    },
    hint: "Never initialize `best = 0` when finding a maximum! Initialize `best = arr[0]` (or read the first element first).",
  },
];

export const CAPGEMINI_AI_CODING_TASKS = [
  {
    id: "aic1",
    title: "Task 1: Find First Unique Character Index",
    problem: "Given a string S (length up to 10^5, lowercase letters), return the 0-based index of the first character that appears only once, or -1 if none exists.",
    sampleText: "Example: 'loveleetcode' -> 2 ('v').",
    requiredConcepts: {
      io: ["string", "input", "index", "int", "return", "-1"],
      constraints: ["10^5", "o(n)", "linear", "time", "space", "lowercase"],
      edgeCases: ["empty", "none", "all repeat", "duplicate", "-1", "single"],
      approach: ["frequency", "count", "map", "dict", "hash", "array", "two pass", "pass"],
    },
    scaffoldCode: `def first_unique_char(s: str) -> int:
    # Step 1: Validate edge case (empty string)
    if not s:
        return -1
    # Step 2: Count character frequencies in O(N)
    freq = {}
    for ch in s:
        freq[ch] = freq.get(ch, 0) + 1
    # Step 3: BUG TO REVIEW & CATCH! Look at the loop below:
    for i in range(len(s)):
        if freq[s[i]] > 1:  # <-- Intended == 1, AI put > 1!
            return i
    return -1`,
    reviewQuestion: "Look at Step 3 of the AI-generated code above! What subtle bug did the AI introduce that would fail Capgemini's Review & Adapt check?",
    reviewOptions: [
      "Line `freq[s[i]] > 1` picks repeating characters instead of `== 1` (unique)!",
      "`freq` dictionary cannot store strings",
      "`range(len(s))` should start at 1",
      "It needs O(N²) nested loops",
    ],
    reviewAnswerIndex: 0,
  },
  {
    id: "aic2",
    title: "Task 2: Check Balanced Brackets",
    problem: "Given a string containing '(', ')', '{', '}', '[', ']' (length up to 10^5), determine if the brackets are properly nested and balanced.",
    sampleText: "Example: '({[]})' -> True; '([)]' -> False.",
    requiredConcepts: {
      io: ["string", "bool", "true", "false", "bracket", "input", "output"],
      constraints: ["10^5", "o(n)", "linear", "time", "space"],
      edgeCases: ["empty", "odd", "unclosed", "closing first", "mismatch", "single"],
      approach: ["stack", "lifo", "push", "pop", "map", "pair"],
    },
    scaffoldCode: `def is_balanced(s: str) -> bool:
    pairs = {')': '(', '}': '{', ']': '['}
    stack = []
    for ch in s:
        if ch in '({[':
            stack.append(ch)
        else:
            if not stack or stack.pop() != pairs.get(ch):
                return False
    # BUG TO REVIEW & CATCH: What if s = "(((" (opening brackets left over)?
    return True  # <-- Should be: return len(stack) == 0 !`,
    reviewQuestion: "What edge case breaks `return True` at the end of the AI-generated function above?",
    reviewOptions: [
      "Inputs like `'((('` where opening brackets were never closed still leave items on the stack!",
      "Inputs with `'()'` return False",
      "Dictionaries don't work with characters",
      "Stacks must be sorted first",
    ],
    reviewAnswerIndex: 0,
  },
];
