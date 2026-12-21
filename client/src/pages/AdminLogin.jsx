import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LockKeyhole, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function AdminLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");
  const [busy,setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault(); setError("");
    if (!email.trim() || !password) return setError("Enter your admin email and password.");
    setBusy(true);
    try { await login(email,password); navigate("/admin/dashboard"); }
    catch(err) { setError(err.message); }
    finally { setBusy(false); }
  }

  return <main className="auth-page"><div className="auth-decoration"/><section className="auth-card glass-card"><div className="auth-icon"><LockKeyhole/></div><span className="eyebrow">RESTRICTED AREA</span><h1>Welcome <em>back.</em></h1><p>Sign in to manage the SHE RISE resource directory.</p><form onSubmit={submit} className="form-stack"><label>Email address<input type="email" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} placeholder="admin@example.com" required/></label><label>Password<input type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" required/></label>{error && <div className="alert alert-error">{error}</div>}<button className="button button-primary full-button" disabled={busy}>{busy ? "Signing in…" : "Sign in securely"}</button></form><div className="secure-note"><ShieldCheck size={16}/> Admin access only. Public registration is disabled.</div><Link className="back-link centered" to="/">← Return to website</Link></section></main>;
}
