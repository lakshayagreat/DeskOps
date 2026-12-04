# Phase 1 — DeskOps Application (Local) ✅

## Built
- React 18 + Vite + Tailwind (light/dark theme, DeskOps branding, "Built by Lakshaya Sharma").
- Node/Express (ESM) + PostgreSQL (`pg`, no ORM), JWT auth, roles: admin/agent/member/viewer.
- 8 pages: Login, Dashboard (charts), Tickets (search/filter), Create Ticket, Ticket Details (comments/assign/delete), Users, Deployment History, Environment Overview.
- Tables: users, tickets, ticket_comments, environments, deployments.

## Local run
Backend: `cd application/backend && node src/server.js`  (4000)
Frontend: `cd application/frontend && npm run dev`        (5173)
Postgres: `sudo service postgresql start`

## Users
admin@deskops.dev / Admin@123  (admin)
agent@deskops.dev / Agent@123  (agent)
member@deskops.dev / Member@123 (member)
viewer@deskops.dev / Viewer@123 (viewer)

## Deferred
Containerization (Phase 2), Terraform+EKS (3–4), HTTPS (5), CI/CD (6),
Observability (7), Backups (8), Multi-env (9), Lifecycle (10), Docs (11).
