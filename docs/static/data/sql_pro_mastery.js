// SQL & Database Engineering Pro Mastery (Zero → Principal)
// 4 enterprise multi-table schemas, 12 deep lessons, 32 SQLite-verified challenges,
// composite index & SARGability lab, ACID isolation timeline, dialect table, and 36 MCQs.

export const SQL_PRO_SCHEMAS = [
  {
    id: "hr",
    name: "HR & Payroll Enterprise",
    badge: "OLTP • Hierarchies",
    summary: "Departments, employees with self-referencing manager_id, salary history, projects, and M:N allocations — includes intentional NULLs, ties, and an empty department.",
    tables: [
      {
        name: "departments",
        columns: [
          { name: "dept_id", type: "INT", pk: true },
          { name: "dept_name", type: "TEXT" },
          { name: "city", type: "TEXT" },
          { name: "budget", type: "INT" },
        ],
        indexes: ["PRIMARY KEY (dept_id)"],
      },
      {
        name: "employees",
        columns: [
          { name: "emp_id", type: "INT", pk: true },
          { name: "name", type: "TEXT" },
          { name: "email", type: "TEXT" },
          { name: "dept_id", type: "INT", fk: "departments.dept_id" },
          { name: "role", type: "TEXT" },
          { name: "salary", type: "INT" },
          { name: "hire_date", type: "TEXT" },
          { name: "manager_id", type: "INT", fk: "employees.emp_id" },
        ],
        indexes: ["PRIMARY KEY (emp_id)", "idx_emp_dept_sal (dept_id, salary)"],
      },
      {
        name: "projects",
        columns: [
          { name: "proj_id", type: "INT", pk: true },
          { name: "proj_name", type: "TEXT" },
          { name: "dept_id", type: "INT", fk: "departments.dept_id" },
          { name: "budget", type: "INT" },
          { name: "status", type: "TEXT" },
        ],
        indexes: ["PRIMARY KEY (proj_id)"],
      },
      {
        name: "employee_projects",
        columns: [
          { name: "emp_id", type: "INT", pk: true, fk: "employees.emp_id" },
          { name: "proj_id", type: "INT", pk: true, fk: "projects.proj_id" },
          { name: "hours_per_week", type: "INT" },
        ],
        indexes: ["PRIMARY KEY (emp_id, proj_id)"],
      },
      {
        name: "salary_history",
        columns: [
          { name: "hist_id", type: "INT", pk: true },
          { name: "emp_id", type: "INT", fk: "employees.emp_id" },
          { name: "effective_date", type: "TEXT" },
          { name: "salary", type: "INT" },
        ],
        indexes: ["PRIMARY KEY (hist_id)", "idx_salhist_emp_dt (emp_id, effective_date)"],
      },
    ],
    relations: [
      { from: "employees.dept_id", to: "departments.dept_id", type: "N:1" },
      { from: "employees.manager_id", to: "employees.emp_id", type: "Self N:1" },
      { from: "projects.dept_id", to: "departments.dept_id", type: "N:1" },
      { from: "employee_projects.emp_id", to: "employees.emp_id", type: "M:N" },
      { from: "employee_projects.proj_id", to: "projects.proj_id", type: "M:N" },
      { from: "salary_history.emp_id", to: "employees.emp_id", type: "N:1" },
    ],
    seedSql: `
CREATE TABLE departments (dept_id INTEGER PRIMARY KEY, dept_name TEXT NOT NULL, city TEXT NOT NULL, budget INTEGER NOT NULL);
CREATE TABLE employees (emp_id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT, dept_id INTEGER REFERENCES departments(dept_id), role TEXT NOT NULL, salary INTEGER NOT NULL, hire_date TEXT NOT NULL, manager_id INTEGER REFERENCES employees(emp_id));
CREATE TABLE projects (proj_id INTEGER PRIMARY KEY, proj_name TEXT NOT NULL, dept_id INTEGER REFERENCES departments(dept_id), budget INTEGER NOT NULL, status TEXT NOT NULL);
CREATE TABLE employee_projects (emp_id INTEGER NOT NULL REFERENCES employees(emp_id), proj_id INTEGER NOT NULL REFERENCES projects(proj_id), hours_per_week INTEGER NOT NULL, PRIMARY KEY (emp_id, proj_id));
CREATE TABLE salary_history (hist_id INTEGER PRIMARY KEY, emp_id INTEGER NOT NULL REFERENCES employees(emp_id), effective_date TEXT NOT NULL, salary INTEGER NOT NULL);
CREATE INDEX idx_emp_dept_sal ON employees(dept_id, salary);
CREATE INDEX idx_salhist_emp_dt ON salary_history(emp_id, effective_date);

INSERT INTO departments VALUES
  (1, 'Engineering', 'Bengaluru', 1200000),
  (2, 'AI & Data', 'Hyderabad', 1500000),
  (3, 'Cloud Ops', 'Pune', 800000),
  (4, 'HR', 'Mumbai', 400000),
  (5, 'Legal', 'Delhi', 300000);

INSERT INTO employees VALUES
  (101, 'Aarav',  'aarav@acme.io',  1, 'VP Engineering', 160000, '2020-03-01', NULL),
  (102, 'Kabir',  'kabir@acme.io',  2, 'Principal ML',   145000, '2021-01-15', 101),
  (103, 'Diya',   'diya@acme.io',   1, 'Senior Dev',     115000, '2022-06-10', 101),
  (104, 'Meera',  'meera@acme.io',  2, 'ML Engineer',    115000, '2023-02-20', 102),
  (105, 'Rohan',  'rohan@acme.io',  2, 'Data Analyst',    72000, '2024-08-05', 102),
  (106, 'Neha',   'neha@acme.io',   3, 'SRE Lead',       125000, '2022-01-10', 101),
  (107, 'Vikram', 'vikram@acme.io', 1, 'Backend Dev',     88000, '2024-04-01', 103),
  (108, 'Sneha',  'sneha@acme.io',  1, 'Backend Dev',     88000, '2025-01-12', 103),
  (109, 'Arjun',  'aarav@acme.io',  3, 'Cloud Dev',       78000, '2025-03-18', 106),
  (110, 'Priya',  'priya@acme.io',  4, 'HR Manager',      90000, '2023-09-01', 101),
  (111, 'Ananya', NULL,             NULL, 'Intern',       35000, '2026-01-10', 102),
  (112, 'Dev',    'dev@acme.io',    2, 'AI Scientist',   155000, '2024-11-01', 102);

INSERT INTO projects VALUES
  (201, 'GenAI Copilot',   2, 650000, 'active'),
  (202, 'Payment Gateway', 1, 450000, 'active'),
  (203, 'ZeroTrust Infra', 3, 300000, 'active'),
  (204, 'Legacy Migrator', 1, 180000, 'completed'),
  (205, 'Talent Portal',   4, 120000, 'planned');

INSERT INTO employee_projects VALUES
  (102, 201, 20), (104, 201, 35), (105, 201, 30), (112, 201, 40),
  (103, 202, 30), (107, 202, 40), (108, 202, 35),
  (106, 203, 30), (109, 203, 40),
  (103, 204, 10), (107, 204, 5),
  (110, 205, 25);

INSERT INTO salary_history VALUES
  (1, 101, '2020-03-01', 120000), (2, 101, '2023-01-01', 145000), (3, 101, '2025-01-01', 160000),
  (4, 102, '2021-01-15', 110000), (5, 102, '2024-01-01', 145000),
  (6, 103, '2022-06-10',  90000), (7, 103, '2025-01-01', 115000),
  (8, 104, '2023-02-20',  92000), (9, 104, '2025-07-01', 115000),
  (10, 106, '2022-01-10', 98000), (11, 106, '2025-01-01', 125000);
`,
  },
  {
    id: "ecom",
    name: "E-Commerce Orders & Revenue",
    badge: "Analytics • Cohorts",
    summary: "Customers, products, orders (completed/cancelled/pending), line items, and payments — ideal for revenue funnels, MoM growth, Pareto 80/20, and repeat-buyer queries.",
    tables: [
      {
        name: "customers",
        columns: [
          { name: "customer_id", type: "INT", pk: true },
          { name: "name", type: "TEXT" },
          { name: "city", type: "TEXT" },
          { name: "segment", type: "TEXT" },
          { name: "signup_date", type: "TEXT" },
        ],
        indexes: ["PRIMARY KEY (customer_id)"],
      },
      {
        name: "products",
        columns: [
          { name: "product_id", type: "INT", pk: true },
          { name: "product_name", type: "TEXT" },
          { name: "category", type: "TEXT" },
          { name: "unit_price", type: "REAL" },
        ],
        indexes: ["PRIMARY KEY (product_id)"],
      },
      {
        name: "orders",
        columns: [
          { name: "order_id", type: "INT", pk: true },
          { name: "customer_id", type: "INT", fk: "customers.customer_id" },
          { name: "order_date", type: "TEXT" },
          { name: "status", type: "TEXT" },
          { name: "total_amount", type: "REAL" },
        ],
        indexes: ["PRIMARY KEY (order_id)", "idx_orders_cust_dt (customer_id, order_date)"],
      },
      {
        name: "order_items",
        columns: [
          { name: "item_id", type: "INT", pk: true },
          { name: "order_id", type: "INT", fk: "orders.order_id" },
          { name: "product_id", type: "INT", fk: "products.product_id" },
          { name: "qty", type: "INT" },
          { name: "unit_price", type: "REAL" },
        ],
        indexes: ["PRIMARY KEY (item_id)", "idx_oi_order (order_id)"],
      },
      {
        name: "payments",
        columns: [
          { name: "payment_id", type: "INT", pk: true },
          { name: "order_id", type: "INT", fk: "orders.order_id" },
          { name: "method", type: "TEXT" },
          { name: "amount", type: "REAL" },
          { name: "paid_at", type: "TEXT" },
        ],
        indexes: ["PRIMARY KEY (payment_id)"],
      },
    ],
    relations: [
      { from: "orders.customer_id", to: "customers.customer_id", type: "N:1" },
      { from: "order_items.order_id", to: "orders.order_id", type: "N:1" },
      { from: "order_items.product_id", to: "products.product_id", type: "N:1" },
      { from: "payments.order_id", to: "orders.order_id", type: "N:1" },
    ],
    seedSql: `
CREATE TABLE customers (customer_id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT NOT NULL, segment TEXT NOT NULL, signup_date TEXT NOT NULL);
CREATE TABLE products (product_id INTEGER PRIMARY KEY, product_name TEXT NOT NULL, category TEXT NOT NULL, unit_price REAL NOT NULL);
CREATE TABLE orders (order_id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL REFERENCES customers(customer_id), order_date TEXT NOT NULL, status TEXT NOT NULL, total_amount REAL NOT NULL);
CREATE TABLE order_items (item_id INTEGER PRIMARY KEY, order_id INTEGER NOT NULL REFERENCES orders(order_id), product_id INTEGER NOT NULL REFERENCES products(product_id), qty INTEGER NOT NULL, unit_price REAL NOT NULL);
CREATE TABLE payments (payment_id INTEGER PRIMARY KEY, order_id INTEGER NOT NULL REFERENCES orders(order_id), method TEXT NOT NULL, amount REAL NOT NULL, paid_at TEXT NOT NULL);
CREATE INDEX idx_orders_cust_dt ON orders(customer_id, order_date);
CREATE INDEX idx_oi_order ON order_items(order_id);

INSERT INTO customers VALUES
  (1, 'Asha',   'Bengaluru', 'Enterprise', '2026-01-05'),
  (2, 'Raghav', 'Mumbai',    'Consumer',   '2026-01-12'),
  (3, 'Zoya',   'Pune',      'SMB',        '2026-01-20'),
  (4, 'Kiran',  'Delhi',     'Consumer',   '2026-02-02'),
  (5, 'Tanvi',  'Hyderabad', 'Enterprise', '2026-02-14'),
  (6, 'Manish', 'Chennai',   'Consumer',   '2026-03-01');

INSERT INTO products VALUES
  (10, 'Cloud Laptop',  'Electronics', 1200.0),
  (11, 'Mech Keyboard', 'Electronics',  150.0),
  (12, 'SQL Handbook',  'Books',         45.0),
  (13, 'Ergo Chair',    'Furniture',    350.0),
  (14, 'USB-C Hub',     'Electronics',   60.0),
  (15, 'Desk Lamp',     'Furniture',     80.0);

INSERT INTO orders VALUES
  (1001, 1, '2026-01-10', 'completed', 1350.0),
  (1002, 2, '2026-01-15', 'completed',  195.0),
  (1003, 1, '2026-02-05', 'completed',  350.0),
  (1004, 3, '2026-02-18', 'cancelled', 1200.0),
  (1005, 4, '2026-02-22', 'completed',  140.0),
  (1006, 5, '2026-03-03', 'completed', 1550.0),
  (1007, 2, '2026-03-11', 'completed',   60.0),
  (1008, 3, '2026-03-19', 'completed',  430.0),
  (1009, 1, '2026-04-02', 'completed',  150.0),
  (1010, 5, '2026-04-14', 'pending',    350.0),
  (1011, 4, '2026-04-20', 'completed',   45.0);

INSERT INTO order_items VALUES
  (1, 1001, 10, 1, 1200.0), (2, 1001, 11, 1, 150.0),
  (3, 1002, 11, 1,  150.0), (4, 1002, 12, 1,  45.0),
  (5, 1003, 13, 1,  350.0),
  (6, 1004, 10, 1, 1200.0),
  (7, 1005, 14, 1,   60.0), (8, 1005, 15, 1,  80.0),
  (9, 1006, 10, 1, 1200.0), (10, 1006, 13, 1, 350.0),
  (11, 1007, 14, 1,  60.0),
  (12, 1008, 13, 1, 350.0), (13, 1008, 15, 1,  80.0),
  (14, 1009, 11, 1, 150.0),
  (15, 1010, 13, 1, 350.0),
  (16, 1011, 12, 1,  45.0);

INSERT INTO payments VALUES
  (501, 1001, 'card', 1350.0, '2026-01-10'),
  (502, 1002, 'upi',   195.0, '2026-01-15'),
  (503, 1003, 'wire',  350.0, '2026-02-05'),
  (504, 1005, 'upi',   140.0, '2026-02-22'),
  (505, 1006, 'wire', 1000.0, '2026-03-03'),
  (506, 1006, 'card',  550.0, '2026-03-04'),
  (507, 1007, 'upi',    60.0, '2026-03-11'),
  (508, 1008, 'card',  430.0, '2026-03-19'),
  (509, 1009, 'card',  150.0, '2026-04-02'),
  (510, 1011, 'upi',    45.0, '2026-04-20');
`,
  },
  {
    id: "bank",
    name: "Banking & Double-Entry Ledger",
    badge: "Finance • Running Balance",
    summary: "Accounts, credit/debit ledger transactions, and branch metadata — built for running balances, overdraft audits, anomaly detection, and fraud velocity checks.",
    tables: [
      {
        name: "accounts",
        columns: [
          { name: "account_id", type: "INT", pk: true },
          { name: "holder_name", type: "TEXT" },
          { name: "account_type", type: "TEXT" },
          { name: "opened_date", type: "TEXT" },
        ],
        indexes: ["PRIMARY KEY (account_id)"],
      },
      {
        name: "transactions",
        columns: [
          { name: "txn_id", type: "INT", pk: true },
          { name: "account_id", type: "INT", fk: "accounts.account_id" },
          { name: "txn_date", type: "TEXT" },
          { name: "txn_type", type: "TEXT" },
          { name: "amount", type: "REAL" },
          { name: "category", type: "TEXT" },
        ],
        indexes: ["PRIMARY KEY (txn_id)", "idx_txn_acct_dt (account_id, txn_date)"],
      },
    ],
    relations: [
      { from: "transactions.account_id", to: "accounts.account_id", type: "N:1" },
    ],
    seedSql: `
CREATE TABLE accounts (account_id INTEGER PRIMARY KEY, holder_name TEXT NOT NULL, account_type TEXT NOT NULL, opened_date TEXT NOT NULL);
CREATE TABLE transactions (txn_id INTEGER PRIMARY KEY, account_id INTEGER NOT NULL REFERENCES accounts(account_id), txn_date TEXT NOT NULL, txn_type TEXT NOT NULL, amount REAL NOT NULL, category TEXT NOT NULL);
CREATE INDEX idx_txn_acct_dt ON transactions(account_id, txn_date);

INSERT INTO accounts VALUES
  (1, 'Riya',  'checking', '2024-05-01'),
  (2, 'Samar', 'savings',  '2024-06-15'),
  (3, 'Nisha', 'checking', '2025-01-10'),
  (4, 'Omkar', 'savings',  '2025-08-20');

INSERT INTO transactions VALUES
  (1, 1, '2026-04-01', 'credit', 5000.0, 'salary'),
  (2, 1, '2026-04-02', 'debit',   800.0, 'rent'),
  (3, 1, '2026-04-03', 'debit',   200.0, 'groceries'),
  (4, 1, '2026-04-05', 'credit',  300.0, 'refund'),
  (5, 2, '2026-04-01', 'credit', 8000.0, 'deposit'),
  (6, 2, '2026-04-04', 'debit',  1500.0, 'transfer'),
  (7, 3, '2026-04-01', 'credit',  400.0, 'deposit'),
  (8, 3, '2026-04-02', 'debit',   550.0, 'travel'),
  (9, 3, '2026-04-04', 'credit',  300.0, 'deposit'),
  (10, 4, '2026-04-03', 'credit', 2000.0, 'salary');
`,
  },
  {
    id: "saas",
    name: "SaaS Funnels, Streaks & Bookings",
    badge: "Staff • Gaps & Intervals",
    summary: "Daily user logins, product funnel events, and conference room bookings — built for consecutive-day streaks (Gaps & Islands), funnel conversion, and overlapping intervals.",
    tables: [
      {
        name: "users",
        columns: [
          { name: "user_id", type: "INT", pk: true },
          { name: "username", type: "TEXT" },
          { name: "plan", type: "TEXT" },
          { name: "signup_date", type: "TEXT" },
        ],
        indexes: ["PRIMARY KEY (user_id)"],
      },
      {
        name: "logins",
        columns: [
          { name: "user_id", type: "INT", pk: true, fk: "users.user_id" },
          { name: "login_date", type: "TEXT", pk: true },
        ],
        indexes: ["PRIMARY KEY (user_id, login_date)"],
      },
      {
        name: "events",
        columns: [
          { name: "event_id", type: "INT", pk: true },
          { name: "user_id", type: "INT", fk: "users.user_id" },
          { name: "stage", type: "TEXT" },
          { name: "event_date", type: "TEXT" },
        ],
        indexes: ["PRIMARY KEY (event_id)", "idx_ev_user_stage (user_id, stage)"],
      },
      {
        name: "bookings",
        columns: [
          { name: "booking_id", type: "INT", pk: true },
          { name: "room", type: "TEXT" },
          { name: "start_hour", type: "INT" },
          { name: "end_hour", type: "INT" },
          { name: "booked_by", type: "TEXT" },
        ],
        indexes: ["PRIMARY KEY (booking_id)"],
      },
    ],
    relations: [
      { from: "logins.user_id", to: "users.user_id", type: "N:1" },
      { from: "events.user_id", to: "users.user_id", type: "N:1" },
    ],
    seedSql: `
CREATE TABLE users (user_id INTEGER PRIMARY KEY, username TEXT NOT NULL, plan TEXT NOT NULL, signup_date TEXT NOT NULL);
CREATE TABLE logins (user_id INTEGER NOT NULL REFERENCES users(user_id), login_date TEXT NOT NULL, PRIMARY KEY (user_id, login_date));
CREATE TABLE events (event_id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(user_id), stage TEXT NOT NULL, event_date TEXT NOT NULL);
CREATE TABLE bookings (booking_id INTEGER PRIMARY KEY, room TEXT NOT NULL, start_hour INTEGER NOT NULL, end_hour INTEGER NOT NULL, booked_by TEXT NOT NULL);
CREATE INDEX idx_ev_user_stage ON events(user_id, stage);

INSERT INTO users VALUES
  (1, 'maya',  'pro',  '2026-01-01'),
  (2, 'arav',  'free', '2026-01-03'),
  (3, 'liam',  'pro',  '2026-01-05'),
  (4, 'tara',  'team', '2026-01-08'),
  (5, 'noah',  'free', '2026-01-12');

INSERT INTO logins VALUES
  (1, '2026-04-01'), (1, '2026-04-02'), (1, '2026-04-03'), (1, '2026-04-04'), (1, '2026-04-06'),
  (2, '2026-04-01'), (2, '2026-04-03'), (2, '2026-04-04'),
  (3, '2026-04-02'), (3, '2026-04-03'), (3, '2026-04-04'),
  (4, '2026-04-05'), (4, '2026-04-06'), (4, '2026-04-08'), (4, '2026-04-09');

INSERT INTO events VALUES
  (1, 1, 'visit', '2026-04-01'), (2, 1, 'signup', '2026-04-01'), (3, 1, 'checkout', '2026-04-02'),
  (4, 2, 'visit', '2026-04-01'), (5, 2, 'signup', '2026-04-01'),
  (6, 3, 'visit', '2026-04-02'), (7, 3, 'signup', '2026-04-02'), (8, 3, 'checkout', '2026-04-03'),
  (9, 4, 'visit', '2026-04-02'), (10, 4, 'signup', '2026-04-02'), (11, 4, 'checkout', '2026-04-04'),
  (12, 5, 'visit', '2026-04-03');

INSERT INTO bookings VALUES
  (1, 'Atlas', 9,  11, 'Team A'),
  (2, 'Atlas', 10, 12, 'Team B'),
  (3, 'Atlas', 13, 15, 'Team C'),
  (4, 'Nova',  9,  10, 'Team D'),
  (5, 'Nova',  10, 12, 'Team E'),
  (6, 'Pulse', 14, 17, 'Team F'),
  (7, 'Pulse', 16, 18, 'Team G');
`,
  },
];

