# GoodMan — Presentation Deck (Pitch Deck Outline & Content)

> **Innovation Hackathon 2026** — Challenge Statement 2: *Insurance Insight Nexus*  
> **Team Name:** BR - Innovators  
> **Project Name:** GoodMan  
> **Live Production System:** [https://d1424yddaoh3b7.cloudfront.net](https://d1424yddaoh3b7.cloudfront.net)  
> **Target Presentation Time:** 5 – 7 Minutes  

---

## 📊 Presentation Overview

This document provides the complete slide-by-slide text, visual layout recommendations, and speaker talk tracks to assemble the official presentation deck (PowerPoint, Keynote, Canva, or Google Slides) for the Innovation Hackathon 2026 judging panel.

```
┌────────────────────────────────────────────────────────────────────────┐
│                        SLIDE DECK TABLE OF CONTENTS                    │
├───────┬──────────────────────────────────┬─────────────────────────────┤
│ Slide │ Title                            │ Theme                       │
├───────┼──────────────────────────────────┼─────────────────────────────┤
│ 1     │ GoodMan: Insurance Insight Nexus │ Title & Vision              │
│ 2     │ The Multi-Crore Blindspot        │ Problem Statement           │
│ 3     │ The Solution: GoodMan            │ Product Overview            │
│ 4     │ 3-Layer Anomaly Detection Engine │ Multi-Modal Fraud AI        │
│ 5     │ Ask GoodMan: Guarded Agentic AI  │ Conversational Analytics    │
│ 6     │ Cloud-Native Serverless Topology │ Zero-CORS Architecture      │
│ 7     │ Human-in-the-Loop Governance     │ Decision Log & Morning Pulse│
│ 8     │ Business Impact, Team & Traction │ Live Demo & Conclusions     │
└───────┴──────────────────────────────────┴─────────────────────────────┘
```

---

## 📑 Slide-by-Slide Content & Script

### Slide 1: Title & Project Identity
- **Visuals:** Dark navy blue background (`#0B132B`), glowing GoodMan logo centered, clean geometric accents.
- **Header:** **GoodMan**
- **Sub-header:** Cloud-Native Intelligence & Guarded Agentic AI for Indian Insurance
- **Key Badges:**
  - `Innovation Hackathon 2026`
  - `Challenge Statement 2: Insurance Insight Nexus`
  - `Team: BR - Innovators`
- **Makers:**
  - Priyanshu Kamal (`priyanshukamal26`)
  - Somya Vishnoi (`Somya-Vishnoi`)
  - Aditya Kumar (`kumaradi9508`)
- **Live Demo Link:** `https://d1424yddaoh3b7.cloudfront.net`
- **Presenter Talk Track:**
  > *"Respected jury and fellow innovators, we are team BR - Innovators, and we are proud to present GoodMan — a cloud-native intelligence platform engineered to revolutionize fraud detection, portfolio trends, and claims analytics for the Indian insurance ecosystem."*

---

### Slide 2: The Multi-Crore Blindspot (Problem Statement)
- **Visuals:** Split comparison graphic: On the left, fragmented spreadsheets and slow SQL queries; on the right, organized fraud rings exploiting the seams.
- **Key Pain Points:**
  1. **Disparate Lines of Business:** Health, Motor, Fire, Marine, and Misc data siloed across legacy platforms.
  2. **Organized Collusion:** Fraud is rarely isolated; it operates in bipartite networks between rogue agents, dishonest repair garages, and compromised medical clinics.
  3. **Brittle Heuristics:** Traditional rule engines throw massive false positive rates, exhausting claim adjusters.
  4. **The AI Trap (Black-Box Liability):** Unguarded AI tools that hallucinate data or make unilateral rejection decisions invite severe legal, ethical, and IRDAI compliance penalties.
- **Presenter Talk Track:**
  > *"In India today, fraudulent and inflated claims drain hundreds of crores annually. But when insurers attempt to modernize, they hit two walls: rules engines that miss sophisticated collusion, and modern generative AI tools that hallucinate facts or make unexplainable black-box decisions. How do we unlock deep intelligence without surrendering human accountability?"*

---

### Slide 3: The Solution — GoodMan
- **Visuals:** High-resolution mockup of the GoodMan Landing Page and Executive Dashboard with the central axiom highlighted in amber gold.
- **Core Philosophy:**
  > **"Insights, Never Decisions."**
- **Three Pillars:**
  1. **Multi-Layer Anomaly Detection:** Rules + Isolation Forest + Graph Community Rings.
  2. **Guarded Agentic AI:** Natural language conversational queries backed by sqlglot AST security and in-memory DuckDB execution.
  3. **Human-in-the-Loop Auditability:** Immutable Decision Log tracking every investigator action directly to AWS DynamoDB.
- **Presenter Talk Track:**
  > *"Enter GoodMan. GoodMan was built upon one non-negotiable principle: 'Insights, never decisions'. GoodMan surfaces mathematical outliers, relationship spikes, and portfolio shifts, but preserves final authority in the hands of human adjusters through an immutable audit trail."*

---

### Slide 4: 3-Layer Anomaly Detection Pipeline
- **Visuals:** Layered architectural diagram showing raw claims flowing through Layer 1, Layer 2, and Layer 3 into a consolidated ensemble score.
- **Layer Breakdown:**
  - **Layer 1: Deterministic Rules Engine**
    - Early claim inception spikes (claim within 7 days of policy start).
    - Claim-to-premium ratio outliers exceeding 180% of line-of-business medians.
  - **Layer 2: Statistical Isolation Forest**
    - Unsupervised multivariate outlier detection across age, sum insured, claim amount, and deductible.
    - Catches subtle anomalies invisible to linear rules.
  - **Layer 3: Network Graph & Louvain Community Detection**
    - NetworkX bipartite graphs linking Policyholder ↔ Agent ↔ Garage ↔ Hospital.
    - Uncovers hidden dense collusion rings and syndicate networks.
- **Presenter Talk Track:**
  > *"Rather than relying on one brittle metric, our anomaly engine runs an ensemble of three independent layers. Layer 1 executes immediate business rules. Layer 2 applies Scikit-Learn Isolation Forests to catch statistical outliers. And Layer 3 constructs bipartite network graphs with Louvain community detection to expose organized rings between agents and garages."*

---

### Slide 5: Ask GoodMan — Guarded Agentic AI
- **Visuals:** Screenshot of the Ask GoodMan chat window showing a natural language prompt, the live answer, and the expanded 'View SQL' drawer.
- **The 4-Stage Agent Pipeline:**
  1. **Query Router:** Formulates strict analytical ANSI SQL using Groq Llama-3 / Qwen inference (~300ms latency).
  2. **sqlglot AST Guardrail:** Syntactically parses the AST. Strictly prohibits `DROP`, `DELETE`, `INSERT`, `UPDATE`, or multiple queries. Allows only read-only `SELECT` against validated tables.
  3. **DuckDB Vectorized Execution:** Executes in-memory against 8,000 claims and 5,000 policies in sub-50 milliseconds.
  4. **Executive Narrator:** Translates verified database rows into an executive summary badged as an **INSIGHT** with complete SQL transparency.
- **Presenter Talk Track:**
  > *"With Ask GoodMan, executives query their entire portfolio in plain English. Unlike generic chatbots that hallucinate numbers, our agent uses an AST security guard powered by sqlglot that mathematically prevents SQL injection and destructive statements. The query executes in-memory with DuckDB, and returns the result with the inspectable SQL query for total transparency."*

---

### Slide 6: Cloud-Native Serverless Architecture
- **Visuals:** CloudFront CDN routing diagram showing Single-Origin, Zero-CORS behavior.
- **Architecture Highlights:**
  - **Edge:** AWS CloudFront CDN (`d1424yddaoh3b7.cloudfront.net`) handling edge caching and TLS 1.3 termination.
  - **Frontend:** React 19 Single Page App hosted on Amazon S3 with private Origin Access Control (OAC).
  - **Backend:** FastAPI running serverless on AWS Lambda (Python 3.12, 1024MB RAM) via Mangum ASGI adapter.
  - **Zero-CORS Engineering:** CloudFront routes static assets (`/*`) to S3 and API requests (`/api/*`) to Lambda under the same domain, permanently banishing browser CORS preflights.
  - **Storage:** DynamoDB for operational claims and immutable decision logs; DuckDB in `/tmp` for ultra-fast analytics.
- **Presenter Talk Track:**
  > *"Under the hood, GoodMan is 100% cloud-native serverless deployed on AWS in the Mumbai ap-south-1 region. By routing both the React SPA and the FastAPI Lambda backend through CloudFront on the exact same domain, we completely eliminated CORS preflight delays and shaved cold starts down to under 850 milliseconds."*

---

### Slide 7: Human-in-the-Loop Governance & Morning Brief
- **Visuals:** Split screen showing the Decision Log table and the automated Executive Morning Brief.
- **Feature Showcase:**
  - **Immutable Decision Log:**
    - Action badges: `Investigate`, `Escalate`, `Dismiss`, `Approve`.
    - Persisted in Amazon DynamoDB with timestamps and adjuster rationale.
    - Provides compliance-ready audit trails for IRDAI regulatory inspections.
  - **Executive Morning Brief:**
    - Synthesizes portfolio health, loss ratio trends, and top 5 priority anomaly claims at the start of every business day.
- **Presenter Talk Track:**
  > *"To ensure compliance with IRDAI guidelines, our Decision Log permanently captures every human action — who investigated, why, and when. And every morning, portfolio leaders receive our automated Morning Brief, providing an instant pulse on portfolio health and high-priority claims before their first cup of coffee."*

---

### Slide 8: Business Impact, Team & Live Access
- **Visuals:** Summary card highlighting key metrics, team badges, and a prominent QR code / URL to the live site.
- **Quantifiable Impact:**
  - **Sub-50ms** analytical query response times.
  - **368** hidden anomalies and collusion rings isolated across 8,000 claims.
  - **100%** open-source & AWS Free Tier compliant (Zero license costs).
- **The Team (BR - Innovators):**
  - **Priyanshu Kamal** — Full-Stack & Cloud Architecture
  - **Somya Vishnoi** — Data Science & Anomaly Modeling
  - **Aditya Kumar** — Product Design & Agentic AI
- **Live URL:** [https://d1424yddaoh3b7.cloudfront.net](https://d1424yddaoh3b7.cloudfront.net)
- **Presenter Talk Track:**
  > *"GoodMan demonstrates that with cloud-native serverless design and rigorous agentic guardrails, we can deliver high-velocity, auditable AI intelligence at near-zero operational cost. We invite you to test our live deployment at d1424yddaoh3b7.cloudfront.net. Thank you!"*

---

## 💡 Anticipated Jury Q&A & Answers

**Q1: How does GoodMan prevent an LLM from hallucinating claim numbers or financial totals?**  
*Answer:* The LLM never calculates numbers directly. The LLM's only role is converting natural language into an ANSI SQL query. That SQL is verified by our `sqlglot` Abstract Syntax Tree security guard, executed directly by DuckDB against verified database tables, and the actual mathematical aggregations are returned verbatim.

**Q2: What happens if Groq or Gemini hits rate limits during peak usage?**  
*Answer:* We built a 4-tier fallback chain: Groq is the primary low-latency engine; if it returns a 429 or timeout, traffic seamlessly shifts to Google Gemini; if unavailable, our in-memory query cache responds; and finally, our deterministic template catalog answers core baseline inquiries without breaking.

**Q3: Why DuckDB inside AWS Lambda instead of a managed database like Amazon RDS or Aurora?**  
*Answer:* Columnar queries over 8,000+ claims take under 20ms in DuckDB without network hops or connection pooling overhead. Because DuckDB is embedded in-memory within the Lambda execution sandbox, it costs $0 in database server provisioning, fitting comfortably inside the AWS Free Tier.
