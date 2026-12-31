# GoodMan — 5-Minute Demo Video Script & Action Cues

> **Hackathon Track:** Challenge Statement 2 — *Insurance Insight Nexus*  
> **Team Name:** BR - Innovators  
> **Target Video Length:** 5 Minutes (0:00 – 5:00)  
> **Live Production System:** [https://d1424yddaoh3b7.cloudfront.net](https://d1424yddaoh3b7.cloudfront.net)  
> **Format:** Spoken voiceover + timestamped **[ACTION LINES]** detailing exact on-screen cursor movements, clicks, and page transitions.

---

## 🎥 Recording & Audio Setup Checklist
- **Screen Resolution:** 1920x1080 (Full HD, 16:9 aspect ratio).
- **Browser:** Chrome or Brave in Full Screen (F11), bookmarks bar hidden, zoom at 100%.
- **Audio:** Clear USB / condenser microphone with noise cancellation.
- **Pacing:** Smooth, confident narration. Never rush mouse movements; pause for half a second before each click.

---

## ⏱️ Timeline & Scene Breakdown

```
0:00 ─── 0:50   Act 1: Problem Statement & Philosophy ("Insights, never decisions")
0:50 ─── 1:30   Act 2: Cloud-Native Architecture & Landing Page Walkthrough
1:30 ─── 2:20   Act 3: Executive Overview Dashboard & IRDAI Trends
2:20 ─── 3:15   Act 4: 3-Layer Anomaly Detection Review Queue
3:15 ─── 4:05   Act 5: Ask GoodMan (Guarded Agentic AI Natural Language Analyst)
4:05 ─── 4:40   Act 6: Immutable Decision Log & Executive Morning Brief
4:40 ─── 5:00   Act 7: Conclusion, Maker Credits & Wrap-Up
```

---

## 🎬 Act 1: Problem Statement & Philosophy (0:00 – 0:50)

### 🎙️ Spoken Voiceover:
> *"Hello everyone! We are team **BR - Innovators**, and today we’re excited to introduce **GoodMan** — our solution for Challenge Statement 2: the **Insurance Insight Nexus**.
>
> In the insurance sector, organizations process massive volumes of disparate records across Health, Motor, Fire, and Marine policies. The bottleneck isn’t a shortage of data; it’s that uncovering emerging risk clusters, collusion syndicates, and fraudulent spikes in real time is painstakingly slow and opaque.
>
> But there is a dangerous trap when applying modern AI to insurance: black-box systems that make unilateral, automated decisions destroy consumer trust, invite regulatory penalties, and violate compliance standards.
>
> That’s why GoodMan was built upon one uncompromising foundation:  
> **'Insights, never decisions.'**  
> GoodMan equips teams with multi-layered statistical and graph intelligence to uncover what matters — but human adjusters always retain final decision authority."*

### 🖥️ Screen [ACTION LINES]:
1. Start recording directly on the **Landing Page**: `https://d1424yddaoh3b7.cloudfront.net`.
2. Hold steady on the navbar with the **GoodMan** logo in the top left.
3. Smoothly scroll past the main headline: *"Fraud detection for here, there and everywhere."*
4. Pause for 3 seconds on the sub-headline: *"GoodMan uses a 3-layer anomaly detection pipeline to surface insights. Never decisions."*
5. Hover over the interactive **Risk Calculator Demo** widget on the right to demonstrate UI responsiveness.

---

## 🎬 Act 2: Architecture & Landing Page Walkthrough (0:50 – 1:30)

### 🎙️ Spoken Voiceover:
> *"To support real-time analytical queries without expensive database clusters, we built a 100% cloud-native serverless architecture deployed on AWS in the Mumbai region. 
>
> Our frontend is crafted with React 19 and Vite, hosted on Amazon S3 behind an AWS CloudFront CDN distribution with Origin Access Control. 
>
> Instead of routing through complex database servers, our FastAPI backend on AWS Lambda embeds **DuckDB** as a blazing-fast, read-only vectorized analytical engine over 5,000 policies and 8,000 claims calibrated against **IRDAI** benchmarks.
>
> CloudFront acts as a single-origin reverse proxy: both the static React SPA and the `/api/*` endpoints share the exact same domain, eliminating CORS preflight friction and delivering sub-second cold starts."*

### 🖥️ Screen [ACTION LINES]:
1. Click **"Read the docs"** in the Hero section — observe the smooth animated scroll down to the **Architecture & Agentic AI** section (`#architecture`).
2. Point the mouse to the three feature cards: **Real-time Analytics (DuckDB)**, **3-Layer Detection**, and **Secure Sandbox**.
3. Scroll down to the **Footer**:
   - Hover briefly over the **Project Makers** section: *Priyanshu Kamal, Somya Vishnoi, and Aditya Kumar*.
   - Spotlight the active GitHub and LinkedIn badges.
4. Scroll back to the top and click **"Go to Dashboard"** (or **"Log in"**).

---

## 🎬 Act 3: Executive Overview Dashboard & Trends (1:30 – 2:20)

### 🎙️ Spoken Voiceover:
> *"Welcome to the **GoodMan Executive Overview**. 
>
> Right at the top, portfolio leaders get an immediate pulse on portfolio health: 5,000 total policies, 8,000 processed claims, Gross Written Premium of ₹83.3 Crore, and real-time loss ratio and settlement rate metrics.
>
> Down below, dynamic interactive charts powered by Recharts allow instant drill-downs across India’s core insurance lines of business — Health, Motor, Fire, Marine, and Miscellaneous — as well as state-by-state claim concentrations.
>
> Because our backend leverages DuckDB column-vector scans directly in memory, queries that would normally take several seconds across transactional databases execute here in less than 50 milliseconds."*

### 🖥️ Screen [ACTION LINES]:
1. The app loads `/app/overview`.
2. Move the cursor across the top KPI cards:
   - Highlight **₹83.3Cr Gross Premium**.
   - Highlight **Loss Ratio** and **Settlement Rate**.
   - Highlight **368 Anomalies Flagged**.
3. Click through the Line of Business filter tabs: **Health**, **Motor**, **Fire**, **Marine**.
4. Hover over the **Monthly Claims & Loss Ratio Trend** area chart to display live tooltips with dynamic data points.
5. Scroll down to highlight the geographic state distribution chart.

---

## 🎬 Act 4: 3-Layer Anomaly Detection Review Queue (2:20 – 3:15)

### 🎙️ Spoken Voiceover:
> *"Next, let’s navigate to our fraud detection powerhouse: the **Review Queue**.
>
> Traditional fraud systems rely on rigid if-else rules. GoodMan runs a **Three-Layer Anomaly Detection Pipeline**:
>
> 1. **Layer 1: The Rules Engine** checks for interpretable flags like claims filed within days of policy inception, or claim amounts that drastically exceed historical line-of-business averages.
> 2. **Layer 2: An Isolation Forest ML model** catches multi-variate statistical outliers that rules miss.
> 3. **Layer 3: A Graph Community Detection Engine** built with NetworkX and the Louvain algorithm uncovers hidden collusion rings between corrupt agents, garages, and medical centers.
>
> Every flagged claim is given an ensemble anomaly score and clearly tagged with the yellow **INSIGHT** badge. Notice how the UI never says 'Fraudulent' or 'Rejected' — it highlights the evidence so the adjuster can investigate."*

### 🖥️ Screen [ACTION LINES]:
1. Click **Review Queue** in the left sidebar (`/app/review`).
2. Show the ranked table of flagged claims sorted by anomaly score.
3. Click on the first high-risk claim to open the inspection drawer.
4. Point out the **Layer Breakdown**:
   - Rules Score (e.g. 0.85)
   - Isolation Forest Score (e.g. 0.72)
   - Graph Community Score (e.g. 0.90)
5. Highlight the specific suspicious indicators (*Early claim submission*, *Collusion ring connection*).
6. Hover over the **INSIGHT** badge to reinforce the core philosophy.

---

## 🎬 Act 5: Ask GoodMan — Guarded Agentic AI (3:15 – 4:05)

### 🎙️ Spoken Voiceover:
> *"Now let’s look at our flagship Agentic AI feature: **Ask GoodMan**.
>
> Non-technical executives shouldn't have to write SQL to explore their data. Ask GoodMan allows natural language queries, but unlike standard wrappers that hallucinate numbers, GoodMan uses a **deterministic 4-stage Agent Chain**:
>
> When I type a question like *'What is the overall loss ratio?'* or *'What is the total claim amount?'*:
> 1. The query hits **Groq** running lightning-fast Llama-3 / Qwen inference to generate ANSI SQL.
> 2. That SQL passes through an AST security guard powered by **sqlglot**, which strictly verifies allowlisted SELECT statements and blocks any destructive command or statement injection.
> 3. The query executes against our in-memory DuckDB engine.
> 4. Finally, the LLM translates the query output into an executive summary, complete with the inspectable SQL query used."*

### 🖥️ Screen [ACTION LINES]:
1. Click **Ask GoodMan** in the sidebar (`/app/ask`).
2. Show the suggested starter queries.
3. Click on the starter prompt: **'What is the overall loss ratio?'** (or type: *'What is the total claim amount?'*).
4. Hit **Send** — watch the answer return in sub-second time.
5. In the response message:
   - Highlight the text narrative.
   - Click the **'View SQL'** dropdown button beneath the response to show the exact validated SQL statement generated by the agent.
   - Point out the **INSIGHT** badge and the `via groq` engine tag.

---

## 🎬 Act 6: Immutable Decision Log & Morning Brief (4:05 – 4:40)

### 🎙️ Spoken Voiceover:
> *"To close the loop between insight and action, we built the **Decision Log**.
>
> When a human investigator reviews an insight, they record an official action: *Investigate, Escalate, Dismiss, or Approve*, along with their written rationale. 
> This creates an immutable, auditable operational ledger stored directly in AWS DynamoDB and SQLite.
>
> And every morning at 8:00 AM, claim directors receive the **Morning Brief** — an automated, synthesized executive pulse summarizing portfolio loss ratio trends, shift directions, and top priority claims requiring review today."*

### 🖥️ Screen [ACTION LINES]:
1. Click **Decision Log** in the sidebar (`/app/decisions`).
2. Show the KPI summary counts: *Total Decisions, Investigate, Escalate, Dismiss, Approve*.
3. Scroll through the ledger entries showing adjuster names, claim IDs, and timestamps.
4. Click **Morning Brief** in the sidebar (`/app/brief`).
5. Scroll through the generated daily briefing narrative and the prioritized anomaly action items.

---

## 🎬 Act 7: Conclusion & Maker Credits (4:40 – 5:00)

### 🎙️ Spoken Voiceover:
> *"Finally, clicking the **GoodMan logo** in the sidebar brings us smoothly back to the public portal.
>
> With sub-second vector queries, zero-CORS CloudFront distribution, deterministic Agentic AI guardrails, and human-in-the-loop auditability, **GoodMan** delivers the next-generation foundation for Indian insurance analytics.
>
> Built with pride by Priyanshu Kamal, Somya Vishnoi, and Aditya Kumar. Thank you!"*

### 🖥️ Screen [ACTION LINES]:
1. Click the **GoodMan logo** at the top of the sidebar.
2. The browser navigates smoothly back to the home landing page (`/`).
3. Scroll to the footer, spotlighting the maker profiles and team name **BR - Innovators**.
4. Hold on the hero section for the final 3 seconds. Fade out!
