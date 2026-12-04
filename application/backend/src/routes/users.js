import { Router } from "express";
import { pool } from "../db/pool.js";
import { authRequired, requireRole } from "../middleware/auth.js";

const router = Router();
router.use(authRequired);

// Any logged-in user can read the user list (needed to display names / assignees)
router.get("/", async (_req, res) => {
  const { rows } = await pool.query("SELECT id, name, email, role, created_at FROM users ORDER BY id");
  res.json(rows);
});

// Admin-only: change a user's role
router.put("/:id/role", requireRole("admin"), async (req, res) => {
  const { role } = req.body || {};
  if (!["admin","agent","member","viewer"].includes(role)) return res.status(400).json({ error: "invalid role" });
  const { rows } = await pool.query(
    "UPDATE users SET role=$1 WHERE id=$2 RETURNING id,name,email,role", [role, req.params.id]);
  if (!rows.length) return res.status(404).json({ error: "not found" });
  res.json(rows[0]);
});

export default router;
