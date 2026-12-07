import { Router } from "express";
import { pool } from "../db/pool.js";
import { authRequired } from "../middleware/auth.js";

const router = Router();

router.post("/ci", async (req, res) => {
  const secret = req.headers["x-ci-secret"];
  if (!secret || secret !== process.env.CI_DEPLOY_SECRET) {
    return res.status(401).json({ error: "invalid ci secret" });
  }

  const { environment, version, git_sha, image_tag, status = "success", deployed_by } = req.body || {};
  if (!environment || !version || !git_sha || !image_tag) {
    return res.status(400).json({ error: "environment, version, git_sha, image_tag required" });
  }

  const { rows } = await pool.query(
    `INSERT INTO deployments (environment, version, git_sha, image_tag, status, deployed_by)
     VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
    [environment, version, git_sha, image_tag, status, deployed_by || "github-actions"]
  );

  // Update environments table too
  await pool.query(
    `UPDATE environments SET status = 'healthy', updated_at = now() WHERE name = $1`,
    [environment]
  );

  res.status(201).json(rows[0]);
});

router.use(authRequired);

router.get("/", async (req, res) => {
  const { environment, limit = 100 } = req.query;
  const params = [];
  let where = "";
  if (environment) { params.push(environment); where = "WHERE environment = $1"; }
  params.push(Number(limit));
  const { rows } = await pool.query(
    `SELECT * FROM deployments ${where} ORDER BY deployed_at DESC LIMIT $${params.length}`, params);
  res.json(rows);
});

// Used by GitHub Actions later; for now any admin can insert
router.post("/", async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ error: "admin only" });
  const { environment, version, git_sha, image_tag, status = "success", deployed_by = "" } = req.body || {};
  if (!environment || !version || !git_sha || !image_tag) {
    return res.status(400).json({ error: "environment, version, git_sha, image_tag required" });
  }
  const { rows } = await pool.query(
    `INSERT INTO deployments (environment, version, git_sha, image_tag, status, deployed_by)
     VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
    [environment, version, git_sha, image_tag, status, deployed_by || req.user.name]);
  res.status(201).json(rows[0]);
});

// CI-only endpoint: called from GitHub Actions with a shared secret



export default router;
