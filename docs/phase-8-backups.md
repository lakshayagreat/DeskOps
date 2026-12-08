# Phase 8 — PostgreSQL Backup & Restore ✅

## Backup
- **CronJob** `postgres-backup` in namespace `deskops-dev`
- Schedule: daily 2 AM UTC
- Image: `alpine:3.20` + `postgresql16-client` + `aws-cli` (installed at runtime)
- `pg_dump` → gzip → `s3://deskops-dev-db-backups-078133833497/dev/opsdesk-dev-<ts>.sql.gz` (SSE-AES256)
- IRSA: `deskops-dev-backup-irsa` role bound to SA `db-backup-sa`
- Lifecycle: 30 days → GLACIER_IR, expire after 365 days

## Restore
- Workflow `.github/workflows/database-restore.yml` (workflow_dispatch with input `backup_file`)
- Renders `kubernetes/backups/restore-job-template.yaml` with the chosen backup
- Runs a Job that: pulls from S3 → drops schema → restores → verifies table count → cleans up Job
- Safe guards: only via explicit workflow dispatch; verifies backup exists before running

## Verification
- Backup job: see `kubectl logs job/manual-backup-*`
- Restore job: `kubectl logs job/postgres-restore-*`
- Post-restore: users=4, tickets=5, deployments≥6

## IAM
- Backup CronJob: `deskops-dev-backup-irsa` (scoped to bucket)
- GitHub CI: `deskops-dev-github-ci` + `AmazonS3ReadOnlyAccess` (needed for restore workflow to verify)

## Costs
- S3 storage: pennies per backup (currently ~5 KB)
- Glacier IR after 30d: ~$0.004/GB/month
- No NAT/data egress cost for backup (writes to S3 in same region)
