import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../lib/api";
import Card from "../components/Card";
import Button from "../components/Button";
import Input from "../components/Input";
import Select from "../components/Select";

export default function CreateTicket() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [category, setCategory] = useState("general");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault(); setErr(""); setLoading(true);
    try {
      const { data } = await api.post("/tickets", { title, description, priority, category });
      navigate(`/tickets/${data.id}`);
    } catch (e) {
      setErr(e?.response?.data?.error || "create failed");
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-3xl space-y-4 p-6">
      <h2 className="font-heading text-xl font-bold">Create Ticket</h2>
      <form onSubmit={submit} className="space-y-4">
        <Card>
          <Input label="Title" value={title} onChange={(e)=>setTitle(e.target.value)} required />
          <div className="mt-3">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Description</label>
            <textarea
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 dark:border-slate-700 dark:bg-slate-800"
              rows={6} value={description} onChange={(e)=>setDescription(e.target.value)}
            />
          </div>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <Select label="Priority" value={priority} onChange={(e)=>setPriority(e.target.value)}>
              <option value="low">Low</option><option value="medium">Medium</option>
              <option value="high">High</option><option value="critical">Critical</option>
            </Select>
            <Select label="Category" value={category} onChange={(e)=>setCategory(e.target.value)}>
              <option value="general">General</option><option value="network">Network</option>
              <option value="hardware">Hardware</option><option value="software">Software</option>
              <option value="access">Access</option><option value="application">Application</option>
            </Select>
          </div>
          {err && <p className="mt-3 text-sm text-danger">{err}</p>}
        </Card>
        <div className="flex gap-2">
          <Button type="submit" disabled={loading}>{loading ? "Creating..." : "Create ticket"}</Button>
          <Button type="button" variant="secondary" onClick={()=>navigate("/tickets")}>Cancel</Button>
        </div>
      </form>
    </div>
  );
}
