# Poker Study Tracker (MERN web app)

A single-URL, cloud-synced study tracker for the 6-max NLHE study plan in `../poker/`. Sign in with email and password on any device; sessions, bankroll, leaks, drills, curriculum progress and weekly reviews are stored in your own account in MongoDB.

- **Stack:** MongoDB + Express (API) + React (Vite) + Node — one service, one `package.json`.
- **Free hosting:** Render free web service + MongoDB Atlas M0 (free tier). One URL.
- **No offline files:** the old single-file `study_tracker.html` and CSV templates are gone. Everything lives in the app's tabs.
- **Honest scope:** a study and session log for your own play. No bots, no real-time assistance, no poker-site connection, no guaranteed win rate. Rake and variance can still lose money.

## What is in the app

| Tab | What it does |
|---|---|
| Dashboard | Bankroll, total hands, win rate, hours, current stake and move-up/move-down status, weekly process goals, bankroll curve, recent sessions |
| Sessions | Log sessions (date, stake, tables, hands, minutes, result, energy/tilt/focus, hands reviewed, leak focus, notes); computes bb/100 and $/hr; filter by stake; edit/delete |
| Bankroll | Starting bankroll, deposits, withdrawals, adjustments; buy-ins at the current stake; move-up/move-down rules |
| Leaks | Leak journal with evidence, cost, drill, status, review date; one weekly focus |
| Drills | Drill log (type, minutes, score, notes) and the drill catalogue |
| Curriculum | All 10 stages / 72 lessons with done checkboxes and auto-saving notes, 45 stage gate checks, and the 12-week roadmap |
| Library | Built-in copies of the full `curriculum.md`, `appendices.md` and `resources.md` |
| Weekly Review | Guided review with week totals, process score, biggest win/leak and next week's focus |
| Resources | Grouped resource directory, books and glossary |
| Settings / Data | Profile settings, change password, JSON export/import, CSV exports (sessions, leaks, drills, weekly reviews), reset all data |

Field data is scoped to the signed-in user on every API route. The browser stores no tracker data in `localStorage` or `sessionStorage`; the session cookie is `httpOnly`.

## Local development

Requires **Node 20+**.

```bash
cd poker-web
npm install

# Option A — zero setup: in-memory MongoDB (data disappears when stopped)
npm run dev:memory
# then in another terminal:
npm run dev:web          # http://localhost:5173 (Vite proxies /api to :4000)

# or after `npm run build`, the API serves the built app at http://localhost:4000

# Option B — your own MongoDB (local or Atlas)
cp .env.example .env     # fill in MONGODB_URI, JWT_SECRET, SIGNUP_CODE
npm run dev              # API :4000 + Vite :5173
```

`dev:memory` uses signup code **`dev-signup-code`** unless you set `SIGNUP_CODE` in the environment. Tests:

```bash
npm test        # 43 tests: API (supertest + in-memory MongoDB) and calculation checks
npm run build   # production client build -> server/public
```

Generated content (`server/src/seed.json` and `client/src/content/*.md`) comes from the parent folder's build:

```bash
cd ..
.venv/bin/python poker/build.py
cd poker-web && npm run build
```

Do not hand-edit the generated files. `poker/build.py` writes `poker/curriculum.md`, `resources.md`, `appendices.md`, `poker/curriculum.json`, `poker-web/server/src/seed.json`, and copies the three Markdown guides into `client/src/content/` for the Library tab.

## Environment variables

| Variable | Required | Notes |
|---|---|---|
| `MONGODB_URI` | yes | Atlas connection string with a database name, e.g. `mongodb+srv://USER:PASS@cluster0.xxxxx.mongodb.net/poker_tracker?retryWrites=true&w=majority` |
| `JWT_SECRET` | yes | At least 16 chars; prefer 32+ random bytes (`openssl rand -hex 32`). Changing it signs everyone out. |
| `SIGNUP_CODE` | for signup | Shared secret needed to create a new account. Leave empty (or set `ALLOW_SIGNUP=false`) to close registration after you have created your account. |
| `ALLOW_SIGNUP` | no | `false` closes registration even if `SIGNUP_CODE` is set. Default: allowed when `SIGNUP_CODE` is non-empty. |
| `NODE_ENV` | on Render | `production` enables `Secure` cookies and trust of Render's proxy. |
| `PORT` | no | Defaults to `4000`; Render sets this automatically. |

## Deploy free: MongoDB Atlas M0 + Render

You need a GitHub account, a Render account and a MongoDB Atlas account. Nothing here costs money on the free tiers.

### 1. MongoDB Atlas (free M0)