export const SQL_PRO_LESSONS = [
  {
    id: "sql-l01",
    stage: "Phase 1 • Foundations",
    title: "1. Relational Model & True SQL Execution Order",
    summary: "SQL is declarative: you write SELECT first, but the database executes FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → WINDOW → DISTINCT → ORDER BY → LIMIT.",
    prerequisite: "Basic idea of tables (rows = records, columns = attributes).",
    keyTakeaways: [
      "Because WHERE runs before SELECT, column aliases defined in SELECT cannot be used inside WHERE (e.g., `WHERE annual_sal > 100000` fails in PostgreSQL/SQLite!).",
      "ORDER BY runs after SELECT, so aliases work inside ORDER BY.",
      "HAVING filters aggregated groups AFTER GROUP BY; WHERE filters individual rows BEFORE grouping (always faster to filter rows early!).",
      "Primary Key (PK) = unique + NOT NULL; Foreign Key (FK) = enforces referential integrity across tables.",
    ],
    syntaxExample: `SELECT dept_id, COUNT(*) AS headcount, ROUND(AVG(salary), 0) AS avg_sal
FROM employees
WHERE dept_id IS NOT NULL        -- 1. filters rows before grouping
GROUP BY dept_id                 -- 2. collapses rows into buckets
HAVING COUNT(*) >= 2             -- 3. filters buckets
ORDER BY avg_sal DESC            -- 4. alias IS valid here!
LIMIT 3;                         -- 5. slices final output`,
    badExample: `SELECT name, salary * 12 AS annual_sal
FROM employees
WHERE annual_sal > 1000000; -- ERROR: alias does not exist yet!`,
    proExample: `SELECT name, salary * 12 AS annual_sal
FROM employees
WHERE salary * 12 > 1000000; -- Repeat expr or wrap in a CTE!`,
    interviewTrap: "90% of beginners think `SELECT` runs first. Remember: `F-W-G-H-S-D-O-L` (From, Where, Group, Having, Select, Distinct, Order, Limit).",
    shortNote: "SQL order: FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT. Aliases work in ORDER BY, not WHERE.",
  },
  {
    id: "sql-l02",
    stage: "Phase 1 • Foundations",
    title: "2. Three-Valued NULL Logic & Safe Comparisons",
    summary: "NULL means 'unknown', NOT zero or empty string. Any equality check with NULL returns UNKNOWN — never TRUE.",
    prerequisite: "Lesson 1 (WHERE filtering & basic types).",
    keyTakeaways: [
      "`col = NULL` and `col != NULL` BOTH evaluate to UNKNOWN (filtered out by WHERE). Always use `IS NULL` / `IS NOT NULL`.",
      "`COUNT(*)` counts every row including NULLs; `COUNT(col)` skips NULLs; `AVG(col)` divides only by non-NULL count!",
      "`COALESCE(a, b, 0)` returns the first non-NULL expression (portable across PostgreSQL, MySQL, SQLite, SQL Server).",
      "In SQLite/PostgreSQL, `a IS NOT DISTINCT FROM b` (or `IS` in SQLite) treats NULL = NULL safely.",
    ],
    syntaxExample: `SELECT
  COUNT(*) AS total_rows,
  COUNT(email) AS rows_with_email,
  COALESCE(email, 'missing@acme.io') AS safe_email
FROM employees
WHERE dept_id IS NOT NULL;`,
    badExample: `SELECT name FROM employees WHERE email = NULL; -- Always returns 0 rows!`,
    proExample: `SELECT name FROM employees WHERE email IS NULL;`,
    interviewTrap: "`NOT IN (1, 2, NULL)` evaluates to `x != 1 AND x != 2 AND x != NULL` → always UNKNOWN → returns **ZERO rows**! Always prefer `NOT EXISTS`.",
    shortNote: "NULL ≠ NULL (UNKNOWN). Use IS NULL, COALESCE, and NOT EXISTS instead of NOT IN when NULLs can appear.",
  },
  {
    id: "sql-l03",
    stage: "Phase 1 • Foundations",
    title: "3. All 6 Joins, Self-Joins & Semi/Anti-Joins",
    summary: "Know exactly which rows survive each join, how ON differs from WHERE in a LEFT JOIN, and why fan-out joins corrupt SUM()/COUNT().",
    prerequisite: "Lessons 1–2 (Keys & NULL behavior).",
    keyTakeaways: [
      "INNER JOIN = intersection. LEFT JOIN = all left rows + matching right (NULL-padded if unmatched). FULL OUTER JOIN = union of both.",
      "CRITICAL LEFT JOIN TRAP: putting `r.status = 'active'` in `WHERE` turns a LEFT JOIN into an INNER JOIN (drops NULL-padded unmatched rows!). Put right-table filters inside the `ON` clause instead.",
      "SELF JOIN connects a table to itself (e.g., employee → manager, comparing consecutive dates, overlapping intervals).",
      "Semi-join (`EXISTS`) stops scanning at the FIRST match — often faster and immune to duplicate row multiplication compared to INNER JOIN + DISTINCT.",
    ],
    syntaxExample: `-- Keep ALL departments, only count 'active' projects!
SELECT d.dept_name, COUNT(p.proj_id) AS active_projects
FROM departments d
LEFT JOIN projects p
  ON p.dept_id = d.dept_id AND p.status = 'active'
GROUP BY d.dept_id, d.dept_name;`,
    badExample: `SELECT d.dept_name, COUNT(p.proj_id)
FROM departments d
LEFT JOIN projects p ON p.dept_id = d.dept_id
WHERE p.status = 'active' -- Silently drops departments with 0 active projects!
GROUP BY d.dept_id, d.dept_name;`,
    proExample: `SELECT d.dept_name
FROM departments d
WHERE NOT EXISTS (
  SELECT 1 FROM employees e WHERE e.dept_id = d.dept_id
); -- Safe anti-join, even if e.dept_id has NULLs!`,
    interviewTrap: "In `orders` (1) → `order_items` (N) → `payments` (M), joining all 3 in one query multiplies rows by N×M (`fan-out`)! Aggregate each child separately in CTEs first.",
    shortNote: "LEFT JOIN filters on the right table belong in ON, not WHERE. Use NOT EXISTS for NULL-safe anti-joins and pre-aggregate before joining multiple 1:N tables.",
  },
  {
    id: "sql-l04",
    stage: "Phase 2 • Analytics",
    title: "4. Aggregations, Conditional Pivoting & Grouping",
    summary: "Transform row data into dashboard KPIs, funnels, and pivoted columns using CASE WHEN inside aggregate functions.",
    prerequisite: "Lessons 1–3 (GROUP BY & JOINs).",
    keyTakeaways: [
      "Every non-aggregated column in SELECT should appear in GROUP BY (strict SQL / PostgreSQL rule).",
      "Conditional aggregation: `SUM(CASE WHEN status='completed' THEN amount ELSE 0 END)` computes multiple metrics in ONE table scan instead of multiple subqueries!",
      "In PostgreSQL/SQLite, `FILTER (WHERE ...)` is clean shorthand: `COUNT(*) FILTER (WHERE status='completed')`.",
      "Percentage math trap: in SQLite/PostgreSQL, `5 / 10 = 0` (integer division!). Multiply by `100.0` or `CAST(... AS REAL)` first.",
    ],
    syntaxExample: `SELECT
  customer_id,
  COUNT(*) AS total_orders,
  SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) AS completed_cnt,
  ROUND(100.0 * SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) / COUNT(*), 1) AS completion_pct
FROM orders
GROUP BY customer_id;`,
    badExample: `SELECT (completed_cnt / total_orders) * 100 -- Integer division = 0!
FROM summary;`,
    proExample: `SELECT ROUND(100.0 * completed_cnt / NULLIF(total_orders, 0), 1) -- Safe from /0 & int trunc!
FROM summary;`,
    interviewTrap: "Always guard denominators with `NULLIF(denom, 0)` in production SQL to prevent division-by-zero crashes!",
    shortNote: "Use SUM(CASE WHEN ... END) to pivot in 1 pass, multiply by 100.0 to avoid integer division, and wrap denominators with NULLIF(x, 0).",
  },
  {
    id: "sql-l05",
    stage: "Phase 2 • Analytics",
    title: "5. Subqueries, CTEs & Recursive Hierarchies",
    summary: "Replace unreadable nested subqueries with clean named CTE pipelines (`WITH`), and traverse trees/graphs/date ranges using `WITH RECURSIVE`.",
    prerequisite: "Lessons 1–4 (Joins & Aggregations).",
    keyTakeaways: [
      "Derived tables & CTEs break complex business logic into readable, testable top-to-bottom steps.",
      "Correlated subqueries execute conceptually per outer row — rewrite as JOIN or window function when large tables slow down.",
      "`WITH RECURSIVE` has two parts: Anchor member (base case) + `UNION ALL` + Recursive member (stops when 0 new rows).",
      "Always include a depth guard or visited check on graphs that might contain cycles!",
    ],
    syntaxExample: `WITH RECURSIVE org_tree AS (
  SELECT emp_id, name, manager_id, 0 AS depth
  FROM employees
  WHERE manager_id IS NULL
  UNION ALL
  SELECT e.emp_id, e.name, e.manager_id, t.depth + 1
  FROM employees e
  JOIN org_tree t ON e.manager_id = t.emp_id
)
SELECT name, depth FROM org_tree ORDER BY depth, name;`,
    badExample: `-- Hard-coded 3 self-joins breaks the moment an org gets 4 levels deep!
SELECT e1.name, e2.name, e3.name FROM employees e1 LEFT JOIN employees e2 ...`,
    proExample: `WITH RECURSIVE org_tree AS (... UNION ALL ...) -- Works for arbitrary depth!`,
    interviewTrap: "Why `UNION ALL` instead of `UNION` in recursive CTEs? `UNION` tries to deduplicate every iteration (slower and forbidden in some dialects like SQL Server).",
    shortNote: "CTEs make multi-step SQL readable; WITH RECURSIVE = Anchor UNION ALL Recursive step for org trees, BOMs, and date spines.",
  },
  {
    id: "sql-l06",
    stage: "Phase 2 • Analytics",
    title: "6. Window Functions & the Frame Trap (ROWS vs RANGE)",
    summary: "Window functions compute rankings, running totals, deltas, and percentiles WITHOUT collapsing rows — the #1 separator between junior and senior SQL.",
    prerequisite: "Lessons 1 & 4 (GROUP BY & ordering).",
    keyTakeaways: [
      "`ROW_NUMBER()` = unique `1,2,3,4`. `RANK()` = ties skip (`1,2,2,4`). `DENSE_RANK()` = ties never skip (`1,2,2,3`).",
      "`LAG(col, 1)` looks backward; `LEAD(col, 1)` looks forward — essential for MoM/YoY deltas and session durations.",
      "THE CLASSIC `LAST_VALUE` BUG: default window frame with `ORDER BY` is `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`! So `LAST_VALUE` returns the *current row*, NOT the end of the partition!",
      "Fix: explicitly specify `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` for true partition-wide `LAST_VALUE`.",
    ],
    syntaxExample: `SELECT
  order_id, order_date, total_amount,
  SUM(total_amount) OVER (ORDER BY order_date, order_id
                          ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total,
  ROUND(AVG(total_amount) OVER (ORDER BY order_date, order_id
                          ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS moving_avg_3
FROM orders
WHERE status = 'completed';`,
    badExample: `LAST_VALUE(salary) OVER (PARTITION BY dept_id ORDER BY salary)
-- Bug! Stops at CURRENT ROW, so returns own salary!`,
    proExample: `LAST_VALUE(salary) OVER (
  PARTITION BY dept_id ORDER BY salary
  ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
) -- Truly returns highest salary in the dept!`,
    interviewTrap: "`ROWS` counts physical rows; `RANGE` groups tied `ORDER BY` values together (so `SUM() OVER (ORDER BY dt)` adds ties all at once!). Always tie-break with PK when using running totals.",
    shortNote: "DENSE_RANK for Nth highest ties; LAG/LEAD for deltas; ALWAYS add explicit ROWS BETWEEN ... UNBOUNDED FOLLOWING for LAST_VALUE.",
  },
  {
    id: "sql-l07",
    stage: "Phase 3 • Engineering",
    title: "7. DDL, Constraints, Upserts, Views & Triggers",
    summary: "Enforce invariants right inside the database (so bugs in app code can never create corrupt money balances or duplicate emails).",
    prerequisite: "Lesson 1 (Primary & Foreign keys).",
    keyTakeaways: [
      "Prefer database constraints: `NOT NULL`, `UNIQUE`, `CHECK (amount > 0)`, `FOREIGN KEY ... ON DELETE RESTRICT/CASCADE`.",
      "Atomic UPSERT avoids race conditions: `INSERT ... ON CONFLICT (key) DO UPDATE SET ...` (Postgres/SQLite) or `ON DUPLICATE KEY UPDATE` (MySQL).",
      "Regular VIEW = saved query (virtual, always fresh). MATERIALIZED VIEW = cached physical result (super fast for dashboards; requires `REFRESH`).",
      "Triggers run implicitly on INSERT/UPDATE/DELETE — powerful for audit logs, but overuse creates hidden latency and debugging pain.",
    ],
    syntaxExample: `INSERT INTO users (user_id, username, plan, signup_date)
VALUES (1, 'maya', 'enterprise', '2026-01-01')
ON CONFLICT (user_id)
DO UPDATE SET plan = excluded.plan;`,
    badExample: `-- App-level race condition: SELECT -> if missing INSERT -> duplicate error under load!`,
    proExample: `INSERT ... ON CONFLICT (email) DO UPDATE SET updated_at = CURRENT_TIMESTAMP;`,
    interviewTrap: "`DELETE` removes rows logged individually (supports WHERE & rollback); `TRUNCATE` quickly resets pages; `DROP` removes table + schema + indexes.",
    shortNote: "Push integrity into NOT NULL/UNIQUE/CHECK/FK. Use atomic ON CONFLICT DO UPDATE for idempotent writes.",
  },
  {
    id: "sql-l08",
    stage: "Phase 3 • Engineering",
    title: "8. Normalization (1NF→BCNF) vs OLAP Star Schema",
    summary: "Design clean OLTP schemas without update anomalies, and know exactly when to intentionally denormalize for analytics speed.",
    prerequisite: "Lessons 1 & 3 (Keys & Relationships).",
    keyTakeaways: [
      "1NF: Atomic values (no comma-separated lists inside one column!).",
      "2NF: 1NF + no partial dependency on part of a composite PK.",
      "3NF: 2NF + no transitive dependency (non-key → non-key, e.g., storing `dept_city` directly on `employees`).",
      "BCNF: Every determinant (left side of functional dependency) must be a superkey.",
      "OLTP (checkout, banking): favor 3NF for fast, consistent writes. OLAP (BI dashboards): favor Star Schema (`fact_orders` + `dim_customer`, `dim_date`, `dim_product`).",
    ],
    syntaxExample: `-- Star Schema (OLAP Warehouse)
-- fact_sales(sale_id, date_key, customer_key, product_key, qty, revenue)
-- dim_customer(customer_key, name, segment, city)
-- dim_date(date_key, month, quarter, is_weekend)`,
    badExample: `orders(order_id, customer_name, product_ids_csv) -- '10,11,14' violates 1NF!`,
    proExample: `orders(order_id, customer_id) + order_items(order_id, product_id, qty, unit_price)`,
    interviewTrap: "Memory aid for 3NF: 'Every non-key attribute depends on **the key** (1NF/2NF), **the whole key** (2NF), and **nothing but the key** (3NF), so help me Codd.'",
    shortNote: "1NF atomic • 2NF no partial key dep • 3NF no transitive dep • BCNF determinant is superkey. OLTP = 3NF, OLAP = Star Schema.",
  },
  {
    id: "sql-l09",
    stage: "Phase 4 • Performance",
    title: "9. B+ Tree Indexing, Leftmost Prefix & SARGability",
    summary: "Indexes turn O(N) full table scans into O(log N) B+ Tree seeks — but wrapping a column in a function silently kills the index!",
    prerequisite: "Lessons 1 & 8 (Query execution & table layout).",
    keyTakeaways: [
      "B+ Trees store keys sorted in balanced leaf pages linked sideways for blazing range scans (`BETWEEN`, `>=`, `ORDER BY`).",
      "Composite index `(a, b, c)` accelerates `(a)`, `(a, b)`, `(a, b, c)` — NOT `(b)` or `(c)` alone (Leftmost Prefix Rule!).",
      "Equality-before-Range rule: put `=` columns first, range (`>`, `<`, `BETWEEN`) LAST inside composite indexes (`idx(status, order_date)`).",
      "Covering Index: if every column in SELECT/WHERE/ORDER BY is inside the index, the DB performs an Index-Only Scan (skips heap table fetch!).",
    ],
    syntaxExample: `-- SARGable (Search ARGument-able): uses index on order_date!
SELECT * FROM orders
WHERE order_date >= '2026-03-01' AND order_date < '2026-04-01';`,
    badExample: `SELECT * FROM orders WHERE strftime('%Y-%m', order_date) = '2026-03';
-- Kills index! Engine must run function on EVERY row!`,
    proExample: `SELECT * FROM orders
WHERE order_date >= '2026-03-01' AND order_date < '2026-04-01'; -- Range seek!`,
    interviewTrap: "Why not index every column? Every index slows down INSERT/UPDATE/DELETE (write amplification) and burns RAM/disk buffer pool!",
    shortNote: "Index (equality first, range last). Never wrap indexed columns in functions (SARGability). Leading wildcard LIKE '%abc' cannot use a standard B+ Tree.",
  },
  {
    id: "sql-l10",
    stage: "Phase 4 • Performance",
    title: "10. Reading EXPLAIN / EXPLAIN ANALYZE Plans",
    summary: "Never guess why a query is slow — ask the optimizer! Spot full scans, temporary B-trees, nested-loop explosions, and row-estimate skew.",
    prerequisite: "Lesson 9 (Indexes).",
    keyTakeaways: [
      "SQLite: `EXPLAIN QUERY PLAN SELECT ...` shows `SCAN` (full table!), `SEARCH ... USING INDEX`, `COVERING INDEX`, or `USE TEMP B-TREE FOR ORDER BY`.",
      "PostgreSQL: `EXPLAIN (ANALYZE, BUFFERS) SELECT ...` shows actual time, estimated vs actual rows, and shared buffer hits/reads.",
      "3 physical Join algorithms: **Nested Loop** (great for small outer × indexed inner), **Hash Join** (great for large unsorted equality joins), **Merge Join** (great when both sides are pre-sorted!).",
      "Big red flag: `estimated rows: 5` vs `actual rows: 500,000` → stale statistics! Run `ANALYZE`.",
    ],
    syntaxExample: `EXPLAIN QUERY PLAN
SELECT emp_id, salary
FROM employees
WHERE dept_id = 1 AND salary > 90000;
-- Expect: SEARCH employees USING INDEX idx_emp_dept_sal (dept_id=? AND salary>?)`,
    badExample: `SELECT * FROM orders ORDER BY total_amount DESC LIMIT 100000; -- OFFSET 100000 scans & discards 100k rows!`,
    proExample: `-- Keyset / Cursor pagination (O(log N) forever!):
SELECT * FROM orders WHERE (order_date, order_id) < ('2026-03-19', 1008) ORDER BY order_date DESC, order_id DESC LIMIT 20;`,
    interviewTrap: "`OFFSET 1000000` gets linearly slower per page. Keyset pagination (`WHERE id < last_seen_id LIMIT 20`) stays instant at page 50,000!",
    shortNote: "Always read EXPLAIN: eliminate unexpected SCANs, replace deep OFFSET with keyset pagination, run ANALYZE when row estimates drift.",
  },
  {
    id: "sql-l11",
    stage: "Phase 5 • Internals",
    title: "11. ACID, MVCC, Isolation Levels & Deadlocks",
    summary: "Understand how production databases keep concurrent payments, seat bookings, and balance updates mathematically safe without freezing throughput.",
    prerequisite: "Lesson 7 (Constraints & Transactions).",
    keyTakeaways: [
      "**ACID**: Atomicity (all-or-nothing undo/WAL), Consistency (constraints hold), Isolation (concurrency control), Durability (fsync'd Write-Ahead Log).",
      "**MVCC** (PostgreSQL/InnoDB): readers NEVER block writers and writers NEVER block readers — each transaction sees a snapshot of row versions!",
      "4 ANSI Levels: Read Uncommitted → Read Committed (Postgres default!) → Repeatable Read (MySQL InnoDB default!) → Serializable.",
      "**Deadlock fix**: always lock/update accounts in consistent sorted ID order (`ORDER BY account_id ASC`), keep transactions short, and retry on serialization failure (`40001`).",
    ],
    syntaxExample: `-- Safe concurrent bank transfer (prevents lost update & deadlock!)
BEGIN;
SELECT balance FROM accounts WHERE account_id IN (1, 2) ORDER BY account_id FOR UPDATE;
UPDATE accounts SET balance = balance - 100 WHERE account_id = 1 AND balance >= 100;
UPDATE accounts SET balance = balance + 100 WHERE account_id = 2;
COMMIT;`,
    badExample: `-- Read balance in app, subtract 100 in Python, write back -> LOST UPDATE race condition!`,
    proExample: `UPDATE accounts SET balance = balance - 100 WHERE account_id = 1 AND balance >= 100; -- Atomic conditional write!`,
    interviewTrap: "PostgreSQL `Repeatable Read` prevents Dirty, Non-Repeatable, and Phantom reads via Snapshot Isolation — BUT can still suffer **Write Skew** (two on-call doctors both drop off assuming the other stays)! Use `Serializable` or `SELECT ... FOR UPDATE`.",
    shortNote: "Readers don't block writers under MVCC. Lock rows in deterministic ID order to avoid deadlocks; watch Write Skew under Snapshot Isolation.",
  },
  {
    id: "sql-l12",
    stage: "Phase 5 • Architecture",
    title: "12. Scaling: Partitioning, Replication, Sharding & N+1",
    summary: "Think like a Staff Backend/DB Engineer: scale read traffic with replicas, huge tables with partitioning, and eliminate N+1 ORM queries first.",
    prerequisite: "Lessons 9–11 (Indexes, EXPLAIN, Transactions).",
    keyTakeaways: [
      "Optimize in order: (1) Kill N+1 queries → (2) Fix indexes/EXPLAIN → (3) Connection Pooling (PgBouncer) → (4) Read Replicas → (5) Partitioning → (6) Sharding (last resort!).",
      "**Partitioning** splits 1 logical table (e.g., `events` by month) inside 1 DB node — enables instant partition pruning & zero-cost old data drops.",
      "**Replication** (leader → followers): scales reads, adds failover. Watch **replication lag** (avoid read-after-write bugs by reading own write from leader!).",
      "**Sharding** splits data across multiple DB nodes (by `tenant_id` / hash key) — kills cross-shard JOINs and distributed ACID simplicity, so shard ONLY when vertical + read replicas are maxed.",
    ],
    syntaxExample: `-- N+1 killer: replace 101 round-trips with 1 batched query!
SELECT c.customer_id, c.name, COUNT(o.order_id) AS order_cnt
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id
GROUP BY c.customer_id, c.name;`,
    badExample: `for c in customers: # 1 query + 100 queries = N+1 network latency blowup!\n  orders = db.query("SELECT * FROM orders WHERE customer_id = ?", c.id)`,
    proExample: `SELECT * FROM orders WHERE customer_id IN (1, 2, 3, ... 100); -- 1 round-trip!`,
    interviewTrap: "Zero-downtime schema migration rule (Expand & Contract): never rename/drop a live column in 1 step! Add nullable new col → dual-write → backfill → switch reads → drop old col.",
    shortNote: "Scale order: Kill N+1 → Index/EXPLAIN → Pooler → Read Replica → Partition → Shard. Migrations use Expand & Contract.",
  },
];

