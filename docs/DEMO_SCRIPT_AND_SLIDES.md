# GoodMan — 5-Minute Video & Presentation Demo Script

> **Hackathon Track:** Challenge Statement 2 — *Insurance Insight Nexus*  
> **Team Name:** BR - Innovators  
> **Target Video Duration:** ~5:00 Minutes  
> **Live Deployed URL:** [https://d1424yddaoh3b7.cloudfront.net](https://d1424yddaoh3b7.cloudfront.net)  
> **Format:** Spoken voiceover + timestamped **[ACTION LINES]** indicating exactly where to click, scroll, and hover on screen.

---

## 🎬 Act 1: The Problem & The Core Philosophy (0:00 – 0:50)

### 🎙️ Spoken Script:
> "Hello everyone, we are team **BR - Innovators**, and today we’re excited to present **GoodMan** — our answer to the *Insurance Insight Nexus* challenge.
>
> In the insurance sector, organizations process massive volumes of disparate records: policies, claims, hospital tie-ups, garage networks, and agents. The core bottleneck isn’t a shortage of data; it’s that discovering emerging risk clusters, collusion rings, and anomalous patterns in real time is painstakingly slow and opaque.
>
> But there’s a deeper trap when applying AI to insurance: automated systems that make unilateral, black-box decisions destroy trust, invite regulatory penalties, and open the door to algorithmic bias.
>
> That’s why we built **GoodMan** on one uncompromising foundation:  
> **'Insights, never decisions.'**  
> GoodMan provides deep, multi-layered statistical and graph intelligence to uncover what matters — but human adjusters always retain final decision authority."

### 🖥️ [ACTION LINES]:
1. Start on the **Landing Page** at `https://d1424yddaoh3b7.cloudfront.net`.
2. Keep the cursor smooth. Highlight the **GoodMan** logo in the top-left navigation.
3. Slowly scroll past the hero headline: *"Fraud detection for here, there and everywhere."*
4. Pause for 3 seconds on the sub-headline: *"GoodMan uses a 3-layer anomaly detection pipeline to surface insights. Never decisions."*
5. Hover over the interactive **Risk Calculator Demo** widget on the right.

---

## 🎬 Act 2: Architecture & Landing Page Walkthrough (0:50 – 1:30)

### 🎙️ Spoken Script:
> "To power high-concurrency analytics without heavy database overhead, we engineered a 100% cloud-native serverless architecture deployed on AWS. 
>
> Our frontend is built with React 19 and Vite, hosted on Amazon S3 behind an AWS CloudFront CDN distribution with Origin Access Control. 
>
> Instead of routing through complex database clusters, our FastAPI backend running on AWS Lambda embeds **DuckDB** as a blazing-fast, read-only vectorized analytical engine over 5,000 synthetic policies and 8,000 claims calibrated against **IRDAI (Insurance Regulatory and Development Authority of India)** benchmarks.
>
> CloudFront acts as a single-origin reverse proxy: static assets and `/api/*` requests flow through the same edge, completely eliminating CORS friction and sub-second cold starts."

### 🖥️ [ACTION LINES]:
1. Click **"Read the docs"** in the Hero section — observe the smooth scroll down to the **Architecture & Agentic AI** section (`#architecture`).
2. Point out the value proposition grid: **Real-time Analytics (DuckDB)**, **3-Layer Detection**, and **Secure Sandbox**.
3. Scroll all the way down to the **Refined Footer**:
   - Briefly hover over the **Project Makers** section: *Priyanshu Kamal, Somya Vishnoi, and Aditya Kumar*.
   - Point out the active links to GitHub and LinkedIn.
4. Scroll back up and click **"Go to Dashboard"** (or **"Log in"**) in the top navbar.

---

## 🎬 Act 3: Executive Overview Dashboard & Trends (1:30 – 2:20)

### 🎙️ Spoken Script:
> "Welcome to the **GoodMan Executive Overview**. 
>
> Right at the top, portfolio executives get an immediate read on portfolio health: 5,000 total policies, 8,000 processed claims, Gross Written Premium of ₹83.3 Crore, and real-time loss ratio and settlement rate metrics.
>
> Down below, our dynamic interactive charts powered by Recharts allow drill-downs across India’s core insurance lines of business — Health, Motor, Fire, Marine, and Miscellaneous — as well as state-by-state claim concentrations.
>
> Because our backend leverages DuckDB column-vector scans directly in memory, queries that would normally take several seconds across transactional databases execute here in less than 50 milliseconds."

### 🖥️ [ACTION LINES]:
1. The app lands on `/app/overview`.
2. Move your cursor across the top KPI band:
   - Highlight **₹83.3Cr Gross Premium**.
   - Highlight **Loss Ratio** and **Settlement Rate**.
   - Highlight **368 Anomalies Flagged**.
3. Click through the Line of Business filter tabs: **Health**, **Motor**, **Fire**, **Marine**.
4. Hover over the **Monthly Claims & Loss Ratio Trend** chart to show live tooltips with dynamic data points.
5. Scroll down slightly to showcase the state breakdown and policy distribution charts.

---

## 🎬 Act 4: The 3-Layer Anomaly Detection Review Queue (2:20 – 3:15)

### 🎙️ Spoken Script:
> "Next, let’s navigate to the heart of our fraud detection engine: the **Review Queue**.
>
> Traditional fraud systems rely purely on rigid, brittle if-else rules. GoodMan runs a **Three-Layer Anomaly Detection Pipeline**:
>
> 1. **Layer 1: The Rules Engine** checks for interpretable flags like claims filed within days of policy inception, or claim amounts that drastically exceed historical line-of-business averages.
> 2. **Layer 2: An Isolation Forest ML model** catches multi-variate statistical outliers that rules miss.
> 3. **Layer 3: A Graph Community Detection Engine** built with NetworkX and the Louvain algorithm uncovers hidden collusion rings between corrupt agents, garages, and medical centers.
>
> Every flagged claim is given an ensemble anomaly score and clearly tagged with the yellow **INSIGHT** badge. Notice how the UI never says 'Fraudulent' or 'Rejected' — it highlights the evidence so the adjuster can investigate."

### 🖥️ [ACTION LINES]:
1. In the sidebar, click on **Review Queue** (`/app/review`).
2. Show the ranked list of claims sorted by anomaly score.
3. Click on the first high-risk claim (e.g., `Score: 0.89` or `0.76`).
4. In the expanded detail modal or drawer:
   - Point out the **Layer Breakdown**: Rules Score, Isolation Forest Score, and Graph Community Score.
   - Point out the specific suspicious indicators (e.g., *Early claim submission*, *Collusion ring connection*).
5. Hover over the **INSIGHT** badge to reinforce the design principle.

---

## 🎬 Act 5: Ask GoodMan — Guarded Agentic AI (3:15 – 4:05)

### 🎙️ Spoken Script:
> "Now let’s look at our flagship Agentic AI feature: **Ask GoodMan**.
>
> Non-technical leaders shouldn't need to write complex SQL to understand their claims data. Ask GoodMan allows natural language queries, but unlike standard wrappers that hallucinate numbers, GoodMan uses a **deterministic 4-stage Agent Chain**:
>
> When I type a question like *'What is the total claim amount?'* or *'Which line of business has the highest loss ratio?'*:
> 1. The query hits **Groq** running lightning-fast Llama-3 / Qwen inference to generate ANSI SQL.
> 2. That SQL passes through an AST security guard powered by **sqlglot**, which strictly verifies allowlisted SELECT statements and blocks any destructive command or statement injection.
> 3. The query executes against our in-memory DuckDB engine.
> 4. Finally, the LLM translates the query output into an executive summary, complete with the inspectable SQL query used."

### 🖥️ [ACTION LINES]:
1. Click **Ask GoodMan** in the sidebar (`/app/ask`).
2. Point out the clean chat interface and suggested starter queries.
3. Click on the suggestion: **'What is the overall loss ratio?'** (or type: *'What is the total claim amount?'*).
4. Hit **Send** (watch the live streaming/response return in under 1 second).
5. Once the message appears:
   - Highlight the text summary.
   - Click on the **'View SQL'** accordion button beneath the answer to show the exact validated SQL query generated by the agent.
   - Highlight the **INSIGHT** badge and the `via groq` badge on the response bubble.

---

## 🎬 Act 6: Immutable Decision Log & Morning Brief (4:05 – 4:40)

### 🎙️ Spoken Script:
> "To close the loop between insight and action, we built the **Decision Log**.
>
> When a human investigator reviews an insight, they record an official action: *Investigate, Escalate, Dismiss, or Approve*, along with their written rationale. 
> This creates an immutable, auditable operational ledger stored directly in AWS DynamoDB and SQLite.
>
> And every morning at 8:00 AM, claim directors receive the **Morning Brief** — an automated, synthesized executive pulse summarizing portfolio loss ratio trends, shift directions, and top priority claims requiring review today."

### 🖥️ [ACTION LINES]:
1. Click **Decision Log** in the sidebar (`/app/decisions`).
2. Show the top stats: *Total Decisions, Investigate, Escalate, Dismiss, Approve*.
3. Show the ledger items with reviewer name, decision badge, claim ID, and rationale timestamp.
4. Click **Morning Brief** in the sidebar (`/app/brief`).
5. Scroll through the generated daily briefing narrative and the top 5 prioritized anomaly items for the day.

---

## 🎬 Act 7: Conclusion & Wrap-Up (4:40 – 5:00)

### 🎙️ Spoken Script:
> "Finally, clicking the **GoodMan logo** in the sidebar brings us smoothly back to the public portal.
>
> With sub-second vector queries, zero-CORS CloudFront distribution, deterministic Agentic AI guardrails, and human-in-the-loop auditability, **GoodMan** delivers the next-generation foundation for Indian insurance analytics.
>
> Thank you, and we welcome your questions!"

### 🖥️ [ACTION LINES]:
1. Click the **GoodMan logo** in the sidebar.
2. The browser navigates smoothly back to the home landing page (`/`).
3. Scroll to the footer, spotlighting the makers and the hackathon submission tag.
4. Hold on the clean GoodMan hero banner for the final 3 seconds. Fade out!

---

## 📋 Accompanying Slide Deck Structure (For Demo PPT)

If you are creating a companion PowerPoint / Google Slides deck for your submission, use this 7-slide structure:

| Slide # | Slide Title | Key Bullet Points to Put on Slide |
| :--- | :--- | :--- |
| **Slide 1** | **GoodMan: Insurance Insight Nexus** | • Team: BR - Innovators (Priyanshu Kamal, Somya Vishnoi, Aditya Kumar)<br>• Challenge Statement 2: Insurance Insight Nexus<br>• Core Philosophy: *"Insights, never decisions"* |
| **Slide 2** | **The Industry Problem** | • Fragmented data across Health, Motor, Fire, Marine policies<br>• Sophisticated fraud rings & collusion between agents and garages<br>• Black-box AI risks & regulatory accountability |
| **Slide 3** | **Cloud-Native Architecture** | • AWS CloudFront CDN (Zero-CORS Edge reverse proxy)<br>• AWS S3 (OAC Private Static React 19 Frontend)<br>• AWS Lambda + FastAPI + Mangum Serverless Backend<br>• In-memory DuckDB + SQLite analytics engine |
| **Slide 4** | **3-Layer Fraud & Anomaly Engine** | • Layer 1: Rule Engine (Inception spikes, bill ratios)<br>• Layer 2: Isolation Forest (High-dimensional statistical outliers)<br>• Layer 3: Network Graph / Louvain Community Detection (Collusion rings) |
| **Slide 5** | **Ask GoodMan: Agentic AI Workflow** | • Natural Language to SQL pipeline<br>• sqlglot AST security guardrail (100% defense against destructive SQL)<br>• 4-tier fallback: Groq (Llama-3/Qwen) → Gemini → Cache → Template |
| **Slide 6** | **Human-in-the-Loop Governance** | • Immutable Decision Log ledger (Recorded by human adjusters)<br>• Automated Morning Brief executive synthesis<br>• Calibrated with IRDAI Indian non-life insurance benchmarks |
| **Slide 7** | **Live Demo & Deployment** | • Live URL: `https://d1424yddaoh3b7.cloudfront.net`<br>• Open-source compliant & 100% AWS Free Tier eligible |
