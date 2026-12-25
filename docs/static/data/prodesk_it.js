export const PRODESK_JDS = [
  {
    id: "jd3",
    badge: "HIGHEST PACKAGE • PRIMARY TARGET",
    title: "JD-3: Full Stack Developer / Software Developer",
    ctc: "11.0 to 26.0 LPA",
    rounds: "5 Selection Rounds",
    eligibility: "B.Tech (Any), BCA, MCA, BSc/MSc CS (2027)",
    stack: "Python, Node.js, JS/TS, React.js, REST & gRPC, PostgreSQL, MongoDB, Redis, WebSockets, Agentic AI/LLMs, Docker, CI/CD, Cloud, System Design, DSA",
    whyPaidMore: "JD-1/JD-4 build single-layer features. JD-3 engineers scalable, secure ERP + Agentic AI architectures end-to-end across databases, caching, async APIs, and containers.",
  },
  {
    id: "jd1",
    badge: "STRONG BACKUP WITH PYTHON",
    title: "JD-1: Python Developer",
    ctc: "3.2 to 4.6 LPA",
    rounds: "3 Selection Rounds",
    eligibility: "B.Tech (2027)",
    stack: "Python, Django / Flask, REST APIs, DB Optimization, Data Structures",
    whyPaidMore: "Preparing for JD-3 automatically covers 100% of JD-1 plus deeper system & frontend depth.",
  },
  {
    id: "jd4",
    badge: "FRONTEND BACKUP",
    title: "JD-4: Frontend Developer",
    ctc: "3.0 to 5.5 LPA",
    rounds: "3 Selection Rounds",
    eligibility: "B.Tech, BCA, MCA, B.Sc/M.Sc IT (2027)",
    stack: "HTML, CSS, JS/TS, React.js, DOM, Browser APIs, Git, Vite/Webpack, Accessibility, Figma-to-Code",
    whyPaidMore: "Covers DOM, Closures, Accordion/Contact Form machine coding, React hooks, and accessibility.",
  },
  {
    id: "jd2",
    badge: "JAVA TRACK OVERVIEW",
    title: "JD-2: Java Developer",
    ctc: "3.2 to 5.6 LPA",
    rounds: "3 Selection Rounds",
    eligibility: "B.Tech, BCA, MCA, BSc/MSc CS (2027)",
    stack: "Core Java, OOP, Spring & Spring Boot, REST APIs, Databases, DSA",
    whyPaidMore: "Core OOP, REST APIs, SQL, and DSA principles transfer directly even if your primary stack is Python/JS.",
  },
];

export const PRODESK_5_ROUNDS = [
  {
    round: "Round 1: Online Screening (MCQs + Logic)",
    focus: "Core CS (OS, DBMS, SQL), OOPs, Python/Java basics, JS Event Loop/DOM, REST/HTTP, Docker/AI basics.",
    howToWin: "Never lose easy marks on SQL (`HAVING` vs `WHERE`), JS hoisting/closures, or Python mutability traps.",
  },
  {
    round: "Round 2: Hands-On Machine Coding (Tight Timer, No Crutch)",
    focus: "Prodesk PYQs: Manual Sorting (Bubble/Selection without `.sort()`), Pattern Printing, Duplicate Removal, JS Closures, Accordion / Form validation, plus clean API/cache logic.",
    howToWin: "Practice writing clean code without relying on heavy autocomplete or built-in shortcuts when explicitly forbidden.",
  },
  {
    round: "Round 3: Deep Technical 1 (DSA + Language Mastery)",
    focus: "Arrays, Strings, HashMaps, Stacks, Trees/Graphs + Python (Flask/Django, GIL, decorators, N+1 queries) & JS/TS/React (Closures, Promises, Event Loop, React hooks).",
    howToWin: "Explain brute force -> `O(N)` HashMap/Two-Pointer optimization -> edge cases aloud before typing.",
  },
  {
    round: "Round 4: System Design, Databases, Caching & Agentic AI (11–26 LPA Bar!)",
    focus: "REST vs gRPC vs WebSockets, PostgreSQL vs MongoDB vs Redis, Docker Compose, RBAC/JWT Security, and async Agentic AI tool-calling workflows.",
    howToWin: "Always justify WHY you picked a tech (e.g. 'PostgreSQL for ACID ERP billing, Redis for low-latency rate-limiting & agent state, WebSockets for streaming AI replies').",
  },
  {
    round: "Round 5: Hiring Manager / Architecture & Behavioral",
    focus: "Deep dive into your deployed projects, handling 10,000 concurrent ERP requests, debugging war stories, and ownership mindset.",
    howToWin: "Use real numbers, honest trade-offs, and connect your project directly to scalable ERP + Agentic AI workflows.",
  },
];

