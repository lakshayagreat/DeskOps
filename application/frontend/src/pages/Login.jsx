import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../components/Logo";
import Button from "../components/Button";
import Input from "../components/Input";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@deskops.dev");
  const [password, setPassword] = useState("Admin@123");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr(""); setLoading(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (e) {
      setErr(e?.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-slate-50 dark:bg-slate-950">
      <form onSubmit={onSubmit} className="w-full max-w-sm space-y-4 rounded-xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-2 flex justify-center"><Logo /></div>
        <h2 className="text-center font-heading text-lg font-bold">Sign in to your workspace</h2>
        <Input label="Email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
        <Input label="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
        {err && <p className="text-sm text-danger">{err}</p>}
        <Button className="w-full" disabled={loading}>{loading ? "Signing in..." : "Sign in"}</Button>
        <p className="text-center text-xs text-slate-500">
          DeskOps · Built by <span className="font-semibold">Lakshaya Sharma</span> (LS)
        </p>
      </form>
    </div>
  );
}
