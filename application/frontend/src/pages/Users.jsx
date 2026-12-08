import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import Card from "../components/Card";
import Badge from "../components/Badge";
import Select from "../components/Select";

const roleTone = { admin: "danger", agent: "info", member: "success", viewer: "neutral" };

export default function Users() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/users");
      setUsers(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const changeRole = async (id, role) => {
    await api.put(`/users/${id}/role`, { role });
    await load();
  };

  return (
    <div className="space-y-4 p-6">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl font-bold">Users</h2>
        <button onClick={load} className="text-sm text-accent hover:underline disabled:opacity-50" disabled={loading}>
          {loading ? "Refreshing…" : "Refresh"}
        </button>
      </div>

      <Card>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wide text-slate-500 dark:border-slate-800">
              <th className="py-2">#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Joined</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} className="border-b border-slate-100 dark:border-slate-800">
                <td className="py-2 text-slate-500">{u.id}</td>
                <td className="font-medium">{u.name}</td>
                <td className="text-slate-500">{u.email}</td>
                <td>
                  {user?.role === "admin" && u.id !== user.id ? (
                    <Select value={u.role} onChange={(e)=>changeRole(u.id, e.target.value)} className="w-32">
                      <option value="admin">admin</option>
                      <option value="agent">agent</option>
                      <option value="member">member</option>
                      <option value="viewer">viewer</option>
                    </Select>
                  ) : (
                    <Badge tone={roleTone[u.role]}>{u.role}</Badge>
                  )}
                </td>
                <td className="text-slate-500">{new Date(u.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
            {users.length === 0 && !loading && (
              <tr><td colSpan={5} className="py-6 text-center text-slate-500">No users found.</td></tr>
            )}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
