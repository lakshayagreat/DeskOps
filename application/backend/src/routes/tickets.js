import { Router } from "express";
import { pool } from "../db/pool.js";
import { authRequired } from "../middleware/auth.js";

const router = Router();
router.use(authRequired);

router.get("/", async (req, res) => {
  const { q = "", status, priority, category, assigned_to, created_by, limit = 50, offset = 0 } = req.query;
  const where = []; const params = [];
  if (q) { params.push(`%${q}%`); where.push(`(title ILIKE $${params.length} OR description ILIKE $${params.length})`); }
  if (status)   { params.push(status);   where.push(`status = $${params.length}`); }
  if (priority) { params.push(priority); where.push(`priority = $${params.length}`); }
  if (category) { params.push(category); where.push(`category = $${params.length}`); }
  if (assigned_to) { params.push(assigned_to); where.push(`assigned_to = $${params.length}`); }
  if (created_by)  { params.push(created_by);  where.push(`created_by = $${params.length}`); }

  const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const listParams = [...params, Number(limit), Number(offset)];

  const listSql = `
    SELECT t.*, u1.name AS created_by_name, u2.name AS assigned_to_name
    FROM tickets t
    LEFT JOIN users u1 ON u1.id = t.created_by
    LEFT JOIN users u2 ON u2.id = t.assigned_to
    ${whereSql}
    ORDER BY t.created_at DESC
    LIMIT $${listParams.length - 1} OFFSET $${listParams.length}`;

  const countSql = `SELECT COUNT(*)::int AS total FROM tickets t ${whereSql}`;

  const [list, count] = await Promise.all([
    pool.query(listSql, listParams),
    pool.query(countSql, params),
  ]);
  res.json({ tickets: list.rows, total: count.rows[0].total });
});

router.get("/:id", async (req, res) => {
  const { rows } = await pool.query(`
    SELECT t.*, u1.name AS created_by_name, u2.name AS assigned_to_name
    FROM tickets t
    LEFT JOIN users u1 ON u1.id = t.created_by
    LEFT JOIN users u2 ON u2.id = t.assigned_to
    WHERE t.id = $1`, [req.params.id]);
  if (!rows.length) return res.status(404).json({ error: "not found" });

  const { rows: comments } = await pool.query(`
    SELECT c.*, u.name AS author_name
    FROM ticket_comments c LEFT JOIN users u ON u.id = c.author_id
    WHERE c.ticket_id = $1 ORDER BY c.created_at ASC`, [req.params.id]);

  res.json({ ...rows[0], comments });
});

router.post("/", async (req, res) => {
  const { title, description = "", priority = "medium", category = "general" } = req.body || {};
  if (!title) return res.status(400).json({ error: "title required" });
  const { rows } = await pool.query(
    `INSERT INTO tickets (title, description, priority, category, created_by)
     VALUES ($1,$2,$3,$4,$5) RETURNING *`,
    [title, description, priority, category, req.user.id]);
  res.status(201).json(rows[0]);
});

router.put("/:id", async (req, res) => {
  const { rows: existing } = await pool.query("SELECT * FROM tickets WHERE id=$1", [req.params.id]);
  if (!existing.length) return res.status(404).json({ error: "not found" });
  const t = existing[0];
  const isOwner = t.created_by === req.user.id;
  const isAgentOrAdmin = ["agent", "admin"].includes(req.user.role);
  if (!isOwner && !isAgentOrAdmin) return res.status(403).json({ error: "forbidden" });

  const patch = {};
  if (req.body.title)                     patch.title = req.body.title;
  if (req.body.description !== undefined) patch.description = req.body.description;
  if (req.body.priority)                  patch.priority = req.body.priority;
  if (req.body.category)                  patch.category = req.body.category;
  if (isAgentOrAdmin) {
    if (req.body.status)                    patch.status = req.body.status;
    if (req.body.assigned_to !== undefined) patch.assigned_to = req.body.assigned_to;
  }

  const keys = Object.keys(patch);
  if (!keys.length) return res.json(t);
  const sets = keys.map((k, i) => `${k} = $${i + 1}`).join(", ");
  const values = [...keys.map(k => patch[k]), req.params.id];
  const { rows } = await pool.query(
    `UPDATE tickets SET ${sets}, updated_at = now() WHERE id = $${values.length} RETURNING *`,
    values);
  res.json(rows[0]);
});

router.delete("/:id", async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ error: "admin only" });
  const { rowCount } = await pool.query("DELETE FROM tickets WHERE id=$1", [req.params.id]);
  if (!rowCount) return res.status(404).json({ error: "not found" });
  res.json({ ok: true });
});

// Comments
router.post("/:id/comments", async (req, res) => {
  const { body } = req.body || {};
  if (!body) return res.status(400).json({ error: "body required" });
  const { rows } = await pool.query(
    `INSERT INTO ticket_comments (ticket_id, author_id, body) VALUES ($1,$2,$3)
     RETURNING *, (SELECT name FROM users WHERE id=$2) AS author_name`,
    [req.params.id, req.user.id, body]);
  res.status(201).json(rows[0]);
});

export default router;
