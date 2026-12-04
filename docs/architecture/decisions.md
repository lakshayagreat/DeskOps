# DeskOps — Architecture Decision Log (ADR)

| # | Decision | Rationale |
|---|----------|-----------|
| 1 | App name **DeskOps**, "Built by Lakshaya Sharma" | Branding |
| 2 | Region **ap-south-1** | Cost / locality |
| 3 | **EKS Managed Node Groups** (no Auto Mode) | Learn node mgmt; avoid Auto Mode fee |
| 4 | **No RDS** initially — Postgres in-cluster (StatefulSet + gp3 PVC) | Cost |
| 5 | Single EKS cluster, 3 namespaces (dev/uat/prod) | Cost; logical isolation |
| 6 | NGINX Ingress + **AWS NLB** (not ALB Ingress) | Cost + control |
| 7 | **Cert-Manager + Let's Encrypt** | Free TLS |
| 8 | **GitHub Actions only** + OIDC; separate roles infra/deploy/destroy | Least privilege |
| 9 | Immutable image tags `git-<sha>`; no `latest` in deploys | Traceability |
| 10 | Secrets via **AWS Secrets Manager** → K8s (mechanism TBD Phase 7) | No hardcoded creds |
| 11 | Backups: `pg_dump` → gzip → **S3** (versioned, SSE), metadata table | Requirement |
| 12 | **NAT Gateway = Option B**, `create_nat=false` by default; on-demand only; destroyed immediately after use | Prod-like private nodes at ~$0.12/window |
| 13 | Terraform state in **S3 + DynamoDB lock** (bootstrap module) | Standard practice |
| 14 | Teardown via explicit `ops/teardown` branch + marker; concurrency guard | Safety |
| 15 | Zero Spend budget existing; add monthly $10/$20/$30/$40 before first paid apply | Financial guardrail |
| 16 | Roles: **admin / agent / member / viewer** | Access model |
