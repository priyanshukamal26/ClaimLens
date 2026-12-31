# 06 — AWS Serverless Deployment Guide & Environment Variables

> **Hackathon Deliverable:** Deployment Guide  
> **Target Environment:** AWS `ap-south-1` (Mumbai)  
> **Live Production System:** [https://d1424yddaoh3b7.cloudfront.net](https://d1424yddaoh3b7.cloudfront.net)  

---

## 🔑 Complete Environment Variables & Configuration Listing

### 1. Backend Environment Variables (AWS Lambda & Local)

These environment variables configure the FastAPI serverless application. In AWS Lambda, these are defined in `backend/template.yaml` under `Properties.Environment.Variables`:

| Variable Name | Required | Default / Production Value | Description |
| :--- | :---: | :--- | :--- |
| `GROQ_API_KEY` | **Yes** | `<YOUR_GROQ_API_KEY>` | API key for Groq Cloud running low-latency Qwen 2.5 / Llama 3 models. |
| `GEMINI_API_KEY` | Optional | `AIzaSy...` (Optional failover) | Fallback LLM API key if Groq hits rate limit or quota ceilings. |
| `APP_ENV` | No | `production` | Application execution environment (`development` or `production`). |
| `AWS_DEFAULT_REGION` | **Yes** | `ap-south-1` | Target AWS region for DynamoDB and Lambda execution. |
| `DYNAMODB_CLAIMS_TABLE` | **Yes** | `claimlens-claims` | DynamoDB table name for storing raw and enriched claim records. |
| `DYNAMODB_DECISION_LOGS_TABLE` | **Yes** | `claimlens-decision-logs` | DynamoDB table name for recording immutable human adjuster decisions. |
| `LOCAL_DB_PATH` | No | `/tmp/claimlens_data/claimlens.db` | Destination path for operational SQLite database in Lambda's writable `/tmp` filesystem. |
| `DUCKDB_PATH` | No | `/tmp/claimlens_data/analytics.duckdb` | Destination path for vectorized analytical DuckDB file in `/tmp`. |

---

### 2. Frontend Environment Variables (`frontend/.env.production`)

| Variable Name | Required | Value in Production | Purpose |
| :--- | :---: | :--- | :--- |
| `VITE_API_BASE_URL` | No | *(Empty string)* | **Leave blank in production.** Leaving this blank forces all API requests to use relative URLs (`/api/...`), leveraging CloudFront's same-origin reverse proxy and eliminating CORS. |

For local testing (`frontend/.env.development` or `.env.local`):
```bash
VITE_API_BASE_URL=http://localhost:8000
```

---

### 3. CI/CD GitHub Repository Secrets

Configured in **GitHub ➔ Settings ➔ Secrets and variables ➔ Actions**:

| Secret Key | Description |
| :--- | :--- |
| `AWS_ACCESS_KEY_ID` | IAM deployment user access key ID with CloudFormation, Lambda, S3, and CloudFront privileges. |
| `AWS_SECRET_ACCESS_KEY` | IAM deployment user secret access key. |

---

## 🏗️ Step-by-Step AWS Infrastructure Setup

### Step 1: Provision DynamoDB Tables
Execute via AWS CLI:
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

### Step 2: Build & Deploy Backend (AWS SAM)

1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Build the Serverless Application Model bundle:
   ```bash
   sam build
   ```
3. Deploy to AWS CloudFormation:
   ```bash
   sam deploy --stack-name claimlens-backend-stack \
              --resolve-s3 \
              --capabilities CAPABILITY_IAM \
              --region ap-south-1 \
              --no-confirm-changeset
   ```
4. Copy the generated **Lambda Function URL** from the output:
   `https://6tvv75xy3aeyuckcbffkf6whf40ptayp.lambda-url.ap-south-1.on.aws/`

---

### Step 3: Provision S3 Bucket & Origin Access Control (OAC)

1. Create a private S3 bucket in `ap-south-1`:
   ```bash
   aws s3 mb s3://claimlens-frontend-606114585568 --region ap-south-1
   ```
2. Block all direct public access:
   ```bash
   aws s3api put-public-access-block \
       --bucket claimlens-frontend-606114585568 \
       --public-access-block-configuration "BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true"
   ```

---

### Step 4: Configure CloudFront CDN Distribution (Zero-CORS Setup)

Create or update the CloudFront distribution with **two origins**:

1. **Origin 1 (S3 Bucket):**
   - Domain: `claimlens-frontend-606114585568.s3.ap-south-1.amazonaws.com`
   - OAC Enabled: Allow CloudFront service principal to read bucket via S3 bucket policy.
2. **Origin 2 (Lambda Function URL):**
   - Domain: `6tvv75xy3aeyuckcbffkf6whf40ptayp.lambda-url.ap-south-1.on.aws`
   - Protocol: HTTPS Only
3. **Behaviors:**
   - Default (`/*`): Points to Origin 1 (S3).
   - `/api/*`: Points to Origin 2 (Lambda).
     - Cache Policy: `CachingDisabled`
     - Origin Request Policy: `AllViewerExceptHostHeader`
4. **SPA Custom Error Response:**
   - HTTP Error Code: `403` and `404` ➔ Response Page Path: `/index.html`, HTTP Response Code: `200`.

---

### Step 5: Build & Deploy Frontend

```bash
cd frontend
npm ci
npm run build
aws s3 sync dist/ s3://claimlens-frontend-606114585568/ --delete
aws cloudfront create-invalidation --distribution-id EM9LTKEWMZEMO --paths "/*"
```

---

## 🔍 Post-Deployment Verification Commands

Run these quick health checks to verify your deployment is 100% operational:

```bash
# 1. Check API Liveness via CloudFront
curl -s https://d1424yddaoh3b7.cloudfront.net/api/health
# Expected: {"status":"healthy","service":"GoodMan"}

# 2. Check Portfolio KPIs
curl -s https://d1424yddaoh3b7.cloudfront.net/api/trends/overview

# 3. Check Decision Log
curl -s https://d1424yddaoh3b7.cloudfront.net/api/decisions
```
