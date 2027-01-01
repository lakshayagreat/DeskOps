import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import { pool } from "./db/pool.js";
import authRoutes from "./routes/auth.js";
import dashboardRoutes from "./routes/dashboard.js";
import ticketsRoutes from "./routes/tickets.js";
import usersRoutes from "./routes/users.js";
import deploymentsRoutes from "./routes/deployments.js";
import environmentsRoutes from "./routes/environments.js";

dotenv.config();

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(",") || "*" }));
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (_req, res) => res.json({ service: "DeskOps backend", status: "ok" }));
app.get("/api/health", async (_req, res) => {
  const { rows } = await pool.query("select now() as now");
  res.json({ status: "ok", db_time: rows[0].now });
});
app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/tickets", ticketsRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/deployments", deploymentsRoutes);
app.use("/api/environments", environmentsRoutes);

app.use((_req, res) => res.status(404).json({ error: "not found" }));

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`DeskOps backend on http://localhost:${port}`));
// trigger 1796644697
// trigger 1796648043
// 1796648524
// 1796713133
// ci trigger 1798815583