export const SQL_PRO_CHALLENGES = [
  // --- BEGINNER (8) ---
  {
    id: "sp-01", schemaId: "hr", difficulty: "Beginner", topic: "Filter & Sort",
    title: "High-Paid Engineers",
    prompt: "Return `name`, `role`, and `salary` of employees earning strictly more than `100000`, sorted by `salary` descending, then `name` ascending.",
    hint: "Use `WHERE salary > 100000 ORDER BY salary DESC, name ASC`.",
    starter: "SELECT name, role, salary\nFROM employees\n-- Filter and sort\n",
    solution: "SELECT name, role, salary FROM employees WHERE salary > 100000 ORDER BY salary DESC, name ASC;",
    expectedQuery: "SELECT name, role, salary FROM employees WHERE salary > 100000 ORDER BY salary DESC, name ASC;",
    orderSensitive: true,
    explanation: "Always add a deterministic tie-breaker (`name ASC`) whenever two rows can share the same salary (Diya and Meera both earn 115,000!).",
    realWorldUse: "Payroll audit exports & paginated API endpoints requiring deterministic ordering.",
  },
  {
    id: "sp-02", schemaId: "hr", difficulty: "Beginner", topic: "NULL Logic",
    title: "Handle Missing Email & Dept Safely",
    prompt: "Return `emp_id`, `name`, and `safe_email` (`COALESCE(email, 'pending@acme.io')`) for every employee whose `email` OR `dept_id` is `NULL`, ordered by `emp_id`.",
    hint: "Never use `= NULL` — use `email IS NULL OR dept_id IS NULL`.",
    starter: "SELECT emp_id, name, COALESCE(email, 'pending@acme.io') AS safe_email\nFROM employees\n-- Check IS NULL\n",
    solution: "SELECT emp_id, name, COALESCE(email, 'pending@acme.io') AS safe_email FROM employees WHERE email IS NULL OR dept_id IS NULL ORDER BY emp_id;",
    expectedQuery: "SELECT emp_id, name, COALESCE(email, 'pending@acme.io') AS safe_email FROM employees WHERE email IS NULL OR dept_id IS NULL ORDER BY emp_id;",
    orderSensitive: true,
    explanation: "SQL uses 3-valued logic (`TRUE / FALSE / UNKNOWN`). Only `IS NULL` matches missing values.",
    realWorldUse: "Data quality pipelines catching incomplete onboarding records.",
  },
  {
    id: "sp-03", schemaId: "hr", difficulty: "Beginner", topic: "INNER JOIN",
    title: "Employees With Department & City",
    prompt: "List `name`, `dept_name`, and `city` for employees assigned to a department (exclude interns with NULL `dept_id`), ordered by `name`.",
    hint: "`INNER JOIN departments d ON e.dept_id = d.dept_id`.",
    starter: "SELECT e.name, d.dept_name, d.city\nFROM employees e\n-- Join departments\n",
    solution: "SELECT e.name, d.dept_name, d.city FROM employees e INNER JOIN departments d ON e.dept_id = d.dept_id ORDER BY e.name;",
    expectedQuery: "SELECT e.name, d.dept_name, d.city FROM employees e INNER JOIN departments d ON e.dept_id = d.dept_id ORDER BY e.name;",
    orderSensitive: true,
    explanation: "INNER JOIN keeps only matching pairs, naturally excluding Ananya (`dept_id = NULL`) and Legal (0 employees).",
    realWorldUse: "Normalized OLTP lookup joins.",
  },
  {
    id: "sp-04", schemaId: "hr", difficulty: "Beginner", topic: "Anti-Join",
    title: "Departments With Zero Employees",
    prompt: "Find `dept_name` of departments that have zero assigned employees, ordered by `dept_name`.",
    hint: "Use `LEFT JOIN employees e ... WHERE e.emp_id IS NULL` or `NOT EXISTS`.",
    starter: "SELECT d.dept_name\nFROM departments d\n-- Find unmatched rows\n",
    solution: "SELECT d.dept_name FROM departments d WHERE NOT EXISTS (SELECT 1 FROM employees e WHERE e.dept_id = d.dept_id) ORDER BY d.dept_name;",
    expectedQuery: "SELECT d.dept_name FROM departments d WHERE NOT EXISTS (SELECT 1 FROM employees e WHERE e.dept_id = d.dept_id) ORDER BY d.dept_name;",
    orderSensitive: true,
    explanation: "`NOT EXISTS` is immune to the `NOT IN (NULL)` trap! Because Ananya has `dept_id = NULL`, `WHERE d.dept_id NOT IN (SELECT dept_id FROM employees)` returns ZERO rows!",
    realWorldUse: "Orphan/empty entity detection in ERP & CRM databases.",
  },
  {
    id: "sp-05", schemaId: "hr", difficulty: "Beginner", topic: "GROUP BY & HAVING",
    title: "Departments With 2+ Employees",
    prompt: "Show `dept_name`, `headcount`, and `avg_salary` (rounded to whole integer) for departments with at least 2 employees, sorted by `avg_salary` DESC.",
    hint: "Join `departments` and `employees`, `GROUP BY d.dept_id, d.dept_name`, `HAVING COUNT(*) >= 2`.",
    starter: "SELECT d.dept_name, COUNT(*) AS headcount, ROUND(AVG(e.salary), 0) AS avg_salary\nFROM departments d\nJOIN employees e ON d.dept_id = e.dept_id\n-- Group and Having\n",
    solution: "SELECT d.dept_name, COUNT(*) AS headcount, ROUND(AVG(e.salary), 0) AS avg_salary FROM departments d JOIN employees e ON d.dept_id = e.dept_id GROUP BY d.dept_id, d.dept_name HAVING COUNT(*) >= 2 ORDER BY avg_salary DESC;",
    expectedQuery: "SELECT d.dept_name, COUNT(*) AS headcount, ROUND(AVG(e.salary), 0) AS avg_salary FROM departments d JOIN employees e ON d.dept_id = e.dept_id GROUP BY d.dept_id, d.dept_name HAVING COUNT(*) >= 2 ORDER BY avg_salary DESC;",
    orderSensitive: true,
    explanation: "Grouping by `d.dept_id, d.dept_name` avoids accidental collisions if two departments share a name.",
    realWorldUse: "Executive headcount & cost-center reporting.",
  },
  {
    id: "sp-06", schemaId: "hr", difficulty: "Beginner", topic: "Duplicates",
    title: "Detect Duplicate Emails",
    prompt: "Find every non-NULL `email` that appears more than once in `employees`, along with its occurrence count (`cnt`).",
    hint: "`WHERE email IS NOT NULL GROUP BY email HAVING COUNT(*) > 1`.",
    starter: "SELECT email, COUNT(*) AS cnt\nFROM employees\n-- Ignore NULL and find duplicates\n",
    solution: "SELECT email, COUNT(*) AS cnt FROM employees WHERE email IS NOT NULL GROUP BY email HAVING COUNT(*) > 1;",
    expectedQuery: "SELECT email, COUNT(*) AS cnt FROM employees WHERE email IS NOT NULL GROUP BY email HAVING COUNT(*) > 1;",
    orderSensitive: false,
    explanation: "Before adding a `UNIQUE (email)` constraint in production, always run this query to clean duplicates first!",
    realWorldUse: "Pre-migration data hygiene & duplicate account prevention.",
  },
  {
    id: "sp-07", schemaId: "ecom", difficulty: "Beginner", topic: "Anti-Join",
    title: "Customers Who Never Ordered",
    prompt: "Return `customer_id` and `name` of customers who have zero rows in `orders`, ordered by `customer_id`.",
    hint: "Use `NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id)`.",
    starter: "SELECT c.customer_id, c.name\nFROM customers c\n-- Anti-join orders\n",
    solution: "SELECT c.customer_id, c.name FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id) ORDER BY c.customer_id;",
    expectedQuery: "SELECT c.customer_id, c.name FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id) ORDER BY c.customer_id;",
    orderSensitive: true,
    explanation: "Manish signed up in March and placed zero orders — ideal target for activation email campaigns.",
    realWorldUse: "E-commerce & SaaS lifecycle activation cohorts.",
  },
  {
    id: "sp-08", schemaId: "ecom", difficulty: "Beginner", topic: "Aggregation",
    title: "Completed Revenue by Category",
    prompt: "Calculate total revenue (`qty * unit_price`) per product `category` for ONLY `'completed'` orders, rounded to 2 decimals, sorted by `revenue` DESC.",
    hint: "Join `order_items → orders → products`, filter `o.status = 'completed'`, group by `p.category`.",
    starter: "SELECT p.category, ROUND(SUM(oi.qty * oi.unit_price), 2) AS revenue\nFROM order_items oi\n-- Join orders and products\n",
    solution: "SELECT p.category, ROUND(SUM(oi.qty * oi.unit_price), 2) AS revenue FROM order_items oi JOIN orders o ON oi.order_id = o.order_id JOIN products p ON oi.product_id = p.product_id WHERE o.status = 'completed' GROUP BY p.category ORDER BY revenue DESC;",
    expectedQuery: "SELECT p.category, ROUND(SUM(oi.qty * oi.unit_price), 2) AS revenue FROM order_items oi JOIN orders o ON oi.order_id = o.order_id JOIN products p ON oi.product_id = p.product_id WHERE o.status = 'completed' GROUP BY p.category ORDER BY revenue DESC;",
    orderSensitive: true,
    explanation: "Notice we multiply `oi.unit_price` (historical transaction price), NOT `p.unit_price` (current catalog price which changes over time!).",
    realWorldUse: "Historical financial reconciliation.",
  },

  // --- INTERMEDIATE (10) ---
  {
    id: "sp-09", schemaId: "hr", difficulty: "Intermediate", topic: "SELF JOIN",
    title: "Employees Earning More Than Their Manager",
    prompt: "Find `emp_name`, `emp_salary`, `mgr_name`, and `mgr_salary` for employees whose salary is strictly higher than their direct manager's salary, ordered by `emp_name`.",
    hint: "Self-join `employees e JOIN employees m ON e.manager_id = m.emp_id WHERE e.salary > m.salary`.",
    starter: "SELECT e.name AS emp_name, e.salary AS emp_salary, m.name AS mgr_name, m.salary AS mgr_salary\nFROM employees e\n-- Self join managers\n",
    solution: "SELECT e.name AS emp_name, e.salary AS emp_salary, m.name AS mgr_name, m.salary AS mgr_salary FROM employees e JOIN employees m ON e.manager_id = m.emp_id WHERE e.salary > m.salary ORDER BY e.name;",
    expectedQuery: "SELECT e.name AS emp_name, e.salary AS emp_salary, m.name AS mgr_name, m.salary AS mgr_salary FROM employees e JOIN employees m ON e.manager_id = m.emp_id WHERE e.salary > m.salary ORDER BY e.name;",
    orderSensitive: true,
    explanation: "Dev (AI Scientist, 155,000) earns more than his manager Kabir (145,000). Top-classic FAANG interview question!",
    realWorldUse: "Hierarchical pay-equity audits.",
  },
  {
    id: "sp-10", schemaId: "hr", difficulty: "Intermediate", topic: "SELF JOIN + HAVING",
    title: "Managers With 2+ Direct Reports",
    prompt: "List `manager_name` and `report_count` for managers who directly manage at least 2 employees, ordered by `report_count` DESC, `manager_name` ASC.",
    hint: "Self-join `employees e JOIN employees m ON e.manager_id = m.emp_id`, group by `m.emp_id, m.name`.",
    starter: "SELECT m.name AS manager_name, COUNT(*) AS report_count\nFROM employees e\nJOIN employees m ON e.manager_id = m.emp_id\n-- Group and Having\n",
    solution: "SELECT m.name AS manager_name, COUNT(*) AS report_count FROM employees e JOIN employees m ON e.manager_id = m.emp_id GROUP BY m.emp_id, m.name HAVING COUNT(*) >= 2 ORDER BY report_count DESC, manager_name ASC;",
    expectedQuery: "SELECT m.name AS manager_name, COUNT(*) AS report_count FROM employees e JOIN employees m ON e.manager_id = m.emp_id GROUP BY m.emp_id, m.name HAVING COUNT(*) >= 2 ORDER BY report_count DESC, manager_name ASC;",
    orderSensitive: true,
    explanation: "Always group by the manager's PK (`m.emp_id`) alongside `m.name` so two managers sharing the same name never merge.",
    realWorldUse: "Span-of-control analytics in HR platforms.",
  },
  {
    id: "sp-11", schemaId: "hr", difficulty: "Intermediate", topic: "LEFT JOIN Trap",
    title: "Active Project Count per Department (Preserve Zeros!)",
    prompt: "Return EVERY department (`dept_name`) and its count of `'active'` projects (`active_projects`), including departments with 0 active projects! Order by `dept_name`.",
    hint: "Put `AND p.status = 'active'` inside the `ON` clause, NOT in `WHERE`!",
    starter: "SELECT d.dept_name, COUNT(p.proj_id) AS active_projects\nFROM departments d\nLEFT JOIN projects p ON p.dept_id = d.dept_id\n-- Be careful where you put status = 'active'!\n",
    solution: "SELECT d.dept_name, COUNT(p.proj_id) AS active_projects FROM departments d LEFT JOIN projects p ON p.dept_id = d.dept_id AND p.status = 'active' GROUP BY d.dept_id, d.dept_name ORDER BY d.dept_name;",
    expectedQuery: "SELECT d.dept_name, COUNT(p.proj_id) AS active_projects FROM departments d LEFT JOIN projects p ON p.dept_id = d.dept_id AND p.status = 'active' GROUP BY d.dept_id, d.dept_name ORDER BY d.dept_name;",
    orderSensitive: true,
    explanation: "If you put `p.status = 'active'` inside `WHERE`, HR and Legal silently vanish! Placing it inside `ON` keeps all 5 departments with `0` counts.",
    realWorldUse: "Dashboard KPI tables that must always show all categories.",
  },
  {
    id: "sp-12", schemaId: "hr", difficulty: "Intermediate", topic: "Window Ranking",
    title: "3rd Highest Distinct Salary (Tie-Safe)",
    prompt: "Return the 3rd highest DISTINCT salary as `third_highest` using `DENSE_RANK()` (NOT `LIMIT/OFFSET`!).",
    hint: "Wrap `SELECT DISTINCT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk FROM employees` in a CTE and filter `rnk = 3`.",
    starter: "WITH ranked AS (\n  SELECT DISTINCT salary,\n         DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk\n  FROM employees\n)\nSELECT salary AS third_highest\nFROM ranked\n",
    solution: "WITH ranked AS (SELECT DISTINCT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk FROM employees) SELECT salary AS third_highest FROM ranked WHERE rnk = 3;",
    expectedQuery: "WITH ranked AS (SELECT DISTINCT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk FROM employees) SELECT salary AS third_highest FROM ranked WHERE rnk = 3;",
    orderSensitive: false,
    explanation: "Top salaries: 160k (1), 155k (2), 145k (3). Using `DENSE_RANK()` cleanly handles ties (`115k` twice) and scales trivially to any N!",
    realWorldUse: "Classic SQL interview benchmark for tie-handling.",
  },
  {
    id: "sp-13", schemaId: "ecom", difficulty: "Intermediate", topic: "Conditional Aggregation",
    title: "Order Status Pivot per Customer Segment",
    prompt: "For each `segment`, return `completed_cnt`, `cancelled_cnt`, and `pending_cnt` in a single query pass, sorted by `segment`.",
    hint: "Use `SUM(CASE WHEN o.status = 'completed' THEN 1 ELSE 0 END)` inside `GROUP BY c.segment`.",
    starter: "SELECT c.segment,\n  -- Add 3 conditional SUM columns\nFROM customers c\nLEFT JOIN orders o ON c.customer_id = o.customer_id\nGROUP BY c.segment\nORDER BY c.segment;",
    solution: "SELECT c.segment, SUM(CASE WHEN o.status = 'completed' THEN 1 ELSE 0 END) AS completed_cnt, SUM(CASE WHEN o.status = 'cancelled' THEN 1 ELSE 0 END) AS cancelled_cnt, SUM(CASE WHEN o.status = 'pending' THEN 1 ELSE 0 END) AS pending_cnt FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id GROUP BY c.segment ORDER BY c.segment;",
    expectedQuery: "SELECT c.segment, SUM(CASE WHEN o.status = 'completed' THEN 1 ELSE 0 END) AS completed_cnt, SUM(CASE WHEN o.status = 'cancelled' THEN 1 ELSE 0 END) AS cancelled_cnt, SUM(CASE WHEN o.status = 'pending' THEN 1 ELSE 0 END) AS pending_cnt FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id GROUP BY c.segment ORDER BY c.segment;",
    orderSensitive: true,
    explanation: "Conditional pivoting scans the table once instead of running 3 separate subqueries — huge win on wide analytical tables.",
    realWorldUse: "BI pivot reports & executive summary cards.",
  },
  {
    id: "sp-14", schemaId: "ecom", difficulty: "Intermediate", topic: "Reconciliation",
    title: "Find Underpaid or Unpaid Completed Orders",
    prompt: "Compare each non-cancelled order's `total_amount` against `COALESCE(SUM(p.amount), 0)`. Return `order_id`, `total_amount`, and `paid_total` where `paid_total < total_amount`, ordered by `order_id`.",
    hint: "Pre-aggregate `payments` by `order_id` (prevents fan-out!), LEFT JOIN to `orders`, exclude `'cancelled'`.",
    starter: "WITH paid AS (\n  SELECT order_id, SUM(amount) AS paid_total\n  FROM payments\n  GROUP BY order_id\n)\nSELECT o.order_id, o.total_amount, COALESCE(p.paid_total, 0) AS paid_total\nFROM orders o\nLEFT JOIN paid p ON o.order_id = p.order_id\n",
    solution: "WITH paid AS (SELECT order_id, SUM(amount) AS paid_total FROM payments GROUP BY order_id) SELECT o.order_id, o.total_amount, COALESCE(p.paid_total, 0) AS paid_total FROM orders o LEFT JOIN paid p ON o.order_id = p.order_id WHERE o.status <> 'cancelled' AND COALESCE(p.paid_total, 0) < o.total_amount ORDER BY o.order_id;",
    expectedQuery: "WITH paid AS (SELECT order_id, SUM(amount) AS paid_total FROM payments GROUP BY order_id) SELECT o.order_id, o.total_amount, COALESCE(p.paid_total, 0) AS paid_total FROM orders o LEFT JOIN paid p ON o.order_id = p.order_id WHERE o.status <> 'cancelled' AND COALESCE(p.paid_total, 0) < o.total_amount ORDER BY o.order_id;",
    orderSensitive: true,
    explanation: "Order 1006 has split payments (1000 + 550 = 1550, fully paid!). Pre-aggregating `payments` avoids duplicate rows; order 1010 (`pending`) has 0 paid.",
    realWorldUse: "FinTech payment reconciliation & fraud/settlement audits.",
  },
  {
    id: "sp-15", schemaId: "ecom", difficulty: "Intermediate", topic: "Window + Cohort",
    title: "Customer Repeat-Order Ratio",
    prompt: "Compute `total_buyers` (distinct customers with >=1 completed order), `repeat_buyers` (>=2 completed orders), and `repeat_pct` rounded to 1 decimal.",
    hint: "Group completed orders per customer in a CTE, then use `100.0 * SUM(CASE WHEN cnt >= 2 THEN 1 ELSE 0 END) / COUNT(*)`.",
    starter: "WITH buyer_cnt AS (\n  SELECT customer_id, COUNT(*) AS cnt\n  FROM orders\n  WHERE status = 'completed'\n  GROUP BY customer_id\n)\nSELECT COUNT(*) AS total_buyers\nFROM buyer_cnt;\n",
    solution: "WITH buyer_cnt AS (SELECT customer_id, COUNT(*) AS cnt FROM orders WHERE status = 'completed' GROUP BY customer_id) SELECT COUNT(*) AS total_buyers, SUM(CASE WHEN cnt >= 2 THEN 1 ELSE 0 END) AS repeat_buyers, ROUND(100.0 * SUM(CASE WHEN cnt >= 2 THEN 1 ELSE 0 END) / COUNT(*), 1) AS repeat_pct FROM buyer_cnt;",
    expectedQuery: "WITH buyer_cnt AS (SELECT customer_id, COUNT(*) AS cnt FROM orders WHERE status = 'completed' GROUP BY customer_id) SELECT COUNT(*) AS total_buyers, SUM(CASE WHEN cnt >= 2 THEN 1 ELSE 0 END) AS repeat_buyers, ROUND(100.0 * SUM(CASE WHEN cnt >= 2 THEN 1 ELSE 0 END) / COUNT(*), 1) AS repeat_pct FROM buyer_cnt;",
    orderSensitive: false,
    explanation: "Multiplying by `100.0` forces floating-point math — otherwise SQLite returns integer `0`!",
    realWorldUse: "Investor retention metrics for D2C and SaaS.",
  },
  {
    id: "sp-16", schemaId: "bank", difficulty: "Intermediate", topic: "Signed Aggregation",
    title: "Net Account Balance & Overdraft Flag",
    prompt: "Compute net `balance` per account (`credit` = +, `debit` = -) along with `status` (`'overdrawn'` if balance < 0 else `'healthy'`). Return `account_id`, `holder_name`, `balance`, `status` ordered by `account_id`.",
    hint: "Use `SUM(CASE WHEN t.txn_type='credit' THEN t.amount ELSE -t.amount END)`.",
    starter: "SELECT a.account_id, a.holder_name,\n  -- Net balance & CASE status\nFROM accounts a\nJOIN transactions t ON a.account_id = t.account_id\nGROUP BY a.account_id, a.holder_name\nORDER BY a.account_id;",
    solution: "SELECT a.account_id, a.holder_name, SUM(CASE WHEN t.txn_type = 'credit' THEN t.amount ELSE -t.amount END) AS balance, CASE WHEN SUM(CASE WHEN t.txn_type = 'credit' THEN t.amount ELSE -t.amount END) < 0 THEN 'overdrawn' ELSE 'healthy' END AS status FROM accounts a JOIN transactions t ON a.account_id = t.account_id GROUP BY a.account_id, a.holder_name ORDER BY a.account_id;",
    expectedQuery: "SELECT a.account_id, a.holder_name, SUM(CASE WHEN t.txn_type = 'credit' THEN t.amount ELSE -t.amount END) AS balance, CASE WHEN SUM(CASE WHEN t.txn_type = 'credit' THEN t.amount ELSE -t.amount END) < 0 THEN 'overdrawn' ELSE 'healthy' END AS status FROM accounts a JOIN transactions t ON a.account_id = t.account_id GROUP BY a.account_id, a.holder_name ORDER BY a.account_id;",
    orderSensitive: true,
    explanation: "Double-entry ledger balances are always derived by summing signed events, never mutating a balance without an audit trail.",
    realWorldUse: "Core banking & wallet ledger systems.",
  },
  {
    id: "sp-17", schemaId: "hr", difficulty: "Intermediate", topic: "M:N Filtering",
    title: "Employees Assigned to Multiple Projects",
    prompt: "Return `name`, `project_count`, and `total_hours` for employees working on 2 or more projects, ordered by `total_hours` DESC, `name` ASC.",
    hint: "Join `employees` and `employee_projects`, group by `e.emp_id, e.name`, `HAVING COUNT(ep.proj_id) >= 2`.",
    starter: "SELECT e.name, COUNT(ep.proj_id) AS project_count, SUM(ep.hours_per_week) AS total_hours\nFROM employees e\nJOIN employee_projects ep ON e.emp_id = ep.emp_id\n",
    solution: "SELECT e.name, COUNT(ep.proj_id) AS project_count, SUM(ep.hours_per_week) AS total_hours FROM employees e JOIN employee_projects ep ON e.emp_id = ep.emp_id GROUP BY e.emp_id, e.name HAVING COUNT(ep.proj_id) >= 2 ORDER BY total_hours DESC, e.name ASC;",
    expectedQuery: "SELECT e.name, COUNT(ep.proj_id) AS project_count, SUM(ep.hours_per_week) AS total_hours FROM employees e JOIN employee_projects ep ON e.emp_id = ep.emp_id GROUP BY e.emp_id, e.name HAVING COUNT(ep.proj_id) >= 2 ORDER BY total_hours DESC, e.name ASC;",
    orderSensitive: true,
    explanation: "Bridge table `employee_projects` models the many-to-many relationship cleanly without comma-separated columns (1NF).",
    realWorldUse: "Resource allocation & burnout detection dashboards.",
  },
  {
    id: "sp-18", schemaId: "hr", difficulty: "Intermediate", topic: "Window Partition",
    title: "Salary vs Department Average Delta",
    prompt: "For each employee with a non-NULL `dept_id`, display `name`, `dept_id`, `salary`, rounded `dept_avg`, and `diff_from_avg` (`ROUND(salary - AVG(salary) OVER (...), 0)`), ordered by `dept_id`, `salary` DESC, `name`.",
    hint: "Use `AVG(salary) OVER (PARTITION BY dept_id)` — keeps every employee row!",
    starter: "SELECT name, dept_id, salary,\n  ROUND(AVG(salary) OVER (PARTITION BY dept_id), 0) AS dept_avg\nFROM employees\nWHERE dept_id IS NOT NULL\n",
    solution: "SELECT name, dept_id, salary, ROUND(AVG(salary) OVER (PARTITION BY dept_id), 0) AS dept_avg, ROUND(salary - AVG(salary) OVER (PARTITION BY dept_id), 0) AS diff_from_avg FROM employees WHERE dept_id IS NOT NULL ORDER BY dept_id, salary DESC, name;",
    expectedQuery: "SELECT name, dept_id, salary, ROUND(AVG(salary) OVER (PARTITION BY dept_id), 0) AS dept_avg, ROUND(salary - AVG(salary) OVER (PARTITION BY dept_id), 0) AS diff_from_avg FROM employees WHERE dept_id IS NOT NULL ORDER BY dept_id, salary DESC, name;",
    orderSensitive: true,
    explanation: "Window functions let you compare each individual row directly against its peer group average without a self-join!",
    realWorldUse: "Compensation benchmarking & anomaly scoring.",
  },

  // --- HARD (8) ---
  {
    id: "sp-19", schemaId: "hr", difficulty: "Hard", topic: "Top-N Per Group",
    title: "Top 2 Earners Per Department (Tie-Safe)",
    prompt: "Return `dept_name`, `name`, `salary`, and `dept_rank` for employees whose `DENSE_RANK()` by salary DESC inside their department is `<= 2`. Order by `dept_name`, `dept_rank`, `name`.",
    hint: "Compute `DENSE_RANK() OVER (PARTITION BY e.dept_id ORDER BY e.salary DESC)` inside a CTE, then filter `dept_rank <= 2`.",
    starter: "WITH ranked AS (\n  SELECT d.dept_name, e.name, e.salary,\n         DENSE_RANK() OVER (PARTITION BY e.dept_id ORDER BY e.salary DESC) AS dept_rank\n  FROM employees e\n  JOIN departments d ON e.dept_id = d.dept_id\n)\nSELECT dept_name, name, salary, dept_rank FROM ranked\n",
    solution: "WITH ranked AS (SELECT d.dept_name, e.name, e.salary, DENSE_RANK() OVER (PARTITION BY e.dept_id ORDER BY e.salary DESC) AS dept_rank FROM employees e JOIN departments d ON e.dept_id = d.dept_id) SELECT dept_name, name, salary, dept_rank FROM ranked WHERE dept_rank <= 2 ORDER BY dept_name, dept_rank, name;",
    expectedQuery: "WITH ranked AS (SELECT d.dept_name, e.name, e.salary, DENSE_RANK() OVER (PARTITION BY e.dept_id ORDER BY e.salary DESC) AS dept_rank FROM employees e JOIN departments d ON e.dept_id = d.dept_id) SELECT dept_name, name, salary, dept_rank FROM ranked WHERE dept_rank <= 2 ORDER BY dept_name, dept_rank, name;",
    orderSensitive: true,
    explanation: "Window functions cannot be filtered directly inside `WHERE` — always wrap in a CTE or subquery first (PostgreSQL/SQLite).",
    realWorldUse: "Leaderboard Top-K per category/region (one of the most-asked SQL problems ever).",
  },
  {
    id: "sp-20", schemaId: "ecom", difficulty: "Hard", topic: "LAG / MoM Growth",
    title: "Month-over-Month Revenue Growth %",
    prompt: "Compute monthly `revenue` (`substr(order_date, 1, 7) AS ym`) for `'completed'` orders, `prev_revenue` via `LAG()`, and `mom_growth_pct` rounded to 1 decimal (NULL for first month). Order by `ym`.",
    hint: "Aggregate monthly revenue in CTE first, then apply `LAG(revenue) OVER (ORDER BY ym)` and `NULLIF(prev_rev, 0)`.",
    starter: "WITH monthly AS (\n  SELECT substr(order_date, 1, 7) AS ym, SUM(total_amount) AS revenue\n  FROM orders\n  WHERE status = 'completed'\n  GROUP BY ym\n)\nSELECT ym, revenue\nFROM monthly\nORDER BY ym;",
    solution: "WITH monthly AS (SELECT substr(order_date, 1, 7) AS ym, SUM(total_amount) AS revenue FROM orders WHERE status = 'completed' GROUP BY ym) SELECT ym, revenue, LAG(revenue) OVER (ORDER BY ym) AS prev_revenue, ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY ym)) / NULLIF(LAG(revenue) OVER (ORDER BY ym), 0), 1) AS mom_growth_pct FROM monthly ORDER BY ym;",
    expectedQuery: "WITH monthly AS (SELECT substr(order_date, 1, 7) AS ym, SUM(total_amount) AS revenue FROM orders WHERE status = 'completed' GROUP BY ym) SELECT ym, revenue, LAG(revenue) OVER (ORDER BY ym) AS prev_revenue, ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY ym)) / NULLIF(LAG(revenue) OVER (ORDER BY ym), 0), 1) AS mom_growth_pct FROM monthly ORDER BY ym;",
    orderSensitive: true,
    explanation: "`LAG()` pairs each month cleanly with the preceding row without a messy calendar self-join.",
    realWorldUse: "Monthly ARR / revenue growth reporting.",
  },
  {
    id: "sp-21", schemaId: "bank", difficulty: "Hard", topic: "Running Balance",
    title: "Detect First Moment Account Dropped Below Zero",
    prompt: "Compute the chronological running balance (`running_bal`) per account (`ORDER BY txn_date, txn_id` with `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`), and return only rows where `running_bal < 0` (`account_id`, `txn_id`, `txn_date`, `running_bal`).",
    hint: "Wrap `SUM(CASE WHEN txn_type='credit' THEN amount ELSE -amount END) OVER (PARTITION BY account_id ORDER BY txn_date, txn_id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)` in a CTE.",
    starter: "WITH ledger AS (\n  SELECT account_id, txn_id, txn_date,\n    SUM(CASE WHEN txn_type = 'credit' THEN amount ELSE -amount END)\n      OVER (PARTITION BY account_id ORDER BY txn_date, txn_id\n            ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_bal\n  FROM transactions\n)\nSELECT * FROM ledger\n",
    solution: "WITH ledger AS (SELECT account_id, txn_id, txn_date, SUM(CASE WHEN txn_type = 'credit' THEN amount ELSE -amount END) OVER (PARTITION BY account_id ORDER BY txn_date, txn_id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_bal FROM transactions) SELECT account_id, txn_id, txn_date, running_bal FROM ledger WHERE running_bal < 0 ORDER BY account_id, txn_date, txn_id;",
    expectedQuery: "WITH ledger AS (SELECT account_id, txn_id, txn_date, SUM(CASE WHEN txn_type = 'credit' THEN amount ELSE -amount END) OVER (PARTITION BY account_id ORDER BY txn_date, txn_id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_bal FROM transactions) SELECT account_id, txn_id, txn_date, running_bal FROM ledger WHERE running_bal < 0 ORDER BY account_id, txn_date, txn_id;",
    orderSensitive: true,
    explanation: "Even though Nisha ends healthy (+150) after her April 4 deposit, she went negative (-150) on April 2 — only a running balance catches intraday/mid-month overdrafts!",
    realWorldUse: "Overdraft fee engines & credit-risk alerts.",
  },
  {
    id: "sp-22", schemaId: "ecom", difficulty: "Hard", topic: "Pareto 80/20",
    title: "Cumulative Revenue Share (Pareto Analysis)",
    prompt: "For each product sold in `'completed'` orders, calculate `product_name`, `revenue`, and `cum_pct` (running sum of product revenues / grand total revenue × 100, rounded to 1 decimal), ordered by `revenue` DESC, `product_name` ASC.",
    hint: "Compute product revenues in CTE, then use `SUM(revenue) OVER (ORDER BY revenue DESC, product_name ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) / SUM(revenue) OVER ()`.",
    starter: "WITH prod_rev AS (\n  SELECT p.product_name, SUM(oi.qty * oi.unit_price) AS revenue\n  FROM order_items oi\n  JOIN orders o ON oi.order_id = o.order_id\n  JOIN products p ON oi.product_id = p.product_id\n  WHERE o.status = 'completed'\n  GROUP BY p.product_id, p.product_name\n)\nSELECT product_name, revenue\nFROM prod_rev\n",
    solution: "WITH prod_rev AS (SELECT p.product_name, SUM(oi.qty * oi.unit_price) AS revenue FROM order_items oi JOIN orders o ON oi.order_id = o.order_id JOIN products p ON oi.product_id = p.product_id WHERE o.status = 'completed' GROUP BY p.product_id, p.product_name) SELECT product_name, revenue, ROUND(100.0 * SUM(revenue) OVER (ORDER BY revenue DESC, product_name ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) / SUM(revenue) OVER (), 1) AS cum_pct FROM prod_rev ORDER BY revenue DESC, product_name ASC;",
    expectedQuery: "WITH prod_rev AS (SELECT p.product_name, SUM(oi.qty * oi.unit_price) AS revenue FROM order_items oi JOIN orders o ON oi.order_id = o.order_id JOIN products p ON oi.product_id = p.product_id WHERE o.status = 'completed' GROUP BY p.product_id, p.product_name) SELECT product_name, revenue, ROUND(100.0 * SUM(revenue) OVER (ORDER BY revenue DESC, product_name ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) / SUM(revenue) OVER (), 1) AS cum_pct FROM prod_rev ORDER BY revenue DESC, product_name ASC;",
    orderSensitive: true,
    explanation: "Combining two window functions — a running `SUM(...) OVER (ORDER BY ...)` divided by the grand `SUM(...) OVER ()` — computes exact Pareto concentration in 1 step!",
    realWorldUse: "ABC inventory optimization & top-SKU focus.",
  },
  {
    id: "sp-23", schemaId: "hr", difficulty: "Hard", topic: "Window Frame Trap",
    title: "Employee vs Highest Earner in Department (LAST_VALUE Fix)",
    prompt: "For assigned employees (`dept_id IS NOT NULL`), return `dept_id`, `name`, `salary`, `dept_top_salary` (true MAX in dept via `LAST_VALUE` with full frame!), and `gap_to_top`. Order by `dept_id`, `salary` ASC, `name`.",
    hint: "Add `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` to `LAST_VALUE(salary)`!",
    starter: "SELECT dept_id, name, salary,\n  LAST_VALUE(salary) OVER (\n    PARTITION BY dept_id ORDER BY salary\n    -- Fix the default frame!\n  ) AS dept_top_salary\nFROM employees\nWHERE dept_id IS NOT NULL\n",
    solution: "SELECT dept_id, name, salary, LAST_VALUE(salary) OVER (PARTITION BY dept_id ORDER BY salary ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) AS dept_top_salary, LAST_VALUE(salary) OVER (PARTITION BY dept_id ORDER BY salary ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) - salary AS gap_to_top FROM employees WHERE dept_id IS NOT NULL ORDER BY dept_id, salary ASC, name;",
    expectedQuery: "SELECT dept_id, name, salary, LAST_VALUE(salary) OVER (PARTITION BY dept_id ORDER BY salary ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) AS dept_top_salary, LAST_VALUE(salary) OVER (PARTITION BY dept_id ORDER BY salary ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) - salary AS gap_to_top FROM employees WHERE dept_id IS NOT NULL ORDER BY dept_id, salary ASC, name;",
    orderSensitive: true,
    explanation: "Without `UNBOUNDED FOLLOWING`, SQL stops the frame at `CURRENT ROW`, making `LAST_VALUE` silently wrong! (Or use `MAX(salary) OVER (PARTITION BY dept_id)` for clarity.)",
    realWorldUse: "Spotting the single most famous SQL window-function bug in interviews.",
  },
  {
    id: "sp-24", schemaId: "hr", difficulty: "Hard", topic: "LAG Delta",
    title: "Latest Salary Raise % per Employee",
    prompt: "From `salary_history`, calculate each employee's most recent raise: `emp_id`, `effective_date`, `prev_salary`, `salary`, and `raise_pct` rounded to 1 decimal. Return only employees who actually have a prior salary row (`prev_salary IS NOT NULL`), keeping ONLY their latest row (`effective_date`), ordered by `raise_pct` DESC.",
    hint: "Compute `LAG(salary)` and `ROW_NUMBER() OVER (PARTITION BY emp_id ORDER BY effective_date DESC) AS rn` in a CTE, then filter `rn = 1 AND prev_salary IS NOT NULL`.",
    starter: "WITH hist AS (\n  SELECT emp_id, effective_date, salary,\n         LAG(salary) OVER (PARTITION BY emp_id ORDER BY effective_date) AS prev_salary,\n         ROW_NUMBER() OVER (PARTITION BY emp_id ORDER BY effective_date DESC) AS rn\n  FROM salary_history\n)\nSELECT emp_id, effective_date, prev_salary, salary\nFROM hist\n",
    solution: "WITH hist AS (SELECT emp_id, effective_date, salary, LAG(salary) OVER (PARTITION BY emp_id ORDER BY effective_date) AS prev_salary, ROW_NUMBER() OVER (PARTITION BY emp_id ORDER BY effective_date DESC) AS rn FROM salary_history) SELECT emp_id, effective_date, prev_salary, salary, ROUND(100.0 * (salary - prev_salary) / NULLIF(prev_salary, 0), 1) AS raise_pct FROM hist WHERE rn = 1 AND prev_salary IS NOT NULL ORDER BY raise_pct DESC;",
    expectedQuery: "WITH hist AS (SELECT emp_id, effective_date, salary, LAG(salary) OVER (PARTITION BY emp_id ORDER BY effective_date) AS prev_salary, ROW_NUMBER() OVER (PARTITION BY emp_id ORDER BY effective_date DESC) AS rn FROM salary_history) SELECT emp_id, effective_date, prev_salary, salary, ROUND(100.0 * (salary - prev_salary) / NULLIF(prev_salary, 0), 1) AS raise_pct FROM hist WHERE rn = 1 AND prev_salary IS NOT NULL ORDER BY raise_pct DESC;",
    orderSensitive: true,
    explanation: "Combining `LAG()` (ascending timeline) + `ROW_NUMBER()` (descending timeline) inside one pass extracts the exact latest change!",
    realWorldUse: "SCD Type 2 audit history & pricing change trackers.",
  },
  {
    id: "sp-25", schemaId: "saas", difficulty: "Hard", topic: "Funnel Conversion",
    title: "3-Stage Product Funnel Conversion Rates",
    prompt: "Count distinct users at each stage (`visit`, `signup`, `checkout`), returning a single row: `visitors`, `signups`, `checkouts`, `visit_to_signup_pct`, `signup_to_checkout_pct` (rounded to 1 decimal).",
    hint: "Use `COUNT(DISTINCT CASE WHEN stage='visit' THEN user_id END)` and `100.0 * ... / NULLIF(..., 0)`.",
    starter: "SELECT\n  COUNT(DISTINCT CASE WHEN stage = 'visit' THEN user_id END) AS visitors\nFROM events;\n",
    solution: "SELECT COUNT(DISTINCT CASE WHEN stage = 'visit' THEN user_id END) AS visitors, COUNT(DISTINCT CASE WHEN stage = 'signup' THEN user_id END) AS signups, COUNT(DISTINCT CASE WHEN stage = 'checkout' THEN user_id END) AS checkouts, ROUND(100.0 * COUNT(DISTINCT CASE WHEN stage = 'signup' THEN user_id END) / NULLIF(COUNT(DISTINCT CASE WHEN stage = 'visit' THEN user_id END), 0), 1) AS visit_to_signup_pct, ROUND(100.0 * COUNT(DISTINCT CASE WHEN stage = 'checkout' THEN user_id END) / NULLIF(COUNT(DISTINCT CASE WHEN stage = 'signup' THEN user_id END), 0), 1) AS signup_to_checkout_pct FROM events;",
    expectedQuery: "SELECT COUNT(DISTINCT CASE WHEN stage = 'visit' THEN user_id END) AS visitors, COUNT(DISTINCT CASE WHEN stage = 'signup' THEN user_id END) AS signups, COUNT(DISTINCT CASE WHEN stage = 'checkout' THEN user_id END) AS checkouts, ROUND(100.0 * COUNT(DISTINCT CASE WHEN stage = 'signup' THEN user_id END) / NULLIF(COUNT(DISTINCT CASE WHEN stage = 'visit' THEN user_id END), 0), 1) AS visit_to_signup_pct, ROUND(100.0 * COUNT(DISTINCT CASE WHEN stage = 'checkout' THEN user_id END) / NULLIF(COUNT(DISTINCT CASE WHEN stage = 'signup' THEN user_id END), 0), 1) AS signup_to_checkout_pct FROM events;",
    orderSensitive: false,
    explanation: "Notice `COUNT(DISTINCT ...)` prevents duplicate events by the same user from inflating conversion past 100%.",
    realWorldUse: "Product analytics funnels (Amplitude/Mixpanel-style SQL).",
  },
  {
    id: "sp-26", schemaId: "ecom", difficulty: "Hard", topic: "Moving Average",
    title: "3-Order Moving Average of Completed Revenue",
    prompt: "For `'completed'` orders ordered by `order_date, order_id`, show `order_id`, `order_date`, `total_amount`, and `moving_avg_3` (rounded to 2 decimals over current row + 2 preceding rows).",
    hint: "`AVG(total_amount) OVER (ORDER BY order_date, order_id ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)`.",
    starter: "SELECT order_id, order_date, total_amount,\n  -- Add 3-row moving average\nFROM orders\nWHERE status = 'completed'\nORDER BY order_date, order_id;",
    solution: "SELECT order_id, order_date, total_amount, ROUND(AVG(total_amount) OVER (ORDER BY order_date, order_id ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS moving_avg_3 FROM orders WHERE status = 'completed' ORDER BY order_date, order_id;",
    expectedQuery: "SELECT order_id, order_date, total_amount, ROUND(AVG(total_amount) OVER (ORDER BY order_date, order_id ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS moving_avg_3 FROM orders WHERE status = 'completed' ORDER BY order_date, order_id;",
    orderSensitive: true,
    explanation: "Rolling averages smooth spiky daily orders to expose underlying trends.",
    realWorldUse: "Time-series smoothing & SLA latency monitoring.",
  },

  // --- STAFF / FAANG (6) ---
  {
    id: "sp-27", schemaId: "hr", difficulty: "Staff", topic: "WITH RECURSIVE",
    title: "Full Org Chart With Depth & Reporting Path",
    prompt: "Use `WITH RECURSIVE` starting from the CEO (`manager_id IS NULL`) to list every employee's `emp_id`, `name`, `depth` (0 for CEO), and `path` (e.g., `'Aarav > Kabir > Meera'`), ordered by `depth`, `name`.",
    hint: "Anchor: `0 AS depth, name AS path`. Recursive: `t.depth + 1, t.path || ' > ' || e.name`.",
    starter: "WITH RECURSIVE org AS (\n  SELECT emp_id, name, 0 AS depth, name AS path\n  FROM employees\n  WHERE manager_id IS NULL\n  UNION ALL\n  -- Join employees to org\n)\nSELECT emp_id, name, depth, path FROM org ORDER BY depth, name;",
    solution: "WITH RECURSIVE org AS (SELECT emp_id, name, 0 AS depth, name AS path FROM employees WHERE manager_id IS NULL UNION ALL SELECT e.emp_id, e.name, o.depth + 1, o.path || ' > ' || e.name FROM employees e JOIN org o ON e.manager_id = o.emp_id) SELECT emp_id, name, depth, path FROM org ORDER BY depth, name;",
    expectedQuery: "WITH RECURSIVE org AS (SELECT emp_id, name, 0 AS depth, name AS path FROM employees WHERE manager_id IS NULL UNION ALL SELECT e.emp_id, e.name, o.depth + 1, o.path || ' > ' || e.name FROM employees e JOIN org o ON e.manager_id = o.emp_id) SELECT emp_id, name, depth, path FROM org ORDER BY depth, name;",
    orderSensitive: true,
    explanation: "Recursive CTEs solve arbitrary-depth org charts, bill-of-materials trees, and category breadcrumbs in pure SQL!",
    realWorldUse: "Enterprise org trees, file folders & category breadcrumbs.",
  },
  {
    id: "sp-28", schemaId: "saas", difficulty: "Staff", topic: "Gaps & Islands",
    title: "Consecutive Login Streaks (≥ 3 Days)",
    prompt: "Find every consecutive login streak of **3 or more days**! Return `username`, `streak_start`, `streak_end`, and `streak_len`, ordered by `streak_len` DESC, `username` ASC.",
    hint: "Subtract `ROW_NUMBER()` days from `login_date` (`date(login_date, '-' || rn || ' days') AS grp`) — consecutive dates produce the EXACT same `grp` anchor!",
    starter: "WITH numbered AS (\n  SELECT user_id, login_date,\n         ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) AS rn\n  FROM logins\n),\ngrouped AS (\n  SELECT user_id, login_date,\n         date(login_date, '-' || rn || ' days') AS grp\n  FROM numbered\n)\nSELECT u.username, MIN(g.login_date) AS streak_start, MAX(g.login_date) AS streak_end, COUNT(*) AS streak_len\nFROM grouped g JOIN users u ON g.user_id = u.user_id\nGROUP BY g.user_id, u.username, g.grp\nHAVING COUNT(*) >= 3\n",
    solution: "WITH numbered AS (SELECT user_id, login_date, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) AS rn FROM logins), grouped AS (SELECT user_id, login_date, date(login_date, '-' || rn || ' days') AS grp FROM numbered) SELECT u.username, MIN(g.login_date) AS streak_start, MAX(g.login_date) AS streak_end, COUNT(*) AS streak_len FROM grouped g JOIN users u ON g.user_id = u.user_id GROUP BY g.user_id, u.username, g.grp HAVING COUNT(*) >= 3 ORDER BY streak_len DESC, u.username ASC;",
    expectedQuery: "WITH numbered AS (SELECT user_id, login_date, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) AS rn FROM logins), grouped AS (SELECT user_id, login_date, date(login_date, '-' || rn || ' days') AS grp FROM numbered) SELECT u.username, MIN(g.login_date) AS streak_start, MAX(g.login_date) AS streak_end, COUNT(*) AS streak_len FROM grouped g JOIN users u ON g.user_id = u.user_id GROUP BY g.user_id, u.username, g.grp HAVING COUNT(*) >= 3 ORDER BY streak_len DESC, u.username ASC;",
    orderSensitive: true,
    explanation: "The **Gaps & Islands** trick (`date - ROW_NUMBER()`) is one of the highest-signal Staff SQL patterns: both `date` and `rn` step by +1 on consecutive days, keeping their difference constant!",
    realWorldUse: "Duolingo/GitHub streak counters, uptime SLA windows & fraud streaks.",
  },
  {
    id: "sp-29", schemaId: "saas", difficulty: "Staff", topic: "Interval Overlap",
    title: "Detect Conflicting Room Bookings",
    prompt: "Find every pair of bookings in the same `room` whose time intervals overlap (strictly: `b1.start_hour < b2.end_hour AND b2.start_hour < b1.end_hour`, back-to-back like `[9,10]` and `[10,12]` do NOT overlap!). Return `room`, `booking_a`, `booking_b`, ordered by `room`, `booking_a`, `booking_b`.",
    hint: "Self-join `bookings b1 JOIN bookings b2 ON b1.room = b2.room AND b1.booking_id < b2.booking_id AND b1.start_hour < b2.end_hour AND b2.start_hour < b1.end_hour`.",
    starter: "SELECT b1.room, b1.booking_id AS booking_a, b2.booking_id AS booking_b\nFROM bookings b1\nJOIN bookings b2 ON b1.room = b2.room AND b1.booking_id < b2.booking_id\n-- Add strict interval overlap condition\n",
    solution: "SELECT b1.room, b1.booking_id AS booking_a, b2.booking_id AS booking_b FROM bookings b1 JOIN bookings b2 ON b1.room = b2.room AND b1.booking_id < b2.booking_id AND b1.start_hour < b2.end_hour AND b2.start_hour < b1.end_hour ORDER BY b1.room, booking_a, booking_b;",
    expectedQuery: "SELECT b1.room, b1.booking_id AS booking_a, b2.booking_id AS booking_b FROM bookings b1 JOIN bookings b2 ON b1.room = b2.room AND b1.booking_id < b2.booking_id AND b1.start_hour < b2.end_hour AND b2.start_hour < b1.end_hour ORDER BY b1.room, booking_a, booking_b;",
    orderSensitive: true,
    explanation: "`b1.booking_id < b2.booking_id` stops self-matches and mirrored duplicates `(2,1)`. Two half-open intervals overlap iff `start1 < end2 AND start2 < end1`.",
    realWorldUse: "Calendar scheduling, hotel reservations & PostgreSQL EXCLUSION constraints.",
  },
  {
    id: "sp-30", schemaId: "hr", difficulty: "Staff", topic: "Median / Percentiles",
    title: "Compute Exact Median Salary",
    prompt: "Compute the exact median salary across all 12 employees as `median_salary` (average of the middle 2 rows when count is even; portable pure SQL without `PERCENTILE_CONT`!).",
    hint: "Sort salaries with `ROW_NUMBER()` and `COUNT(*) OVER () AS cnt`, then average rows where `rn IN ((cnt + 1)/2, (cnt + 2)/2)` (note integer division!).",
    starter: "WITH s AS (\n  SELECT salary,\n         ROW_NUMBER() OVER (ORDER BY salary) AS rn,\n         COUNT(*) OVER () AS cnt\n  FROM employees\n)\nSELECT AVG(salary * 1.0) AS median_salary\nFROM s\n-- Filter middle 1 (odd) or 2 (even) row(s)\n",
    solution: "WITH s AS (SELECT salary, ROW_NUMBER() OVER (ORDER BY salary) AS rn, COUNT(*) OVER () AS cnt FROM employees) SELECT AVG(salary * 1.0) AS median_salary FROM s WHERE rn IN ((cnt + 1) / 2, (cnt + 2) / 2);",
    expectedQuery: "WITH s AS (SELECT salary, ROW_NUMBER() OVER (ORDER BY salary) AS rn, COUNT(*) OVER () AS cnt FROM employees) SELECT AVG(salary * 1.0) AS median_salary FROM s WHERE rn IN ((cnt + 1) / 2, (cnt + 2) / 2);",
    orderSensitive: false,
    explanation: "With `cnt = 12`, `(13/2, 14/2) = (6, 7)` → averages row 6 & 7. With odd `cnt = 11`, `(12/2, 13/2) = (6, 6)` → picks row 6! Pure ANSI SQL perfection.",
    realWorldUse: "Latency P50/P95 and compensation analysis in dialects lacking built-in PERCENTILE_CONT.",
  },
  {
    id: "sp-31", schemaId: "hr", difficulty: "Staff", topic: "Recursive Subtree",
    title: "Total Subtree Payroll Under Each Manager",
    prompt: "Using `WITH RECURSIVE`, compute each leader's total indirect+direct **team payroll** (`team_size` and `total_payroll`, **excluding** the leader themselves!). Return `manager_name`, `team_size`, `total_payroll`, ordered by `total_payroll` DESC, `manager_name` ASC.",
    hint: "Start anchor at every `(manager_id AS root_id, emp_id, salary)` where `manager_id IS NOT NULL`, then recursively walk down `e.manager_id = r.emp_id` carrying `r.root_id`!",
    starter: "WITH RECURSIVE downline AS (\n  SELECT manager_id AS root_id, emp_id, salary\n  FROM employees\n  WHERE manager_id IS NOT NULL\n  UNION ALL\n  SELECT d.root_id, e.emp_id, e.salary\n  FROM employees e\n  JOIN downline d ON e.manager_id = d.emp_id\n)\nSELECT m.name AS manager_name, COUNT(*) AS team_size, SUM(d.salary) AS total_payroll\nFROM downline d JOIN employees m ON d.root_id = m.emp_id\n",
    solution: "WITH RECURSIVE downline AS (SELECT manager_id AS root_id, emp_id, salary FROM employees WHERE manager_id IS NOT NULL UNION ALL SELECT d.root_id, e.emp_id, e.salary FROM employees e JOIN downline d ON e.manager_id = d.emp_id) SELECT m.name AS manager_name, COUNT(*) AS team_size, SUM(d.salary) AS total_payroll FROM downline d JOIN employees m ON d.root_id = m.emp_id GROUP BY m.emp_id, m.name ORDER BY total_payroll DESC, m.name ASC;",
    expectedQuery: "WITH RECURSIVE downline AS (SELECT manager_id AS root_id, emp_id, salary FROM employees WHERE manager_id IS NOT NULL UNION ALL SELECT d.root_id, e.emp_id, e.salary FROM employees e JOIN downline d ON e.manager_id = d.emp_id) SELECT m.name AS manager_name, COUNT(*) AS team_size, SUM(d.salary) AS total_payroll FROM downline d JOIN employees m ON d.root_id = m.emp_id GROUP BY m.emp_id, m.name ORDER BY total_payroll DESC, m.name ASC;",
    orderSensitive: true,
    explanation: "Carrying `root_id` through recursive descent rolls up arbitrarily deep subtrees (CEO Aarav oversees all 11 employees!).",
    realWorldUse: "MLM/commission trees, enterprise org budgets & folder size rollups.",
  },
  {
    id: "sp-32", schemaId: "ecom", difficulty: "Staff", topic: "Fan-Out Safe LTV",
    title: "True Customer LTV Without Join Fan-Out",
    prompt: "Compute each customer's true completed `order_count`, `items_bought` (SUM of `qty`), and `paid_total` (SUM of completed order payments) in ONE result without N×M row multiplication! Include customers with 0 orders, ordered by `paid_total` DESC, `c.name` ASC.",
    hint: "Pre-aggregate `orders`, `order_items`, and `payments` in separate CTEs keyed by `customer_id`, then `LEFT JOIN` all 3 onto `customers`.",
    starter: "WITH o_agg AS (\n  SELECT customer_id, COUNT(*) AS order_count\n  FROM orders WHERE status = 'completed' GROUP BY customer_id\n),\ni_agg AS (\n  SELECT o.customer_id, SUM(oi.qty) AS items_bought\n  FROM orders o JOIN order_items oi ON o.order_id = oi.order_id\n  WHERE o.status = 'completed' GROUP BY o.customer_id\n),\np_agg AS (\n  SELECT o.customer_id, SUM(p.amount) AS paid_total\n  FROM orders o JOIN payments p ON o.order_id = p.order_id\n  WHERE o.status = 'completed' GROUP BY o.customer_id\n)\nSELECT c.name\nFROM customers c\n",
    solution: "WITH o_agg AS (SELECT customer_id, COUNT(*) AS order_count FROM orders WHERE status = 'completed' GROUP BY customer_id), i_agg AS (SELECT o.customer_id, SUM(oi.qty) AS items_bought FROM orders o JOIN order_items oi ON o.order_id = oi.order_id WHERE o.status = 'completed' GROUP BY o.customer_id), p_agg AS (SELECT o.customer_id, SUM(p.amount) AS paid_total FROM orders o JOIN payments p ON o.order_id = p.order_id WHERE o.status = 'completed' GROUP BY o.customer_id) SELECT c.name, COALESCE(oa.order_count, 0) AS order_count, COALESCE(ia.items_bought, 0) AS items_bought, COALESCE(pa.paid_total, 0) AS paid_total FROM customers c LEFT JOIN o_agg oa ON c.customer_id = oa.customer_id LEFT JOIN i_agg ia ON c.customer_id = ia.customer_id LEFT JOIN p_agg pa ON c.customer_id = pa.customer_id ORDER BY paid_total DESC, c.name ASC;",
    expectedQuery: "WITH o_agg AS (SELECT customer_id, COUNT(*) AS order_count FROM orders WHERE status = 'completed' GROUP BY customer_id), i_agg AS (SELECT o.customer_id, SUM(oi.qty) AS items_bought FROM orders o JOIN order_items oi ON o.order_id = oi.order_id WHERE o.status = 'completed' GROUP BY o.customer_id), p_agg AS (SELECT o.customer_id, SUM(p.amount) AS paid_total FROM orders o JOIN payments p ON o.order_id = p.order_id WHERE o.status = 'completed' GROUP BY o.customer_id) SELECT c.name, COALESCE(oa.order_count, 0) AS order_count, COALESCE(ia.items_bought, 0) AS items_bought, COALESCE(pa.paid_total, 0) AS paid_total FROM customers c LEFT JOIN o_agg oa ON c.customer_id = oa.customer_id LEFT JOIN i_agg ia ON c.customer_id = ia.customer_id LEFT JOIN p_agg pa ON c.customer_id = pa.customer_id ORDER BY paid_total DESC, c.name ASC;",
    orderSensitive: true,
    explanation: "Joining `order_items` (2 rows) directly with `payments` (2 rows) on Order 1006 multiplies revenue by 2× — isolating aggregations into CTEs guarantees mathematically exact LTV!",
    realWorldUse: "Data Engineering gold-layer customer 360 tables.",
  },
];

