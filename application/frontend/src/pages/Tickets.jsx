import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { Search, Plus } from "lucide-react";
import { api } from "../lib/api";
import Card from "../components/Card";
import Badge from "../components/Badge";
import Button from "../components/Button";
import Input from "../components/Input";
import Select from "../components/Select";

const statusTone = { open: "info", in_progress: "warning", resolved: "success", closed: "neutral" };
const priorityTone = { low: "neutral", medium: "info", high: "warning", critical: "danger" };

export default function Tickets() {
  const [tickets, setTickets] = useState([]);
  const [total, setTotal] = useState(0);
  const [searchParams] = useSearchParams();
  const [q, setQ] = useState(searchParams.get("q") || "");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/tickets", { params: { q, status, priority } });
      setTickets(data.tickets);
      setTotal(data.total);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); /* eslint-disable-next-line */ }, [status, priority]);

  useEffect(() => { setQ(searchParams.get("q") || ""); load(); /* eslint-disable-next-line */ }, [searchParams]);

  const onSubmitSearch = (e) => { e.preventDefault(); load(); };

  return (
    <div className="space-y-4 p-6">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl font-bold">Tickets <span className="text-sm text-slate-500">({total})</span></h2>
        <Link to="/tickets/new"><Button><Plus size={16}/> Create Ticket</Button></Link>
      </div>

      <Card>
        <form onSubmit={onSubmitSearch} className="grid gap-3 md:grid-cols-[1fr_180px_180px_auto]">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <Input placeholder="Search by title or description..." value={q} onChange={(e)=>setQ(e.target.value)} className="pl-9" />
          </div>
          <Select value={status} onChange={(e)=>setStatus(e.target.value)}>
            <option value="">All statuses</option>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </Select>
          <Select value={priority} onChange={(e)=>setPriority(e.target.value)}>
            <option value="">All priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </Select>
          <Button type="submit" variant="secondary">Search</Button>
        </form>
      </Card>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wide text-slate-500 dark:border-slate-800">
                <th className="py-2">#</th><th>Title</th><th>Status</th><th>Priority</th>
                <th>Assignee</th><th>Created</th>
              </tr>
            </thead>
            <tbody>
              {loading && <tr><td colSpan={6} className="py-6 text-center text-slate-500">Loading…</td></tr>}
              {!loading && tickets.length === 0 && (
                <tr><td colSpan={6} className="py-6 text-center text-slate-500">No tickets match.</td></tr>
              )}
              {!loading && tickets.map(t => (
                <tr key={t.id} className="border-b border-slate-100 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/40">
                  <td className="py-2 text-slate-500">{t.id}</td>
                  <td>
                    <Link to={`/tickets/${t.id}`} className="font-medium hover:text-accent">{t.title}</Link>
                  </td>
                  <td><Badge tone={statusTone[t.status]}>{t.status}</Badge></td>
                  <td><Badge tone={priorityTone[t.priority]}>{t.priority}</Badge></td>
                  <td className="text-slate-500">{t.assigned_to_name || "—"}</td>
                  <td className="text-slate-500">{new Date(t.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
