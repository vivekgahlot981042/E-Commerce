import { useState } from "react";
import { useAuth, usePage } from "../context/AppContext";

// ── Defined OUTSIDE component so it never gets remounted on re-render ─────────
function Field({ label, k, type = "text", placeholder, value, onChange, error }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text)", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.4 }}>
        {label}
      </label>
      <input
        type={type}
        className="input"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{ borderColor: error ? "var(--danger)" : undefined }}
        autoComplete={type === "password" ? "current-password" : type === "email" ? "email" : "off"}
      />
      {error && <div style={{ fontSize: 12, color: "var(--danger)", marginTop: 4 }}>⚠ {error}</div>}
    </div>
  );
}

export default function LoginPage() {
  const { login } = useAuth();
  const { setPage } = usePage();
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (mode === "signup" && !name.trim()) e.name = "Name is required";
    if (!email.includes("@")) e.email = "Enter a valid email";
    if (password.length < 6) e.password = "Minimum 6 characters";
    if (mode === "signup" && password !== confirm) e.confirm = "Passwords do not match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      login(email, mode === "signup" ? name : undefined);
      setLoading(false);
      setPage("shop");
    }, 700);
  };

  const switchMode = m => { setMode(m); setErrors({}); };

  return (
    <div style={{ minHeight: "calc(100vh - 64px)", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#EEF2FF,#F8F7FF,#FDF4FF)", padding: 24 }}>
      <div className="card fade-up" style={{ width: 420, padding: 40 }}>

        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>⚡</div>
          <h1 style={{ fontSize: 24, fontWeight: 900, color: "var(--accent)", marginBottom: 4 }}>ShopZap</h1>
          <p style={{ color: "var(--muted)", fontSize: 13 }}>
            {mode === "login" ? "Welcome back! Sign in to continue." : "Create your account to get started."}
          </p>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", background: "var(--surface)", borderRadius: 10, padding: 4, marginBottom: 24 }}>
          {[["login", "Sign In"], ["signup", "Sign Up"]].map(([m, l]) => (
            <button key={m} onClick={() => switchMode(m)} style={{ flex: 1, padding: "9px 0", borderRadius: 8, border: "none", background: mode === m ? "var(--bg)" : "none", boxShadow: mode === m ? "var(--shadow-sm)" : "none", fontWeight: mode === m ? 700 : 400, fontSize: 14, color: mode === m ? "var(--accent)" : "var(--muted)", cursor: "pointer", transition: "all .2s" }}>
              {l}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          {mode === "signup" && (
            <Field label="Full Name" k="name" placeholder="Rahul Sharma"
              value={name} onChange={e => setName(e.target.value)} error={errors.name} />
          )}
          <Field label="Email Address" k="email" type="email" placeholder="you@example.com"
            value={email} onChange={e => setEmail(e.target.value)} error={errors.email} />
          <Field label="Password" k="password" type="password" placeholder="Min 6 characters"
            value={password} onChange={e => setPassword(e.target.value)} error={errors.password} />
          {mode === "signup" && (
            <Field label="Confirm Password" k="confirm" type="password" placeholder="Re-enter password"
              value={confirm} onChange={e => setConfirm(e.target.value)} error={errors.confirm} />
          )}
          <button type="submit" className="btn btn-primary" style={{ width: "100%", justifyContent: "center", padding: 14, fontSize: 15, marginTop: 4 }} disabled={loading}>
            {loading ? "Please wait…" : mode === "login" ? "Sign In →" : "Create Account →"}
          </button>
        </form>

        <div style={{ borderTop: "1px solid var(--border)", marginTop: 20, paddingTop: 18 }}>
          <button onClick={() => { login("demo@shopzap.com", "Demo User"); setPage("shop"); }}
            style={{ width: "100%", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, padding: 11, fontSize: 13, color: "var(--muted)", cursor: "pointer", fontWeight: 500 }}>
            🎭 Try Demo Account
          </button>
        </div>
      </div>
    </div>
  );
}
