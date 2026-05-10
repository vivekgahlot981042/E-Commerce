import { usePage } from "../context/AppContext";

export default function AboutPage() {
  const { setPage } = usePage();
  const stack = [
    { cat: "Frontend",  items: ["React 18", "Vite 5", "Context API", "CSS Variables"] },
    { cat: "Backend",   items: ["Spring Boot 3", "Spring Security", "JWT Auth", "REST API"] },
    { cat: "Database",  items: ["MySQL / PostgreSQL", "Hibernate ORM", "Redis Cache", "Flyway"] },
    { cat: "Payments",  items: ["Stripe API", "Razorpay", "UPI Gateway", "EMI Support"] },
  ];
  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: "60px 24px" }}>
      <div style={{ textAlign: "center", marginBottom: 52 }}>
        <div style={{ fontSize: 48, marginBottom: 14 }}>⚡</div>
        <h1 style={{ fontSize: 34, fontWeight: 900, color: "var(--accent)", marginBottom: 12 }}>About ShopZap</h1>
        <p style={{ color: "var(--muted)", fontSize: 16, lineHeight: 1.8, maxWidth: 540, margin: "0 auto" }}>
          A production-ready ecommerce platform built with React 18 frontend and Java Spring Boot backend. Designed for scale, performance, and great UX.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 18, marginBottom: 52 }}>
        {stack.map(s => (
          <div key={s.cat} className="card" style={{ padding: 24 }}>
            <div style={{ fontWeight: 800, fontSize: 13, color: "var(--accent)", marginBottom: 14, textTransform: "uppercase", letterSpacing: 0.5 }}>{s.cat}</div>
            {s.items.map(item => (
              <div key={item} style={{ fontSize: 14, color: "var(--text)", padding: "7px 0", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ color: "var(--success)", fontSize: 12 }}>✓</span> {item}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div style={{ background: "linear-gradient(135deg, var(--accent), #818CF8)", borderRadius: 20, padding: "40px 48px", color: "#fff", textAlign: "center" }}>
        <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 10 }}>Ready to connect the backend?</h2>
        <p style={{ opacity: 0.85, fontSize: 14, marginBottom: 22, lineHeight: 1.7 }}>
          This React frontend is designed to connect to a Spring Boot REST API.<br />
          Configure the base URL in <code style={{ background: "rgba(255,255,255,0.2)", padding: "2px 6px", borderRadius: 4 }}>src/api/config.js</code> to get started.
        </p>
        <div style={{ display: "inline-block", background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 10, padding: "12px 24px", fontFamily: "monospace", fontSize: 13 }}>
          VITE_API_BASE=http://localhost:8080/api
        </div>
        <div style={{ marginTop: 24 }}>
          <button onClick={() => setPage("shop")} style={{ background: "#fff", color: "var(--accent)", border: "none", borderRadius: 10, padding: "12px 28px", fontSize: 14, fontWeight: 700, cursor: "pointer" }}>
            Back to Shop →
          </button>
        </div>
      </div>
    </main>
  );
}
