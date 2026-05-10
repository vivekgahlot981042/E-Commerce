import { useState } from "react";
import { PRODUCTS, BADGE_COLORS, usePage } from "../context/AppContext";

// ── All form field components OUTSIDE any parent component ────────────────────
function FormInput({ label, placeholder, type = "text", value, onChange, error }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <label style={{ display: "block", fontSize: 11, fontWeight: 600, marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.4, color: "var(--text)" }}>{label}</label>
      <input type={type} className="input" placeholder={placeholder} value={value} onChange={onChange}
        style={{ borderColor: error ? "var(--danger)" : undefined }} />
      {error && <div style={{ fontSize: 11, color: "var(--danger)", marginTop: 3 }}>⚠ {error}</div>}
    </div>
  );
}

function FormTextarea({ label, placeholder, value, onChange }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <label style={{ display: "block", fontSize: 11, fontWeight: 600, marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.4, color: "var(--text)" }}>{label}</label>
      <textarea className="input" placeholder={placeholder} value={value} onChange={onChange} rows={3} style={{ resize: "vertical" }} />
    </div>
  );
}

function FormSelect({ label, value, onChange, options }) {
  return (
    <div style={{ flex: 1 }}>
      <label style={{ display: "block", fontSize: 11, fontWeight: 600, marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.4, color: "var(--text)" }}>{label}</label>
      <select className="input" value={value} onChange={onChange}>
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
}

// ── Admin Login ────────────────────────────────────────────────────────────────
function AdminLogin({ onLogin }) {
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [err,      setErr]      = useState("");
  const [loading,  setLoading]  = useState(false);

  const submit = e => {
    e.preventDefault();
    if (email === "admin@shopzap.com" && password === "admin123") {
      setLoading(true);
      setTimeout(onLogin, 700);
    } else {
      setErr("Invalid credentials. Use admin@shopzap.com / admin123");
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#1e1b4b,#312e81,#4338ca)" }}>
      <div style={{ background: "#fff", borderRadius: 20, padding: 44, width: 400, boxShadow: "0 24px 64px rgba(0,0,0,.25)" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 40, marginBottom: 8 }}>🛡️</div>
          <h1 style={{ fontSize: 22, fontWeight: 900, color: "#1e1b4b", marginBottom: 4 }}>Admin Panel</h1>
          <p style={{ color: "var(--muted)", fontSize: 13 }}>admin@shopzap.com / admin123</p>
        </div>
        <form onSubmit={submit}>
          <FormInput label="Email" placeholder="admin@shopzap.com" type="email" value={email} onChange={e => setEmail(e.target.value)} />
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: "block", fontSize: 11, fontWeight: 600, marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.4 }}>Password</label>
            <input type="password" className="input" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          {err && <div style={{ background: "#FEF2F2", border: "1px solid #FCA5A5", borderRadius: 8, padding: "9px 13px", fontSize: 13, color: "var(--danger)", marginBottom: 14 }}>⚠ {err}</div>}
          <button type="submit" style={{ width: "100%", background: "linear-gradient(135deg,#4338ca,#6366f1)", color: "#fff", border: "none", borderRadius: 10, padding: 14, fontSize: 15, fontWeight: 700, cursor: "pointer" }}>
            {loading ? "Signing in…" : "Sign In →"}
          </button>
        </form>
      </div>
    </div>
  );
}

// ── Sidebar ────────────────────────────────────────────────────────────────────
const NAV = [["dashboard","📊","Dashboard"],["products","📦","Products"],["orders","🛒","Orders"],["customers","👥","Customers"],["analytics","📈","Analytics"],["settings","⚙️","Settings"]];

