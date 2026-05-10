import { useState } from "react";
import { useCart, useAuth, usePage } from "../context/AppContext";

export default function Navbar() {
  const { cart } = useCart();
  const { user, logout } = useAuth();
  const { page, setPage, setCartOpen } = usePage();
  const [menuOpen, setMenuOpen] = useState(false);
  const count = cart.reduce((s,i)=>s+i.qty,0);

  const go = p => { setPage(p); setMenuOpen(false); };

  return (
    <header style={{background:"rgba(255,255,255,.97)",backdropFilter:"blur(12px)",borderBottom:"1px solid var(--border)",position:"sticky",top:0,zIndex:50}}>
      <div style={{maxWidth:1280,margin:"0 auto",padding:"0 24px",height:64,display:"flex",alignItems:"center",gap:16}}>
        {/* Logo */}
        <div onClick={()=>go("shop")} style={{fontWeight:900,fontSize:22,color:"var(--accent)",letterSpacing:-1,cursor:"pointer",whiteSpace:"nowrap"}}>⚡ ShopZap</div>

        {/* Nav */}
        <nav style={{display:"flex",gap:2,marginLeft:8}}>
          {[["shop","Shop"],["about","About"]].map(([p,l])=>(
            <button key={p} onClick={()=>go(p)} className="btn" style={{background:page===p?"var(--accent-light)":"none",border:"none",color:page===p?"var(--accent)":"var(--muted)",padding:"7px 14px",fontWeight:page===p?700:400,borderRadius:8}}>
              {l}
            </button>
          ))}
        </nav>

        <div style={{flex:1}}/>

        {/* Cart */}
        <button onClick={()=>setCartOpen(true)} className="btn btn-ghost" style={{position:"relative",padding:"8px 16px"}}>
          🛒
          {count>0&&<span style={{position:"absolute",top:-6,right:-6,background:"var(--accent)",color:"#fff",borderRadius:"50%",width:20,height:20,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700}}>{count}</span>}
          <span style={{marginLeft:4}}>Cart</span>
        </button>

        {/* Auth */}
        {user ? (
          <div style={{position:"relative"}}>
            <button onClick={()=>setMenuOpen(v=>!v)} className="btn btn-primary" style={{gap:8}}>
              <span style={{width:26,height:26,borderRadius:"50%",background:"rgba(255,255,255,.25)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:13}}>{user.avatar}</span>
              {user.name} ▾
            </button>
            {menuOpen&&(
              <div onMouseLeave={()=>setMenuOpen(false)} style={{position:"absolute",top:"calc(100% + 8px)",right:0,background:"var(--bg)",border:"1px solid var(--border)",borderRadius:12,boxShadow:"var(--shadow-lg)",minWidth:210,overflow:"hidden",zIndex:200}}>
                <div style={{padding:"14px 16px",borderBottom:"1px solid var(--border)"}}>
                  <div style={{fontWeight:700,fontSize:14}}>{user.name}</div>
                  <div style={{fontSize:12,color:"var(--muted)"}}>{user.email}</div>
                </div>
                {[["👤","My Profile","profile"],["📦","Order History","orders"],["❤️","My Wishlist","wishlist"],["🎧","Help Centre","help"]].map(([ic,lb,pg])=>(
                  <button key={pg} onClick={()=>go(pg)} style={{width:"100%",background:"none",border:"none",padding:"11px 16px",textAlign:"left",fontSize:14,color:"var(--text)",cursor:"pointer",display:"flex",gap:10,alignItems:"center"}}
                    onMouseEnter={e=>e.currentTarget.style.background="var(--surface)"}
                    onMouseLeave={e=>e.currentTarget.style.background="none"}>
                    {ic} {lb}
                  </button>
                ))}
                <div style={{borderTop:"1px solid var(--border)"}}>
                  <button onClick={logout} style={{width:"100%",background:"none",border:"none",padding:"11px 16px",textAlign:"left",fontSize:14,color:"var(--danger)",cursor:"pointer",fontWeight:600,display:"flex",gap:10,alignItems:"center"}}
                    onMouseEnter={e=>e.currentTarget.style.background="#FEF2F2"}
                    onMouseLeave={e=>e.currentTarget.style.background="none"}>
                    🚪 Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        ):(
          <button onClick={()=>go("login")} className="btn btn-primary">Sign In</button>
        )}
      </div>
    </header>
  );
}