export const PRODESK_SYSTEM_DESIGN = [
  {
    title: "1. Communication Protocols: REST vs gRPC vs WebSockets vs Queues",
    bullets: [
      "REST (HTTP/1.1 + JSON): Best for browser-to-backend CRUD APIs, public endpoints, and easy debugging. Use proper status codes (`200`, `201`, `400`, `401`, `403`, `404`, `429`) and pagination (`?page=2&limit=20`).",
      "gRPC (HTTP/2 + Protobuf binary): 5–10× faster & strongly typed! Ideal for internal microservice-to-microservice calls (e.g. Order Service -> Inventory ERP Service). Not directly browser-native without gRPC-Web.",
      "WebSockets (Full-Duplex persistent connection): Use for live ERP dashboards, real-time notifications, chat, or streaming token-by-token Agentic AI responses without wasteful polling!",
      "Event-Driven Queues (Redis Streams / RabbitMQ / Kafka): Decouple slow work (generating 500-page ERP PDF invoices, sending emails, running 10s AI agent loops) so the user gets an instant `202 Accepted` + `job_id`!",
    ],
  },
  {
    title: "2. Persistence Trio: PostgreSQL vs MongoDB vs Redis",
    bullets: [
      "PostgreSQL (Relational SQL): Pick whenever data has strict relations & money/inventory consistency (**ACID transactions**—e.g. ERP invoices, ledger entries, user accounts). Add B-Tree indexes on `WHERE`/`JOIN` foreign keys! Also supports `pgvector` for AI embeddings!",
      "MongoDB (Document NoSQL): Pick for rapidly evolving, nested JSON schemas (e.g., product catalog attributes where laptops have RAM while shirts have size/fabric, or raw unstructured AI logs).",
      "Redis (In-Memory Key-Value Store, sub-millisecond!): 3 killer JD-3 use cases: (a) **Cache-Aside** (`GET` cache -> miss -> query Postgres -> `SET` with TTL; invalidate on `UPDATE`), (b) **Rate Limiting** (atomic `INCR` + `EXPIRE`), (c) **Distributed Sessions / Pub-Sub / Agent Working Memory** across horizontally scaled servers!",
    ],
  },
  {
    title: "3. Agentic AI & LLM Production Architecture (Prodesk Core!)",
    bullets: [
      "Never block a normal 30-second HTTP thread waiting for multi-step AI tool calls! Enqueue the task -> stream live step progress (`Planning -> Querying ERP DB -> Drafting`) back to React over WebSockets or SSE.",
      "Tool Calling / Function Calling: Give the LLM strict JSON schemas for safe internal tools (e.g. `get_invoice(id)`), validate every argument with Pydantic/Zod BEFORE touching SQL, and enforce read-only / RBAC user permissions!",
      "RAG + Guardrails: Chunk docs -> embed into PostgreSQL (`pgvector`) -> retrieve top-K context -> instruct LLM to cite sources and refuse prompt-injection tricks inside untrusted documents.",
    ],
  },
  {
    title: "4. Enterprise Security, Docker & CI/CD (Zero-to-Production)",
    bullets: [
      "Authentication vs Authorization: JWT / `HttpOnly; Secure; SameSite` cookies prove **who** you are (AuthN); **RBAC (Role-Based Access Control)** checks **what** role (`Admin`, `Finance`, `Viewer`) can call `DELETE /invoice` (AuthZ).",
      "Enterprise Security Checklist: Parameterized SQL (stops SQLi), output escaping/CSP (stops XSS), CORS allowlist (not `*` with credentials), password hashing with `bcrypt`/`argon2` (never MD5/SHA256 raw!), and API rate limiting.",
      "Docker & CI/CD: `Dockerfile` packages app + runtime reproducibly; `docker-compose.yml` links `react` + `python-api` + `postgres` + `redis` with named volumes for DB persistence; GitHub Actions CI automatically runs linter + unit tests + Docker build on every PR!",
    ],
  },
];