function Sidebar({ active, setActive, onLogout }) {
  return (
    <div style={{ width: 220, background: "#1e1b4b", minHeight: "100vh", display: "flex", flexDirection: "column", flexShrink: 0 }}>
      <div style={{ padding: "24px 20px 18px", borderBottom: "1px solid rgba(255,255,255,.08)" }}>
        <div style={{ fontWeight: 900, fontSize: 20, color: "#a5b4fc" }}>⚡ ShopZap</div>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,.4)", marginTop: 2, textTransform: "uppercase", letterSpacing: 1 }}>Admin Panel</div>
      </div>
      <nav style={{ flex: 1, padding: "14px 8px" }}>
        {NAV.map(([id, ic, lb]) => (
          <button key={id} onClick={() => setActive(id)} style={{ width: "100%", background: active === id ? "rgba(99,102,241,.2)" : "none", border: "none", borderLeft: active === id ? "3px solid #a5b4fc" : "3px solid transparent", borderRadius: "0 10px 10px 0", padding: "11px 14px", display: "flex", alignItems: "center", gap: 10, color: active === id ? "#a5b4fc" : "rgba(255,255,255,.55)", fontSize: 14, fontWeight: active === id ? 600 : 400, cursor: "pointer", textAlign: "left", marginBottom: 2 }}>
            <span style={{ fontSize: 16 }}>{ic}</span>{lb}
          </button>
        ))}
      </nav>
      <div style={{ padding: "12px 8px", borderTop: "1px solid rgba(255,255,255,.08)" }}>
        <button onClick={onLogout} style={{ width: "100%", background: "none", border: "none", padding: "10px 14px", color: "rgba(255,255,255,.4)", fontSize: 13, cursor: "pointer", textAlign: "left", borderRadius: 8, display: "flex", alignItems: "center", gap: 10 }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(239,68,68,.12)"}
          onMouseLeave={e => e.currentTarget.style.background = "none"}>
          🚪 Logout
        </button>
      </div>
    </div>
  );
}

// ── Stat card ──────────────────────────────────────────────────────────────────
function Stat({ icon, label, value, sub, color }) {
  return (
    <div style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: 14, padding: "20px 22px", display: "flex", alignItems: "flex-start", gap: 14 }}>
      <div style={{ width: 46, height: 46, borderRadius: 12, background: color + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{icon}</div>
      <div>
        <div style={{ fontSize: 13, color: "var(--muted)", fontWeight: 500, marginBottom: 3 }}>{label}</div>
        <div style={{ fontSize: 24, fontWeight: 900, lineHeight: 1 }}>{value}</div>
        {sub && <div style={{ fontSize: 12, color: "var(--success)", marginTop: 4, fontWeight: 500 }}>{sub}</div>}
      </div>
    </div>
  );
}

