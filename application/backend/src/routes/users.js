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


// Admin-only: create a new user
router.post("/", requireRole("admin"), async (req, res) => {
  const bcrypt = (await import("bcryptjs")).default;
  const { name, email, password, role = "member" } = req.body || {};
  if (!name || !email || !password) {
    return res.status(400).json({ error: "name, email, password required" });
  }
  if (!["admin", "agent", "member", "viewer"].includes(role)) {
    return res.status(400).json({ error: "invalid role" });
  }
  try {
    const hash = await bcrypt.hash(password, 10);
    const { rows } = await pool.query(
      "INSERT INTO users (name, email, password_hash, role) VALUES ($1,$2,$3,$4) RETURNING id,name,email,role",
      [name, email.toLowerCase(), hash, role]
    );
    res.status(201).json(rows[0]);
  } catch (e) {
    if (e.code === "23505") return res.status(409).json({ error: "email already registered" });
    res.status(500).json({ error: "server error" });
  }
});
export default router;
