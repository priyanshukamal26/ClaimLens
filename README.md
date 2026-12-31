<div align="center">

# ClaimLens — Insurance Insight Nexus

**Cloud-Native Insurance Analytics & Fraud Pattern Discovery Platform**  
*Insights, never decisions.*

[![Deployment Status](https://img.shields.io/badge/Live%20Deployment-Deprecated%20%2F%20Offline-B3452F?style=for-the-badge&logo=amazonaws&logoColor=white)](#-deployment--cicd)
[![FastAPI](https://img.shields.io/badge/Backend-FastAPI%200.115-009688?style=for-the-badge&logo=fastapi&logoColor=white)](backend/app/main.py)
[![React](https://img.shields.io/badge/Frontend-React%2019%20%2B%20Vite%208-61DAFB?style=for-the-badge&logo=react&logoColor=10130E)](frontend/package.json)
[![DuckDB](https://img.shields.io/badge/Analytics-DuckDB%201.3-FFF000?style=for-the-badge&logo=duckdb&logoColor=10130E)](backend/app/database.py)
[![SQL Guard Tests](https://img.shields.io/badge/SQL%20Guard-34%20Tests%20Passing-163300?style=for-the-badge&logo=pytest&logoColor=9FE870)](backend/tests/test_guard.py)

[API Reference](#-api-reference) · [Architecture](#-system-architecture) · [Local Setup](#-local-development-setup) · [Deliverables](#-submission-deliverables)

</div>

> **Status: Deprecated** — The original AWS deployment (`d1424yddaoh3b7.cloudfront.net` and the Lambda Function URL under account `606114585568`) is no longer active (account suspended / CloudFront DNS unresolved). To run the project, follow [Local Development Setup](#-local-development-setup).

---

**ClaimLens** is a full-stack, serverless insurance analytics and anomaly detection platform built for **Innovation Hackathon 2026 — Challenge Statement 2: *Insurance Insight Nexus*** (Team: **BR - Innovators**).

It combines a **three-layer anomaly detection pipeline** (interpretable rules engine + Isolation Forest + Louvain graph community detection), a **guarded natural-language-to-SQL analyst** (*Ask ClaimLens*), **IRDAI/PMFBY regulatory context panels**, and an **explicit human-in-the-loop Decision Log** — served from a single-origin AWS CloudFront + S3 + Lambda architecture in `ap-south-1` (Mumbai).

---

## Table of Contents

- [Core Design Principle](#-core-design-principle)
- [Features & Application Views](#-features--application-views)
- [System Architecture](#-system-architecture)
- [Three-Layer Anomaly Detection Pipeline](#-three-layer-anomaly-detection-pipeline)
- [Ask ClaimLens — Guarded NL-to-SQL Agent](#-ask-claimlens--guarded-nl-to-sql-agent)
- [Data Model & Synthetic Dataset](#-data-model--synthetic-dataset)
- [API Reference](#-api-reference)
- [Technology Stack](#-technology-stack)
- [Repository Structure](#-repository-structure)
- [Local Development Setup](#-local-development-setup)
- [Testing & Verification](#-testing--verification)
- [Deployment & CI/CD](#-deployment--cicd)
- [Security Posture & Implementation Notes](#-security-posture--implementation-notes)
- [Submission Deliverables](#-submission-deliverables)
- [Team](#-team-br---innovators)

---

## Core Design Principle

### *"Insights, never decisions."* (ADR-004)

Automated claims rejection introduces regulatory, fairness, and liability risk. ClaimLens enforces a strict separation between **AI-surfaced insights** and **human-authorized decisions** at both the API and UI layers:

- **Every anomaly and AI answer is badged `INSIGHT`** — the Review Queue API attaches `"badge": "INSIGHT"`, the Ask ClaimLens API always returns `"is_insight": true`, and the narrator prompt prohibits claiming that "the system decided" or "we recommend".
- **Decisions live in a separate data model and UI ledger** — reviewers must explicitly record **`Investigate`**, **`Escalate`**, **`Dismiss`**, or **`Approve`** actions via `POST /api/decisions`, capturing `decided_by`, `decided_at`, and optional `rationale` in the dedicated `decisions` table.
- **Visual distinction** — amber `INSIGHT` badges vs. dark forest-green (`#163300`) / lime (`#9FE870`) `DECISION` badges and ledger cards.

---

## Features & Application Views

The React SPA (`frontend/src/App.jsx`) serves a public landing page at `/` and a sidebar-navigated analytics workspace under `/app/*`:

| Route | Component | Purpose |
| :--- | :--- | :--- |
| `/` | [`LandingPage.jsx`](frontend/src/pages/LandingPage.jsx) | Public overview with Wise-inspired `#163300` / `#9FE870` design system, static Risk Calculator preview, architecture highlights, and team links. |
| `/app/overview` | [`ExecutiveOverview.jsx`](frontend/src/pages/ExecutiveOverview.jsx) | 6-KPI hero band, LOB-filterable monthly claims & loss-ratio dual-axis chart, Line of Business donut chart, Top 8 States bar chart, plus real **IRDAI** and **PMFBY** regulatory reference cards. |
| `/app/review` | [`ReviewQueue.jsx`](frontend/src/pages/ReviewQueue.jsx) | Ranked anomaly table filterable by LOB, visual score bars, per-layer breakdown indicators (`Rules`, `IForest`, `Graph`), and a detail modal with one-click **Investigate** / **Dismiss** decision recording and toast confirmation. |
| `/app/ask` | [`AskClaimLens.jsx`](frontend/src/pages/AskClaimLens.jsx) | Conversational NL-to-SQL interface with 6 one-click suggested prompts, `INSIGHT` badge, execution source pill (`golden_query`, `groq`, `gemini`, `cache`, `template`), and expandable **View SQL** inspector. |
| `/app/decisions` | [`DecisionLog.jsx`](frontend/src/pages/DecisionLog.jsx) | Human decision audit ledger with 5 summary counters (`Total`, `Investigate`, `Escalate`, `Dismiss`, `Approve`) and chronological entries reading live from SQLite. |
| `/app/brief` | [`MorningBrief.jsx`](frontend/src/pages/MorningBrief.jsx) | Synthesized daily summary with month-over-month loss-ratio trend indicator (`improving`, `stable`, `worsening`), 5-KPI snapshot, and top 5 flagged claims. |

---

## System Architecture

ClaimLens uses a **single-origin, Zero-CORS serverless topology** deployed to AWS `ap-south-1` (Mumbai):

![ClaimLens Cloud-Native Architecture](docs/assets/goodman_architecture.png)

```mermaid
flowchart LR
    U["Users / Claim Adjusters"] --> CF["AWS CloudFront CDN\n(EM9LTKEWMZEMO · HTTPS)"]
    CF -->|"/* (Static SPA)"| S3["Amazon S3 (Private via OAC)\nclaimlens-frontend-606114585568"]
    CF -->|"/api/* (No Caching)"| L["AWS Lambda (Python 3.12 · 1024 MB)\nFastAPI + Mangum ASGI"]

    subgraph Backend ["FastAPI Backend Core"]
        direction TB
        R["REST Routers\n(trends, anomalies, ask, decisions, brief, external, health)"]
        D["3-Layer Anomaly Pipeline\n(Rules + Isolation Forest + Louvain Graph)"]
        A["Ask ClaimLens Agent\n(Golden Queries → LLM → sqlglot Guard)"]
        SQLITE["SQLite (Read/Write)\nclaimlens.db"]
        DUCK["DuckDB (Read-Only)\nanalytics.duckdb\nenable_external_access = false"]
    end

    L --> R
    R --> SQLITE
    R --> DUCK
    R --> A
    A -->|"Groq → Gemini → Cache → Template"| LLM["External LLM APIs"]
    A -->|"Validated SELECT only"| DUCK
    D -->|"Startup scoring"| SQLITE
```

### Key Architectural Decisions

| ADR | Decision | Summary |
| :--- | :--- | :--- |
| **ADR-001** | Three-layer anomaly detection | Combines deterministic rules, Isolation Forest, and Louvain graph community detection so each layer covers the blind spots of the others. |
| **ADR-002** | Guarded NL-to-SQL on read-only DuckDB | Defense-in-depth: `sqlglot` AST allowlist validation + read-only DuckDB + `SET enable_external_access = false` + 34-case CI test suite. |
| **ADR-003** | 4-stage LLM fallback chain | `Groq` → `Gemini` → in-memory response cache → static template fallback, preceded by 10 deterministic golden queries for zero-key operation. |
| **ADR-004** | First-class Insight vs. Decision separation | Enforced in Pydantic schemas, API responses, prompt instructions, database tables, and UI badges. |

Full ADR records live in [`docs/DECISIONS.md`](docs/DECISIONS.md) and architecture diagrams/specs in [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

### Cold-Start & Storage Handling on AWS Lambda

When `AWS_LAMBDA_FUNCTION_NAME` is detected ([`backend/app/config.py`](backend/app/config.py)):
1. Pre-seeded `claimlens.db` and `analytics.duckdb` are copied from `backend/data/` into Lambda's writable `/tmp/claimlens_data/` directory on cold start.
2. DuckDB sets `home_directory = '/tmp'` and, after verifying tables exist, reopens read-only with `SET enable_external_access = false` ([`backend/app/database.py`](backend/app/database.py)).
3. On FastAPI startup (`lifespan` in [`backend/app/main.py`](backend/app/main.py)), initialization skips synthetic data regeneration and anomaly scoring whenever data/scores are already present.
4. Operational decision writes (`POST /api/decisions`) and reads (`GET /api/decisions`, `GET /api/decisions/stats`) hit **SQLite directly** so newly logged decisions appear immediately without waiting for a DuckDB re-sync.

> **Note on DynamoDB vs. SQLite:** `backend/template.yaml` declares `DYNAMODB_TABLE` and `DYNAMODB_DECISIONS_TABLE` environment variables for planned production migration, but the current Python backend persists all operational records (including `decisions`) in SQLite (`claimlens.db`) and does not import `boto3`.

---

## Three-Layer Anomaly Detection Pipeline

Orchestrated by [`backend/app/detection/scorer.py`](backend/app/detection/scorer.py), each claim receives a weighted score in `[0.0, 1.0]` combining three complementary signals:

$$\text{Score} = 0.35 \cdot S_{\text{rules}} + 0.35 \cdot S_{\text{iforest}} + 0.30 \cdot S_{\text{graph}}$$

- Claims with `anomaly_score > 0.3` are surfaced as **flagged insights**.
- Claims with `anomaly_score > 0.6` are classified as **high-risk**.
- Per-layer contributions are stored as JSON in `claims.anomaly_layers`.

| Layer | Module | Weight | Methodology |
| :--- | :--- | :---: | :--- |
| **1. Rules Engine** | [`rules_engine.py`](backend/app/detection/rules_engine.py) | `0.35` | Six explicit, interpretable rules combined as `max_score + 0.3 × Σ(other_scores)` (capped at `1.0`):<br>• **Amount spike** (`> 5×` LOB average): `+0.35`<br>• **Rapid repeat** (same policy within 30 days: `≥2` others `+0.30`, `1` other `+0.15`)<br>• **New policy claim** (0–15 days from policy start): `+0.25`<br>• **Mismatched LOB** (Health via garage w/o hospital `+0.40`; non-Third-Party Motor via hospital w/o garage `+0.30`)<br>• **Weekend rapid settlement** (Sat/Sun claim settled in `< 7` days): `+0.20`<br>• **High absolute amount** (`> ₹15,00,000`): `+0.15` |
| **2. Isolation Forest** | [`isolation_forest.py`](backend/app/detection/isolation_forest.py) | `0.35` | `sklearn.ensemble.IsolationForest(n_estimators=100, contamination=0.05, random_state=42)` over 7 engineered features: `claim_amount`, `premium_amount`, `claim_to_premium_ratio`, `days_from_policy_start`, `settlement_ratio`, `claim_weekday`, and `claim_month`. Scores are inverted and min-max normalized to `[0, 1]`.<br>*Gracefully returns `0.0` if `scikit-learn` is not installed in slim serverless packages.* |
| **3. Graph Community** | [`graph_community.py`](backend/app/detection/graph_community.py) | `0.30` | Builds an undirected weighted entity graph (`agent:*`, `hospital:*`, `garage:*` nodes; edges weighted by shared claim count) using `networkx` and partitions it with `python-louvain` (`best_partition(G, random_state=42)`). Community suspicion score is `min((density / expected_density) / 5.0, 1.0)`; each claim inherits its highest connected community score. |

---

## Ask ClaimLens — Guarded NL-to-SQL Agent

Implemented in [`backend/app/agent/chain.py`](backend/app/agent/chain.py), the conversational pipeline follows:

```
User Question
   │
   ▼
1. Golden Query Router (golden_queries.py) ──[keyword match]──► DuckDB Execute → Formatted Answer
   │ (no match)
   ▼
2. Planner + SQL Writer (llm_client.py) ────► Groq → Gemini → Cache → Static Template
   │
   ▼
3. SQL Guard (guard.py · sqlglot AST) ─────► Single SELECT only · Table & Function Allowlists
   │
   ▼
4. Read-Only DuckDB Execution ──────────────► external_access = false
   │
   ▼
5. Verifier + Narrator (llm_client.py) ─────► INSIGHT-framed summary (+ direct-format fallback)
```

### SQL Guard Allowlists ([`backend/app/agent/guard.py`](backend/app/agent/guard.py))

Every LLM-generated query is parsed with `sqlglot.parse(sql, dialect="duckdb")` before touching DuckDB:
- **Single-statement enforcement**: rejects stacked queries (`;`).
- **Statement type enforcement**: top-level AST node must be `exp.Select`; nested `Insert`, `Update`, `Delete`, `Drop`, `Create`, `Alter`, and `Command` nodes are rejected.
- **Allowed tables (6)**: `policies`, `claims`, `hospitals`, `garages`, `agents`, `decisions`.
- **Allowed functions**: `count`, `sum`, `avg`, `min`, `max`, `lower`, `upper`, `trim`, `length`, `substr`, `substring`, `replace`, `concat`, `strftime`, `date`, `datetime`, `julianday`, `date_trunc`, `date_part`, `extract`, `round`, `abs`, `ceil`, `floor`, `coalesce`, `if`, `case`, `nullif`, `ifnull`, `cast`, `try_cast`.

### 10 Deterministic Golden Queries ([`backend/app/agent/golden_queries.py`](backend/app/agent/golden_queries.py))

These execute directly against DuckDB with **zero LLM API keys configured**:
1. Overall loss ratio
2. Count of claims flagged as anomalies
3. Line of business with the highest loss ratio
4. Top 5 states by claim volume
5. Average claim amount (with min/max range)
6. Pending claims / status breakdown
7. Agents with the most claims
8. Settlement rate
9. Monthly claims trend
10. Most common anomaly layer patterns detected

### LLM Fallback Chain ([`backend/app/agent/llm_client.py`](backend/app/agent/llm_client.py))

Order: **Cache lookup** (MD5 of normalized prompt, in-memory) → **Groq** (`GROQ_API_KEY` + `GROQ_MODEL_ID`, `temperature=0.1`) → **Gemini** (`GEMINI_API_KEY` + `GEMINI_MODEL_ID`, `temperature=0.1`) → **Static template fallback**. Model IDs are strictly loaded from environment variables and never hardcoded in Python source.

---

## Data Model & Synthetic Dataset

Because no public India-specific claim-level fraud dataset exists, [`backend/app/data/generator.py`](backend/app/data/generator.py) generates a deterministic synthetic portfolio (`seed=42`, window `2023-01-01` to `2025-09-01`) seeded with real Indian states, cities, insurers, and TPA networks from [`seed_data.py`](backend/app/data/seed_data.py).

### Relational Schema (6 Tables in SQLite & DuckDB)

| Table | Primary Key | Key Columns |
| :--- | :--- | :--- |
| `policies` | `policy_id` | `policyholder_name`, `state`, `line_of_business`, `insurer`, `premium_amount`, `start_date`, `end_date`, `status` |
| `claims` | `claim_id` | `policy_id` (FK), `claim_amount`, `claim_date`, `settlement_amount`, `settlement_date`, `status`, `hospital_id`, `garage_id`, `agent_id`, `claim_type`, `fraud_flag`, `anomaly_score`, `anomaly_layers` |
| `hospitals` | `hospital_id` | `name`, `city`, `state`, `tpa_network`, `bed_count` |
| `garages` | `garage_id` | `name`, `city`, `state`, `service_type` |
| `agents` | `agent_id` | `name`, `region`, `commission_rate`, `active_policies_count` |
| `decisions` | `decision_id` | `claim_id` (FK), `insight_type`, `decision_type`, `decided_by`, `decided_at`, `rationale` |

### Portfolio Distribution & Seeded Snapshot

- **Scope**: 24 Indian states/UTs, 20 real non-life insurers, 10 TPA networks, 5 lines of business (`Health` 35%, `Motor` 35%, `Fire` 10%, `Marine` 5%, `Miscellaneous` 15%).
- **Calibration constants** (`config.py`): `CALIBRATION_CLAIMS_RATIO = 0.8288` (IRDAI FY2024–25 non-life incurred claims ratio), `CALIBRATION_SETTLEMENT_RATE = 0.82` (~82% settled by count).
- **Injected fraud**: `5%` of claims (`fraud_flag = 1`) exhibiting amount spikes, early claims within 15 days of policy start, mismatched LOB routing, and agent-ring clustering through `agent_ids[:5]`.
- **Current pre-seeded database (`backend/data/claimlens.db`)**:

| Metric | Value |
| :--- | ---: |
| Policies | `5,000` |
| Claims | `8,000` |
| Hospitals / Garages / Agents | `200` / `150` / `100` |
| Injected `fraud_flag = 1` claims | `400` (`5.0%`) |
| Scored claims (`anomaly_score > 0`) | `8,000` |
| Flagged insights (`anomaly_score > 0.3`) | `368` |
| High-risk (`anomaly_score > 0.6`) | `0` (max score: `0.503`) |
| Unique policy premium sum | `₹45.26 Cr` (`₹452,614,076.60`) |
| Sample recorded decisions | `2` |

### Verified External Regulatory Panels

[`backend/app/routers/external.py`](backend/app/routers/external.py) serves static verified figures from public reports (verified `2026-09-21`):
- **IRDAI Annual Report 2024–25**: Incurred claims ratio (`82.88%` FY2024–25 vs. `82.52%` FY2023–24), ~82% settlement rate by count, and the *IRDAI Insurance Fraud Monitoring Framework Guidelines, 2025* (issued `2025-10-09`, effective `2026-04-01`).
- **PMFBY (data.gov.in / PIB)**: National summary (`56.96 crore` applications, `₹1.54 lakh crore` claims paid).

---

## API Reference

All routes are mounted under `/api` in [`backend/app/main.py`](backend/app/main.py). Interactive OpenAPI documentation is available locally at `http://localhost:8000/docs`.

| Method | Endpoint | Query / Body Parameters | Description & Response Keys |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | — | Health check: `{"status": "healthy", "service": "ClaimLens"}` |
| `GET` | `/api/trends/overview` | — | KPI summary: `total_policies`, `total_claims`, `total_premium`, `loss_ratio` (%), `settlement_rate` (%), `anomalies_flagged` |
| `GET` | `/api/trends/monthly` | `?lob=&state=` | Monthly array: `month`, `claims_count`, `premium_amount`, `loss_ratio` (%), `settlement_count` |
| `GET` | `/api/trends/by-lob` | — | Breakdown per line of business: `line_of_business`, `claims_count`, `total_claims_amount`, `total_premium`, `loss_ratio`, `anomalies_flagged` |
| `GET` | `/api/trends/by-state` | — | Top 15 states by claim volume with `total_claims_amount`, `total_premium`, `loss_ratio`, `anomalies_flagged` |
| `GET` | `/api/anomalies/queue` | `?min_score=0.2&lob=&limit=50&offset=0` | Ranked anomaly queue: `{items: [...], total: int}`. Each item has parsed `anomaly_layers` dict and `"badge": "INSIGHT"`. |
| `GET` | `/api/anomalies/stats` | — | Pipeline summary: `total_claims`, `flagged`, `high_risk`, `avg_score`, `max_score` |
| `GET` | `/api/anomalies/{claim_id}` | — | Full claim detail joined with policy, hospital, garage, and agent metadata + `"badge": "INSIGHT"` |
| `POST` | `/api/ask` | `{"question": "..."}` | Runs the Ask ClaimLens agent chain: `{"answer": "...", "sql_used": "...", "source": "...", "is_insight": true}` |
| `GET` | `/api/decisions/` | `?limit=50&offset=0` | Lists human decisions joined with claim/policy metadata (live from SQLite): `{"items": [...]}` (also accepts `/api/decisions`) |
| `POST` | `/api/decisions/` | `{"claim_id", "insight_type", "decision_type", "decided_by", "rationale?"}` | Records a human decision: `{"decision_id": "DEC-...", "decided_at": "...", "message": "..."}` (also accepts `/api/decisions`) |
| `GET` | `/api/decisions/stats` | — | Decision counts (live from SQLite): `total_decisions`, `investigate`, `escalate`, `dismiss`, `approve` |
| `GET` | `/api/brief/morning` | — | Daily brief: `date`, `summary`, `top_anomalies` (top 5), `kpi_snapshot`, `trend_direction` (`improving` / `stable` / `worsening`) |
| `GET` | `/api/external/irdai` | — | Verified IRDAI FY2024–25 benchmarks and 2025 Fraud Monitoring Framework summary |
| `GET` | `/api/external/pmfby` | — | Verified PMFBY crop insurance national summary and data.gov.in metadata |

---

## Technology Stack

Versions match [`backend/requirements.txt`](backend/requirements.txt) and [`frontend/package.json`](frontend/package.json):

| Layer | Technology | Version |
| :--- | :--- | :--- |
| **Frontend** | React, React Router DOM, Vite, Tailwind CSS, Recharts, Lucide React | `19.3.0`, `7.18.4`, `8.3.0`, `4.3.3`, `3.10.1`, `1.47.0` |
| **Backend API** | Python, FastAPI, Uvicorn, Pydantic, python-dotenv, HTTPX, Mangum | `3.12`, `0.115.12`, `0.34.2`, `2.11.3`, `1.1.0`, `0.28.1`, `0.19.0` |
| **Data & Analytics** | DuckDB (read-only OLAP), SQLite3 (WAL transactional store) | `1.3.0`, stdlib |
| **Detection / Graph** | NumPy, NetworkX, python-louvain, scikit-learn *(optional at runtime)* | `2.2.6`, `3.4.2`, `0.16`, optional |
| **Security & AI** | sqlglot (AST guard), Groq API, Google Gemini API | `26.29.0`, REST via `httpx` |
| **Cloud & CI/CD** | AWS Lambda, API/Function URL, S3 (OAC), CloudFront CDN, AWS SAM, GitHub Actions | `ap-south-1` |

---

## Repository Structure

```text
ClaimLens/
├── .github/workflows/
│   ├── ci.yml                         # PR/push CI: pytest SQL guard suite + Vite build
│   └── deploy.yml                     # Main CI/CD: test → SAM deploy → S3 sync → CloudFront invalidation
├── backend/
│   ├── app/
│   │   ├── main.py                    # FastAPI app, lifespan init, CORS, router registration, Mangum handler
│   │   ├── config.py                  # Env vars, Lambda /tmp DB copy, synthetic counts, IRDAI calibration
│   │   ├── database.py                # SQLite session/schema + read-only DuckDB connection management
│   │   ├── agent/
│   │   │   ├── chain.py               # Ask ClaimLens orchestrator (golden → SQL → guard → execute → narrate)
│   │   │   ├── golden_queries.py      # 10 deterministic keyword-matched analytical queries
│   │   │   ├── guard.py               # sqlglot AST allowlist validator (SEC-001)
│   │   │   └── llm_client.py          # 4-stage fallback: Groq → Gemini → in-memory cache → template
│   │   ├── data/
│   │   │   ├── __init__.py            # Pydantic models for entities & API responses
│   │   │   ├── generator.py           # Deterministic synthetic Indian insurance data generator (seed=42)
│   │   │   ├── loader.py              # Bulk SQLite data loader
│   │   │   └── seed_data.py           # States, cities, insurers, TPAs, LOBs, fraud pattern definitions
│   │   ├── detection/
│   │   │   ├── rules_engine.py        # Layer 1: 6 interpretable fraud-indicator rules
│   │   │   ├── isolation_forest.py    # Layer 2: Isolation Forest (graceful 0.0 fallback without sklearn)
│   │   │   ├── graph_community.py     # Layer 3: NetworkX + Louvain collusion cluster detection
│   │   │   └── scorer.py              # Weighted combiner (0.35 / 0.35 / 0.30) → SQLite
│   │   └── routers/
│   │       ├── health.py              # GET /api/health
│   │       ├── trends.py              # /api/trends/* (overview, monthly, by-lob, by-state)
│   │       ├── anomalies.py           # /api/anomalies/* (queue, stats, {claim_id})
│   │       ├── ask.py                 # POST /api/ask
│   │       ├── decisions.py           # /api/decisions (list, create, stats)
│   │       ├── brief.py               # GET /api/brief/morning
│   │       └── external.py            # /api/external/* (irdai, pmfby)
│   ├── data/                          # Gitignored local/seeded claimlens.db & analytics.duckdb
│   ├── tests/
│   │   └── test_guard.py              # 34 tests (25 hostile SQL injection + 9 legitimate SELECT queries)
│   ├── .env.example                   # Backend environment template
│   ├── requirements.txt               # Pinned Python dependencies
│   └── template.yaml                  # AWS SAM template (Lambda + Function URL)
├── frontend/
│   ├── public/                        # Favicons and ClaimLens logo assets
│   ├── src/
│   │   ├── main.jsx                   # React root mount
│   │   ├── App.jsx                    # Router, sidebar layout, public vs /app/* routes
│   │   ├── api.js                     # Centralized fetch client (uses VITE_API_BASE_URL or same-origin /api)
│   │   ├── index.css                  # Design tokens & component styles
│   │   ├── landing.css                # Landing page styles
│   │   └── pages/
│   │       ├── LandingPage.jsx        # Public marketing & architecture overview
│   │       ├── ExecutiveOverview.jsx  # KPIs, charts, IRDAI/PMFBY context
│   │       ├── ReviewQueue.jsx        # Ranked anomaly queue & detail modal
│   │       ├── AskClaimLens.jsx       # Ask ClaimLens chat & SQL inspector
│   │       ├── DecisionLog.jsx        # Human decision ledger
│   │       └── MorningBrief.jsx       # Daily summary & top 5 insights
│   ├── .env.production                # Sets empty VITE_API_BASE_URL for same-origin CloudFront routing
│   ├── index.html
│   ├── package.json
│   └── vite.config.js                 # Vite dev proxy: /api → http://localhost:8000
├── docs/                              # Architecture, ADRs, API, data, testing, design system, scripts & assets
├── submission_deliverables/           # Packaged hackathon deliverables (01–06 + assets)
├── cloudfront_config.json             # Initial S3-only CloudFront distribution config
├── cloudfront_config_updated.json     # Final dual-origin CloudFront config (S3 + Lambda /api/*)
└── s3_bucket_policy.json              # Private S3 OAC bucket policy for CloudFront
```

---

## Local Development Setup

### Prerequisites

- **Python** `3.11` or `3.12`
- **Node.js** `20+` and `npm`

### 1. Clone the repository

```bash
git clone https://github.com/priyanshukamal26/ClaimLens.git
cd ClaimLens
```

### 2. Configure & start the backend

```bash
cd backend
python -m venv .venv

# Windows (PowerShell)
.venv\Scripts\Activate.ps1
# Linux / macOS
# source .venv/bin/activate

pip install -r requirements.txt
# Optional: enable Layer 2 Isolation Forest scoring when regenerating synthetic data
pip install scikit-learn

# Copy environment template (optional — golden queries work with no API keys)
cp .env.example .env

uvicorn app.main:app --reload --port 8000
```

- API base URL: `http://localhost:8000`
- Swagger docs: `http://localhost:8000/docs`
- On first startup without existing databases in `backend/data/`, FastAPI automatically generates the synthetic dataset (5,000 policies, 8,000 claims), runs the three-layer anomaly pipeline, and loads DuckDB.

### 3. Start the frontend

In a separate terminal:

```bash
cd frontend
npm ci
npm run dev
```

- Frontend URL: `http://localhost:5173`
- Vite automatically proxies `/api/*` requests to `http://localhost:8000` ([`frontend/vite.config.js`](frontend/vite.config.js)).

### Environment Variables

#### Backend (`backend/.env`, read in [`backend/app/config.py`](backend/app/config.py))

| Variable | Default | Description |
| :--- | :--- | :--- |
| `GROQ_API_KEY` | `""` | Groq Cloud API key for Stage 1 LLM inference. |
| `GROQ_MODEL_ID` | `""` | Groq model identifier (never hardcoded — confirm in Groq console). |
| `GEMINI_API_KEY` | `""` | Google Gemini API key for Stage 2 fallback inference. |
| `GEMINI_MODEL_ID` | `""` | Gemini model identifier (never hardcoded — confirm in Google AI Studio). |
| `DATA_DIR` | `backend/data` | Override directory for `claimlens.db` and `analytics.duckdb` (auto-set to `/tmp/claimlens_data` on AWS Lambda). |
| `DEBUG` | `true` | Debug mode toggle. |
| `CORS_ORIGINS` | `http://localhost:5173,http://localhost:3000` | Comma-separated allowed origins (or `*`). |

#### Frontend (`frontend/.env.production`)

| Variable | Production Value | Description |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | *(empty string)* | Blank in production so API calls hit same-origin `/api/*` via CloudFront with zero CORS preflight. |

---

## Testing & Verification

### Backend SQL Guard Suite (SEC-001)

```bash
cd backend
python -m pytest tests/test_guard.py -v
```

Latest verified run: **`34 passed in 0.41s`**
- **25 hostile SQL injection cases** (`TestHostileSQLInjection`): `DROP`, stacked statements, `INSERT`, `UPDATE`, `DELETE`, `CREATE`, `ALTER`, `ATTACH`, `DETACH`, `PRAGMA`, `system()`, `read_csv()`, `INSTALL`, `sqlite_master`, arbitrary tables, `sleep()`, subquery mutation, comment injection, multiple semicolons, malformed SQL, empty/whitespace queries, `pg_sleep()`, `COPY TO`, `SET`.
- **9 legitimate analytical queries** (`TestLegitimateQueries`): simple `SELECT`, `JOIN`, aggregations (`ROUND`/`SUM`/`NULLIF`), `WHERE`/`ORDER BY`/`LIMIT`, multi-table joins, `substr()` monthly grouping, `CASE WHEN`, `COALESCE`, and access to all 6 allowlisted tables.

### Frontend Production Build

```bash
cd frontend
npm ci
npx vite build
```

---

## Deployment & CI/CD

### CI/CD Pipeline

![ClaimLens CI/CD Pipeline](docs/assets/goodman_cicd_pipeline.jpg)

- **[`.github/workflows/ci.yml`](.github/workflows/ci.yml)** — Runs on pushes and pull requests to `main`: installs Python 3.12 deps, executes `pytest tests/test_guard.py -v`, installs Node 20 deps, and verifies `npx vite build`.
- **[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)** — Runs on pushes to `main` (and manual `workflow_dispatch`):
  1. Executes backend SQL guard tests and frontend build check.
  2. Deploys the FastAPI Lambda backend via **AWS SAM** (`claimlens-backend-stack` in `ap-south-1`).
  3. Builds the frontend (`npx vite build`) and syncs `dist/` to `s3://claimlens-frontend-606114585568/` (`--delete`).
  4. Invalidates CloudFront distribution `EM9LTKEWMZEMO` (`/*`).

Required GitHub Actions secrets: `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`.

### Manual AWS Deployment

```bash
# 1. Deploy Lambda backend (AWS SAM)
cd backend
sam build
sam deploy --stack-name claimlens-backend-stack \
           --resolve-s3 \
           --capabilities CAPABILITY_IAM \
           --region ap-south-1 \
           --no-confirm-changeset

# 2. Build & sync React SPA to private S3 bucket (OAC)
cd ../frontend
npm ci
npx vite build
aws s3 sync dist/ s3://claimlens-frontend-606114585568/ --delete

# 3. Invalidate CloudFront edge cache
aws cloudfront create-invalidation --distribution-id EM9LTKEWMZEMO --paths "/*"
```

CloudFront edge routing configs are tracked in [`cloudfront_config_updated.json`](cloudfront_config_updated.json) (Origin 1: private S3 bucket with OAC; Origin 2: Lambda Function URL on `/api/*` with `MinTTL`/`DefaultTTL`/`MaxTTL` = `0`, forwarding `Authorization`, `Content-Type`, and `Accept`) and [`s3_bucket_policy.json`](s3_bucket_policy.json).

---

## Security Posture & Implementation Notes

Strengths already implemented in code:
- **Defense-in-depth NL-to-SQL**: `sqlglot` AST allowlist validation + read-only DuckDB + `SET enable_external_access = false`.
- **Private S3 origin**: Direct public bucket access blocked; CloudFront reads via Origin Access Control (OAC).
- **No autonomous claim actions**: Hard separation between `INSIGHT` and `DECISION` APIs, prompts, and UI components.

Known items observed directly in the codebase (worth addressing before production hardening):
1. **Secrets in IaC template**: `backend/template.yaml` currently contains a plaintext `GROQ_API_KEY` value. Rotate that key and move secrets to AWS Secrets Manager / SSM Parameter Store or SAM parameters (`NoEcho: true`).
2. **Router query parameterization**: While `/api/ask` validates SQL via `sqlglot`, query/path filters in [`anomalies.py`](backend/app/routers/anomalies.py) (`lob`, `claim_id`, `min_score`) and [`trends.py`](backend/app/routers/trends.py) (`lob`, `state`) interpolate parameters directly into SQL f-strings against DuckDB. Convert these to parameterized `?` bindings.
3. **Overview premium join inflation**: In `GET /api/trends/overview` and `GET /api/brief/morning`, `SUM(p.premium_amount)` runs over `policies LEFT JOIN claims`, which multiplies a policy's premium by its claim count (`₹83.34 Cr` joined vs. `₹45.26 Cr` unique across `policies`). Compute `total_premium` from a policy-level subquery or CTE for exact financial reporting.
4. **Operational persistence**: `POST /api/decisions` currently writes to SQLite (`claimlens.db`). On AWS Lambda, `/tmp` storage is ephemeral across cold starts/recycles — wiring the declared DynamoDB tables (`claimlens-claims`, `claimlens-decision-logs`) will provide durable multi-instance persistence.
5. **Optional `scikit-learn` dependency**: `backend/requirements.txt` omits `scikit-learn` to keep Lambda zip bundles lightweight; `isolation_forest.py` falls back to `0.0` if missing at runtime, while the pre-seeded database carries precomputed Isolation Forest scores.
6. **Authentication**: No user authentication layer is currently enforced on `/app/*` routes or the Lambda Function URL (`AuthType: NONE`).
7. **Missing `LICENSE` file**: No root `LICENSE` file is currently committed to the repository.

---

## Submission Deliverables

| # | Deliverable | Path |
| :-: | :--- | :--- |
| 1 | Source Code Manifest | [`submission_deliverables/01_SOURCE_CODE_MANIFEST.md`](submission_deliverables/01_SOURCE_CODE_MANIFEST.md) |
| 2 | Architecture Document | [`submission_deliverables/02_ARCHITECTURE_DOCUMENT.md`](submission_deliverables/02_ARCHITECTURE_DOCUMENT.md) · [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) |
| 3 | CI/CD Pipeline | [`submission_deliverables/03_CICD_PIPELINE.md`](submission_deliverables/03_CICD_PIPELINE.md) · [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) |
| 4 | Demo Video Script | [`submission_deliverables/04_DEMO_VIDEO_SCRIPT.md`](submission_deliverables/04_DEMO_VIDEO_SCRIPT.md) |
| 5 | Presentation Deck | [`submission_deliverables/05_PRESENTATION_DECK.md`](submission_deliverables/05_PRESENTATION_DECK.md) |
| 6 | Deployment Guide | [`submission_deliverables/06_DEPLOYMENT_GUIDE.md`](submission_deliverables/06_DEPLOYMENT_GUIDE.md) · [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) |

Additional project documentation lives under [`docs/`](docs/) (API spec, data calibration, database schema, ADRs, testing, UI/UX design system, and roadmap).

---

## Team (`BR - Innovators`)

| Member | GitHub | LinkedIn |
| :--- | :--- | :--- |
| **Priyanshu Kamal** | [@priyanshukamal26](https://github.com/priyanshukamal26/) | [priyanshukamal](https://www.linkedin.com/in/priyanshukamal/) |
| **Somya Vishnoi** | [@Somya-Vishnoi](https://github.com/Somya-Vishnoi) | [Somya-Vishnoi](https://www.linkedin.com/in/Somya-Vishnoi/) |
| **Aditya Kumar** | [@kumaradi9508](https://github.com/kumaradi9508) | [aditya958](https://www.linkedin.com/in/aditya958) |

---

<div align="center">
<sub>Built for Innovation Hackathon 2026 · Synthetic portfolio calibrated against public IRDAI FY2024–25 and PMFBY benchmarks.</sub>
</div>
