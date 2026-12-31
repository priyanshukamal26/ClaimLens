# 03 — CI/CD Pipeline & Pipeline Diagram Generation Prompt

> **Hackathon Deliverable:** CI/CD Pipeline  
> **Platform:** GitHub Actions  
> **Target Environment:** AWS (CloudFront + S3 + Lambda)  

---

## 🎨 AI Image Generator Prompt: CI/CD Pipeline Flowchart

Use this prompt in **Ideogram 2.0**, **Midjourney v6**, **Flux 1.1 Pro**, or **DALL-E 3** to generate an automated DevOps CI/CD pipeline flowchart diagram image.

### 📝 Prompt (Copy-Paste Directly into Image Generator):
```text
A modern 3D isometric DevOps CI/CD pipeline flowchart on a dark slate tech background (#0B132B). 

The pipeline flows horizontally from left to right through connected glowing cybernetic processing stages linked with luminous cyan and electric blue conduits:

Stage 1: A glowing purple GitHub octocat node labeled "Git Push (main branch)".
Stage 2: A dark blue test container labeled "Pytest Security Guard Suite" with a green checkmark showing "34/34 Tests Passed (AST SQL Guard)".
Stage 3: A glowing green build node labeled "Vite React 19 Build" with a badge "Bundle Generated in 555ms".
Stage 4: An orange AWS gear icon labeled "AWS SAM CLI Build & Deploy" deploying to "AWS Lambda Function".
Stage 5: A blue cloud storage bucket labeled "Amazon S3 Sync" uploading "dist/ SPA assets".
Stage 6: A glowing global distribution network labeled "AWS CloudFront Invalidation" clearing edge cache paths "/*".
Stage 7: A glowing emerald victory beacon labeled "Production Live (d1424yddaoh3b7.cloudfront.net)".

High-end DevOps pipeline visualization, clean glowing node labels, frosted glass cards, vibrant futuristic tech lighting, 8k resolution, 16:9 widescreen --ar 16:9
```

---

## ⚙️ Automated GitHub Actions Workflow (`.github/workflows/deploy.yml`)

![GoodMan CI/CD Pipeline Flowchart](./assets/goodman_cicd_pipeline.jpg)

The repository contains a production-ready, zero-touch deployment pipeline configured to trigger automatically on pushes to the `main` branch:

```yaml
name: GoodMan CI/CD Pipeline

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  id-token: write
  contents: read

jobs:
  test-and-lint:
    name: 1. Test & Validate (Security Guard & UI Build)
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Code
        uses: actions/checkout@v4

      - name: Set up Python 3.12
        uses: actions/setup-python@v5
        with:
          python-version: "3.12"

      - name: Run Backend Tests & Hostile SQL Injection Suite
        working-directory: backend
        run: |
          python -m pip install --upgrade pip
          pip install -r requirements.txt pytest
          python -m pytest tests/test_guard.py -v

      - name: Set up Node.js 20
        uses: actions/setup-node@v4
        with:
          node-version: "20"

      - name: Verify Frontend Compilation
        working-directory: frontend
        run: |
          npm ci
          npx vite build

  deploy-aws:
    name: 2. Deploy to AWS (CloudFront + S3 + Lambda)
    needs: test-and-lint
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - name: Checkout Code
        uses: actions/checkout@v4

      - name: Configure AWS Credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: ap-south-1

      # Backend Serverless Deploy via AWS SAM
      - name: Install AWS SAM CLI
        uses: aws-actions/setup-sam@v2
        with:
          use-installer: true

      - name: Build & Deploy Backend Lambda
        working-directory: backend
        run: |
          sam build
          sam deploy --stack-name claimlens-backend-stack \
                     --resolve-s3 \
                     --capabilities CAPABILITY_IAM \
                     --region ap-south-1 \
                     --no-confirm-changeset

      # Frontend Build & Deploy to S3 + CloudFront
      - name: Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: "20"

      - name: Build Frontend for Production
        working-directory: frontend
        run: |
          npm ci
          npm run build

      - name: Sync Frontend Assets to S3
        working-directory: frontend
        run: |
          aws s3 sync dist/ s3://claimlens-frontend-606114585568/ --delete

      - name: Invalidate CloudFront CDN Cache
        run: |
          aws cloudfront create-invalidation --distribution-id EM9LTKEWMZEMO --paths "/*"
```

---

## 🔒 Required GitHub Secrets

To enable automated execution in GitHub Actions, configure the following secrets under **Repository Settings ➔ Secrets and variables ➔ Actions**:

| Secret Name | Description | Example / Scope |
| :--- | :--- | :--- |
| `AWS_ACCESS_KEY_ID` | IAM User deployment access key ID | `AKIA...` |
| `AWS_SECRET_ACCESS_KEY` | IAM User deployment secret access key | `wJalrXUtn...` |
| `GROQ_API_KEY` | Optional repository secret (already embedded in Lambda SAM env) | `gsk_...` |
