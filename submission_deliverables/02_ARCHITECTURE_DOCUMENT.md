# 02 — Architecture Document & Diagram Generation Prompt

> **Hackathon Deliverable:** Architecture Document  
> **Project Name:** GoodMan  
> **Live Production System:** [https://d1424yddaoh3b7.cloudfront.net](https://d1424yddaoh3b7.cloudfront.net)  

---

## 🎨 AI Image Generator Prompt: Exact System Architecture

Use this prompt in **Ideogram 2.0**, **Midjourney v6**, **Flux 1.1 Pro**, or **DALL-E 3** to generate an architecture diagram image that matches *exactly* how GoodMan was engineered and deployed on AWS.

---

## 🏛️ System Architecture Specification

### 1. Architectural Philosophy: *"Insights, Never Decisions"*
GoodMan strictly separates probabilistic AI advisory intelligence from human-authorized operational actions:
- **Insights:** Generated through unsupervised anomaly detection, network community algorithms, and guarded natural-language LLMs. Every recommendation is stamped with an **`INSIGHT`** badge.
- **Decisions:** Recorded exclusively by credentialed human adjusters (`Investigate`, `Escalate`, `Dismiss`, `Approve`) and committed to an immutable audit ledger in **Amazon DynamoDB**.

---

### 2. High-Level Topology Diagram

![GoodMan Cloud-Native Architecture](./assets/goodman_architecture.png)

```
                                  [ Users / Claim Adjusters ]
                                               │
                                               ▼
                         AWS CloudFront Global CDN (Edge Caching & TLS)
                             https://d1424yddaoh3b7.cloudfront.net
                                               │
                       ┌───────────────────────┴───────────────────────┐
                       │                                               │
              [ /* Static Routes ]                             [ /api/* API Routes ]
                       │                                               │
                       ▼                                               ▼
          Amazon S3 Static Bucket                         AWS Lambda + Mangum (FastAPI)
         Origin Access Control (OAC)                       Python 3.12 (1024MB Memory)
                       │                                               │
                React 19 + Vite                        ┌───────────────┴───────────────┐
              Tailwind + Recharts                      │                               │
                                                       ▼                               ▼
                                             Embedded Analytics Layer          Agentic AI Chain
                                            DuckDB + SQLite in /tmp        Groq (Qwen 3.8B/Llama 3)
                                             5k Policies / 8k Claims           sqlglot AST Guard
                                                       │                               │
                                                       └───────────────┬───────────────┘
                                                                       ▼
                                                             Amazon DynamoDB Tables
                                                             - claimlens-claims
                                                             - claimlens-decision-logs
```

---

### 3. Component Specifications

#### A. Edge & CDN Layer (Zero-CORS Architecture)
- **AWS CloudFront Distribution ID:** `EM9LTKEWMZEMO`
- **Domain:** `d1424yddaoh3b7.cloudfront.net`
- **Routing Strategy:**
  - Route `/*` ➔ Amazon S3 static bucket (`claimlens-frontend-606114585568`) using CloudFront Origin Access Control (OAC). Direct public S3 access is blocked.
  - Route `/api/*` ➔ AWS Lambda Function URL (`https://6tvv75xy3aeyuckcbffkf6whf40ptayp.lambda-url.ap-south-1.on.aws/`).
  - **Eliminates CORS:** Frontend and backend live under the identical origin. No preflight `OPTIONS` requests, zero cross-origin latency.

#### B. Serverless Application Core (AWS Lambda)
- **Runtime:** Python 3.12 on AWS Lambda (1,024 MB configured memory).
- **Framework:** FastAPI bridged to Lambda with Mangum ASGI adapter.
- **Embedded In-Memory DuckDB:** High-performance vectorized OLAP database pre-loaded with 8,000 synthetic claims and 5,000 policies calibrated against Indian **IRDAI** non-life market data. Queries execute in **<25 milliseconds**.
- **Cold-Start Optimization:** Database files are automatically copied from the deployment package into Lambda’s writable `/tmp/claimlens_data/` scratch directory on cold start. DuckDB `home_directory` is set to `/tmp`, avoiding disk permission crashes and achieving **<850ms cold starts**.

#### C. Guarded Agentic AI (Ask GoodMan)
- **Primary LLM:** Groq Cloud API running `qwen/qwen3.8-27b` and `llama-3.3-70b` for ultra-fast (~300ms) SQL generation.
- **Failover LLM:** Google Gemini API for rate-limit resilience.
- **AST Security Guard:** Every generated SQL string is parsed into an Abstract Syntax Tree using `sqlglot`. It enforces:
  - Strict read-only `SELECT` statements only.
  - Hard rejection of `DROP`, `DELETE`, `INSERT`, `UPDATE`, `ALTER`, or semicolon-chained statements.
  - Table restriction to allowlisted schemas (`claims`, `policies`, `anomalies`).

#### D. Three-Layer Anomaly Detection Pipeline
1. **Layer 1: Deterministic Rules Engine:** Captures early policy claims (<7 days from inception), excessive bill-to-premium ratios (>180% of median), and high-frequency repeat garage visits.
2. **Layer 2: Statistical Isolation Forest:** Scikit-Learn multivariate model detecting subtle high-dimensional statistical outliers across age, sum insured, and claim amounts.
3. **Layer 3: Network Graph Community Detection:** NetworkX & Louvain community detection constructing bipartite networks connecting claimants, agents, garages, and hospitals to isolate hidden fraud rings.

#### E. Persistence & Governance (Amazon DynamoDB)
- **Table `claimlens-claims`:** Stores core operational claim records.
- **Table `claimlens-decision-logs`:** Stores tamper-evident human adjuster decisions (`Investigate`, `Escalate`, `Dismiss`, `Approve`) with timestamps and investigator rationale.