// ── Dashboard ──────────────────────────────────────────────────────────────────
function Dashboard() {
  const bars = [42,58,51,74,89,67,95,78,91,55,82,70];
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const max = Math.max(...bars);
  const topProds = [...PRODUCTS].sort((a,b) => b.reviews - a.reviews).slice(0,5);
  const recent = [
    { id:"ORD-10055", date:"9 May",  status:"Confirmed", total:41900, product:"Apple Watch Series 9",   img:PRODUCTS[7].image },
    { id:"ORD-10051", date:"7 May",  status:"Shipped",   total:7999,  product:"Mechanical Keyboard RGB", img:PRODUCTS[5].image },
    { id:"ORD-10048", date:"5 May",  status:"Delivered", total:12999, product:"Adjustable Dumbbell Set", img:PRODUCTS[24].image },
    { id:"ORD-10042", date:"2 May",  status:"Delivered", total:24999, product:"Sony WH-1000XM5",         img:PRODUCTS[0].image },
  ];
  const sc = { Delivered:{bg:"#DCFCE7",c:"#166534"}, Confirmed:{bg:"#DBEAFE",c:"#1E40AF"}, Shipped:{bg:"#FEF9C3",c:"#854D0E"} };
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 900, marginBottom: 2 }}>Dashboard</h1>
        <p style={{ color: "var(--muted)", fontSize: 13 }}>Welcome back, Admin!</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 24 }}>
        <Stat icon="💰" label="Total Revenue" value="₹8.4L"   sub="↑ 12% this month" color="#6366F1" />
        <Stat icon="🛒" label="Orders"        value="1,284"   sub="↑ 8% this month"  color="#10B981" />
        <Stat icon="📦" label="Products"      value={PRODUCTS.length} sub="32 active" color="#F59E0B" />
        <Stat icon="👥" label="Customers"     value="3,842"   sub="↑ 5% this month"  color="#EF4444" />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 18 }}>
        <div style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: 14, padding: 22 }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 18 }}>Monthly Sales (Units)</h3>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 130 }}>
            {bars.map((v,i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{ width: "100%", background: "linear-gradient(180deg,#6366F1,#818CF8)", borderRadius: "5px 5px 0 0", height: `${(v/max)*115}px` }} title={`${v}`} />
                <span style={{ fontSize: 9, color: "var(--muted)" }}>{months[i]}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: 14, padding: 22 }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Top Products</h3>
          {topProds.map((p,i) => (
            <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 11 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", width: 14 }}>#{i+1}</span>
              <img src={p.image} alt={p.name} style={{ width: 36, height: 36, borderRadius: 7, objectFit: "cover" }} onError={e => e.currentTarget.style.display="none"} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</div>
                <div style={{ fontSize: 11, color: "var(--muted)" }}>{p.reviews.toLocaleString()} reviews</div>
              </div>
              <span style={{ fontSize: 12, fontWeight: 700, color: "var(--accent)", whiteSpace: "nowrap" }}>₹{p.price.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: 14, padding: 22 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Recent Orders</h3>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr style={{ borderBottom: "1px solid var(--border)" }}>
            {["Order","Date","Product","Total","Status"].map(h => (
              <th key={h} style={{ padding: "8px 12px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</th>
            ))}
          </tr></thead>
          <tbody>{recent.map(o => {
            const s = sc[o.status] || { bg:"#F3F4F6", c:"#374151" };
            return (
              <tr key={o.id} style={{ borderBottom: "1px solid var(--border)" }}
                onMouseEnter={e => e.currentTarget.style.background="var(--surface)"}
                onMouseLeave={e => e.currentTarget.style.background=""}>
                <td style={{ padding:"11px 12px", fontSize:13, fontWeight:700, color:"var(--accent)" }}>{o.id}</td>
                <td style={{ padding:"11px 12px", fontSize:13, color:"var(--muted)" }}>{o.date}</td>
                <td style={{ padding:"11px 12px", fontSize:13 }}>{o.product}</td>
                <td style={{ padding:"11px 12px", fontSize:13, fontWeight:700 }}>₹{o.total.toLocaleString()}</td>
                <td style={{ padding:"11px 12px" }}><span style={{ background:s.bg, color:s.c, borderRadius:20, padding:"3px 10px", fontSize:12, fontWeight:600 }}>{o.status}</span></td>
              </tr>
            );
          })}</tbody>
        </table>
      </div>
    </div>
  );
}

// ── Products Panel ─────────────────────────────────────────────────────────────
function ProductsPanel() {
  const [prods,  setProds]  = useState(PRODUCTS);
  const [search, setSearch] = useState("");
  const [modal,  setModal]  = useState(null);
  const [pName,  setPName]  = useState("");
  const [pPrice, setPPrice] = useState("");
  const [pOrig,  setPOrig]  = useState("");
  const [pCat,   setPCat]   = useState("Electronics");
  const [pSub,   setPSub]   = useState("");
  const [pDesc,  setPDesc]  = useState("");
  const [pImage, setPImage] = useState("");
  const [pBadge, setPBadge] = useState("");
  const [errors, setErrors] = useState({});

  const filtered = prods.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.cat.toLowerCase().includes(search.toLowerCase()));

  const openAdd = () => {
    setPName(""); setPPrice(""); setPOrig(""); setPCat("Electronics"); setPSub(""); setPDesc(""); setPImage(""); setPBadge(""); setErrors({});
    setModal("add");
  };
  const openEdit = p => {
    setPName(p.name); setPPrice(String(p.price)); setPOrig(String(p.orig)); setPCat(p.cat); setPSub(p.sub||""); setPDesc(p.desc); setPImage(p.image); setPBadge(p.badge||""); setErrors({});
    setModal(p);
  };
  const del = id => { if (window.confirm("Delete this product?")) setProds(ps => ps.filter(p => p.id !== id)); };

  const save = () => {
    const e = {};
    if (!pName.trim()) e.name = "Required";
    if (!pPrice || isNaN(pPrice)) e.price = "Enter valid price";
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    const data = { name:pName, price:Number(pPrice), orig:Number(pOrig)||Number(pPrice), cat:pCat, sub:pSub, desc:pDesc, image:pImage, badge:pBadge };
    if (modal === "add") {
      setProds(ps => [...ps, { ...data, id:Date.now(), rating:4.5, reviews:0 }]);
    } else {
      setProds(ps => ps.map(p => p.id === modal.id ? { ...p, ...data } : p));
    }
    setModal(null);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div><h1 style={{ fontSize: 20, fontWeight: 900, marginBottom: 2 }}>Products</h1><p style={{ color: "var(--muted)", fontSize: 13 }}>{prods.length} total</p></div>
        <button onClick={openAdd} className="btn btn-primary">+ Add Product</button>
      </div>
      <div style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden" }}>
        <div style={{ padding: "14px 18px", borderBottom: "1px solid var(--border)" }}>
          <input className="input" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products…" style={{ maxWidth: 280 }} />
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr style={{ background: "var(--surface)" }}>
              {["Product","Category","Price","Disc","Rating","Badge","Actions"].map(h => (
                <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 0.5, whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr></thead>
            <tbody>{filtered.map(p => {
              const disc = p.orig > p.price ? Math.round((1-p.price/p.orig)*100) : 0;
              return (
                <tr key={p.id} style={{ borderBottom: "1px solid var(--border)" }}
                  onMouseEnter={e => e.currentTarget.style.background="var(--surface)"}
                  onMouseLeave={e => e.currentTarget.style.background=""}>
                  <td style={{ padding: "11px 14px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <img src={p.image} alt={p.name} style={{ width: 38, height: 38, borderRadius: 7, objectFit: "cover" }} onError={e => e.currentTarget.style.display="none"} />
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600 }}>{p.name}</div>
                        <div style={{ fontSize: 11, color: "var(--muted)" }}>{p.sub}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "11px 14px", fontSize: 13, color: "var(--muted)" }}>{p.cat}</td>
                  <td style={{ padding: "11px 14px", fontSize: 13, fontWeight: 700 }}>₹{p.price.toLocaleString()}</td>
                  <td style={{ padding: "11px 14px" }}>{disc > 0 ? <span style={{ background:"#DCFCE7", color:"#166534", borderRadius:6, padding:"2px 8px", fontSize:11, fontWeight:600 }}>-{disc}%</span> : "—"}</td>
                  <td style={{ padding: "11px 14px", fontSize: 13 }}>⭐ {p.rating}</td>
                  <td style={{ padding: "11px 14px" }}>{p.badge ? <span style={{ ...BADGE_COLORS[p.badge], borderRadius:6, padding:"2px 8px", fontSize:11, fontWeight:600 }}>{p.badge}</span> : "—"}</td>
                  <td style={{ padding: "11px 14px" }}>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button onClick={() => openEdit(p)} style={{ background:"var(--accent-light)", color:"var(--accent)", border:"none", borderRadius:6, padding:"5px 12px", fontSize:12, fontWeight:600, cursor:"pointer" }}>Edit</button>
                      <button onClick={() => del(p.id)} style={{ background:"#FEF2F2", color:"var(--danger)", border:"none", borderRadius:6, padding:"5px 12px", fontSize:12, fontWeight:600, cursor:"pointer" }}>Delete</button>
                    </div>
                  </td>
                </tr>
              );
            })}</tbody>
          </table>
        </div>
      </div>

      {modal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.5)", zIndex: 400, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ background: "#fff", borderRadius: 18, padding: 30, width: 520, maxHeight: "90vh", overflowY: "auto" }}>
            <h2 style={{ fontSize: 17, fontWeight: 800, marginBottom: 20 }}>{modal === "add" ? "Add New Product" : "Edit Product"}</h2>
            <FormInput label="Product Name" placeholder="e.g. Sony Headphones" value={pName} onChange={e => setPName(e.target.value)} error={errors.name} />
            <div style={{ display: "flex", gap: 10 }}>
              <div style={{ flex: 1 }}><FormInput label="Price (₹)" placeholder="24999" type="number" value={pPrice} onChange={e => setPPrice(e.target.value)} error={errors.price} /></div>
              <div style={{ flex: 1 }}><FormInput label="Original Price (₹)" placeholder="32999" type="number" value={pOrig} onChange={e => setPOrig(e.target.value)} /></div>
            </div>
            <FormInput label="Image URL" placeholder="https://images.unsplash.com/…" value={pImage} onChange={e => setPImage(e.target.value)} />
            <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
              <FormSelect label="Category" value={pCat} onChange={e => setPCat(e.target.value)} options={["Electronics","Fashion","Home & Kitchen","Sports"]} />
              <div style={{ flex: 1 }}><FormInput label="Subcategory" placeholder="e.g. Audio" value={pSub} onChange={e => setPSub(e.target.value)} /></div>
            </div>
            <FormSelect label="Badge" value={pBadge} onChange={e => setPBadge(e.target.value)} options={["","New","Sale","Hot","Bestseller"]} />
            <div style={{ marginTop: 12 }}>
              <FormTextarea label="Description" placeholder="Product description…" value={pDesc} onChange={e => setPDesc(e.target.value)} />
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
              <button onClick={save} className="btn btn-primary" style={{ flex: 1, justifyContent: "center" }}>{modal === "add" ? "Add Product" : "Save Changes"}</button>
              <button onClick={() => setModal(null)} className="btn btn-ghost" style={{ flex: 1, justifyContent: "center" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Orders Panel ───────────────────────────────────────────────────────────────
function OrdersPanel() {
  const INIT = [
    { id:"ORD-10055", date:"9 May 2026",  status:"Confirmed", total:41900, customer:"Rahul Sharma",    product:"Apple Watch Series 9",    img:PRODUCTS[7].image },
    { id:"ORD-10051", date:"7 May 2026",  status:"Shipped",   total:7999,  customer:"Priya Singh",     product:"Mechanical Keyboard RGB",  img:PRODUCTS[5].image },
    { id:"ORD-10048", date:"5 May 2026",  status:"Delivered", total:12999, customer:"Amit Kumar",      product:"Adjustable Dumbbell Set",  img:PRODUCTS[24].image },
    { id:"ORD-10044", date:"1 May 2026",  status:"Cancelled", total:2499,  customer:"Demo User",       product:"French Press Coffee Maker",img:PRODUCTS[20].image },
    { id:"ORD-10042", date:"2 May 2026",  status:"Delivered", total:24999, customer:"Demo User",       product:"Sony WH-1000XM5",          img:PRODUCTS[0].image },
    { id:"ORD-10031", date:"18 Apr 2026", status:"Delivered", total:13994, customer:"Kavya Reddy",     product:"Nike Air Max 270",         img:PRODUCTS[10].image },
    { id:"ORD-10019", date:"3 Apr 2026",  status:"Delivered", total:6999,  customer:"Sneha Patel",     product:"Instant Pot Duo",          img:PRODUCTS[16].image },
  ];
  const [orders, setOrders] = useState(INIT);
  const [filter, setFilter] = useState("All");
  const statusC = { Confirmed:{bg:"#DBEAFE",c:"#1E40AF"}, Delivered:{bg:"#DCFCE7",c:"#166534"}, Shipped:{bg:"#FEF9C3",c:"#854D0E"}, Cancelled:{bg:"#FEE2E2",c:"#991B1B"} };
  const shown = filter === "All" ? orders : orders.filter(o => o.status === filter);
  return (
    <div>
      <div style={{ marginBottom: 20 }}><h1 style={{ fontSize: 20, fontWeight: 900, marginBottom: 2 }}>Orders</h1><p style={{ color: "var(--muted)", fontSize: 13 }}>{orders.length} total</p></div>
      <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
        {["All","Confirmed","Shipped","Delivered","Cancelled"].map(s => (
          <button key={s} onClick={() => setFilter(s)} style={{ padding: "7px 16px", borderRadius: 8, border: "1.5px solid", borderColor: filter===s?"var(--accent)":"var(--border)", background: filter===s?"var(--accent-light)":"#fff", color: filter===s?"var(--accent)":"var(--muted)", fontSize: 13, fontWeight: filter===s?700:400, cursor: "pointer" }}>
            {s} ({s==="All"?orders.length:orders.filter(o=>o.status===s).length})
          </button>
        ))}
      </div>
      <div style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr style={{ background: "var(--surface)" }}>
            {["Order ID","Customer","Product","Date","Total","Status","Action"].map(h => (
              <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</th>
            ))}
          </tr></thead>
          <tbody>{shown.map(o => {
            const s = statusC[o.status] || { bg:"#F3F4F6", c:"#374151" };
            return (
              <tr key={o.id} style={{ borderBottom: "1px solid var(--border)" }}
                onMouseEnter={e => e.currentTarget.style.background="var(--surface)"}
                onMouseLeave={e => e.currentTarget.style.background=""}>
                <td style={{ padding:"12px 14px", fontSize:13, fontWeight:700, color:"var(--accent)" }}>{o.id}</td>
                <td style={{ padding:"12px 14px", fontSize:13 }}>{o.customer}</td>
                <td style={{ padding:"12px 14px" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <img src={o.img} alt="" style={{ width:30, height:30, borderRadius:6, objectFit:"cover" }} onError={e=>e.currentTarget.style.display="none"}/>
                    <span style={{ fontSize:12 }}>{o.product}</span>
                  </div>
                </td>
                <td style={{ padding:"12px 14px", fontSize:12, color:"var(--muted)" }}>{o.date}</td>
                <td style={{ padding:"12px 14px", fontSize:13, fontWeight:700 }}>₹{o.total.toLocaleString()}</td>
                <td style={{ padding:"12px 14px" }}>
                  <select value={o.status} onChange={e => setOrders(os => os.map(x => x.id===o.id ? {...x,status:e.target.value} : x))}
                    style={{ background:s.bg, color:s.c, border:"none", borderRadius:20, padding:"4px 10px", fontSize:12, fontWeight:600, cursor:"pointer", outline:"none" }}>
                    {["Confirmed","Shipped","Delivered","Cancelled"].map(st => <option key={st}>{st}</option>)}
                  </select>
                </td>
                <td style={{ padding:"12px 14px" }}>
                  <button style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:6, padding:"5px 12px", fontSize:12, cursor:"pointer" }}>View</button>
                </td>
              </tr>
            );
          })}</tbody>
        </table>
      </div>
    </div>
  );
}

// ── Customers Panel ────────────────────────────────────────────────────────────
function CustomersPanel() {
  const customers = [
    { id:1, name:"Rahul Sharma",  email:"rahul@gmail.com",  orders:8,  spent:54299, joined:"Jan 2025", status:"Active" },
    { id:2, name:"Priya Singh",   email:"priya@gmail.com",  orders:5,  spent:28990, joined:"Feb 2025", status:"Active" },
    { id:3, name:"Amit Kumar",    email:"amit@gmail.com",   orders:12, spent:89450, joined:"Nov 2024", status:"Active" },
    { id:4, name:"Sneha Patel",   email:"sneha@yahoo.com",  orders:3,  spent:12400, joined:"Mar 2025", status:"Active" },
    { id:5, name:"Rohan Verma",   email:"rohan@gmail.com",  orders:1,  spent:2999,  joined:"Apr 2025", status:"Inactive" },
    { id:6, name:"Kavya Reddy",   email:"kavya@gmail.com",  orders:7,  spent:41800, joined:"Dec 2024", status:"Active" },
    { id:7, name:"Demo User",     email:"demo@shopzap.com", orders:4,  spent:45494, joined:"May 2025", status:"Active" },
  ];
  return (
    <div>
      <div style={{ marginBottom: 20 }}><h1 style={{ fontSize: 20, fontWeight: 900, marginBottom: 2 }}>Customers</h1><p style={{ color: "var(--muted)", fontSize: 13 }}>{customers.length} registered</p></div>
      <div style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr style={{ background: "var(--surface)" }}>
            {["Customer","Email","Orders","Total Spent","Joined","Status"].map(h => (
              <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</th>
            ))}
          </tr></thead>
          <tbody>{customers.map(c => (
            <tr key={c.id} style={{ borderBottom: "1px solid var(--border)" }}
              onMouseEnter={e => e.currentTarget.style.background="var(--surface)"}
              onMouseLeave={e => e.currentTarget.style.background=""}>
              <td style={{ padding:"12px 14px" }}>
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <div style={{ width:32, height:32, borderRadius:"50%", background:"linear-gradient(135deg,var(--accent),#818CF8)", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:700, fontSize:12 }}>{c.name[0]}</div>
                  <span style={{ fontSize:13, fontWeight:600 }}>{c.name}</span>
                </div>
              </td>
              <td style={{ padding:"12px 14px", fontSize:13, color:"var(--muted)" }}>{c.email}</td>
              <td style={{ padding:"12px 14px", fontSize:13, fontWeight:600 }}>{c.orders}</td>
              <td style={{ padding:"12px 14px", fontSize:13, fontWeight:700, color:"var(--accent)" }}>₹{c.spent.toLocaleString()}</td>
              <td style={{ padding:"12px 14px", fontSize:13, color:"var(--muted)" }}>{c.joined}</td>
              <td style={{ padding:"12px 14px" }}>
                <span style={{ background:c.status==="Active"?"#DCFCE7":"#F3F4F6", color:c.status==="Active"?"#166534":"#6B7280", borderRadius:20, padding:"3px 10px", fontSize:12, fontWeight:600 }}>{c.status}</span>
              </td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}

// ── Analytics ──────────────────────────────────────────────────────────────────
function AnalyticsPanel() {
  const cats = [{ name:"Electronics",v:45,c:"#6366F1" },{ name:"Fashion",v:28,c:"#EC4899" },{ name:"Home & Kitchen",v:16,c:"#F59E0B" },{ name:"Sports",v:11,c:"#10B981" }];
  return (
    <div>
      <h1 style={{ fontSize: 20, fontWeight: 900, marginBottom: 20 }}>Analytics</h1>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <div style={{ background:"#fff", border:"1px solid var(--border)", borderRadius:14, padding:22 }}>
          <h3 style={{ fontSize:14, fontWeight:700, marginBottom:18 }}>Sales by Category</h3>
          {cats.map(d => (
            <div key={d.name} style={{ marginBottom: 14 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                <span style={{ fontSize:13, fontWeight:500 }}>{d.name}</span>
                <span style={{ fontSize:13, fontWeight:700 }}>{d.v}%</span>
              </div>
              <div style={{ height:8, background:"var(--surface)", borderRadius:4, overflow:"hidden" }}>
                <div style={{ height:"100%", width:`${d.v}%`, background:d.c, borderRadius:4 }}/>
              </div>
            </div>
          ))}
        </div>
        <div style={{ background:"#fff", border:"1px solid var(--border)", borderRadius:14, padding:22 }}>
          <h3 style={{ fontSize:14, fontWeight:700, marginBottom:16 }}>Key Metrics</h3>
          {[["Conversion Rate","3.8%","↑ 0.5%",true],["Avg Order Value","₹6,540","↑ ₹320",true],["Cart Abandonment","67%","↓ 3%",true],["Return Rate","4.2%","↑ 0.8%",false],["New Customers","284","↑ 12%",true],["Repeat Buyers","58%","↑ 4%",true]].map(([l,v,t,good]) => (
            <div key={l} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0", borderBottom:"1px solid var(--border)" }}>
              <span style={{ fontSize:13, color:"var(--muted)" }}>{l}</span>
              <div style={{ textAlign:"right" }}>
                <div style={{ fontSize:14, fontWeight:700 }}>{v}</div>
                <div style={{ fontSize:11, color:good?"var(--success)":"var(--danger)", fontWeight:500 }}>{t}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Settings ───────────────────────────────────────────────────────────────────
function SettingsPanel() {
  const [storeName,  setStoreName]  = useState("ShopZap");
  const [storeEmail, setStoreEmail] = useState("support@shopzap.com");
  const [storePhone, setStorePhone] = useState("+91 98765 43210");
  const [storeAddr,  setStoreAddr]  = useState("Ludhiana, Punjab, India");
  const [freeShip,   setFreeShip]   = useState("999");
  const [stdShip,    setStdShip]    = useState("49");
  const [expShip,    setExpShip]    = useState("149");
  const [saved, setSaved] = useState(false);

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div>
      <h1 style={{ fontSize: 20, fontWeight: 900, marginBottom: 20 }}>Settings</h1>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 600 }}>
        <div style={{ background:"#fff", border:"1px solid var(--border)", borderRadius:14, padding:22 }}>
          <h3 style={{ fontSize:14, fontWeight:700, marginBottom:16 }}>Store Information</h3>
          <FormInput label="Store Name"  placeholder="ShopZap"              value={storeName}  onChange={e => setStoreName(e.target.value)} />
          <FormInput label="Store Email" placeholder="support@shopzap.com"  value={storeEmail} onChange={e => setStoreEmail(e.target.value)} />
          <FormInput label="Phone"       placeholder="+91 98765 43210"      value={storePhone} onChange={e => setStorePhone(e.target.value)} />
          <FormInput label="Address"     placeholder="City, State, Country" value={storeAddr}  onChange={e => setStoreAddr(e.target.value)} />
        </div>
        <div style={{ background:"#fff", border:"1px solid var(--border)", borderRadius:14, padding:22 }}>
          <h3 style={{ fontSize:14, fontWeight:700, marginBottom:16 }}>Shipping Settings</h3>
          <FormInput label="Free Shipping Threshold (₹)" placeholder="999" type="number" value={freeShip} onChange={e => setFreeShip(e.target.value)} />
          <FormInput label="Standard Shipping Rate (₹)"  placeholder="49"  type="number" value={stdShip}  onChange={e => setStdShip(e.target.value)} />
          <FormInput label="Express Shipping Rate (₹)"   placeholder="149" type="number" value={expShip}  onChange={e => setExpShip(e.target.value)} />
        </div>
        <button onClick={save} className="btn btn-primary" style={{ width: "fit-content" }}>
          {saved ? "✓ Saved!" : "Save Changes"}
        </button>
      </div>
    </div>
  );
}

// ── Main Admin ─────────────────────────────────────────────────────────────────
export default function AdminPanel() {
  const { setPage } = usePage();
  const [loggedIn, setLoggedIn] = useState(false);
  const [tab, setTab] = useState("dashboard");

  if (!loggedIn) return <AdminLogin onLogin={() => setLoggedIn(true)} />;

  const panels = { dashboard:<Dashboard/>, products:<ProductsPanel/>, orders:<OrdersPanel/>, customers:<CustomersPanel/>, analytics:<AnalyticsPanel/>, settings:<SettingsPanel/> };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#F8F7FF" }}>
      <Sidebar active={tab} setActive={setTab} onLogout={() => { setLoggedIn(false); setPage("shop"); }} />
      <main style={{ flex: 1, padding: "32px 32px", overflowY: "auto" }}>{panels[tab]}</main>
    </div>
  );
}
