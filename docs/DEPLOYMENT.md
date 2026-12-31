# DEPLOYMENT.md — GoodMan Cloud Deployment Guide

> **Live Application URL**: [https://d1424yddaoh3b7.cloudfront.net](https://d1424yddaoh3b7.cloudfront.net)  
> **Backend Endpoint**: [https://6tvv75xy3aeyuckcbffkf6whf40ptayp.lambda-url.ap-south-1.on.aws/](https://6tvv75xy3aeyuckcbffkf6whf40ptayp.lambda-url.ap-south-1.on.aws/)  
> **AWS Region**: `ap-south-1` (Mumbai)  
> **Target Track**: Challenge Statement 2 — *Insurance Insight Nexus*  
> **Team**: BR - Innovators

---

## 🏗️ Architecture Blueprint

```
[ End User / Browser ]
           │
           ▼
[ AWS CloudFront CDN ] (d1424yddaoh3b7.cloudfront.net)
   ├── /*        ──> [ Amazon S3 Bucket ] (claimlens-frontend-606114585568) with OAC
   └── /api/*    ──> [ AWS Lambda Function URL ] (FastAPI Backend, Python 3.12)
                           ├── Embedded In-Memory DuckDB (Vectorized Analytics)
                           ├── Embedded SQLite (Transactional Operational DB)
                           ├── Agentic AI Engine (Groq Qwen 3.8B/Llama-3 + sqlglot guard)
                           └── AWS DynamoDB (claimlens-claims & claimlens-decision-logs)
```

---

## 🔑 Critical Gotchas & Architectural Solutions

### 1. Zero-CORS Single-Origin Routing
- **Problem**: When the frontend on CloudFront calls a separate Lambda Function URL domain, browsers enforce strict cross-origin policies (CORS preflight failures, duplicate header rejections).
- **Solution**: CloudFront is configured with **two Origins**:
  - Default origin (`/*`): Amazon S3 bucket storing the bundled React SPA.
  - Custom origin (`/api/*`): AWS Lambda Function URL.
- **Outcome**: The entire web app operates on the same domain (`d1424yddaoh3b7.cloudfront.net`), completely bypassing CORS issues.

### 2. Lambda Package Size Constraints (250 MB Unzipped Limit)
- **Problem**: Standard data science libraries (`scipy`, `pandas`, `scikit-learn`) push serverless zip builds beyond the 250 MB AWS Lambda hard ceiling.
- **Solution**: In GoodMan, 8,000 synthetic records and 3-layer anomaly detection scores are pre-seeded into high-performance `claimlens.db` and `analytics.duckdb`. DuckDB handles all analytical aggregations natively without `pandas`. Unused heavy packages were removed, dropping package size to **147.25 MB unzipped** (46.8 MB zipped).

### 3. Serverless Environment `/tmp` Directory
- **Problem**: In AWS Lambda, only the `/tmp` directory is writable. DuckDB also requires a defined `home_directory` to avoid IO errors in sandboxed containers.
- **Solution**: The backend automatically copies prebuilt database artifacts to `/tmp/claimlens_data/` on cold-start and sets `SET home_directory = '/tmp'`, guaranteeing sub-second startup times without regenerating data.

---

## 🛠️ Step-by-Step Deployment Guide

### Prerequisites
1. **AWS CLI** configured with deployment permissions:
   ```bash
   aws configure
   # Default region: ap-south-1
   ```
2. **AWS SAM CLI** installed (`sam --version >= 1.160.0`).
3. **Node.js (v18+)** and **Python 3.12**.

---

### Step 1: Provision DynamoDB Tables
Provision two on-demand DynamoDB tables in `ap-south-1`:
```bash
# 1. Claims Table
aws dynamodb create-table \
    --table-name claimlens-claims \
    --attribute-definitions AttributeName=claim_id,AttributeType=S \
    --key-schema AttributeName=claim_id,KeyType=HASH \
    --billing-mode PAY_PER_REQUEST \
    --region ap-south-1

# 2. Decision Log Table
aws dynamodb create-table \
    --table-name claimlens-decision-logs \
    --attribute-definitions AttributeName=query_hash,AttributeType=S \
    --key-schema AttributeName=query_hash,KeyType=HASH \
    --billing-mode PAY_PER_REQUEST \
    --region ap-south-1
```

---

### Step 2: Build & Deploy Backend (FastAPI on AWS Lambda)
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Build the Serverless Application Model (SAM) bundle:
   ```bash
   sam build
   ```
3. Deploy the CloudFormation stack to AWS:
   ```bash
   sam deploy --stack-name claimlens-backend-stack \
              --resolve-s3 \
              --capabilities CAPABILITY_IAM \
              --region ap-south-1 \
              --no-confirm-changeset
   ```
4. Verify backend health:
   ```bash
   curl https://6tvv75xy3aeyuckcbffkf6whf40ptayp.lambda-url.ap-south-1.on.aws/api/health
   # Expected output: {"status":"healthy","service":"GoodMan"}
   ```

---

### Step 3: Provision Frontend Storage & CDN (S3 + CloudFront)

1. **Create S3 Bucket**:
   ```bash
   aws s3api create-bucket \
       --bucket claimlens-frontend-606114585568 \
       --region ap-south-1 \
       --create-bucket-configuration LocationConstraint=ap-south-1
   ```

2. **Create Origin Access Control (OAC)**:
   ```bash
   aws cloudfront create-origin-access-control \
       --origin-access-control-config "Name=claimlens-oac,Description=OAC for S3,SigningProtocol=sigv4,SigningBehavior=always,OriginAccessControlOriginType=s3"
   ```

3. **Deploy CloudFront Distribution with Custom `/api/*` Behavior**:
   - Use `cloudfront_config_updated.json` mapping S3 to root (`/*`) and Lambda to `/api/*`.
   ```bash
   aws cloudfront create-distribution --distribution-config file://cloudfront_config_updated.json
   ```

4. **Attach S3 Bucket Policy**:
   Allow CloudFront's service principal to read from the private S3 bucket (`s3_bucket_policy.json`).
   ```bash
   aws s3api put-bucket-policy --bucket claimlens-frontend-606114585568 --policy file://s3_bucket_policy.json
   ```

---

### Step 4: Build & Deploy Frontend
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Build production assets with Vite:
   ```bash
   npm run build
   ```
3. Sync build directory to S3:
   ```bash
   aws s3 sync dist/ s3://claimlens-frontend-606114585568/ --delete
   ```
4. Invalidate CloudFront cache across global edge servers:
   ```bash
   aws cloudfront create-invalidation --distribution-id EM9LTKEWMZEMO --paths "/*"
   ```

---

## 🚦 End-to-End Production Verification

Run the following test matrix to confirm production readiness:

| Endpoint / Action | Expected Result | Verified Status |
| :--- | :--- | :---: |
| `GET https://d1424yddaoh3b7.cloudfront.net` | Loads GoodMan Landing Page | ✅ Pass |
| `GET /app/overview` | Loads Executive KPIs & Loss Ratio Trends | ✅ Pass |
| `GET /app/review` | Ranks 3-layer anomaly detection queue | ✅ Pass |
| `POST /api/ask` (`"What is the total claim amount?"`) | Returns Groq Qwen/Llama SQL + Natural narrative | ✅ Pass |
| `POST /api/decisions` & `GET /api/decisions/` | Writes decision to operational ledger | ✅ Pass |
| `GET /api/brief/morning` | Generates Morning Brief executive summary | ✅ Pass |
