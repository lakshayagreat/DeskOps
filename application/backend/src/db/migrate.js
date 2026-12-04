import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pool } from "./pool.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const migrationsDir = path.resolve(__dirname, "../../../../database/migrations");

async function run() {
  const files = fs.readdirSync(migrationsDir).filter(f => f.endsWith(".sql")).sort();
  for (const f of files) {
    const sql = fs.readFileSync(path.join(migrationsDir, f), "utf8");
    console.log(`→ applying ${f}`);
    await pool.query(sql);
  }
  console.log("✅ migrations applied");
  await pool.end();
}

run().catch(err => { console.error(err); process.exit(1); });
