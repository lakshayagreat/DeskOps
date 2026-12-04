import { Router } from "express";
import { pool } from "../db/pool.js";
import { authRequired } from "../middleware/auth.js";

const router = Router();
router.use(authRequired);

router.get("/", async (_req, res) => {
  const { rows } = await pool.query(`
    SELECT e.*, 
      (SELECT COUNT(*)::int FROM deployments d WHERE d.environment = e.name) AS deployments_count,
      (SELECT deployed_at FROM deployments d WHERE d.environment = e.name ORDER BY deployed_at DESC LIMIT 1) AS last_deployed_at,
      (SELECT version FROM deployments d WHERE d.environment = e.name ORDER BY deployed_at DESC LIMIT 1) AS last_version
    FROM environments e ORDER BY e.id`);
  res.json(rows);
});

router.put("/:name", async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ error: "admin only" });
  const { status, url } = req.body || {};
  const { rows } = await pool.query(
    `UPDATE environments SET status = COALESCE($1, status), url = COALESCE($2, url), updated_at = now()
     WHERE name = $3 RETURNING *`,
    [status, url, req.params.name]);
  if (!rows.length) return res.status(404).json({ error: "not found" });
  res.json(rows[0]);
});

export default router;
