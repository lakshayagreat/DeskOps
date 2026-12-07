# Phase 6 — CI/CD (GitHub Actions + OIDC) ✅

## Workflows
- `backend-ci.yml` — npm ci → node check → build → Trivy → ECR push (git-<sha> + latest)
- `frontend-ci.yml` — npm ci → vite build → build → Trivy → ECR push
- `deploy.yml` — triggered by workflow_run of either CI:
  1. Fetches newest git-tagged image SHAs from ECR (jq)
  2. `kubectl set image` on both deployments
  3. `kubectl rollout status` wait
  4. Records deployment metadata into Postgres via kubectl exec + pod-mounted script

## Auth
- GitHub OIDC provider + IAM role `deskops-dev-github-ci` (trust: `repo:lakshayagreat/DeskOps:*` and `repo:lakshayagreat@*/DeskOps@*:*`)
- Role mapped into EKS via access entry + AmazonEKSClusterAdminPolicy

## Immutable tags
- Every push produces `git-<short-sha>` — no `latest` in deployments
- Deploy workflow picks the newest git- tag from ECR

## Metadata flow
`git push` → Backend/Frontend CI → ECR → Deploy workflow → Postgres `deployments` table → Deployment History page (live)

## Lessons
- Trivy's bundled `v0.64.1` binary was pulled from GitHub → pinned `version: v0.72.0`
- Trivy non-blocking for npm's bundled libs (base image, not app deps)
- EKS access entries require `API_AND_CONFIG_MAP` mode (used `lifecycle ignore_changes` to prevent cluster recreation)
- `kubectl exec` doesn't accept heredoc stdin → use `kubectl cp` a script into the pod, then exec it
