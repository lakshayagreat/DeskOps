# Phase 2 — Containerization & Security ✅

- Multi-stage Dockerfiles (non-root users).
- `docker-compose` full local stack (frontend + backend + postgres).
- **Trivy security scanning**: `HIGH` and `CRITICAL` vulnerabilities are **zero**.
  - Fixed Alpine OS issues via `apk upgrade`.
  - Fixed Node.js dependency issues via `npm overrides` (`tar`, `cross-spawn`).

## Local run
`docker compose up -d --build`
Frontend: `http://localhost:8081`
Backend: `http://localhost:4000`
