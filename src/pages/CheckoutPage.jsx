import { useState } from "react";
import { useCart, useAuth, useOrders, usePage } from "../context/AppContext";

const STEPS = ["Delivery", "Payment", "Review & Pay"];

// ── Field components OUTSIDE so they never remount on re-render ───────────────
function InputField({ label, placeholder, type = "text", value, onChange, error, half = false }) {
  return (
    <div style={{ flex: half ? "0 0 calc(50% - 6px)" : 1 }}>
      <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text)", marginBottom: 5, textTransform: "uppercase", letterSpacing: 0.4 }}>
        {label}
      </label>
      <input
        type={type}
        className="input"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{ borderColor: error ? "var(--danger)" : undefined }}
      />
      {error && <div style={{ fontSize: 12, color: "var(--danger)", marginTop: 4 }}>⚠ {error}</div>}
    </div>
  );
}

function CardField({ label, placeholder, type = "text", value, onChange, error, maxLength }) {
  return (
    <div style={{ flex: 1 }}>
      <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text)", marginBottom: 5, textTransform: "uppercase", letterSpacing: 0.4 }}>
        {label}
      </label>
      <input
        type={type}
        className="input"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        maxLength={maxLength}
        style={{ borderColor: error ? "var(--danger)" : undefined }}
      />
      {error && <div style={{ fontSize: 12, color: "var(--danger)", marginTop: 4 }}>⚠ {error}</div>}
    </div>
  );
}

