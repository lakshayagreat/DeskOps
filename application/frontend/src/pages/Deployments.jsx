import { useEffect, useState } from "react";
import { api } from "../lib/api";
import Card from "../components/Card";
import Badge from "../components/Badge";
import Select from "../components/Select";

const envTone = { dev: "info", uat: "warning", prod: "danger" };
const statusTone = { success: "success", failed: "danger", in_progress: "warning" };

export default function Deployments() {
  const [rows, setRows] = useState([]);
  const [env, setEnv] = useState("");

  const load = () => api.get("/deployments", { params: { environment: env || undefined } }).then(r => setRows(r.data));
  useEffect(() => { load(); /* eslint-disable-next-line */ }, [env]);

  return (
    <div className="space-y-4 p-6">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl font-bold">Deployment History</h2>
        <Select value={env} onChange={(e)=>setEnv(e.target.value)} className="w-40">
          <option value="">All environments</option>
          <option value="dev">dev</option><option value="uat">uat</option><option value="prod">prod</option>
        </Select>
      </div>
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wide text-slate-500 dark:border-slate-800">
                <th className="py-2">Environment</th><th>Version</th><th>Git SHA</th>
                <th>Image tag</th><th>Status</th><th>Deployed by</th><th>When</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 && <tr><td colSpan={7} className="py-6 text-center text-slate-500">No deployments yet</td></tr>}
              {rows.map(d => (
                <tr key={d.id} className="border-b border-slate-100 dark:border-slate-800">
                  <td className="py-2"><Badge tone={envTone[d.environment]}>{d.environment}</Badge></td>
                  <td className="font-medium">{d.version}</td>
                  <td className="font-mono text-xs text-slate-500">{d.git_sha}</td>
                  <td className="font-mono text-xs">{d.image_tag}</td>
                  <td><Badge tone={statusTone[d.status]}>{d.status}</Badge></td>
                  <td className="text-slate-500">{d.deployed_by || "—"}</td>
                  <td className="text-slate-500">{new Date(d.deployed_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