export const SQL_SANDBOX_STARTERS = {
  hr: [
    { label: "Recursive Org Tree", sql: "WITH RECURSIVE org AS (\n  SELECT emp_id, name, 0 AS depth, name AS path\n  FROM employees WHERE manager_id IS NULL\n  UNION ALL\n  SELECT e.emp_id, e.name, o.depth + 1, o.path || ' > ' || e.name\n  FROM employees e JOIN org o ON e.manager_id = o.emp_id\n)\nSELECT * FROM org ORDER BY depth, name;" },
    { label: "Index Seek Demo (EXPLAIN)", sql: "SELECT emp_id, name, salary\nFROM employees\nWHERE dept_id = 1 AND salary > 90000;" },
    { label: "Full Scan Demo (Compare!)", sql: "SELECT emp_id, name, salary\nFROM employees\nWHERE salary > 90000;" },
    { label: "Window Ranks Tie Demo", sql: "SELECT name, salary,\n  ROW_NUMBER() OVER (ORDER BY salary DESC) AS rn,\n  RANK() OVER (ORDER BY salary DESC) AS rnk,\n  DENSE_RANK() OVER (ORDER BY salary DESC) AS drnk\nFROM employees;" },
  ],
  ecom: [
    { label: "MoM Revenue + LAG", sql: "WITH m AS (\n  SELECT substr(order_date,1,7) AS ym, SUM(total_amount) AS rev\n  FROM orders WHERE status='completed' GROUP BY ym\n)\nSELECT ym, rev, LAG(rev) OVER (ORDER BY ym) AS prev_rev FROM m;" },
    { label: "Join Fan-Out Bug vs Safe CTE", sql: "SELECT o.order_id, COUNT(*) AS joined_rows, SUM(p.amount) AS wrongly_doubled\nFROM orders o\nJOIN order_items oi ON o.order_id = oi.order_id\nJOIN payments p ON o.order_id = p.order_id\nWHERE o.order_id = 1006 GROUP BY o.order_id;" },
  ],
  bank: [
    { label: "Chronological Running Balance", sql: "SELECT account_id, txn_date, txn_type, amount,\n  SUM(CASE WHEN txn_type='credit' THEN amount ELSE -amount END)\n    OVER (PARTITION BY account_id ORDER BY txn_date, txn_id\n          ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_bal\nFROM transactions ORDER BY account_id, txn_date, txn_id;" },
  ],
  saas: [
    { label: "Gaps & Islands Streaks", sql: "WITH n AS (\n  SELECT user_id, login_date, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) AS rn FROM logins\n)\nSELECT user_id, MIN(login_date) AS s, MAX(login_date) AS e, COUNT(*) AS len\nFROM n GROUP BY user_id, date(login_date, '-' || rn || ' days') ORDER BY len DESC;" },
    { label: "Create Index + Re-run EXPLAIN", sql: "CREATE INDEX idx_bk_room_hr ON bookings(room, start_hour);\nSELECT * FROM bookings WHERE room = 'Atlas' AND start_hour >= 10;" },
  ],
};

