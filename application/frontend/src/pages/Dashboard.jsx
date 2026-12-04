import { useEffect, useState } from "react";
import { Ticket, AlertTriangle, CheckCircle2, Clock } from "lucide-react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { api } from "../lib/api";
import Card from "../components/Card";
import Badge from "../components/Badge";

const statusTone = { open: "info", in_progress: "warning", resolved: "success", closed: "neutral" };
const priorityTone = { low: "neutral", medium: "info", high: "warning", critical: "danger" };
const COLORS = { open: "#8B5CF6", in_progress: "#F59E0B", resolved: "#22C55E", closed: "#94A3B8" };

function StatCard({ icon: Icon, label, value, tone = "accent" }) {
  const tones = { accent: "text-accent", success: "text-success", warning: "text-warning", danger: "text-danger" };
  return (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
          <p className="mt-1 font-heading text-2xl font-bold">{value}</p>
        </div>
        <div className={`rounded-lg bg-slate-100 p-3 dark:bg-slate-800 ${tones[tone]}`}>
          <Icon size={20} />
        </div>
      </div>
    </Card>
  );
}

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    api.get("/dashboard/stats").then(r => setData(r.data)).catch(e => setErr(e?.response?.data?.error || "load failed"));
  }, []);

  if (err) return <div className="p-8 text-danger">{err}</div>;
  if (!data) return <div className="p-8 text-slate-500">Loading…</div>;

  const openCount    = data.by_status.find(s => s.status === "open")?.count || 0;
  const progressCount= data.by_status.find(s => s.status === "in_progress")?.count || 0;
  const resolvedCount= data.by_status.find(s => s.status === "resolved")?.count || 0;

  const statusData   = data.by_status.map(s => ({ name: s.status, value: s.count }));
  const priorityData = data.by_priority.map(p => ({ name: p.priority, value: p.count }));

  return (
    <div className="space-y-6 p-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Ticket}        label="Total Tickets" value={data.total_tickets} />
        <StatCard icon={Clock}         label="Open"          value={openCount}     tone="accent" />
        <StatCard icon={AlertTriangle} label="In Progress"   value={progressCount} tone="warning" />
        <StatCard icon={CheckCircle2}  label="Resolved"      value={resolvedCount} tone="success" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Tickets by Status">
          <div className="h-64">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={statusData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80}>
                  {statusData.map((s) => <Cell key={s.name} fill={COLORS[s.name] || "#8B5CF6"} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Tickets by Priority">
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={priorityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#33415555" />
                <XAxis dataKey="name" /><YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" fill="#8B5CF6" radius={[6,6,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card title="Recent Tickets">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wide text-slate-500 dark:border-slate-800">
                <th className="py-2">#</th><th>Title</th><th>Status</th><th>Priority</th><th>Created By</th>
              </tr>
            </thead>
            <tbody>
              {data.recent_tickets.length === 0 && (
                <tr><td colSpan={5} className="py-6 text-center text-slate-500">No tickets yet</td></tr>
              )}
              {data.recent_tickets.map(t => (
                <tr key={t.id} className="border-b border-slate-100 dark:border-slate-800">
                  <td className="py-2 text-slate-500">{t.id}</td>
                  <td>{t.title}</td>
                  <td><Badge tone={statusTone[t.status]}>{t.status}</Badge></td>
                  <td><Badge tone={priorityTone[t.priority]}>{t.priority}</Badge></td>
                  <td className="text-slate-500">{t.created_by_name || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
