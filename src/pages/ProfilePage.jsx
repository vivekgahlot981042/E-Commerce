import { useState } from "react";
import { useAuth, useWish, useCart, useOrders, usePage } from "../context/AppContext";

export default function ProfilePage({ initTab="orders" }) {
  const { user, logout } = useAuth();
  const { wish, toggleWish } = useWish();
  const { cartDispatch } = useCart();
  const { orders } = useOrders();
  const { setPage } = usePage();
  const [tab, setTab] = useState(initTab);
  const [saved, setSaved] = useState(false);

  if(!user) return (
    <div style={{minHeight:"calc(100vh - 64px)",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{textAlign:"center"}}>
        <div style={{fontSize:52,marginBottom:16}}>🔒</div>
        <h2 style={{marginBottom:12}}>Sign in to view your profile</h2>
        <button className="btn btn-primary" onClick={()=>setPage("login")}>Sign In</button>
      </div>
    </div>
  );

  const TABS=[["orders","📦","Order History"],["wishlist","❤️","My Wishlist"],["account","👤","Account"],["help","🎧","Help Centre"]];
  const statusColors={Confirmed:{bg:"#DBEAFE",c:"#1E40AF"},Delivered:{bg:"#DCFCE7",c:"#166534"},Shipped:{bg:"#FEF9C3",c:"#854D0E"},Cancelled:{bg:"#FEE2E2",c:"#991B1B"}};

  return (
    <div style={{maxWidth:960,margin:"0 auto",padding:"36px 24px"}}>
      {/* Header */}
      <div className="card" style={{padding:28,marginBottom:24,display:"flex",alignItems:"center",gap:20}}>
        <div style={{width:68,height:68,borderRadius:"50%",background:"linear-gradient(135deg,var(--accent),#818CF8)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,fontWeight:900,color:"#fff",flexShrink:0}}>
          {user.avatar}
        </div>
        <div style={{flex:1}}>
          <h1 style={{fontSize:20,fontWeight:800,marginBottom:2}}>{user.name}</h1>
          <div style={{color:"var(--muted)",fontSize:13}}>{user.email}</div>
          <div style={{fontSize:12,color:"var(--success)",marginTop:4,fontWeight:500}}>✓ Verified Member</div>
        </div>
        <button onClick={()=>{logout();setPage("shop");}} className="btn btn-danger">🚪 Logout</button>
      </div>

      <div style={{display:"flex",gap:20,alignItems:"flex-start"}}>
        {/* Sidebar */}
        <div className="card" style={{width:210,flexShrink:0,overflow:"hidden"}}>
          {TABS.map(([id,ic,lb])=>(
            <button key={id} onClick={()=>setTab(id)} style={{width:"100%",background:tab===id?"var(--accent-light)":"none",border:"none",borderLeft:tab===id?"3px solid var(--accent)":"3px solid transparent",padding:"13px 18px",textAlign:"left",fontSize:14,fontWeight:tab===id?700:400,color:tab===id?"var(--accent)":"var(--text)",cursor:"pointer",display:"flex",alignItems:"center",gap:10}}>
              {ic} {lb}
            </button>
          ))}
        </div>

        {/* Content */}
        <div style={{flex:1}} className="fade-up">

          {/* ORDERS */}
          {tab==="orders"&&(
            <div>
              <h2 style={{fontSize:17,fontWeight:800,marginBottom:18}}>Order History ({orders.length})</h2>
              {orders.length===0
                ?<div className="card" style={{padding:48,textAlign:"center",color:"var(--muted)"}}>
                  <div style={{fontSize:48,marginBottom:12}}>📦</div>
                  <div style={{marginBottom:16}}>No orders yet!</div>
                  <button className="btn btn-primary" onClick={()=>setPage("shop")}>Start Shopping</button>
                </div>
                :orders.map(o=>{
                  const sc=statusColors[o.status]||{bg:"#F3F4F6",c:"#374151"};
                  return(
                    <div key={o.id} className="card" style={{padding:20,marginBottom:14}}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                        <div>
                          <span style={{fontWeight:700,fontSize:15,color:"var(--accent)"}}>{o.id}</span>
                          <span style={{fontSize:12,color:"var(--muted)",marginLeft:10}}>{o.date}</span>
                        </div>
                        <span style={{background:sc.bg,color:sc.c,borderRadius:20,padding:"4px 12px",fontSize:12,fontWeight:600}}>{o.status}</span>
                      </div>
                      <div style={{display:"flex",gap:10,marginBottom:12,flexWrap:"wrap"}}>
                        {o.items.map((item,i)=>(
                          <div key={i} style={{display:"flex",alignItems:"center",gap:8}}>
                            <img src={item.image} alt={item.name} style={{width:46,height:46,borderRadius:8,objectFit:"cover",background:"var(--surface)"}} onError={e=>e.currentTarget.style.display="none"}/>
                            <div>
                              <div style={{fontSize:13,fontWeight:500}}>{item.name}</div>
                              <div style={{fontSize:12,color:"var(--muted)"}}>Qty: {item.qty}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                        <span style={{fontSize:16,fontWeight:800,color:"var(--accent)"}}>₹{o.total.toLocaleString()}</span>
                        <div style={{display:"flex",gap:8}}>
                          {o.status==="Delivered"&&<button className="btn btn-ghost" style={{padding:"6px 14px",fontSize:12}}>↩ Return</button>}
                          <button className="btn btn-ghost" style={{padding:"6px 14px",fontSize:12}}>Track Order</button>
                        </div>
                      </div>
                    </div>
                  );
                })
              }
            </div>
          )}

          {/* WISHLIST */}
          {tab==="wishlist"&&(
            <div>
              <h2 style={{fontSize:17,fontWeight:800,marginBottom:18}}>My Wishlist ({wish.length})</h2>
              {wish.length===0
                ?<div className="card" style={{padding:48,textAlign:"center",color:"var(--muted)"}}>
                  <div style={{fontSize:48,marginBottom:12}}>❤️</div>
                  <div style={{marginBottom:16}}>Your wishlist is empty</div>
                  <button className="btn btn-primary" onClick={()=>setPage("shop")}>Browse Products</button>
                </div>
                :<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:14}}>
                  {wish.map(p=>(
                    <div key={p.id} className="card" style={{overflow:"hidden"}}>
                      <div style={{height:140,overflow:"hidden",background:"var(--surface)"}}>
                        <img src={p.image} alt={p.name} style={{width:"100%",height:"100%",objectFit:"cover"}} onError={e=>e.currentTarget.style.display="none"}/>
                      </div>
                      <div style={{padding:12}}>
                        <div style={{fontSize:13,fontWeight:600,marginBottom:4,lineHeight:1.3}}>{p.name}</div>
                        <div style={{fontSize:15,fontWeight:800,color:"var(--accent)",marginBottom:10}}>₹{p.price.toLocaleString()}</div>
                        <div style={{display:"flex",gap:6}}>
                          <button onClick={()=>cartDispatch({type:"ADD",item:p})} className="btn btn-primary" style={{flex:1,justifyContent:"center",padding:"8px 0",fontSize:12}}>Add to Cart</button>
                          <button onClick={()=>toggleWish(p)} className="btn btn-danger" style={{padding:"8px 10px",fontSize:13}}>🗑️</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              }
            </div>
          )}

          {/* ACCOUNT */}
          {tab==="account"&&(
            <div>
              <h2 style={{fontSize:17,fontWeight:800,marginBottom:18}}>Account Details</h2>
              <div className="card" style={{padding:24}}>
                {[["Full Name",user.name],["Email",user.email],["Phone","+91 98765 43210"],["Address","123 MG Road, Ludhiana, Punjab 141001"]].map(([lb,val])=>(
                  <div key={lb} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 0",borderBottom:"1px solid var(--border)"}}>
                    <div>
                      <div style={{fontSize:12,color:"var(--muted)",fontWeight:500,marginBottom:2}}>{lb}</div>
                      <div style={{fontSize:14,fontWeight:500}}>{val}</div>
                    </div>
                    <button className="btn btn-ghost" style={{padding:"6px 14px",fontSize:12}}>Edit</button>
                  </div>
                ))}
                <button onClick={()=>setSaved(true)} className="btn btn-primary" style={{marginTop:20,justifyContent:"center"}}>
                  {saved?"✓ Saved!":"Save Changes"}
                </button>
              </div>
            </div>
          )}

          {/* HELP */}
          {tab==="help"&&(
            <div>
              <h2 style={{fontSize:17,fontWeight:800,marginBottom:18}}>Help Centre</h2>
              <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:24}}>
                {[["🚚","Track Your Order","Enter your order ID to get real-time updates on your delivery."],
                  ["↩️","Returns & Refunds","Easy 30-day returns. Refund processed in 5–7 business days."],
                  ["💳","Payment Issues","Trouble with payment? We support UPI, Cards, Net Banking & EMI."],
                  ["📦","Wrong / Damaged Item","Received a wrong or damaged item? We'll replace it free."],
                  ["🔐","Account & Security","Change password, manage saved addresses, report issues."]].map(([ic,title,desc])=>(
                  <div key={title} className="card" style={{padding:18,display:"flex",gap:14,alignItems:"flex-start",cursor:"pointer",transition:"border-color .15s"}}
                    onMouseEnter={e=>e.currentTarget.style.borderColor="var(--accent)"}
                    onMouseLeave={e=>e.currentTarget.style.borderColor="var(--border)"}>
                    <span style={{fontSize:22,flexShrink:0}}>{ic}</span>
                    <div style={{flex:1}}>
                      <div style={{fontWeight:700,fontSize:14,marginBottom:3}}>{title}</div>
                      <div style={{fontSize:13,color:"var(--muted)",lineHeight:1.55}}>{desc}</div>
                    </div>
                    <span style={{color:"var(--muted)",fontSize:20}}>›</span>
                  </div>
                ))}
              </div>
              <div style={{background:"linear-gradient(135deg,var(--accent),#818CF8)",borderRadius:16,padding:28,color:"#fff",textAlign:"center"}}>
                <div style={{fontSize:28,marginBottom:10}}>🎧</div>
                <h3 style={{fontSize:17,fontWeight:700,marginBottom:8}}>Still need help?</h3>
                <p style={{opacity:.85,fontSize:13,marginBottom:20}}>Our team is available 24/7 to help you.</p>
                <div style={{display:"flex",gap:10,justifyContent:"center"}}>
                  <button style={{background:"rgba(255,255,255,.2)",color:"#fff",border:"1.5px solid rgba(255,255,255,.4)",borderRadius:10,padding:"10px 20px",fontSize:13,fontWeight:600,cursor:"pointer"}}>💬 Live Chat</button>
                  <button style={{background:"#fff",color:"var(--accent)",border:"none",borderRadius:10,padding:"10px 20px",fontSize:13,fontWeight:700,cursor:"pointer"}}>📧 Email Us</button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
