import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Trash2, ArrowLeft } from "lucide-react";
import { api } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import Card from "../components/Card";
import Badge from "../components/Badge";
import Button from "../components/Button";
import Input from "../components/Input";
import Select from "../components/Select";

const statusTone = { open: "info", in_progress: "warning", resolved: "success", closed: "neutral" };
const priorityTone = { low: "neutral", medium: "info", high: "warning", critical: "danger" };

export default function TicketDetails() {
  const { id } = useParams();
  const nav = useNavigate();
  const { user } = useAuth();
  const [ticket, setTicket] = useState(null);
  const [users, setUsers] = useState([]);
  const [comment, setComment] = useState("");
  const [err, setErr] = useState("");

  const load = async () => {
    const [{ data: t }, { data: u }] = await Promise.all([
      api.get(`/tickets/${id}`),
      api.get("/users"),
    ]);
    setTicket(t); setUsers(u);
  };
  useEffect(() => { load().catch(e => setErr(e?.response?.data?.error || "load failed")); /* eslint-disable-next-line */ }, [id]);

  const isAgentOrAdmin = ["agent","admin"].includes(user?.role);

  const patch = async (fields) => {
    try {
      await api.put(`/tickets/${id}`, fields);
      await load();
    } catch (e) { setErr(e?.response?.data?.error || "update failed"); }
  };

  const addComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    await api.post(`/tickets/${id}/comments`, { body: comment.trim() });
    setComment(""); await load();
  };

  const remove = async () => {
    if (!confirm("Delete this ticket permanently?")) return;
    await api.delete(`/tickets/${id}`);
    nav("/tickets");
  };

  if (err) return <div className="p-6 text-danger">{err}</div>;
  if (!ticket) return <div className="p-6 text-slate-500">Loading…</div>;

  return (
    <div className="space-y-4 p-6">
      <div className="flex items-center justify-between">
        <Link to="/tickets" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-accent">
          <ArrowLeft size={16}/> Back to tickets
        </Link>
        {user?.role === "admin" && (
          <Button variant="danger" onClick={remove}><Trash2 size={16}/> Delete</Button>
        )}
      </div>

      <Card>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-heading text-xl font-bold">#{ticket.id} — {ticket.title}</h2>
            <p className="mt-1 text-sm text-slate-500">
              Created by {ticket.created_by_name || "—"} · {new Date(ticket.created_at).toLocaleString()}
            </p>
          </div>
          <div className="flex gap-2">
            <Badge tone={statusTone[ticket.status]}>{ticket.status}</Badge>
            <Badge tone={priorityTone[ticket.priority]}>{ticket.priority}</Badge>
          </div>
        </div>
        <p className="mt-4 whitespace-pre-wrap text-sm">{ticket.description || <span className="text-slate-400">No description.</span>}</p>
      </Card>

      <Card title="Details">
        <div className="grid gap-3 md:grid-cols-2">
          <Input label="Title" defaultValue={ticket.title} onBlur={(e)=> e.target.value !== ticket.title && patch({title: e.target.value})} />
          <Select label="Priority" value={ticket.priority} onChange={(e)=>patch({priority: e.target.value})}>
            <option value="low">Low</option><option value="medium">Medium</option>
            <option value="high">High</option><option value="critical">Critical</option>
          </Select>
          <Select label="Category" value={ticket.category} onChange={(e)=>patch({category: e.target.value})}>
            <option value="general">General</option><option value="network">Network</option>
            <option value="hardware">Hardware</option><option value="software">Software</option>
            <option value="access">Access</option><option value="application">Application</option>
          </Select>

          {isAgentOrAdmin && (
            <>
              <Select label="Status" value={ticket.status} onChange={(e)=>patch({status: e.target.value})}>
                <option value="open">Open</option><option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option><option value="closed">Closed</option>
              </Select>
              <Select label="Assignee" value={ticket.assigned_to || ""} onChange={(e)=>patch({assigned_to: e.target.value ? Number(e.target.value) : null})}>
                <option value="">Unassigned</option>
                {users.filter(u => ["agent","admin"].includes(u.role)).map(u => (
                  <option key={u.id} value={u.id}>{u.name} ({u.role})</option>
                ))}
              </Select>
            </>
          )}
        </div>
      </Card>

      <Card title={`Comments (${ticket.comments?.length || 0})`}>
        <div className="space-y-3">
          {(ticket.comments || []).length === 0 && <p className="text-sm text-slate-500">No comments yet.</p>}
          {(ticket.comments || []).map(c => (
            <div key={c.id} className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/50">
              <div className="text-xs text-slate-500">
                <span className="font-semibold text-slate-700 dark:text-slate-200">{c.author_name || "Unknown"}</span> · {new Date(c.created_at).toLocaleString()}
              </div>
              <p className="mt-1 whitespace-pre-wrap text-sm">{c.body}</p>
            </div>
          ))}
          <form onSubmit={addComment} className="flex gap-2 pt-2">
            <Input placeholder="Write a comment…" value={comment} onChange={(e)=>setComment(e.target.value)} className="flex-1" />
            <Button type="submit">Post</Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
