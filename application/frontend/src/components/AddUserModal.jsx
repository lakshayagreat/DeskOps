import { useState } from "react";
import Modal from "./Modal";
import Input from "./Input";
import Select from "./Select";
import Button from "./Button";
import { api } from "../lib/api";

export default function AddUserModal({ open, onClose, onCreated }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("member");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const reset = () => {
    setName(""); setEmail(""); setPassword(""); setRole("member"); setErr(""); setLoading(false);
  };

  const close = () => { reset(); onClose(); };

  const submit = async (e) => {
    e.preventDefault(); setErr(""); setLoading(true);
    try {
      const { data } = await api.post("/users", { name, email, password, role });
      onCreated?.(data);
      close();
    } catch (e) {
      setErr(e?.response?.data?.error || "Create failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={open} onClose={close} title="Add new user">
      <form onSubmit={submit} className="space-y-3">
        <Input label="Name" value={name} onChange={(e)=>setName(e.target.value)} required />
        <Input label="Email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
        <Input label="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
        <Select label="Role" value={role} onChange={(e)=>setRole(e.target.value)}>
          <option value="member">member</option>
          <option value="agent">agent</option>
          <option value="viewer">viewer</option>
          <option value="admin">admin</option>
        </Select>
        {err && <p className="text-sm text-danger">{err}</p>}
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="secondary" onClick={close}>Cancel</Button>
          <Button type="submit" disabled={loading}>{loading ? "Creating..." : "Create user"}</Button>
        </div>
      </form>
    </Modal>
  );
}
