# Go Live Forever for $0 (Zero Local Server Needed!)

`ZeroToOffer` now works in **two completely free ways** with zero server-starting hassle:

---

## Option A — GitHub Pages + GitHub Actions Daily Cron (Recommended: $0, Never Sleeps, No Credit Card)

How it works without a running backend server:
- **Python & ML (NumPy / Pandas / Sklearn):** runs directly inside your browser via **Pyodide (WebAssembly)**.
- **SQLite Sandbox:** runs directly inside your browser via **sql.js (WebAssembly)** with the seeded `employees` & `projects` tables.
- **JavaScript Judge:** runs directly inside an isolated **Web Worker**.
- **Your Progress & Scores:** auto-saves to browser `localStorage` (with 1-click **Export / Import JSON** in `Auto-Sync & Bookkeeping`).
- **Daily Internet Updates at 9:00 AM IST:** `.github/workflows/daily-sync-and-pages.yml` wakes up free on GitHub Actions every morning, searches Hacker News / web feeds + Gemini, updates `static/data/synced_daily.json`, rebuilds `docs/`, and republishes your live site automatically!
- **Gemini AI Generation:** paste your Gemini API key once in **Mock & PYQ Papers → Gemini Session Key** (stored only in your browser `sessionStorage`) or set `GEMINI_API_KEY` in GitHub Secrets for the daily cron.

### Publish in 2 Minutes:
1. Open terminal inside `placement_prep_studio`:
   ```powershell
   gh auth login
   gh repo create zerotooffer-prep --public --source=. --remote=origin --push
   ```
   *(Or create a free GitHub repo on github.com and run `git remote add origin <URL>` then `git push -u origin main`.)*
2. Enable Pages in GitHub repo **Settings → Pages → Source**: choose **GitHub Actions** (or **Deploy from a branch → `main` → `/docs`**).
3. *(Optional for daily AI generation)* In GitHub **Settings → Secrets and variables → Actions → New repository secret**, add `GEMINI_API_KEY`.
4. Your permanent live URL will be: `https://<your-github-username>.github.io/zerotooffer-prep/`

*(Alternative $0 static hosts with the same `docs/` folder: **Cloudflare Pages** — point build output directory to `docs`, or **Netlify Drop** — drag & drop `docs/`.)*

---

## Option B — Full Cloud Server (Hugging Face Spaces Docker or Render: $0, Includes Cloud C++ `g++`)

If you also want cloud-side **C++ (`g++`) compilation** and server-side Python/Node execution from phones or multiple devices:

### Hugging Face Spaces ($0, No Credit Card):
1. Create a new Space on `huggingface.co/new-space` → choose **Docker (Blank)**.
2. Push this folder (or copy `README_HF.md` to `README.md` at the Space root so HF detects `sdk: docker` and `app_port: 7860`).
3. Add optional `GEMINI_API_KEY` under **Space Settings → Variables and secrets**.

### Render ($0 Free Tier, sleeps after 15m idle):
1. Connect your GitHub repo on `dashboard.render.com` → **New Blueprint** (`render.yaml` is pre-configured).
2. Add optional `GEMINI_API_KEY` environment variable and deploy.