export const SQL_INDEX_SIMULATOR_CASES = [
  {
    id: "ix-1",
    indexCols: ["customer_id", "status", "order_date"],
    query: "WHERE customer_id = 42 AND status = 'completed' AND order_date >= '2026-01-01'",
    colStates: ["seek", "seek", "range"],
    verdict: "Optimal Index Seek",
    tone: "green",
    reason: "Equality columns come FIRST (`customer_id`, `status`), range (`order_date >=`) comes LAST — B+ Tree seeks straight to the exact slice!",
  },
  {
    id: "ix-2",
    indexCols: ["customer_id", "status", "order_date"],
    query: "WHERE status = 'completed' AND order_date >= '2026-01-01'",
    colStates: ["stopped", "unused", "unused"],
    verdict: "Full Table Scan (Leftmost Prefix Broken!)",
    tone: "red",
    reason: "Leading column `customer_id` is missing! A B+ Tree sorted by `(customer_id, status, order_date)` is NOT sorted by `status` globally.",
  },
  {
    id: "ix-3",
    indexCols: ["customer_id", "status", "order_date"],
    query: "WHERE customer_id = 42 AND order_date >= '2026-01-01'",
    colStates: ["seek", "stopped", "unused"],
    verdict: "Partial Prefix Seek Only",
    tone: "amber",
    reason: "Uses `customer_id`, stops at missing `status`, then filters `order_date` row-by-row inside that customer's bucket. Consider `(customer_id, order_date)` if `status` is optional.",
  },
  {
    id: "ix-4",
    indexCols: ["customer_id", "status", "order_date"],
    query: "WHERE customer_id > 10 AND status = 'completed' AND order_date = '2026-03-01'",
    colStates: ["range", "stopped", "unused"],
    verdict: "Range Stops Subsequent Equality Columns",
    tone: "amber",
    reason: "A range (`customer_id > 10`) scatters matching `status` values across pages — standard B+ Tree stops seeking after the first range column! Reorder index to `(status, order_date, customer_id)`.",
  },
  {
    id: "ix-5",
    indexCols: ["customer_id", "status", "order_date"],
    query: "SELECT order_date FROM orders WHERE customer_id = 42 AND status = 'completed'",
    colStates: ["seek", "seek", "covering"],
    verdict: "Covering Index-Only Scan (Fastest Possible!)",
    tone: "green",
    reason: "Every column needed (`customer_id`, `status`, `order_date`) lives inside the B+ Tree leaf — engine skips reading the main table heap completely!",
  },
  {
    id: "ix-6",
    indexCols: ["customer_id", "status", "order_date"],
    query: "WHERE LOWER(status) = 'completed' AND customer_id = 42",
    colStates: ["seek", "stopped", "unused"],
    verdict: "Non-SARGable Predicate Kills `status` Seek",
    tone: "red",
    reason: "Wrapping `status` inside `LOWER(...)` hides it from the B+ Tree! Fix with normalized data or a functional/expression index `ON orders (customer_id, LOWER(status))`.",
  },
  {
    id: "ix-7",
    indexCols: ["email"],
    query: "WHERE email LIKE '%@gmail.com'",
    colStates: ["stopped"],
    verdict: "Full Table Scan (Leading Wildcard '%')",
    tone: "red",
    reason: "Standard B+ Trees sort left-to-right. Leading `%` defeats ordering! Use a trigram GIN index (`pg_trgm`) or store reversed domain for suffix searches.",
  },
];

