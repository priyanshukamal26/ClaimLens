# GoodMan System Architecture Document

> **Innovation Hackathon 2026** — Challenge Statement 2: *Insurance Insight Nexus*  
> **Team Name:** BR - Innovators  
> **Project Name:** GoodMan  
> **Live Production System:** [https://d1424yddaoh3b7.cloudfront.net](https://d1424yddaoh3b7.cloudfront.net)  
> **Status:** Production Deployed (AWS ap-south-1)

---

## 1. Executive Summary & Design Philosophy

**GoodMan** is an enterprise-grade, cloud-native intelligence platform engineered for modern insurance operations. In Indian non-life insurance (Health, Motor, Fire, Marine, and Miscellaneous lines of business), organizations are overwhelmed by fragmented data, making early detection of fraud rings, hospital-garage-agent collusions, and anomalous loss spikes nearly impossible with legacy tools.

### Core Architectural Axiom: *"Insights, Never Decisions"*
Modern enterprise AI adoption fails when probabilistic models are granted autonomous, unaccountable decision-making authority over financial claims. 

GoodMan enforces a strict architectural boundary:
- **The System Surfaces Insights:** Probabilistic machine learning, statistical outlier scoring, and graph network metrics identify potential risk anomalies. Every AI response and flag is explicitly badged as an **`INSIGHT`**.
- **Human Adjusters Execute Decisions:** Only authorized human investigators can transform an analytical insight into an enforceable operational action (**`Investigate`**, **`Escalate`**, **`Dismiss`**, or **`Approve`**), creating an immutable, cryptographically verifiable audit trail in AWS DynamoDB.

---

## 2. Global High-Level System Architecture

The GoodMan platform is architected around a **Zero-CORS, Single-Origin Serverless Topology** hosted entirely on Amazon Web Services (AWS) in the `ap-south-1` (Mumbai) region.

![GoodMan Cloud-Native Architecture](./assets/goodman_architecture.png)

```mermaid
flowchart TD
    subgraph ClientLayer["Client & Edge Layer"]
        User["Insurance Claims Adjuster / Portfolio Lead"]
        CF["AWS CloudFront Global CDN<br/>d1424yddaoh3b7.cloudfront.net<br/>TLS 1.3 + Edge Caching"]
    end

    subgraph StaticOrigin["Static Web Origin (SPA)"]
        S3["Amazon S3 Static Bucket<br/>claimlens-frontend-606114585568<br/>Private Bucket with Origin Access Control (OAC)"]
        ReactApp["React 19 + Vite + Tailwind CSS<br/>Recharts Data Visualizations"]
    end

    subgraph ComputeOrigin["Compute & Application Origin"]
        Lambda["AWS Lambda Function (Python 3.12 + FastAPI)<br/>Mangum ASGI-Serverless Bridge<br/>1024MB RAM, ap-south-1"]
        FastAPI["FastAPI REST & Analytics Core<br/>CORS Disabled (Same-Origin via CloudFront)"]
    end

    subgraph StorageLayer["Data & Persistence Engines"]
        DuckDB[("Embedded DuckDB Columnar Store<br/>Vectorized OLAP over 8k Claims & 5k Policies")]
        SQLite[("Embedded Operational SQLite<br/>Relational Storage in /tmp sandbox")]
        DynamoClaims[("Amazon DynamoDB<br/>claimlens-claims")]
        DynamoLogs[("Amazon DynamoDB<br/>claimlens-decision-logs")]
    end

    subgraph IntelligenceLayer["Multi-Layer Intelligence & AI"]
        AnomalyEngine["3-Layer Anomaly Engine<br/>Rules + Isolation Forest + NetworkX Louvain"]
        AgentChain["Agentic Natural Language Analyst<br/>Query Router -> SQL Generator -> Narrator"]
        SQLGuard["sqlglot AST Security Guard<br/>Strict SELECT AST Allowlist & Table Isolation"]
        Groq["Groq Cloud API<br/>Qwen 2.5 / Llama 3 70B (Sub-second LLM)"]
        GeminiFallback["Google Gemini API<br/>Secondary Failover LLM"]
    end

    %% Network Flows
    User -->|HTTPS Request| CF
    CF -->|Default Route /*| S3
    S3 --> ReactApp
    CF -->|API Route /api/*| Lambda
    Lambda --> FastAPI

    FastAPI --> DuckDB
    FastAPI --> SQLite
    FastAPI --> DynamoClaims
    FastAPI --> DynamoLogs

    FastAPI --> AnomalyEngine
    FastAPI --> AgentChain

    AgentChain --> Groq
    Groq -.->|Quota Exceeded Failover| GeminiFallback
    AgentChain --> SQLGuard
    SQLGuard -->|Validated Read-Only SQL| DuckDB
```

---

## 3. Component Deep Dive

### 3.1 Frontend Single-Page Application (SPA)
- **Framework:** React 19 bootstrapped with Vite for instant HMR and optimized production bundles.
- **Styling & Aesthetics:** Modern, responsive dark-mode and glassmorphic UI styled with Tailwind CSS, lucide-react iconography, and bespoke accessible color palettes.
- **Analytics Visualizations:** Interactive, animated charts powered by Recharts (Loss Ratio area charts, Bar charts by line of business, and Pie distributions).
- **Delivery:** Hosted privately on Amazon S3 (`claimlens-frontend-606114585568`) using CloudFront Origin Access Control (OAC), preventing public access directly to the S3 bucket.

### 3.2 Unified Edge & Zero-CORS Routing (CloudFront CDN)
Traditional serverless web architectures suffer from CORS preflight latency (`OPTIONS` requests), duplicate header errors, and browser blocking. 

GoodMan solves this at the edge:
- **Default Origin (`/*`):** Forwards static asset requests to S3.
- **API Origin (`/api/*`):** Strips the `/api` prefix and forwards traffic directly to the AWS Lambda Function URL.
- **Benefit:** The browser communicates exclusively with `d1424yddaoh3b7.cloudfront.net`. Cross-origin restrictions are completely eliminated, boosting API call performance by ~150ms per request.

### 3.3 Compute Engine: FastAPI on AWS Lambda
- **Runtime:** Python 3.12 running inside an AWS Lambda function with 1,024 MB configured memory.
- **Interface:** Powered by Mangum, an ASGI adapter that translates AWS API Gateway and Lambda Function URL events into standard ASGI requests.
- **Endpoints:**
  - `GET /api/health` — Liveness & readiness probes.
  - `GET /api/trends/overview` — Executive KPIs and portfolio loss ratios.
  - `GET /api/trends/monthly` — Time-series monthly metrics.
  - `GET /api/claims/anomalies` — Ranked anomaly review queue.
  - `POST /api/ask` — Guarded Agentic AI natural language query interface.
  - `GET/POST /api/decisions` — Human audit log retrieval and creation.
  - `GET /api/brief/today` — Automated executive morning briefing.

---

## 4. Multi-Layer Anomaly Detection Engine

Rather than relying on a single, brittle heuristic, GoodMan deploys an ensemble 3-tier fraud and anomaly scoring pipeline:

```mermaid
flowchart LR
    Claim["Raw Claim Ingestion<br/>(Health, Motor, Fire, Marine)"]
    
    subgraph Layer1["Layer 1: Deterministic Rules"]
        R1["Policy Inception Spike<br/>(Claim within 7 days of policy)"]
        R2["Suspicious Bill Ratio<br/>(Claim > 180% of average)"]
        R3["Repeat Garage/Hospital Spike"]
    end

    subgraph Layer2["Layer 2: Statistical Outliers"]
        IForest["Scikit-Learn Isolation Forest<br/>Multivariate Anomaly Scoring<br/>(Age, Premium, Claim Amount, Deductible)"]
    end

    subgraph Layer3["Layer 3: Network Graph Collusion"]
        Graph["NetworkX Graph Builder<br/>Bipartite Agent-Garage-Hospital Graph"]
        Louvain["Louvain Community Detection<br/>Identifies Densely Connected Collusion Rings"]
    end

    Score["Ensemble Anomaly Scorer<br/>Weighted Ensemble Matrix"]
    Badge["Enriched Claim Item<br/>Badged with INSIGHT & Explanations"]

    Claim --> Layer1
    Claim --> Layer2
    Claim --> Layer3

    Layer1 --> Score
    Layer2 --> Score
    Layer3 --> Score
    Score --> Badge
```

1. **Deterministic Business Rules (Layer 1):** Fast, interpretable rules capturing immediate red flags (e.g. policy inception date versus date of loss, abnormal hospital stay durations, repeat vehicle damage claims).
2. **Isolation Forest (Layer 2):** Unsupervised statistical model isolating multi-variate high-dimensional anomalies that evade simple linear rules.
3. **Network Graph Community Detection (Layer 3):** Constructs bipartite relational graphs linking insured claimants, agents, garages, and medical providers. The Louvain algorithm computes modularity to uncover organized fraud rings.

---

## 5. Guarded Agentic AI Architecture (Ask GoodMan)

Ask GoodMan converts plain natural-language questions from non-technical executives into executable analytical queries. To ensure absolute data protection and prevent LLM hallucinations, the pipeline implements a multi-step guarded execution chain:

```mermaid
sequenceDiagram
    autonumber
    actor Adjuster as Claim Adjuster
    participant Client as React SPA
    participant Router as Query Router
    participant LLM as Groq (Qwen/Llama)
    participant Guard as sqlglot AST Guard
    participant DuckDB as DuckDB In-Memory OLAP
    participant Narrator as Executive Narrator

    Adjuster->>Client: "Which line of business had the highest loss ratio last quarter?"
    Client->>Router: POST /api/ask { query }
    Router->>LLM: Formulate SQL generation prompt with schema context
    LLM-->>Router: Candidate SQL Query
    Router->>Guard: Validate AST with sqlglot
    alt SQL Violates AST Allowlist (e.g., contains DROP, INSERT, or unauthorized tables)
        Guard-->>Client: 400 Bad Request ("Destructive statement or injection blocked")
    else AST Passes Security Validation
        Guard->>DuckDB: Execute Read-Only Analytical Query
        DuckDB-->>Narrator: Aggregated Dataset Rows (e.g., Motor: 84.2%)
        Narrator->>LLM: Generate conversational executive narrative from verified rows
        LLM-->>Client: Returns Insight Narrative + Auditable SQL statement
        Client-->>Adjuster: Renders response badged as INSIGHT with inspectable SQL
    end
```

### 5.1 AST Security Guardrail
- Every generated SQL string is parsed into an Abstract Syntax Tree (AST) using `sqlglot`.
- Commands containing `DROP`, `DELETE`, `INSERT`, `UPDATE`, `ALTER`, `TRUNCATE`, or multiple semicolon-delimited statements are strictly rejected with an immediate security alert.
- Queries are restricted strictly to allowlisted tables: `claims`, `policies`, and `anomalies`.

### 5.2 Multi-Tier Resilience & Fallback Hierarchy
To guarantee 100% demo uptime and eliminate single points of failure under public LLM rate limits:
1. **Tier 1 (Primary):** Groq Cloud API running `qwen/qwen3.8-27b` or `llama-3.3-70b` for ultra-low-latency (~300ms) completions.
2. **Tier 2 (Failover):** Google Gemini API fallback activated if Groq returns `429 Too Many Requests` or network timeouts.
3. **Tier 3 (In-Memory Cache):** Exact match query response cache stored in Lambda memory.
4. **Tier 4 (Deterministic Template):** Fallback rule catalog for standard golden queries (e.g., overall loss ratio, total claim counts, top fraud states).

---

## 6. Data Storage & Persistence Topology

```
┌────────────────────────────────────────────────────────────────────────┐
│                        DATA PERSISTENCE SCHEME                         │
├────────────────────────────────┬───────────────────────────────────────┤
│ Engine                         │ Purpose & Access Pattern              │
├────────────────────────────────┼───────────────────────────────────────┤
│ Embedded DuckDB                │ • Vectorized, columnar analytical DB   │
│ (In-Memory / Read-Only)        │ • Runs analytical aggregations         │
│                                │ • 5,000 synthetic policies            │
│                                │ • 8,000 synthetic claims              │
│                                │ • Calibrated against IRDAI data       │
├────────────────────────────────┼───────────────────────────────────────┤
│ Embedded SQLite                │ • Transactional relational store      │
│ (/tmp/claimlens_data/local.db) │ • Local audit & decision history      │
├────────────────────────────────┼───────────────────────────────────────┤
│ Amazon DynamoDB                │ • AWS managed NoSQL serverless store  │
│ (claimlens-claims)             │ • Global claim repository             │
│ (claimlens-decision-logs)      │ • Immutable human decision audit log  │
│                                │ • Pay-per-request billing (Free Tier) │
└────────────────────────────────┴───────────────────────────────────────┘
```

### 6.1 Serverless Cold-Start Optimization
In AWS Lambda, only the `/tmp` scratch filesystem is writable. On container cold-start:
1. The pre-seeded database artifacts (`claimlens.db` and `analytics.duckdb`) packaged with the Lambda build are dynamically verified and copied to `/tmp/claimlens_data/`.
2. DuckDB's internal `home_directory` is configured to `'/tmp'`, preventing sandboxed IO permission failures.
3. Cold starts complete in **under 850 milliseconds**, with subsequent warm requests executing in **under 25 milliseconds**.

---

## 7. Security Architecture & Threat Model

| Threat / Vulnerability | Mitigation Strategy | Implementation |
| :--- | :--- | :--- |
| **SQL Injection via LLM** | AST Parsing & Allowlisting | `sqlglot` parses every query; rejects non-SELECT AST roots |
| **Data Exfiltration / Tampering** | Read-Only Execution | DuckDB connection configured with `read_only=True` |
| **Public S3 Bucket Leaks** | AWS Origin Access Control (OAC) | S3 bucket is private; only CloudFront service principal has `s3:GetObject` |
| **Serverless Sandboxing** | Lambda Ephemeral Enclaves | Execution environment isolates processes; non-persistent containers |
| **CORS Exploitation** | Same-Origin CDN Reverse Proxy | Eliminates open wildcard CORS headers (`Access-Control-Allow-Origin: *`) |
| **Automated AI Malpractice** | Mandatory Human Review | Immutable Decision Log requires authenticated human authorization |

---

## 8. Verification & Test Compliance Matrix

The codebase undergoes strict automated verification across both unit and integration levels:
- **Guard Tests (`backend/tests/test_guard.py`):**
  - Blocks SQL injections (`' OR 1=1 --`)
  - Blocks destructive DDL (`DROP TABLE claims`)
  - Blocks data modification DML (`DELETE FROM policies`)
  - Validates complex aggregations (`SELECT line_of_business, AVG(loss_ratio) FROM claims GROUP BY 1`)
- **End-to-End Edge Verification:**
  - Health probe: `curl -I https://d1424yddaoh3b7.cloudfront.net/api/health` returns `200 OK`.
  - Frontend SPA routing: Client-side routing resolves all sub-paths (`/app/overview`, `/app/review`, `/app/ask`, `/app/decisions`, `/app/brief`) without 404 errors via CloudFront custom error response redirection to `/index.html`.