export default function CheckoutPage() {
  const { cart, cartDispatch } = useCart();
  const { user } = useAuth();
  const { placeOrder } = useOrders();
  const { setPage } = usePage();

  const [step, setStep] = useState(0);

  // Address fields — individual state so no re-render focus loss
  const [addrName,  setAddrName]  = useState(user?.name || "");
  const [addrPhone, setAddrPhone] = useState("");
  const [addrLine1, setAddrLine1] = useState("");
  const [addrLine2, setAddrLine2] = useState("");
  const [addrCity,  setAddrCity]  = useState("");
  const [addrState, setAddrState] = useState("");
  const [addrPin,   setAddrPin]   = useState("");

  // Payment
  const [method,  setMethod]  = useState("upi");
  const [upiId,   setUpiId]   = useState("");
  const [cardNum, setCardNum] = useState("");
  const [cardName,setCardName]= useState("");
  const [cardExp, setCardExp] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  const [errors,  setErrors]  = useState({});
  const [orderId, setOrderId] = useState(null);
  const [loading, setLoading] = useState(false);

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal >= 999 ? 0 : 49;
  const total    = subtotal + shipping;

  // ── Validators ──────────────────────────────────────────────────────────────
  const validateAddr = () => {
    const e = {};
    if (!addrName.trim())                     e.name  = "Name is required";
    if (!/^[0-9]{10}$/.test(addrPhone))       e.phone = "Enter valid 10-digit phone";
    if (!addrLine1.trim())                    e.line1 = "Address is required";
    if (!addrCity.trim())                     e.city  = "City is required";
    if (!addrState.trim())                    e.state = "State is required";
    if (!/^[0-9]{6}$/.test(addrPin))          e.pin   = "Enter valid 6-digit PIN";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validatePayment = () => {
    const e = {};
    if (method === "upi" && !/^[\w.\-]+@[\w]+$/.test(upiId)) {
      e.upi = "Enter valid UPI ID (e.g. name@upi)";
    }
    if (method === "card") {
      if (!/^[0-9]{16}$/.test(cardNum.replace(/\s/g, ""))) e.cardNum  = "Enter valid 16-digit number";
      if (!cardName.trim())                                  e.cardName = "Cardholder name required";
      if (!/^(0[1-9]|1[0-2])\/[0-9]{2}$/.test(cardExp))    e.cardExp  = "Format: MM/YY";
      if (!/^[0-9]{3,4}$/.test(cardCvv))                    e.cardCvv  = "Enter valid CVV";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const nextStep = () => {
    if (step === 0 && !validateAddr())    return;
    if (step === 1 && !validatePayment()) return;
    setErrors({});
    setStep(s => s + 1);
  };

  const confirmOrder = () => {
    setLoading(true);
    const address = `${addrLine1}${addrLine2 ? ", " + addrLine2 : ""}, ${addrCity}, ${addrState} - ${addrPin}`;
    setTimeout(() => {
      const id = placeOrder(cart, total, address);
      setOrderId(id);
      setLoading(false);
    }, 1500);
  };

  // ── Order confirmed ─────────────────────────────────────────────────────────
  if (orderId) return (
    <div style={{ minHeight: "calc(100vh - 64px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, background: "linear-gradient(135deg,#EEF2FF,#F8F7FF)" }}>
      <div className="card fade-up" style={{ width: 500, padding: 48, textAlign: "center" }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>🎉</div>
        <h1 style={{ fontSize: 26, fontWeight: 900, color: "var(--success)", marginBottom: 8 }}>Order Placed!</h1>
        <div style={{ fontSize: 15, color: "var(--muted)", marginBottom: 6 }}>Your order has been confirmed.</div>
        <div style={{ fontSize: 16, fontWeight: 700, color: "var(--accent)", marginBottom: 24 }}>Order ID: {orderId}</div>
        <div style={{ background: "var(--surface)", borderRadius: 12, padding: 20, marginBottom: 28, textAlign: "left" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--muted)", marginBottom: 8 }}>DELIVERING TO</div>
          <div style={{ fontSize: 14, fontWeight: 600 }}>{addrName} · {addrPhone}</div>
          <div style={{ fontSize: 13, color: "var(--muted)" }}>{addrLine1}{addrLine2 ? ", " + addrLine2 : ""}</div>
          <div style={{ fontSize: 13, color: "var(--muted)" }}>{addrCity}, {addrState} – {addrPin}</div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => setPage("orders")} className="btn btn-primary" style={{ flex: 1, justifyContent: "center" }}>View My Orders</button>
          <button onClick={() => setPage("shop")}   className="btn btn-ghost"   style={{ flex: 1, justifyContent: "center" }}>Continue Shopping</button>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: 1020, margin: "0 auto", padding: "32px 24px" }}>

      {/* Progress bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 36 }}>
        {STEPS.map((s, i) => (
          <div key={s} style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: i <= step ? "var(--accent)" : "var(--surface)", border: "2px solid", borderColor: i <= step ? "var(--accent)" : "var(--border)", display: "flex", alignItems: "center", justifyContent: "center", color: i <= step ? "#fff" : "var(--muted)", fontWeight: 700, fontSize: 14, transition: "all .3s" }}>
                {i < step ? "✓" : i + 1}
              </div>
              <span style={{ fontSize: 12, fontWeight: i === step ? 700 : 400, color: i === step ? "var(--accent)" : "var(--muted)", whiteSpace: "nowrap" }}>{s}</span>
            </div>
            {i < STEPS.length - 1 && <div style={{ width: 80, height: 2, background: i < step ? "var(--accent)" : "var(--border)", margin: "0 8px", marginBottom: 20, transition: "background .3s" }} />}
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 24, alignItems: "start" }}>

        {/* ── Left panel ── */}
        <div className="card" style={{ padding: 28 }}>

          {/* STEP 0 – Delivery */}
          {step === 0 && (
            <div className="fade-up">
              <h2 style={{ fontSize: 18, fontWeight: 800, marginBottom: 22 }}>📦 Delivery Address</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <InputField label="Full Name"   placeholder="Rahul Sharma"  value={addrName}  onChange={e => setAddrName(e.target.value)}  error={errors.name} />
                  <InputField label="Phone"       placeholder="9876543210"    value={addrPhone} onChange={e => setAddrPhone(e.target.value)} error={errors.phone} half />
                </div>
                <InputField label="Address Line 1"            placeholder="House/Flat No, Street" value={addrLine1} onChange={e => setAddrLine1(e.target.value)} error={errors.line1} />
                <InputField label="Address Line 2 (optional)" placeholder="Landmark, Area"        value={addrLine2} onChange={e => setAddrLine2(e.target.value)} />
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <InputField label="City"     placeholder="Ludhiana" value={addrCity}  onChange={e => setAddrCity(e.target.value)}  error={errors.city}  half />
                  <InputField label="State"    placeholder="Punjab"   value={addrState} onChange={e => setAddrState(e.target.value)} error={errors.state} half />
                </div>
                <InputField label="PIN Code" placeholder="141001" value={addrPin} onChange={e => setAddrPin(e.target.value)} error={errors.pin} half />
              </div>
            </div>
          )}

          {/* STEP 1 – Payment */}
          {step === 1 && (
            <div className="fade-up">
              <h2 style={{ fontSize: 18, fontWeight: 800, marginBottom: 22 }}>💳 Payment Method</h2>
              <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
                {[["upi","📱 UPI"],["card","💳 Card"],["netbanking","🏦 Net Banking"],["cod","📦 Cash on Delivery"]].map(([val, lbl]) => (
                  <button key={val} onClick={() => { setMethod(val); setErrors({}); }}
                    style={{ padding: "10px 18px", borderRadius: 10, border: "2px solid", borderColor: method === val ? "var(--accent)" : "var(--border)", background: method === val ? "var(--accent-light)" : "var(--bg)", color: method === val ? "var(--accent)" : "var(--text)", fontSize: 13, fontWeight: method === val ? 700 : 400, cursor: "pointer" }}>
                    {lbl}
                  </button>
                ))}
              </div>

              {method === "upi" && (
                <div>
                  <CardField label="UPI ID" placeholder="yourname@upi" value={upiId} onChange={e => setUpiId(e.target.value)} error={errors.upi} />
                  <div style={{ marginTop: 14, display: "flex", gap: 10, flexWrap: "wrap" }}>
                    {["GPay","PhonePe","Paytm","BHIM"].map(app => (
                      <button key={app} onClick={() => setUpiId(app.toLowerCase() + "@upi")}
                        style={{ padding: "8px 16px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--surface)", fontSize: 13, cursor: "pointer", fontWeight: 500 }}>
                        {app}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {method === "card" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <CardField label="Card Number" placeholder="1234 5678 9012 3456" maxLength={19}
                    value={cardNum}
                    onChange={e => setCardNum(e.target.value.replace(/[^0-9]/g,"").replace(/(.{4})/g,"$1 ").trim())}
                    error={errors.cardNum} />
                  <CardField label="Cardholder Name" placeholder="RAHUL SHARMA"
                    value={cardName} onChange={e => setCardName(e.target.value.toUpperCase())} error={errors.cardName} />
                  <div style={{ display: "flex", gap: 12 }}>
                    <CardField label="Expiry (MM/YY)" placeholder="MM/YY" maxLength={5}
                      value={cardExp}
                      onChange={e => { let v = e.target.value.replace(/\D/g,""); if(v.length>=3) v=v.slice(0,2)+"/"+v.slice(2); setCardExp(v); }}
                      error={errors.cardExp} />
                    <CardField label="CVV" placeholder="•••" type="password" maxLength={4}
                      value={cardCvv} onChange={e => setCardCvv(e.target.value.replace(/\D/g,""))} error={errors.cardCvv} />
                  </div>
                </div>
              )}

              {method === "netbanking" && (
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {["SBI","HDFC","ICICI","Axis","Kotak","PNB"].map(b => (
                    <button key={b} style={{ padding: "12px 20px", borderRadius: 10, border: "1.5px solid var(--border)", background: "var(--surface)", fontSize: 14, fontWeight: 600, cursor: "pointer" }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor="var(--accent)"; e.currentTarget.style.color="var(--accent)"; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor="var(--border)"; e.currentTarget.style.color="var(--text)"; }}>
                      🏦 {b}
                    </button>
                  ))}
                </div>
              )}

              {method === "cod" && (
                <div style={{ background: "#FEF3C7", border: "1px solid #FCD34D", borderRadius: 12, padding: 20 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6 }}>📦 Cash on Delivery</div>
                  <div style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.6 }}>Pay when your order arrives. Available for orders under ₹50,000.</div>
                </div>
              )}
            </div>
          )}

          {/* STEP 2 – Review */}
          {step === 2 && (
            <div className="fade-up">
              <h2 style={{ fontSize: 18, fontWeight: 800, marginBottom: 22 }}>🧾 Review Your Order</h2>
              <div style={{ background: "var(--surface)", borderRadius: 12, padding: 16, marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontWeight: 700, fontSize: 13 }}>📦 Delivering to</span>
                  <button onClick={() => setStep(0)} style={{ background: "none", border: "none", color: "var(--accent)", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>Change</button>
                </div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{addrName} · {addrPhone}</div>
                <div style={{ fontSize: 13, color: "var(--muted)" }}>{addrLine1}{addrLine2 ? ", " + addrLine2 : ""}, {addrCity}, {addrState} – {addrPin}</div>
              </div>
              <div style={{ background: "var(--surface)", borderRadius: 12, padding: 16, marginBottom: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontWeight: 700, fontSize: 13 }}>💳 Payment</span>
                  <button onClick={() => setStep(1)} style={{ background: "none", border: "none", color: "var(--accent)", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>Change</button>
                </div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>
                  {method === "upi"        && "UPI — " + upiId}
                  {method === "card"       && "Card ending ****" + cardNum.replace(/\s/g,"").slice(-4)}
                  {method === "netbanking" && "Net Banking"}
                  {method === "cod"        && "Cash on Delivery"}
                </div>
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 10 }}>Items ({cart.length})</div>
              {cart.map(item => (
                <div key={item.id} style={{ display: "flex", gap: 12, marginBottom: 12, paddingBottom: 12, borderBottom: "1px solid var(--border)" }}>
                  <img src={item.image} alt={item.name} style={{ width: 52, height: 52, borderRadius: 8, objectFit: "cover", background: "var(--surface)" }} onError={e => e.currentTarget.style.display="none"} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{item.name}</div>
                    <div style={{ fontSize: 12, color: "var(--muted)" }}>Qty: {item.qty}</div>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>₹{(item.price * item.qty).toLocaleString()}</div>
                </div>
              ))}
            </div>
          )}

          {/* Nav buttons */}
          <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
            {step > 0 && (
              <button onClick={() => setStep(s => s - 1)} className="btn btn-ghost" style={{ flex: 1, justifyContent: "center" }}>← Back</button>
            )}
            {step < 2
              ? <button onClick={nextStep} className="btn btn-primary" style={{ flex: 1, justifyContent: "center" }}>Continue →</button>
              : <button onClick={confirmOrder} className="btn btn-primary" style={{ flex: 1, justifyContent: "center", background: loading ? "var(--muted)" : "var(--success)" }} disabled={loading}>
                  {loading ? "Processing…" : `✓ Place Order — ₹${total.toLocaleString()}`}
                </button>
            }
          </div>
        </div>

        {/* ── Order summary sidebar ── */}
        <div className="card" style={{ padding: 22, position: "sticky", top: 80 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>Order Summary</h3>
          <div style={{ maxHeight: 220, overflowY: "auto", marginBottom: 14 }}>
            {cart.map(item => (
              <div key={item.id} style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "center" }}>
                <img src={item.image} alt={item.name} style={{ width: 42, height: 42, borderRadius: 7, objectFit: "cover", background: "var(--surface)", flexShrink: 0 }} onError={e => e.currentTarget.style.display="none"} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.name}</div>
                  <div style={{ fontSize: 11, color: "var(--muted)" }}>x{item.qty}</div>
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, whiteSpace: "nowrap" }}>₹{(item.price * item.qty).toLocaleString()}</div>
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid var(--border)", paddingTop: 12, display: "flex", flexDirection: "column", gap: 7 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "var(--muted)" }}>
              <span>Subtotal</span><span>₹{subtotal.toLocaleString()}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "var(--muted)" }}>
              <span>Shipping</span>
              <span style={{ color: shipping === 0 ? "var(--success)" : "inherit" }}>{shipping === 0 ? "FREE" : "₹" + shipping}</span>
            </div>
            {shipping === 0 && <div style={{ fontSize: 11, color: "var(--success)", background: "#F0FDF4", borderRadius: 6, padding: "4px 8px" }}>🎉 Free shipping applied!</div>}
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 17, paddingTop: 8, borderTop: "1px solid var(--border)" }}>
              <span>Total</span><span style={{ color: "var(--accent)" }}>₹{total.toLocaleString()}</span>
            </div>
          </div>
          <div style={{ marginTop: 14, background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: 10, padding: 11, fontSize: 12, color: "#166534" }}>
            🔒 Secure checkout · UPI, Cards, Net Banking accepted
          </div>
        </div>

      </div>
    </div>
  );
}