export const SQL_ISOLATION_MATRIX = [
  { level: "Read Uncommitted", dirty: "Possible", nonRepeat: "Possible", phantom: "Possible", writeSkew: "Possible", note: "Rarely used; can read rolled-back garbage." },
  { level: "Read Committed", dirty: "Prevented", nonRepeat: "Possible", phantom: "Possible", writeSkew: "Possible", note: "PostgreSQL & SQL Server default — each statement sees committed snapshot." },
  { level: "Repeatable Read", dirty: "Prevented", nonRepeat: "Prevented", phantom: "Prevented (MVCC)*", writeSkew: "Possible (PG Snapshot)", note: "MySQL InnoDB default (Gap Locks block phantoms!). PG uses Snapshot Isolation." },
  { level: "Serializable", dirty: "Prevented", nonRepeat: "Prevented", phantom: "Prevented", writeSkew: "Prevented", note: "Mathematically equivalent to serial execution; app must retry 40001 errors." },
];

export const SQL_ANOMALY_SCENARIOS = [
  {
    id: "an-dirty",
    title: "Dirty Read (Read Uncommitted)",
    risk: "T2 reads an uncommitted balance and ships an order — then T1 rolls back!",
    steps: [
      { actor: "T1", action: "BEGIN; UPDATE accounts SET bal = 5000 WHERE id = 1; (NOT committed)" },
      { actor: "T2", action: "SELECT bal FROM accounts WHERE id = 1; → sees 5000 (phantom money!)" },
      { actor: "T1", action: "ROLLBACK; → real balance reverts to 0!" },
      { actor: "DB", action: "Fix: Read Committed or higher (MVCC never exposes uncommitted rows)." },
    ],
  },
  {
    id: "an-nonrep",
    title: "Non-Repeatable Read (Read Committed)",
    risk: "Same query executed twice inside ONE transaction returns two different values.",
    steps: [
      { actor: "T1", action: "BEGIN; SELECT bal FROM accounts WHERE id = 1; → reads 1000" },
      { actor: "T2", action: "BEGIN; UPDATE accounts SET bal = 200 WHERE id = 1; COMMIT;" },
      { actor: "T1", action: "SELECT bal FROM accounts WHERE id = 1; → now reads 200 inside same txn!" },
      { actor: "DB", action: "Fix: Repeatable Read (snapshot pinned at txn start) or SELECT ... FOR UPDATE." },
    ],
  },
  {
    id: "an-phantom",
    title: "Phantom Read (Range Aggregates)",
    risk: "T1 runs COUNT/SUM over a range twice; T2 inserts a brand-new matching row in between.",
    steps: [
      { actor: "T1", action: "BEGIN; SELECT COUNT(*) FROM bookings WHERE room='Atlas'; → 2" },
      { actor: "T2", action: "INSERT INTO bookings VALUES (9,'Atlas',11,12,'Team X'); COMMIT;" },
      { actor: "T1", action: "SELECT COUNT(*) FROM bookings WHERE room='Atlas'; → suddenly 3!" },
      { actor: "DB", action: "Fix: MVCC Snapshot Isolation (PG RR) / InnoDB Gap Locks / Serializable." },
    ],
  },
  {
    id: "an-skew",
    title: "Write Skew (Even Under Snapshot Isolation!)",
    risk: "Two on-call doctors both check count >= 2, then BOTH go off-call — leaving 0 doctors!",
    steps: [
      { actor: "T1", action: "BEGIN (RR); SELECT COUNT(*) FROM doctors WHERE on_call=true; → 2" },
      { actor: "T2", action: "BEGIN (RR); SELECT COUNT(*) FROM doctors WHERE on_call=true; → 2" },
      { actor: "T1", action: "UPDATE doctors SET on_call=false WHERE id='Alice'; COMMIT;" },
      { actor: "T2", action: "UPDATE doctors SET on_call=false WHERE id='Bob'; COMMIT; → ZERO on-call!" },
      { actor: "DB", action: "Fix: Serializable isolation (throws 40001 to retry) or explicit SELECT ... FOR UPDATE." },
    ],
  },
];

