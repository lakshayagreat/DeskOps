import { Router } from "express";
import { pool } from "../db/pool.js";
import { authRequired } from "../middleware/auth.js";

const router = Router();
router.use(authRequired);

router.get("/stats", async (_req, res) => {
  const [tickets, byStatus, byPriority, recent, deployments] = await Promise.all([
    pool.query("SELECT COUNT(*)::int AS total FROM tickets"),
    pool.query("SELECT status, COUNT(*)::int AS count FROM tickets GROUP BY status"),
    pool.query("SELECT priority, COUNT(*)::int AS count FROM tickets GROUP BY priority"),
    pool.query(`
      SELECT t.id, t.title, t.status, t.priority, t.created_at, u.name AS created_by_name
      FROM tickets t LEFT JOIN users u ON u.id = t.created_by
      ORDER BY t.created_at DESC LIMIT 5`),
    pool.query(`
      SELECT environment, COUNT(*)::int AS count FROM deployments
      GROUP BY environment`),
  ]);

  res.json({
    total_tickets: tickets.rows[0].total,
    by_status: byStatus.rows,
    by_priority: byPriority.rows,
    recent_tickets: recent.rows,
    deployments_by_env: deployments.rows,
  });
});

export default router;
