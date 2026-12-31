# 01 — Source Code Manifest & Packaging Instructions

> **Hackathon Deliverable:** Source Code (Clean Submission)  
> **Rule:** Code and configuration ONLY. No documentation folders, no large binary virtual environments, no node modules, and no build caches.

---

## 📂 Folders & Files to INCLUDE in Source Code Zip

When creating the `Source_Code.zip` archive for your submission, package **ONLY** the following components:

```
GoodMan_Source_Code/
├── backend/
│   ├── app/
│   │   ├── agent/                 # Ask GoodMan agentic chain, router, planner & narrator
│   │   │   ├── __init__.py
│   │   │   ├── chain.py
│   │   │   ├── guard.py           # sqlglot AST security validator
│   │   │   ├── planner.py
│   │   │   └── templates.py       # Fallback query catalog
│   │   ├── detection/             # 3-Layer anomaly detection engine
│   │   │   ├── __init__.py
│   │   │   ├── community.py       # NetworkX Louvain graph collusion detection
│   │   │   ├── forest.py          # Scikit-Learn Isolation Forest model
│   │   │   ├── rules.py           # Deterministic business rules
│   │   │   └── scorer.py          # Ensemble anomaly scorer
│   │   ├── routers/               # FastAPI REST route controllers
│   │   │   ├── __init__.py
│   │   │   ├── ask.py
│   │   │   ├── brief.py
│   │   │   ├── claims.py
│   │   │   ├── decisions.py
│   │   │   ├── health.py
│   │   │   └── trends.py
│   │   ├── config.py              # Environment configuration & constants
│   │   ├── database.py            # SQLite & DuckDB database manager
│   │   └── main.py                # FastAPI app initialization & Mangum ASGI handler
│   ├── data/                      # Pre-seeded analytical database files
│   │   ├── analytics.duckdb       # Vectorized DuckDB OLAP store (8k claims)
│   │   └── claimlens.db           # SQLite operational database
│   ├── tests/                     # Automated test suites
│   │   ├── __init__.py
│   │   └── test_guard.py          # 34-case hostile SQL injection & AST security test suite
│   ├── requirements.txt           # Python dependency specifications
│   └── template.yaml              # AWS SAM Infrastructure-as-Code template
│
├── frontend/
│   ├── public/                    # Static assets & icons
│   │   ├── favicon.png            # GoodMan favicon
│   │   └── goodman_logo.png       # GoodMan brand logo
│   ├── src/                       # React 19 application source code
│   │   ├── components/            # Reusable UI components
│   │   │   ├── AnomalyScoreBadge.jsx
│   │   │   ├── KPICard.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── Sidebar.jsx
│   │   ├── pages/                 # Full view pages
│   │   │   ├── AnomalyQueue.jsx   # 3-Layer review queue
│   │   │   ├── AskClaimLens.jsx   # Ask GoodMan agentic chat page
│   │   │   ├── DecisionLog.jsx    # Immutable human decision audit ledger
│   │   │   ├── LandingPage.jsx    # Public home & marketing page
│   │   │   ├── MorningBrief.jsx   # Synthesized executive pulse
│   │   │   └── Overview.jsx       # Executive KPIs & IRDAI trends
│   │   ├── services/              # API client connectors
│   │   │   └── api.js
│   │   ├── App.jsx                # Main router & layout shell
│   │   ├── index.css              # Tailwind CSS stylesheet
│   │   └── main.jsx               # React DOM entrypoint
│   ├── index.html                 # HTML template
│   ├── package.json               # NPM dependency definitions & build scripts
│   ├── package-lock.json          # Locked dependency tree
│   └── vite.config.js             # Vite bundler configuration
│
└── .github/                       # CI/CD automation workflow
    └── workflows/
        └── deploy.yml             # GitHub Actions test & deploy pipeline
```

---

## 🚫 Folders & Files to EXCLUDE (Do NOT include in Source Code)

Make sure the following generated, cache, and documentation files are **NOT** packaged inside your source code archive:

| Excluded Directory / File | Why Exclude |
| :--- | :--- |
| `frontend/node_modules/` | Massive package dependencies (can be installed with `npm install`). |
| `frontend/dist/` | Generated production build artifacts (built dynamically via `npm run build`). |
| `backend/venv/` / `.venv/` | Python local virtual environment binaries (platform-specific). |
| `backend/.aws-sam/` | AWS SAM local compilation cache. |
| `backend/.pytest_cache/` | Pytest temporary run cache. |
| `backend/__pycache__/` | Compiled Python bytecode (`.pyc`). |
| `docs/` | Documentation files (submitted separately in the docs folder). |
| `submission_deliverables/` | Internal packaging and script notes. |
| `.git/` / `.gitignore` | Local git repository internals (unless uploading whole git repo). |
| `.gemini/` | IDE / agent workspace configuration files. |

---

## ⚡ Quick PowerShell Command to Generate Clean Zip

You can generate the clean, submission-ready `GoodMan_Source_Code.zip` directly with this PowerShell command:

```powershell
# Run from repository root (c:\Projects\ClaimLens)
$exclude = @("node_modules", "dist", "venv", ".venv", ".aws-sam", ".pytest_cache", "__pycache__", "docs", "submission_deliverables", ".git", ".gemini")

Get-ChildItem -Path . -Exclude $exclude | Compress-Archive -DestinationPath "GoodMan_Source_Code.zip" -Force
```
