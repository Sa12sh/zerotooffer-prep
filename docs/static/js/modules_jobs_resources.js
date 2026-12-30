import { FREE_RESOURCES_DIRECTORY, GITHUB_AUTO_APPLY_REPOS } from "../data/github_resources.js?v=1798644400";
import { APP_STATE, escapeHtml, saveProgress, showToast } from "./app.js?v=1798644400";

export function renderJobsHubModule(root) {
  let subtab = "autoapply";

  function draw() {
    root.innerHTML = `
      <div class="subtabs">
        <button class="subtab ${subtab === "autoapply" ? "active" : ""}" data-st="autoapply">GitHub Auto-Apply Repos (${GITHUB_AUTO_APPLY_REPOS.length})</button>
        <button class="subtab ${subtab === "config" ? "active" : ""}" data-st="config">YAML Config &amp; Safety Generator</button>
        <button class="subtab ${subtab === "resources" ? "active" : ""}" data-st="resources">100% Free Resources Directory</button>
        <button class="subtab ${subtab === "tracker" ? "active" : ""}" data-st="tracker">Job &amp; Round-1 Audit Tracker</button>
      </div>
      <div id="jobs-body"></div>
    `;

    root.querySelectorAll(".subtab").forEach((b) => {
      b.addEventListener("click", () => {
        subtab = b.dataset.st;
        draw();
      });
    });

    const body = root.querySelector("#jobs-body");

    if (subtab === "autoapply") {
      body.innerHTML = `
        <div class="callout warn" style="margin-bottom:16px;">
          <strong>⚠️ Read Before Running Any Auto-Apply Bot:</strong>
          <ul style="margin:6px 0 0; padding-left:18px; font-size:0.88rem;">
            <li><strong>Never spam 200+ applications/hour:</strong> LinkedIn, Indeed, and Naukri aggressively rate-limit bot bursts and can temporarily restrict your account. Cap runs at <strong>15–25 targeted fresher jobs/day</strong>.</li>
            <li><strong>Fix your ATS resume FIRST:</strong> Auto-applying with a generic resume just automates 500 rejections. Audit your bullets in the <em>HR, CS &amp; ATS Resume</em> tab first!</li>
            <li><strong>Protect credentials:</strong> Keep passwords/API keys inside local <code>.env</code> files and NEVER push them to GitHub. Always test in dry-run / visible browser mode first.</li>
          </ul>
        </div>

        <div class="grid-2">
          ${GITHUB_AUTO_APPLY_REPOS.map(
            (repo, i) => `
            <div class="card stack-sm">
              <div class="row-wrap" style="justify-content:space-between;">
                <span class="badge green">${escapeHtml(repo.stars)}</span>
                <span class="badge">${escapeHtml(repo.platforms)}</span>
              </div>
              <h3 style="margin:4px 0;">
                <a href="${escapeHtml(repo.url)}" target="_blank" rel="noopener" style="color:var(--accent-hover); text-decoration:none;">
                  ${escapeHtml(repo.name)} ↗
                </a>
              </h3>
              <div class="muted" style="font-size:0.82rem;"><strong>Stack:</strong> ${escapeHtml(repo.stack)}</div>
              <div style="font-size:0.89rem;">${escapeHtml(repo.bestFor)}</div>
              <div class="callout warn" style="font-size:0.83rem; margin:4px 0;"><strong>Watch out:</strong> ${escapeHtml(repo.caution)}</div>
              <pre class="code-block" style="font-size:0.78rem;">${escapeHtml(repo.quickStart)}</pre>
              <button class="btn-secondary btn-sm copy-cmd-btn" data-idx="${i}">📋 Copy Setup Commands</button>
            </div>
          `
          ).join("")}
        </div>
      `;

      body.querySelectorAll(".copy-cmd-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const cmd = GITHUB_AUTO_APPLY_REPOS[Number(btn.dataset.idx)].quickStart;
          try {
            await navigator.clipboard.writeText(cmd);
            showToast("Copied setup commands to clipboard!");
          } catch {
            showToast("Copy manually from the code block above.");
          }
        });
      });
    } else if (subtab === "config") {
      body.innerHTML = `
        <div class="grid-2">
          <div class="card stack-sm">
            <h3>Fresher Auto-Apply Profile &amp; YAML Generator</h3>
            <p class="muted" style="font-size:0.86rem;">Generate a clean starter profile config you can adapt for tools like AIHawk or EasyApply bots—configured safely for <strong>0 years experience</strong>.</p>
            <label style="font-size:0.84rem;">Target Job Titles (comma-separated)
              <input type="text" id="cfg-roles" value="Software Engineer Fresher, Junior Python Developer, Graduate Engineer Trainee, Associate Analyst" />
            </label>
            <label style="font-size:0.84rem;">Preferred Locations
              <input type="text" id="cfg-locs" value="Bengaluru, Hyderabad, Pune, Chennai, Remote" />
            </label>
            <label style="font-size:0.84rem;">Top Skills (comma-separated)
              <input type="text" id="cfg-skills" value="Python, SQL, JavaScript, Data Structures, Git, REST APIs" />
            </label>
            <div class="grid-2">
              <label style="font-size:0.84rem;">Years of Experience
                <input type="number" id="cfg-exp" value="0" min="0" max="3" />
              </label>
              <label style="font-size:0.84rem;">Safe Daily Max Limit
                <input type="number" id="cfg-cap" value="20" min="5" max="40" />
              </label>
            </div>
            <label style="font-size:0.84rem;">Skip Jobs Requiring (Blacklist keywords)
              <input type="text" id="cfg-black" value="Senior, Staff, Principal, Lead, 3+ years, 5+ years, Architect" />
            </label>
            <button class="btn-primary" id="gen-yaml-btn">Generate Safe Config YAML</button>
          </div>

          <div class="card stack-sm">
            <div class="row-wrap" style="justify-content:space-between;">
              <h3 style="margin:0;">Generated <code>fresher_job_config.yaml</code></h3>
              <button class="btn-secondary btn-sm" id="copy-yaml-btn">📋 Copy YAML</button>
            </div>
            <pre class="code-block" id="yaml-preview" style="min-height:330px;"></pre>
            <div class="callout good" style="font-size:0.84rem;">
              <strong>Pro Fresher Tip (India):</strong> On Naukri.com, updating your profile headline or uploading your refreshed PDF resume around <strong>8:45–9:30 AM IST</strong> pushes you to the top of recruiter search results automatically—completely safe and 100% free!
            </div>
          </div>
        </div>
      `;

      function buildYaml() {
        const roles = body.querySelector("#cfg-roles").value.split(",").map((s) => s.trim()).filter(Boolean);
        const locs = body.querySelector("#cfg-locs").value.split(",").map((s) => s.trim()).filter(Boolean);
        const skills = body.querySelector("#cfg-skills").value.split(",").map((s) => s.trim()).filter(Boolean);
        const exp = body.querySelector("#cfg-exp").value || "0";
        const cap = body.querySelector("#cfg-cap").value || "20";
        const black = body.querySelector("#cfg-black").value.split(",").map((s) => s.trim()).filter(Boolean);

        const yaml = [
          "# Safe Fresher Auto-Apply Profile Configuration",
          "candidate:",
          `  experience_years: ${exp}`,
          "  notice_period: Immediate",
          "  willing_to_relocate: true",
          "",
          "safety_limits:",
          "  dry_run: true  # Set false ONLY after testing 2-3 jobs visibly",
          `  max_applications_per_day: ${cap}`,
          "  min_delay_seconds: 12",
          "  max_delay_seconds: 28",
          "",
          "search_filters:",
          "  experience_level: [Internship, Entry level]",
          "  roles:",
          ...roles.map((r) => `    - "${r}"`),
          "  locations:",
          ...locs.map((l) => `    - "${l}"`),
          "  blacklist_title_keywords:",
          ...black.map((b) => `    - "${b}"`),
          "",
          "skills:",
          ...skills.map((sk) => `  - "${sk}"`),
        ].join("\n");
        body.querySelector("#yaml-preview").textContent = yaml;
      }

      buildYaml();
      body.querySelector("#gen-yaml-btn").addEventListener("click", () => {
        buildYaml();
        showToast("Config updated!");
      });
      body.querySelector("#copy-yaml-btn").addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(body.querySelector("#yaml-preview").textContent);
          showToast("YAML copied!");
        } catch {
          showToast("Select and copy the YAML text above.");
        }
      });
    } else if (subtab === "resources") {
      body.innerHTML = `
        <div class="card" style="margin-bottom:16px;">
          <input type="text" id="res-search" placeholder="Filter free websites & GitHub repos (e.g. aptitude, DSA, SQL, resume, verbal)..." />
        </div>
        <div id="res-list" class="stack-md"></div>
      `;

      function paintResources(filterText = "") {
        const q = filterText.trim().toLowerCase();
        const container = body.querySelector("#res-list");
        container.innerHTML = FREE_RESOURCES_DIRECTORY.map((cat) => {
          const filtered = cat.items.filter(
            (item) =>
              !q ||
              item.name.toLowerCase().includes(q) ||
              item.why.toLowerCase().includes(q) ||
              cat.category.toLowerCase().includes(q)
          );
          if (!filtered.length) return "";
          return `
            <div class="card">
              <h3>${escapeHtml(cat.category)}</h3>
              <div class="grid-2">
                ${filtered
                  .map(
                    (it) => `
                  <div style="border:1px solid var(--border); border-radius:10px; padding:12px; background:var(--bg);">
                    <div class="row-wrap" style="justify-content:space-between;">
                      <strong><a href="${escapeHtml(it.url)}" target="_blank" rel="noopener" style="color:var(--accent-hover); text-decoration:none;">${escapeHtml(it.name)} ↗</a></strong>
                      <span class="badge">${escapeHtml(it.type)}</span>
                    </div>
                    <div class="muted" style="font-size:0.86rem; margin-top:6px;">${escapeHtml(it.why)}</div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          `;
        }).join("") || `<div class="card">No matching resources found.</div>`;
      }

      paintResources("");
      body.querySelector("#res-search").addEventListener("input", (e) => paintResources(e.target.value));
    } else {
      const apps = APP_STATE.progress.applications || [];
      body.innerHTML = `
        <div class="grid-2" style="margin-bottom:18px;">
          <div class="card stack-sm">
            <h3>Log a New Application / Round Outcome</h3>
            <input type="text" id="tr-company" placeholder="Company Name (e.g. TCS, Accenture, Startup X)" />
            <input type="text" id="tr-role" placeholder="Role (e.g. Graduate Engineer Trainee)" />
            <div class="grid-2">
              <select id="tr-portal">
                <option value="Campus">Campus Drive</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="Naukri">Naukri.com</option>
                <option value="Career Page">Company Career Page</option>
                <option value="Auto-Apply Bot">GitHub Auto-Apply Bot</option>
              </select>
              <select id="tr-status">
                <option value="Applied">Applied</option>
                <option value="Round 1 (OA/Aptitude)">Round 1 (OA/Aptitude)</option>
                <option value="GD / Presentation">GD / Presentation</option>
                <option value="Technical Interview">Technical Interview</option>
                <option value="HR Round">HR Round</option>
                <option value="Offer!">Offer!</option>
                <option value="Rejected — Audit">Rejected — Audit Gap</option>
              </select>
            </div>
            <input type="text" id="tr-notes" placeholder="Gap / Lesson Learned (e.g. slow on Time & Work, froze on GD entry)" />
            <button class="btn-primary" id="add-app-btn">+ Save to Tracker</button>
          </div>

          <div class="card">
            <h3>Why Tracking Round-1 Gaps Wins Your First Offer</h3>
            <p class="muted" style="font-size:0.9rem;">After every assessment or interview, log the <strong>exact sub-topic</strong> that tripped you up. Notice a pattern after 5 applications (e.g. always missing Verbal or HashMap coding), fix that single block here in the Studio, and your pass rate shoots up!</p>
            <div class="callout good">
              <strong>Total Logged:</strong> ${apps.length} applications •
              <strong>Active / Shortlisted:</strong> ${apps.filter((a) => !a.status.startsWith("Rejected") && a.status !== "Applied").length}
            </div>
          </div>
        </div>

        <div class="card">
          <h3>Your Application Log</h3>
          ${
            apps.length
              ? `
            <table class="data-table">
              <thead><tr><th>Company</th><th>Role</th><th>Source</th><th>Stage / Status</th><th>Lesson / Audit Note</th><th></th></tr></thead>
              <tbody>
                ${apps
                  .map(
                    (a, idx) => `
                  <tr>
                    <td><strong>${escapeHtml(a.company)}</strong><div class="muted" style="font-size:0.76rem;">${escapeHtml(a.date)}</div></td>
                    <td>${escapeHtml(a.role)}</td>
                    <td>${escapeHtml(a.portal)}</td>
                    <td><span class="badge ${a.status.includes("Offer") ? "green" : a.status.includes("Rejected") ? "red" : "amber"}">${escapeHtml(a.status)}</span></td>
                    <td>${escapeHtml(a.notes || "-")}</td>
                    <td><button class="btn-danger btn-sm del-app-btn" data-idx="${idx}">✕</button></td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          `
              : `<p class="muted">No applications logged yet. Add your first target company above!</p>`
          }
        </div>
      `;

      body.querySelector("#add-app-btn").addEventListener("click", () => {
        const company = body.querySelector("#tr-company").value.trim();
        const role = body.querySelector("#tr-role").value.trim() || "Fresher Role";
        const portal = body.querySelector("#tr-portal").value;
        const status = body.querySelector("#tr-status").value;
        const notes = body.querySelector("#tr-notes").value.trim();
        if (!company) {
          showToast("Enter a company name first.");
          return;
        }
        const entry = {
          company,
          role,
          portal,
          status,
          notes,
          date: new Date().toISOString().slice(0, 10),
        };
        APP_STATE.progress.applications = [entry, ...(APP_STATE.progress.applications || [])];
        saveProgress();
        showToast(`Logged ${company}!`);
        draw();
      });

      body.querySelectorAll(".del-app-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = Number(btn.dataset.idx);
          APP_STATE.progress.applications.splice(i, 1);
          saveProgress();
          draw();
        });
      });
    }
  }

  draw();
}
