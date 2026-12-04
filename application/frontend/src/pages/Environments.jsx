import { useEffect, useState } from "react";
import { Server, CheckCircle2, AlertCircle, Clock } from "lucide-react";
import { api } from "../lib/api";
import Card from "../components/Card";
import Badge from "../components/Badge";

const statusTone = { healthy: "success", degraded: "warning", down: "danger", unknown: "neutral" };
const envTone = { dev: "info", uat: "warning", prod: "danger" };

export default function Environments() {
  const [rows, setRows] = useState([]);
  useEffect(() => { api.get("/environments").then(r => setRows(r.data)); }, []);

  return (
    <div className="space-y-4 p-6">
      <h2 className="font-heading text-xl font-bold">Environment Overview</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {rows.map(e => {
          const Icon = e.status === "healthy" ? CheckCircle2 : e.status === "unknown" ? Clock : AlertCircle;
          return (
            <Card key={e.name}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Server size={18} className="text-slate-400" />
                  <h3 className="font-heading text-lg font-bold capitalize">{e.name}</h3>
                </div>
                <Badge tone={envTone[e.name]}>{e.name}</Badge>
              </div>
              <div className="mt-3 flex items-center gap-2 text-sm">
                <Icon size={16} className={e.status === "healthy" ? "text-success" : "text-slate-400"} />
                <Badge tone={statusTone[e.status]}>{e.status}</Badge>
              </div>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between"><dt className="text-slate-500">URL</dt><dd className="font-mono text-xs">{e.url || "—"}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Deployments</dt><dd>{e.deployments_count}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Last version</dt><dd>{e.last_version || "—"}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Last deploy</dt><dd>{e.last_deployed_at ? new Date(e.last_deployed_at).toLocaleString() : "—"}</dd></div>
              </dl>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