export const SQL_DIALECT_CHEATSHEET = [
  { feature: "Top N / Pagination", postgres: "LIMIT 10 OFFSET 20", mysql: "LIMIT 20, 10 / LIMIT 10 OFFSET 20", sqlite: "LIMIT 10 OFFSET 20", sqlserver: "OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY" },
  { feature: "String Aggregation", postgres: "STRING_AGG(col, ', ')", mysql: "GROUP_CONCAT(col SEPARATOR ', ')", sqlite: "GROUP_CONCAT(col, ', ')", sqlserver: "STRING_AGG(col, ', ')" },
  { feature: "Upsert (Atomic)", postgres: "ON CONFLICT (k) DO UPDATE", mysql: "ON DUPLICATE KEY UPDATE", sqlite: "ON CONFLICT (k) DO UPDATE", sqlserver: "MERGE INTO ..." },
  { feature: "Extract Year-Month", postgres: "TO_CHAR(dt, 'YYYY-MM')", mysql: "DATE_FORMAT(dt, '%Y-%m')", sqlite: "strftime('%Y-%m', dt)", sqlserver: "FORMAT(dt, 'yyyy-MM')" },
  { feature: "Conditional Count", postgres: "COUNT(*) FILTER (WHERE ...)", mysql: "SUM(cond) / COUNT(CASE...)", sqlite: "COUNT(*) FILTER (WHERE ...)", sqlserver: "SUM(CASE WHEN ... THEN 1 ELSE 0 END)" },
  { feature: "Auto-Increment PK", postgres: "GENERATED ALWAYS AS IDENTITY", mysql: "AUTO_INCREMENT", sqlite: "INTEGER PRIMARY KEY", sqlserver: "IDENTITY(1,1)" },
  { feature: "FULL OUTER JOIN", postgres: "Native", mysql: "Emulate (LEFT UNION RIGHT)", sqlite: "Native (3.39+)", sqlserver: "Native" },
  { feature: "JSON Lookup", postgres: "data->>'key' (JSONB + GIN!)", mysql: "JSON_UNQUOTE(data->'$.key')", sqlite: "json_extract(data, '$.key')", sqlserver: "JSON_VALUE(data, '$.key')" },
];