1. Create a free **M0** cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. **Database Access** → add a database user (username + strong password).
3. **Network Access** → add an IP access rule. Render's free service does not publish static outbound IPs, so use `0.0.0.0/0` (allow from anywhere) and rely on the database password; or restrict later if you add a static outbound IP on a paid plan.
4. **Database** → Connect → Drivers → copy the Node.js connection string and replace `<password>` and add a database name before the query string, e.g. `...mongodb.net/poker_tracker?retryWrites=true&w=majority`.

### 2. Push `poker-web/` to GitHub

The repository root of this workspace is not a git repository and `poker-web/` is meant to be its own repo. From `poker-web/`:

```bash
git init -b main
git add .
git commit -m "Poker study tracker web app"
# create an empty repo on GitHub (no README, no .gitignore), then:
git remote add origin git@github.com:YOUR_NAME/poker-study-tracker.git
git push -u origin main
```

`.gitignore` already excludes `node_modules/`, `.env`, `server/public/`, `dist/` and logs.

### 3. Render (free web service)

**Blueprint (uses `render.yaml`):** Render Dashboard → **New** → **Blueprint** → pick the repo → it reads `render.yaml` and prompts for `MONGODB_URI` and `SIGNUP_CODE`. `JWT_SECRET` is generated automatically.

**Or manually:** Render Dashboard → **New** → **Web Service** → pick the repo, then:

| Setting | Value |
|---|---|
| Runtime | Node |
| Instance type | Free |
| Build command | `npm install --include=dev && npm run build` |
| Start command | `npm start` |
| Health check path | `/api/health` |

Environment variables: `NODE_ENV=production`, `MONGODB_URI=<Atlas string>`, `JWT_SECRET=<openssl rand -hex 32>`, `SIGNUP_CODE=<your invitation code>` (and optionally `ALLOW_SIGNUP=true`).

The `--include=dev` matters: Render sets `NODE_ENV=production`, which otherwise makes npm skip Vite (a dev dependency) and the client build fails.

First deploy takes a couple of minutes. When it is live, open the `https://<service>.onrender.com` URL, register with your `SIGNUP_CODE`, and log your first session.

### After you have your account

- **Export a JSON backup** from Settings / Data after logging anything you would hate to lose.
- To **close registration**, set `SIGNUP_CODE` to an empty value (or `ALLOW_SIGNUP=false`) and let Render redeploy. Re-enable it temporarily if you need another account.
- **Free-tier caveats:** Render's free web service spins down after ~15 minutes without traffic, so the next visit may take 30–60 seconds to wake up; Atlas M0 has storage/connection limits that are far above what a personal tracker uses. Data persists across Render restarts because it lives in Atlas.
- Forgot password? There is no email reset flow by design (no mail service). Change it in Settings while signed in; if locked out, you would need to reset the account's password hash in Atlas or create a new account and import your last JSON backup.

## Backups and old offline data

- **JSON export** (`Settings / Data`): full snapshot of settings, ledger, sessions, leaks, drills, lessons, gates and weekly reviews.
- **Import**: accepts the web app's JSON export and the old single-file tracker's backup format; it **replaces** everything in the account (it is a restore, not a merge). Leaks are remapped so sessions keep their focus link.
- **CSV exports**: read-only snapshots of sessions, leaks, drills and weekly reviews for spreadsheets.
- **Reset all data**: erases all tracker collections for the account and restores default settings. It does not delete the account.

## API overview

All routes are under `/api`. Auth is a 30-day JWT in an `httpOnly`, `SameSite=Lax` cookie (`Secure` in production). Login/registration are rate-limited; registration requires the signup code.

| Method & path | Purpose |
|---|---|
| `GET /api/health` | Liveness + whether signup is open (public) |
| `POST /api/auth/register`, `/login`, `/logout` | Create account (signup code), sign in, clear cookie |
| `GET /api/auth/me`, `POST /api/auth/password` | Current user, change password (requires current password; re-issues cookie) |
| `GET /api/bootstrap` | Everything the client needs in one request |
| `GET/POST /api/sessions`, `PUT/DELETE /api/sessions/:id` | Session log |
| `GET/POST /api/leaks`, `PUT/DELETE /api/leaks/:id` | Leak journal |
| `GET/POST /api/drills`, `PUT/DELETE /api/drills/:id` | Drill log |
| `PUT /api/lessons/:id`, `PUT /api/gates/:stage` | Lesson and gate progress/notes (partial updates keep the other half) |
| `GET/PUT /api/reviews/:weekOf` | Weekly review for a Monday date |
| `GET/POST/PUT/DELETE /api/ledger...` | Bankroll ledger |
| `PATCH /api/profile`, `PATCH /api/settings` | Current stake, starting bankroll, weekly goals |
| `GET /api/export`, `POST /api/import`, `DELETE /api/reset` | Backup, restore, erase |

Server source is in `server/src/` (config, schemas, models, presenters, middleware, routes); the React client is in `client/src/` (pages, context, hooks, calculations, export helpers, Library content).