export const PRODESK_DESIGN_WALKTHROUGHS = [
  {
    name: "Scenario A: Scalable Agentic AI Copilot Inside an ERP System",
    prompt: "Interviewer: 'Design how a user in our React ERP dashboard asks an AI agent: Generate Q4 unpaid invoice summary and email reminders, without freezing the app or leaking another company's data.'",
    steps: [
      "1. Auth & Tenant Isolation: React sends JWT -> API Gateway verifies `user_id`, `tenant_id`, and RBAC role (`Finance_Manager`) BEFORE calling the AI.",
      "2. Async Job + Live Stream: Python (FastAPI) / Node endpoint validates input, stores an active session in Redis, pushes job to queue, and returns `job_id` immediately. React opens WebSocket/SSE for live status.",
      "3. Safe Tool Execution: AI Agent proposes structured tool calls (`fetch_unpaid_invoices(quarter='Q4')`). Backend injects `WHERE tenant_id = jwt.tenant_id` server-side so the LLM can NEVER read another client's SQL rows!",
      "4. Human-in-the-Loop Confirmation: Before calling `send_email()`, the backend pauses and asks the user to click 'Confirm 12 Emails' in React!",
    ],
  },
  {
    name: "Scenario B: High-Traffic E-Commerce / ERP Inventory Checkout (Prevent Overselling)",
    prompt: "Interviewer: 'Only 5 units remain in stock and 500 users click Buy at the exact same millisecond. How do you prevent negative inventory?'",
    steps: [
      "1. Fast Pre-Check (Optional): Redis atomic `DECR` / Lua script filters excess bursts at sub-millisecond speed.",
      "2. Database Lock / Transaction (Source of Truth in PostgreSQL): Run `BEGIN; SELECT stock FROM products WHERE id = ? FOR UPDATE; -- check stock >= qty; UPDATE products SET stock = stock - qty; INSERT INTO orders ...; COMMIT;` (or Optimistic Locking with a `version` column!).",
      "3. Idempotency Key: Frontend sends a unique `Idempotency-Key` header per checkout click so network retries never charge a customer twice!",
    ],
  },
];

