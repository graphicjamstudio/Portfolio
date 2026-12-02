# Silas Joe Peter — Portfolio OS

A retro desktop-style portfolio. Everything you'll normally edit is in **`content.js`**
(projects, text, resume, tools, profile links). Images live in **`assets/`**.

---

## Put it online (free) — about 15 minutes

You'll end up with an address like **`https://silasjoepeter.pages.dev`**. No domain purchase needed.

### 1. Put the files on GitHub
1. Sign in at github.com (or create a free account).
2. Click **+** (top right) → **New repository**. Name it `portfolio`. Public or Private both work. Click **Create repository**.
3. On the next page click **uploading an existing file**.
4. Unzip this package, open the folder, select **everything inside it** (`index.html`, `content.js`, `README.md`, `assets`, `functions`) and drag it all into the browser.
   Drag the *contents*, not the outer folder itself.
5. Click **Commit changes**.

### 2. Connect GitHub to Cloudflare
1. Sign in at dash.cloudflare.com (free account).
2. Go to **Workers & Pages** → **Create** → choose the **Pages** option → **Import an existing Git repository** (Connect to Git).
3. Allow Cloudflare to access your GitHub and pick the `portfolio` repository.
4. **Project name**: `silasjoepeter` (this becomes `silasjoepeter.pages.dev`; if it's taken, try `joepeter-portfolio` etc.).
5. **Framework preset**: None. **Build command**: leave empty. **Build output directory**: `/`
6. Click **Save and Deploy**. In a minute your site is live at `https://<project-name>.pages.dev`.

### 3. Switch on the resume-download form (stores the optional email/phone)
1. In Cloudflare: **Storage & Databases → KV → Create** a namespace called `portfolio-leads`.
2. Open your Pages project → **Settings → Bindings → Add → KV namespace**.
   Variable name: `LEADS` → choose `portfolio-leads` → Save.
3. **Settings → Variables and Secrets → Add**: name `ADMIN_KEY`, type **Secret**, value = a long password only you know.
4. **Deployments** → on the latest deployment click **⋯ → Retry deployment** so the settings take effect.

**See who downloaded your resume** (only people who left details are listed):
`https://<project-name>.pages.dev/api/leads?key=YOUR_ADMIN_KEY`

Without step 3 the site still works and the resume still downloads. Details just aren't saved.

---

## Updating the site later
Any change you commit to GitHub goes live automatically in about a minute.

- **Edit text/projects**: on GitHub open `content.js` → pencil icon → edit → **Commit changes**.
- **Add images**: open the folder in `assets/` → **Add file → Upload files**.
- **New project**: export case-study pages as JPG (~1600px wide), upload to `assets/<project>/`,
  then copy an existing project block in `content.js` and change the names/paths.
- **New resume**: replace `assets/resume/Silas_Joe_Peter_Resume.pdf` and `assets/resume/page-1.jpg`
  (keep the same file names, or update the paths in `content.js`).

Limits on Cloudflare's free plan: 25 MB per file, 20,000 files. Use JPG/WebP for big images.

## Later: your own domain
Buy a domain (e.g. from Cloudflare Registrar), then in your Pages project → **Custom domains → Set up a domain**.

---

## Codewords (for Claude)

If Joe says one of these, do exactly what it describes, then push.

- **"Paper Plane"** → remove the mobile phone layout only. Run `git revert 6aaeb39`
  ("Mobile layout for phone browsers", 2 Dec 2026). Everything else (widgets, About page,
  projects, desktop OS) stays. Phones then get the desktop OS again.