export const SQL_PRO_QUIZ = [
  { topic: "Execution Order", difficulty: "Beginner", question: "Which clause runs FIRST conceptually when executing a single-table SQL SELECT query?", options: ["SELECT", "FROM", "WHERE", "ORDER BY"], answerIndex: 1, explanation: "SQL executes FROM/JOIN first to assemble the input rowset, then WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY, LIMIT." },
  { topic: "Execution Order", difficulty: "Beginner", question: "Why does `SELECT salary * 12 AS annual FROM employees WHERE annual > 500000` fail in PostgreSQL?", options: ["Column aliases aren't allowed in SQL", "WHERE executes before SELECT so `annual` doesn't exist yet", "Multiplication cannot be aliased", "ORDER BY is required"], answerIndex: 1, explanation: "Aliases created in SELECT are available in ORDER BY, not in WHERE or HAVING (in standard SQL/PostgreSQL/SQLite)." },
  { topic: "NULL Logic", difficulty: "Beginner", question: "What does `SELECT 1 WHERE NULL = NULL` return?", options: ["1", "0", "NULL", "No rows (empty set)"], answerIndex: 3, explanation: "`NULL = NULL` evaluates to `UNKNOWN`, and WHERE only keeps `TRUE` rows." },
  { topic: "NULL Logic", difficulty: "Intermediate", question: "Table `T` has rows `{1, 2, NULL}`. What does `SELECT 5 WHERE 5 NOT IN (SELECT x FROM T)` return?", options: ["5", "NULL", "No rows", "Syntax error"], answerIndex: 2, explanation: "`5 != 1 AND 5 != 2 AND 5 != NULL` simplifies to `UNKNOWN`, returning 0 rows! Use `NOT EXISTS`." },
  { topic: "Aggregates", difficulty: "Beginner", question: "A table has 4 rows with salaries `[100, 200, NULL, 300]`. What does `AVG(salary)` return?", options: ["150", "200", "600", "NULL"], answerIndex: 1, explanation: "`AVG` ignores NULLs: `(100 + 200 + 300) / 3 = 200`, NOT divided by 4." },
  { topic: "Aggregates", difficulty: "Intermediate", question: "Difference between `COUNT(*)` and `COUNT(email)`?", options: ["Identical", "`COUNT(*)` counts all rows incl. NULL emails; `COUNT(email)` skips NULLs", "`COUNT(email)` is faster", "`COUNT(*)` skips duplicates"], answerIndex: 1, explanation: "`COUNT(col)` counts only non-NULL values of `col`." },
  { topic: "Joins", difficulty: "Intermediate", question: "Putting `right_table.status = 'active'` inside `WHERE` after a `LEFT JOIN` effectively turns it into what?", options: ["CROSS JOIN", "FULL OUTER JOIN", "INNER JOIN", "SELF JOIN"], answerIndex: 2, explanation: "Unmatched left rows have `right_table.status = NULL`, which fails `WHERE status = 'active'`! Move it into `ON`." },
  { topic: "Joins", difficulty: "Hard", question: "Order 1006 has 2 rows in `order_items` and 2 rows in `payments`. Joining all 3 tables naively causes:", options: ["Missing order", "4 joined rows (2×2 fan-out doubling totals)", "Syntax error", "Automatic deduplication"], answerIndex: 1, explanation: "Multi-child 1:N joins multiply cardinality. Pre-aggregate each child table in a CTE before joining!" },
  { topic: "Joins", difficulty: "Intermediate", question: "Which anti-join pattern is BOTH NULL-safe and commonly short-circuits at the first match?", options: ["NOT IN (subquery)", "NOT EXISTS (correlated subquery)", "CROSS JOIN", "UNION"], answerIndex: 1, explanation: "`NOT EXISTS` evaluates TRUE/FALSE cleanly even when NULLs exist, and stops scanning on first match." },
  { topic: "Set Ops", difficulty: "Beginner", question: "Why is `UNION ALL` faster than `UNION`?", options: ["Skips sorting/deduplication", "Uses more indexes", "Drops NULL rows", "Runs parallel only"], answerIndex: 0, explanation: "`UNION` sorts or hashes all rows to eliminate duplicates; `UNION ALL` streams both sets directly." },
  { topic: "Division", difficulty: "Beginner", question: "What does `SELECT 3 / 4` return in PostgreSQL and SQLite?", options: ["0.75", "0", "1", "ERROR"], answerIndex: 1, explanation: "Integer / integer performs truncating integer division! Cast one operand (`3.0 / 4`) first." },
  { topic: "Safe Math", difficulty: "Beginner", question: "Which expression safely avoids division-by-zero errors?", options: ["COALESCE(x, 0)", "a / NULLIF(b, 0)", "ISNULL(a / b)", "TRUNC(a / b)"], answerIndex: 1, explanation: "`NULLIF(b, 0)` turns `0` into `NULL`, so `a / NULL` returns `NULL` instead of crashing." },
  { topic: "Window Functions", difficulty: "Intermediate", question: "Salaries are `[100, 90, 90, 80]`. What sequence does `DENSE_RANK()` produce descending?", options: ["1, 2, 2, 4", "1, 2, 3, 4", "1, 2, 2, 3", "1, 1, 2, 3"], answerIndex: 2, explanation: "`DENSE_RANK` never leaves gaps after ties (`1, 2, 2, 3`); `RANK` leaves a gap (`1, 2, 2, 4`)." },
  { topic: "Window Functions", difficulty: "Hard", question: "Why does `LAST_VALUE(sal) OVER (PARTITION BY dept ORDER BY sal)` often return the *current* row's salary?", options: ["Bug in SQLite", "Default frame stops at CURRENT ROW", "ORDER BY reverses LAST_VALUE", "Needs DISTINCT"], answerIndex: 1, explanation: "With `ORDER BY`, default frame is `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`. Add `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING`!" },
  { topic: "Window Functions", difficulty: "Hard", question: "Difference between `ROWS` and `RANGE` in window frames?", options: ["None", "`ROWS` counts physical rows; `RANGE` groups rows with equal ORDER BY values together", "`RANGE` ignores PARTITION BY", "`ROWS` is only for dates"], answerIndex: 1, explanation: "Tied `ORDER BY` dates get summed all at once under `RANGE`, whereas `ROWS` steps 1 physical row at a time." },
  { topic: "Window Functions", difficulty: "Intermediate", question: "Can you place `ROW_NUMBER() OVER (...) = 1` directly inside a `WHERE` clause in standard SQL?", options: ["Yes, always", "No — wrap in a CTE/subquery (or use QUALIFY in BigQuery/Snowflake/DuckDB)", "Only with GROUP BY", "Only in SQLite"], answerIndex: 1, explanation: "Standard SQL evaluates `WHERE` before window functions." },
  { topic: "CTEs", difficulty: "Intermediate", question: "Which two parts form a `WITH RECURSIVE` CTE?", options: ["SELECT and UPDATE", "Anchor member + UNION ALL + Recursive member", "JOIN and HAVING", "TRIGGER and VIEW"], answerIndex: 1, explanation: "Anchor emits base rows; recursive member joins back until 0 new rows are generated." },
  { topic: "CTEs", difficulty: "Hard", question: "What prevents an infinite loop if graph data contains a cycle inside `WITH RECURSIVE`?", options: ["Using INNER JOIN", "Tracking visited path/depth limit", "Adding ORDER BY", "Using DISTINCT outside CTE"], answerIndex: 1, explanation: "Explicitly enforce `depth < max_depth` or `NOT id = ANY(path)` (or PG `CYCLE` clause)." },
  { topic: "DDL/DML", difficulty: "Beginner", question: "Which command deletes all rows quickly and resets identity counters without row-by-row DELETE logging?", options: ["DROP", "TRUNCATE", "ALTER", "REVOKE"], answerIndex: 1, explanation: "`TRUNCATE` deallocates table data pages; `DROP` deletes the table definition entirely." },
  { topic: "Normalization", difficulty: "Intermediate", question: "Storing `'python,sql,aws'` inside a single `skills` column violates which normal form?", options: ["1NF", "2NF", "3NF", "BCNF"], answerIndex: 0, explanation: "1NF requires atomic column values with no repeating comma-separated lists." },
  { topic: "Normalization", difficulty: "Intermediate", question: "In a composite PK `(student_id, course_id)`, storing `student_name` directly violates:", options: ["1NF", "2NF (partial dependency)", "BCNF only", "Nothing"], answerIndex: 1, explanation: "`student_name` depends only on `student_id`, not the full composite key — partial dependency violates 2NF." },
  { topic: "Normalization", difficulty: "Intermediate", question: "Storing `dept_id` AND `dept_city` directly inside `employees` (where `emp_id → dept_id → dept_city`) violates:", options: ["1NF", "2NF", "3NF (transitive dependency)", "ACID"], answerIndex: 2, explanation: "Non-key attribute `dept_city` depends on another non-key attribute `dept_id` (transitive dependency)." },
  { topic: "OLTP vs OLAP", difficulty: "Intermediate", question: "Which schema design is preferred for analytical BI warehouses (millions of scans, few updates)?", options: ["Deeply normalized 5NF", "Star Schema (Fact + Dimensions)", "Single unindexed JSON blob", "Heap-only logs"], answerIndex: 1, explanation: "Star schemas minimize join depth for fast analytical rollups across dimensions." },
  { topic: "Indexing", difficulty: "Intermediate", question: "An index exists on `(a, b, c)`. Which query predicate CANNOT use the index efficiently?", options: ["WHERE a = 1", "WHERE a = 1 AND b = 2", "WHERE b = 2 AND c = 3", "WHERE a = 1 AND b = 2 AND c > 5"], answerIndex: 2, explanation: "Leftmost Prefix Rule: skipping `a` prevents B+ Tree seeking on `(b, c)`." },
  { topic: "Indexing", difficulty: "Hard", question: "Why does `WHERE LOWER(email) = 'a@b.com'` bypass a regular B+ Tree index on `email`?", options: ["Strings can't be indexed", "Wrapping the column in a function breaks SARGability", "LOWER returns NULL", "Needs FULL OUTER JOIN"], answerIndex: 1, explanation: "B+ Tree stores raw `email` values; use lowercase storage or an expression index `ON users (LOWER(email))`." },
  { topic: "Indexing", difficulty: "Hard", question: "Which column order is best for `WHERE user_id = ? AND created_at >= ?`?", options: ["(created_at, user_id)", "(user_id, created_at)", "Separate single indexes always beat composite", "Order doesn't matter"], answerIndex: 1, explanation: "Put equality columns FIRST (`user_id`), range columns LAST (`created_at`)." },
  { topic: "Indexing", difficulty: "Intermediate", question: "What is a **Covering Index** (Index-Only Scan)?", options: ["An index larger than RAM", "An index containing every column referenced by the query so the table heap is skipped", "A full-text index", "A foreign key index"], answerIndex: 1, explanation: "All selected/filtered columns live directly in index leaf pages — zero random heap lookups!" },
  { topic: "Indexing", difficulty: "Beginner", question: "What is the main downside of adding 15 indexes to a high-write table?", options: ["SELECT gets slower", "INSERT/UPDATE/DELETE get slower & memory/storage grows", "Breaks ACID", "Causes NULLs"], answerIndex: 1, explanation: "Every write must update all affected B+ Tree indexes (write amplification)." },
  { topic: "Query Tuning", difficulty: "Hard", question: "Why does `OFFSET 1000000 LIMIT 20` degrade severely compared to keyset pagination?", options: ["LIMIT ignores indexes", "Engine must generate & discard 1,000,000 rows first", "OFFSET locks the whole DB", "SQLite forbids OFFSET"], answerIndex: 1, explanation: "Keyset pagination (`WHERE id < last_id ORDER BY id DESC LIMIT 20`) seeks straight to the next page in O(log N)." },
  { topic: "Query Tuning", difficulty: "Hard", question: "In `EXPLAIN ANALYZE`, estimated rows = `4` but actual rows = `400,000`. First thing to run?", options: ["DROP TABLE", "ANALYZE (refresh optimizer statistics)", "VACUUM FULL", "Switch to Read Uncommitted"], answerIndex: 1, explanation: "Stale histogram statistics mislead the planner into choosing bad nested-loop plans." },
  { topic: "Transactions", difficulty: "Intermediate", question: "What does the **D** (Durability) in ACID rely on internally?", options: ["Read replicas", "Write-Ahead Log (WAL) flushed to durable storage before COMMIT returns", "Foreign keys", "Query cache"], answerIndex: 1, explanation: "WAL guarantees committed changes survive power loss/crash." },
  { topic: "MVCC", difficulty: "Hard", question: "Under MVCC (PostgreSQL / InnoDB), do plain SELECT readers block UPDATE writers?", options: ["Yes, always", "No — readers see a consistent snapshot version while writers append new row versions", "Only on Primary Keys", "Only under Serializable"], answerIndex: 1, explanation: "MVCC eliminates read-write contention by versioning tuples." },
  { topic: "Isolation", difficulty: "Intermediate", question: "What is PostgreSQL's default transaction isolation level?", options: ["Read Uncommitted", "Read Committed", "Repeatable Read", "Serializable"], answerIndex: 1, explanation: "PostgreSQL defaults to **Read Committed**; MySQL InnoDB defaults to **Repeatable Read**." },
  { topic: "Isolation", difficulty: "Hard", question: "Which anomaly can STILL occur under PostgreSQL `Repeatable Read` (Snapshot Isolation)?", options: ["Dirty Read", "Non-Repeatable Read", "Write Skew", "Broken Primary Key"], answerIndex: 2, explanation: "Two concurrent transactions reading overlapping sets and modifying disjoint rows can violate cross-row invariants (Write Skew)!" },
  { topic: "Deadlocks", difficulty: "Hard", question: "Best architectural habit to eliminate account-transfer deadlocks?", options: ["Run without transactions", "Lock/update account IDs in consistent sorted ascending order across every txn", "Disable WAL", "Use SELECT *"], answerIndex: 1, explanation: "Global lock ordering prevents circular wait (`T1 holds A waits B` & `T2 holds B waits A`)." },
  { topic: "Scaling", difficulty: "Intermediate", question: "What is the **Expand & Contract** pattern used for?", options: ["Shrinking disk images", "Zero-downtime schema migrations without breaking running app instances", "Compressing B+ Trees", "Deleting backups"], answerIndex: 1, explanation: "Add new nullable column → dual-write → backfill → switch reads → drop old column safely across rolling deploys." },
];