export const PRODESK_MACHINE_CODING = [
  {
    id: "pd1",
    title: "1. Selection Sort WITHOUT Built-in .sort() (Prodesk PYQ!)",
    tag: "Prodesk Round-2 PYQ",
    description: "Line 1: N. Line 2: N integers. Sort the array in ascending order using Selection Sort WITHOUT calling `sort()` or `sorted()`, and print space-separated.",
    example: "Input:\n5\n64 25 12 22 11\nOutput: 11 12 22 25 64",
    hint: "For each index `i` from `0` to `n - 2`, find the index `min_idx` of the smallest element in `i..n-1`, then swap `arr[i]` and `arr[min_idx]`.",
    testCases: [
      { input: "5\n64 25 12 22 11\n", expected: "11 12 22 25 64" },
      { input: "4\n-3 10 -8 0\n", expected: "-8 -3 0 10" },
    ],
    starter: {
      python: "n = int(input().strip())\narr = list(map(int, input().split()))\n# Write Selection Sort manually (no sort/sorted!)\n",
      javascript: "const fs = require('fs');\nconst nums = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst n = nums[0], arr = nums.slice(1, 1 + n);\n",
    },
    solution: {
      python: "n = int(input().strip())\narr = list(map(int, input().split()))\nfor i in range(n):\n    min_idx = i\n    for j in range(i + 1, n):\n        if arr[j] < arr[min_idx]:\n            min_idx = j\n    arr[i], arr[min_idx] = arr[min_idx], arr[i]\nprint(*arr)\n",
      javascript: "const fs = require('fs');\nconst nums = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst n = nums[0], arr = nums.slice(1, 1 + n);\nfor (let i = 0; i < n; i++) {\n    let minIdx = i;\n    for (let j = i + 1; j < n; j++) if (arr[j] < arr[minIdx]) minIdx = j;\n    [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];\n}\nconsole.log(arr.join(' '));\n",
    },
  },
  {
    id: "pd2",
    title: "2. Remove Duplicates Preserving Order (Prodesk PYQ!)",
    tag: "Prodesk Round-2 PYQ",
    description: "Line 1: N. Line 2: N integers. Remove duplicate integers while preserving the FIRST-seen order, and print space-separated.",
    example: "Input:\n7\n4 2 4 1 2 9 1\nOutput: 4 2 1 9",
    hint: "Keep a `seen` Set and an `out` List. Only append `x` when `x` is not in `seen`!",
    testCases: [
      { input: "7\n4 2 4 1 2 9 1\n", expected: "4 2 1 9" },
      { input: "4\n5 5 5 5\n", expected: "5" },
    ],
    starter: {
      python: "n = int(input().strip())\narr = list(map(int, input().split()))\n",
      javascript: "const fs = require('fs');\nconst nums = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst arr = nums.slice(1, 1 + nums[0]);\n",
    },
    solution: {
      python: "n = int(input().strip())\narr = list(map(int, input().split()))\nseen, out = set(), []\nfor x in arr:\n    if x not in seen:\n        seen.add(x)\n        out.append(x)\nprint(*out)\n",
      javascript: "const fs = require('fs');\nconst nums = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst arr = nums.slice(1, 1 + nums[0]);\nconst seen = new Set(), out = [];\nfor (const x of arr) if (!seen.has(x)) { seen.add(x); out.push(x); }\nconsole.log(out.join(' '));\n",
    },
  },
  {
    id: "pd3",
    title: "3. Centered Star Pyramid Pattern (Prodesk PYQ!)",
    tag: "Prodesk Round-2 PYQ",
    description: "Given N (1 <= N <= 20), print a centered `*` pyramid of N rows. Row `i` (1-indexed) has `N - i` leading spaces followed by `2*i - 1` stars (no trailing spaces).",
    example: "Input: 3\nOutput:\n  *\n ***\n*****",
    hint: "For row `i` in `1..N`: print `' ' * (N - i) + '*' * (2 * i - 1)`.",
    testCases: [
      { input: "3\n", expected: "  *\n ***\n*****" },
      { input: "1\n", expected: "*" },
    ],
    starter: {
      python: "n = int(input().strip())\n",
      javascript: "const fs = require('fs');\nconst n = parseInt(fs.readFileSync(0, 'utf8').trim(), 10);\n",
    },
    solution: {
      python: "n = int(input().strip())\nfor i in range(1, n + 1):\n    print(' ' * (n - i) + '*' * (2 * i - 1))\n",
      javascript: "const fs = require('fs');\nconst n = parseInt(fs.readFileSync(0, 'utf8').trim(), 10);\nfor (let i = 1; i <= n; i++) {\n    console.log(' '.repeat(n - i) + '*'.repeat(2 * i - 1));\n}\n",
    },
  },
  {
    id: "pd4",
    title: "4. Stateful Closure Counter (Prodesk JS/Frontend PYQ!)",
    tag: "Prodesk Frontend / Full Stack PYQ",
    description: "Line 1: initial integer `start`. Line 2: space-separated commands from `inc`, `dec`, `reset`. Implement a closure function `createCounter(start)` (using `nonlocal` in Python or lexical scope in JS) and print the list of returned values for each command space-separated!",
    example: "Input:\n5\ninc inc dec reset inc\nOutput: 6 7 6 5 6",
    hint: "Keep `cur = start` inside outer `createCounter(start)` and define inner functions modifying `cur` (`nonlocal cur` in Python)!",
    testCases: [
      { input: "5\ninc inc dec reset inc\n", expected: "6 7 6 5 6" },
      { input: "0\ndec dec inc\n", expected: "-1 -2 -1" },
    ],
    starter: {
      python: "def create_counter(start):\n    cur = start\n    def step(cmd):\n        nonlocal cur\n        # Handle 'inc', 'dec', 'reset'\n        return cur\n    return step\n\nstart = int(input().strip())\ncmds = input().split()\ncounter = create_counter(start)\nprint(*(counter(c) for c in cmds))\n",
      javascript: "function createCounter(start) {\n    let cur = start;\n    return function(cmd) {\n        // Handle 'inc', 'dec', 'reset'\n        return cur;\n    };\n}\nconst fs = require('fs');\nconst lines = fs.readFileSync(0, 'utf8').trim().split(/\\r?\\n/);\nconst counter = createCounter(parseInt(lines[0], 10));\nconsole.log(lines[1].trim().split(/\\s+/).map(counter).join(' '));\n",
    },
    solution: {
      python: "def create_counter(start):\n    cur = start\n    def step(cmd):\n        nonlocal cur\n        if cmd == 'inc': cur += 1\n        elif cmd == 'dec': cur -= 1\n        elif cmd == 'reset': cur = start\n        return cur\n    return step\n\nstart = int(input().strip())\ncmds = input().split()\ncounter = create_counter(start)\nprint(*(counter(c) for c in cmds))\n",
      javascript: "function createCounter(start) {\n    let cur = start;\n    return function(cmd) {\n        if (cmd === 'inc') cur += 1;\n        else if (cmd === 'dec') cur -= 1;\n        else if (cmd === 'reset') cur = start;\n        return cur;\n    };\n}\nconst fs = require('fs');\nconst lines = fs.readFileSync(0, 'utf8').trim().split(/\\r?\\n/);\nconst counter = createCounter(parseInt(lines[0], 10));\nconsole.log(lines[1].trim().split(/\\s+/).map(counter).join(' '));\n",
    },
  },
  {
    id: "pd5",
    title: "5. Sliding-Window API Rate Limiter (JD-3 26 LPA Classic!)",
    tag: "System Design Coding",
    description: "An API allows at most `K` requests in any `W`-second window `[t - W + 1, t]`. Line 1: `N K W`. Line 2: `N` sorted request timestamps. For each request print `ALLOW` or `BLOCK` (blocked requests do NOT consume quota).",
    example: "Input:\n5 2 5\n1 2 3 6 7\nOutput: ALLOW ALLOW BLOCK ALLOW ALLOW\n(At t=3, window [-1..3] has [1,2] already=2 -> BLOCK! At t=6, window [2..6] only has [2] -> ALLOW!)",
    hint: "Keep a queue `q` of accepted timestamps. Before checking `len(q) < K`, pop timestamps from front while `q[0] <= t - W`!",
    testCases: [
      { input: "5 2 5\n1 2 3 6 7\n", expected: "ALLOW ALLOW BLOCK ALLOW ALLOW" },
      { input: "4 1 3\n1 2 4 4\n", expected: "ALLOW BLOCK ALLOW BLOCK" },
    ],
    starter: {
      python: "from collections import deque\nn, k, w = map(int, input().split())\ntimes = list(map(int, input().split()))\n",
      javascript: "const fs = require('fs');\nconst nums = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst [n, k, w] = nums;\nconst times = nums.slice(3, 3 + n);\n",
    },
    solution: {
      python: "from collections import deque\nn, k, w = map(int, input().split())\ntimes = list(map(int, input().split()))\nq = deque()\nres = []\nfor t in times:\n    while q and q[0] <= t - w:\n        q.popleft()\n    if len(q) < k:\n        q.append(t)\n        res.append('ALLOW')\n    else:\n        res.append('BLOCK')\nprint(*res)\n",
      javascript: "const fs = require('fs');\nconst nums = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst [n, k, w] = nums;\nconst times = nums.slice(3, 3 + n);\nconst q = [], res = [];\nfor (const t of times) {\n    while (q.length && q[0] <= t - w) q.shift();\n    if (q.length < k) { q.push(t); res.push('ALLOW'); }\n    else res.push('BLOCK');\n}\nconsole.log(res.join(' '));\n",
    },
  },
  {
    id: "pd6",
    title: "6. LRU Cache Simulator (JD-3 Redis / Caching Core!)",
    tag: "System Design Coding",
    description: "Simulate an LRU Cache of capacity `C`. Line 1: `C` and number of ops `M`. Next `M` lines: `PUT key val` or `GET key`. For every `GET`, print the value or `-1` on a new line.",
    example: "Input:\n2 6\nPUT 1 10\nPUT 2 20\nGET 1\nPUT 3 30\nGET 2\nGET 3\nOutput:\n10\n-1\n30",
    hint: "In Python use `collections.OrderedDict` (`move_to_end`, `popitem(last=False)`). In JS `Map` preserves insertion order (`delete` + `set` moves key to newest, `map.keys().next().value` gets oldest!).",
    testCases: [
      { input: "2 6\nPUT 1 10\nPUT 2 20\nGET 1\nPUT 3 30\nGET 2\nGET 3\n", expected: "10\n-1\n30" },
      { input: "1 4\nPUT 5 50\nPUT 6 60\nGET 5\nGET 6\n", expected: "-1\n60" },
    ],
    starter: {
      python: "from collections import OrderedDict\ncap, m = map(int, input().split())\ncache = OrderedDict()\n",
      javascript: "const fs = require('fs');\nconst lines = fs.readFileSync(0, 'utf8').trim().split(/\\r?\\n/);\nconst [cap, m] = lines[0].trim().split(/\\s+/).map(Number);\nconst cache = new Map();\n",
    },
    solution: {
      python: "from collections import OrderedDict\ncap, m = map(int, input().split())\ncache = OrderedDict()\nfor _ in range(m):\n    parts = input().split()\n    if parts[0] == 'PUT':\n        k, v = parts[1], parts[2]\n        if k in cache:\n            cache.move_to_end(k)\n        cache[k] = v\n        if len(cache) > cap:\n            cache.popitem(last=False)\n    else:\n        k = parts[1]\n        if k in cache:\n            cache.move_to_end(k)\n            print(cache[k])\n        else:\n            print(-1)\n",
      javascript: "const fs = require('fs');\nconst lines = fs.readFileSync(0, 'utf8').trim().split(/\\r?\\n/);\nconst [cap, m] = lines[0].trim().split(/\\s+/).map(Number);\nconst cache = new Map();\nfor (let i = 1; i <= m; i++) {\n    const parts = lines[i].trim().split(/\\s+/);\n    if (parts[0] === 'PUT') {\n        const [k, v] = [parts[1], parts[2]];\n        if (cache.has(k)) cache.delete(k);\n        cache.set(k, v);\n        if (cache.size > cap) cache.delete(cache.keys().next().value);\n    } else {\n        const k = parts[1];\n        if (cache.has(k)) {\n            const v = cache.get(k); cache.delete(k); cache.set(k, v);\n            console.log(v);\n        } else console.log(-1);\n    }\n}\n",
    },
  },
];

