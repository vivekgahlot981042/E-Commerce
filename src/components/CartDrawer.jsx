import { useCart, usePage, useAuth } from "../context/AppContext";

export default function CartDrawer() {
  const { cart, cartDispatch } = useCart();
  const { cartOpen, setCartOpen, setPage } = usePage();
  const { user } = useAuth();
  const total   = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const count   = cart.reduce((s,i)=>s+i.qty,0);
  const shipping = total >= 999 ? 0 : 49;

  const handleCheckout = () => {
    setCartOpen(false);
    if (!user) { setPage("login"); return; }
    setPage("checkout");
  };

  return (
    <>
      {cartOpen&&<div onClick={()=>setCartOpen(false)} style={{position:"fixed",inset:0,background:"rgba(0,0,0,.45)",zIndex:200}}/>}
      <div style={{position:"fixed",top:0,right:0,bottom:0,width:400,background:"var(--bg)",zIndex:201,transform:cartOpen?"translateX(0)":"translateX(100%)",transition:"transform .3s cubic-bezier(.4,0,.2,1)",display:"flex",flexDirection:"column",boxShadow:"-8px 0 40px rgba(0,0,0,.15)"}}>

        {/* Header */}
        <div style={{padding:"20px",borderBottom:"1px solid var(--border)",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <h2 style={{fontSize:18,fontWeight:700}}>Your Cart</h2>
            <div style={{fontSize:13,color:"var(--muted)",marginTop:2}}>{count} item{count!==1?"s":""}</div>
          </div>
          <button onClick={()=>setCartOpen(false)} className="btn btn-ghost" style={{padding:"6px 12px"}}>✕</button>
        </div>

        {/* Items */}
        {cart.length===0
          ?<div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:12,color:"var(--muted)"}}>
            <div style={{fontSize:52}}>🛒</div>
            <div style={{fontSize:16,fontWeight:600}}>Your cart is empty</div>
            <button onClick={()=>setCartOpen(false)} className="btn btn-primary" style={{marginTop:8}}>Start Shopping</button>
          </div>
          :<div style={{flex:1,overflowY:"auto",padding:"16px 20px"}}>
            {cart.map(item=>(
              <div key={item.id} style={{display:"flex",gap:12,marginBottom:16,paddingBottom:16,borderBottom:"1px solid var(--border)"}}>
                <div style={{width:64,height:64,borderRadius:10,overflow:"hidden",flexShrink:0,background:"var(--surface)"}}>
                  <img src={item.image} alt={item.name} style={{width:"100%",height:"100%",objectFit:"cover"}} onError={e=>e.currentTarget.style.display="none"}/>
                </div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontWeight:600,fontSize:13,marginBottom:3,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{item.name}</div>
                  <div style={{color:"var(--accent)",fontWeight:700,fontSize:14,marginBottom:7}}>₹{item.price.toLocaleString()}</div>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <button onClick={()=>cartDispatch({type:"UPDATE_QTY",id:item.id,qty:item.qty-1})} style={{width:26,height:26,borderRadius:6,border:"1px solid var(--border)",background:"none",cursor:"pointer",fontWeight:700,fontSize:16}}>−</button>
                    <span style={{fontSize:14,fontWeight:600,minWidth:18,textAlign:"center"}}>{item.qty}</span>
                    <button onClick={()=>cartDispatch({type:"UPDATE_QTY",id:item.id,qty:item.qty+1})} style={{width:26,height:26,borderRadius:6,border:"1px solid var(--border)",background:"none",cursor:"pointer",fontWeight:700,fontSize:16}}>+</button>
                    <button onClick={()=>cartDispatch({type:"REMOVE",id:item.id})} style={{marginLeft:4,background:"none",border:"none",color:"var(--danger)",cursor:"pointer",fontSize:12,fontWeight:500}}>Remove</button>
                  </div>
                </div>
                <div style={{fontWeight:700,fontSize:13,whiteSpace:"nowrap"}}>₹{(item.price*item.qty).toLocaleString()}</div>
              </div>
            ))}
          </div>
        }

        {/* Footer */}
        {cart.length>0&&(
          <div style={{padding:"16px 20px",borderTop:"1px solid var(--border)"}}>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:13,color:"var(--muted)",marginBottom:6}}>
              <span>Subtotal</span><span>₹{total.toLocaleString()}</span>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:13,color:"var(--muted)",marginBottom:6}}>
              <span>Shipping</span><span style={{color:shipping===0?"var(--success)":"inherit"}}>{shipping===0?"FREE":"₹"+shipping}</span>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",fontWeight:800,fontSize:18,marginBottom:16,paddingTop:8,borderTop:"1px solid var(--border)"}}>
              <span>Total</span><span>₹{(total+shipping).toLocaleString()}</span>
            </div>
            <button onClick={handleCheckout} className="btn btn-primary" style={{width:"100%",justifyContent:"center",padding:14,fontSize:15}}>
              Proceed to Checkout →
            </button>
            <button onClick={()=>cartDispatch({type:"CLEAR"})} style={{width:"100%",background:"none",border:"none",color:"var(--muted)",fontSize:13,marginTop:10,cursor:"pointer",padding:6}}>
              Clear all items
            </button>
          </div>
        )}
      </div>
    </>
  );
}