export const PRODESK_TECH_QUIZ = [
  {
    id: "ptq1",
    topic: "JavaScript Event Loop (JD-3/JD-4)",
    question: "What is the exact console output order?\nconsole.log('1');\nsetTimeout(() => console.log('2'), 0);\nPromise.resolve().then(() => console.log('3'));\nconsole.log('4');",
    options: ["1 2 3 4", "1 4 2 3", "1 4 3 2", "1 3 4 2"],
    answerIndex: 2,
    explanation: "Synchronous logs run first (1, 4). Next, the Microtask Queue (`Promise.then`) ALWAYS drains BEFORE the Macrotask Queue (`setTimeout`) -> 3, then 2 -> `1 4 3 2`!",
  },
  {
    id: "ptq2",
    topic: "React Hooks (JD-3/JD-4)",
    question: "Why can missing a dependency inside `useEffect(() => { ... }, [])` or returning no cleanup function for `setInterval` cause bugs in React?",
    options: [
      "CSS stops loading",
      "Stale closure state reads old values, and unmounted timers leak memory or overwrite future state",
      "React compiles into Python",
      "HTML buttons lose click events",
    ],
    answerIndex: 1,
    explanation: "Always return `() => clearInterval(id)` in `useEffect` cleanup and keep dependency arrays honest.",
  },
  {
    id: "ptq3",
    topic: "Python Internals (JD-1/JD-3)",
    question: "What prints in Python (famous mutable default argument trap!)?\ndef add_item(x, box=[]):\n  box.append(x)\n  return box\nprint(add_item(1))\nprint(add_item(2))",
    options: ["[1] then [2]", "[1] then [1, 2]", "Error", "[2] then [1]"],
    answerIndex: 1,
    explanation: "Default list `box=[]` is created ONCE when the function is defined—not per call! Always use `box=None` and `if box is None: box = []`.",
  },
  {
    id: "ptq4",
    topic: "Django / ORM Performance (JD-1/JD-3)",
    question: "Fetching 100 Orders and then looping `for o in orders: print(o.customer.name)` fires 101 SQL queries (N+1 Problem!). In Django ORM, how do you fix it into 1 JOIN query?",
    options: [
      "Order.objects.select_related('customer')",
      "Order.objects.drop()",
      "Use Bubble Sort",
      "Turn off database indexes",
    ],
    answerIndex: 0,
    explanation: "`select_related` (SQL JOIN for ForeignKey/OneToOne) and `prefetch_related` (for ManyToMany) eliminate N+1 query bottlenecks.",
  },
  {
    id: "ptq5",
    topic: "REST vs gRPC (JD-3)",
    question: "When building internal microservices (Order Service calling Inventory ERP Service 5,000 times/sec), why is gRPC often chosen over REST/JSON?",
    options: [
      "gRPC uses binary Protocol Buffers over HTTP/2 multiplexing with strict contracts and lower latency",
      "gRPC works without IP addresses",
      "gRPC requires manual HTML parsing",
      "REST cannot send JSON",
    ],
    answerIndex: 0,
    explanation: "Protocol Buffers are smaller/faster to parse than text JSON, and HTTP/2 multiplexes concurrent streams on one TCP connection.",
  },
  {
    id: "ptq6",
    topic: "PostgreSQL vs MongoDB (JD-3)",
    question: "For an ERP Financial Ledger where transferring ₹10,000 between accounts must NEVER leave money half-debited, which database property & DB fits best?",
    options: [
      "Eventual consistency in localStorage",
      "ACID transactions in PostgreSQL",
      "Redis without persistence",
      "Static HTML file",
    ],
    answerIndex: 1,
    explanation: "Financial and inventory invariants demand strict ACID transactions in a relational database like PostgreSQL.",
  },
  {
    id: "ptq7",
    topic: "Redis Caching (JD-3)",
    question: "In the Cache-Aside pattern with Redis, what should happen right after a user UPDATES their profile in PostgreSQL?",
    options: [
      "Wait 30 days",
      "Invalidate/delete (or update) that key in Redis so future reads don't serve stale data",
      "Restart PostgreSQL",
      "Clear browser cookies for all users",
    ],
    answerIndex: 1,
    explanation: "Updating the DB and deleting/updating the Redis cache key (plus setting a safety TTL) prevents stale reads.",
  },
  {
    id: "ptq8",
    topic: "WebSockets vs Polling (JD-3/JD-4)",
    question: "Why are WebSockets better than 1-second HTTP `setInterval` polling for streaming live Agentic AI progress or chat messages?",
    options: [
      "WebSockets keep one persistent full-duplex TCP connection, pushing updates immediately without repeating HTTP headers every second",
      "WebSockets disable HTTPS",
      "Polling doesn't work in JavaScript",
      "WebSockets automatically train LLMs",
    ],
    answerIndex: 0,
    explanation: "WebSockets remove repetitive HTTP handshake/header overhead and deliver instant server-to-client pushes.",
  },
  {
    id: "ptq9",
    topic: "Enterprise Security (JD-3)",
    question: "How should user passwords be stored in PostgreSQL/MongoDB?",
    options: [
      "Plaintext for easy recovery",
      "Encrypted with Base64",
      "Salted slow adaptive hash using `bcrypt` or `argon2`",
      "Stored inside JWT claims",
    ],
    answerIndex: 2,
    explanation: "Base64 is encoding (zero security!). Always hash passwords with per-user salts via bcrypt/argon2.",
  },
  {
    id: "ptq10",
    topic: "Accessibility & HTML (JD-4)",
    question: "Which HTML change makes an Accordion toggle screen-reader friendly and keyboard accessible?",
    options: [
      "Use a `<div onclick='...'>` with no tabindex",
      "Use a native `<button aria-expanded='true/false' aria-controls='panel-id'>`",
      "Hide text with `font-size: 0`",
      "Use `<table>` for layout",
    ],
    answerIndex: 1,
    explanation: "Native `<button>` provides Enter/Space keyboard activation automatically, and `aria-expanded` tells assistive tech if it's open or closed!",
  },
  {
    id: "ptq11",
    topic: "TypeScript & Vite (JD-4/JD-3)",
    question: "Why do production React teams prefer TypeScript + Vite?",
    options: [
      "TypeScript catches type/API-shape bugs at compile time before runtime; Vite gives near-instant ES-module HMR dev builds",
      "TypeScript skips CSS completely",
      "Vite replaces PostgreSQL",
      "Browsers execute `.tsx` directly without transpiling",
    ],
    answerIndex: 0,
    explanation: "TypeScript prevents null/shape bugs early and Vite delivers sub-second dev feedback + optimized Rollup production bundles.",
  },
  {
    id: "ptq12",
    topic: "Agentic AI Safety (JD-3)",
    question: "An AI agent in an ERP app has a `run_sql_read(query)` tool. What is the SAFEST guard against an AI hallucinating or being prompt-injected into `DROP TABLE`?",
    options: [
      "Ask the LLM nicely 'please don't drop tables'",
      "Use dedicated parameterized read-only tool functions (`get_invoice_by_tenant(tenant_id, id)`) + least-privilege DB user rather than arbitrary raw SQL!",
      "Hide the SQL error",
      "Increase temperature to 1.0",
    ],
    answerIndex: 1,
    explanation: "Never rely purely on prompt politeness—enforce least-privilege DB roles, parameterized endpoints, and server-side tenant ID filtering!",
  },
];

export const PRODESK_FRONTEND_SNIPPETS = {
  accordion: {
    title: "Prodesk Frontend PYQ #1: Accessible Accordion Component (HTML/CSS/JS)",
    code: `<style>
  body { font-family: system-ui; background: #0f172a; color: #f8fafc; padding: 16px; }
  .acc-btn { width: 100%; text-align: left; padding: 12px; background: #1e293b; color: #fff; border: 1px solid #334155; border-radius: 8px; cursor: pointer; font-weight: 600; margin-top: 8px; }
  .acc-panel { display: none; padding: 10px 12px; background: #020617; border: 1px solid #334155; border-top: none; border-radius: 0 0 8px 8px; }
  .acc-panel.open { display: block; }
</style>
<h3>Prodesk ERP FAQ Accordion</h3>
<button class="acc-btn" aria-expanded="false">1. What is Prodesk IT's JD-3 focus?</button>
<div class="acc-panel">Full Stack Python/Node/React + Scalable ERP + Agentic AI (11–26 LPA).</div>
<button class="acc-btn" aria-expanded="false">2. Why native &lt;button&gt; over &lt;div&gt;?</button>
<div class="acc-panel">Keyboard Tab/Enter support + screen-reader aria-expanded out of the box!</div>
<script>
  document.querySelectorAll('.acc-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const panel = btn.nextElementSibling;
      const isOpen = panel.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });
</script>`,
  },
  contactForm: {
    title: "Prodesk Frontend PYQ #2: Validated Contact Form (HTML/CSS/JS)",
    code: `<style>
  body { font-family: system-ui; background: #0f172a; color: #f8fafc; padding: 16px; }
  input, textarea { width: 100%; padding: 8px; margin: 6px 0 10px; border-radius: 6px; border: 1px solid #334155; background: #1e293b; color: #fff; box-sizing: border-box; }
  button { padding: 9px 16px; background: #6366f1; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; }
  .err { color: #f87171; font-size: 0.85rem; } .ok { color: #34d399; font-size: 0.9rem; }
</style>
<form id="cf" novalidate>
  <label>Name <input id="name" placeholder="Min 2 chars" /></label>
  <label>Email <input id="email" placeholder="you@college.edu" /></label>
  <label>Message <textarea id="msg" rows="2" placeholder="Min 10 chars"></textarea></label>
  <button type="submit">Send Message</button>
  <p id="status"></p>
</form>
<script>
  document.getElementById('cf').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const msg = document.getElementById('msg').value.trim();
    const st = document.getElementById('status');
    if (name.length < 2) { st.className='err'; st.textContent='Name must be at least 2 characters.'; return; }
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) { st.className='err'; st.textContent='Enter a valid email address.'; return; }
    if (msg.length < 10) { st.className='err'; st.textContent='Message must be at least 10 characters.'; return; }
    st.className='ok'; st.textContent='Form validated and submitted cleanly!';
  });
</script>`,
  },
};
