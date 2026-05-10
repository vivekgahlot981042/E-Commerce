import { useState } from "react";
import { useCart, useWish, BADGE_COLORS } from "../context/AppContext";

export default function ProductModal({ product, onClose }) {
  const { cartDispatch } = useCart();
  const { toggleWish, isWishlisted } = useWish();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [imgErr, setImgErr] = useState(false);
  if (!product) return null;

  const wishlisted = isWishlisted(product.id);
  const disc = product.orig > product.price ? Math.round((1-product.price/product.orig)*100) : 0;

  const handleAdd = () => {
    for(let i=0;i<qty;i++) cartDispatch({type:"ADD",item:product});
    setAdded(true);
    setTimeout(()=>{setAdded(false);onClose();},1100);
  };

  return (
    <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,0,0,.55)",zIndex:300,display:"flex",alignItems:"center",justifyContent:"center",padding:24}}>
      <div onClick={e=>e.stopPropagation()} className="card fade-up" style={{width:560,maxWidth:"100%",maxHeight:"90vh",overflow:"hidden",display:"flex",flexDirection:"column"}}>
        {/* Image */}
        <div style={{position:"relative",height:260,background:"var(--surface)",flexShrink:0,overflow:"hidden"}}>
          {!imgErr
            ?<img src={product.image} alt={product.name} onError={()=>setImgErr(true)} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
            :<div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:80}}>🛍️</div>}
          <button onClick={onClose} style={{position:"absolute",top:12,right:12,background:"rgba(255,255,255,.9)",border:"none",borderRadius:"50%",width:36,height:36,cursor:"pointer",fontSize:18,display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
          <button onClick={()=>toggleWish(product)} style={{position:"absolute",top:12,right:56,background:"rgba(255,255,255,.9)",border:"none",borderRadius:"50%",width:36,height:36,cursor:"pointer",fontSize:17,display:"flex",alignItems:"center",justifyContent:"center"}}>
            {wishlisted?"❤️":"🤍"}
          </button>
          <div style={{position:"absolute",top:12,left:12,display:"flex",gap:6}}>
            {product.badge&&<span style={{...BADGE_COLORS[product.badge],borderRadius:6,padding:"3px 8px",fontSize:11,fontWeight:700}}>{product.badge}</span>}
            {disc>0&&<span style={{background:"#DCFCE7",color:"#166534",borderRadius:6,padding:"3px 8px",fontSize:11,fontWeight:700}}>-{disc}% OFF</span>}
          </div>
        </div>
        {/* Content */}
        <div style={{padding:"24px 28px 28px",overflowY:"auto"}}>
          <div style={{fontSize:12,color:"var(--muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:6}}>{product.cat} · {product.sub}</div>
          <h2 style={{fontSize:22,fontWeight:800,marginBottom:10,lineHeight:1.25}}>{product.name}</h2>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}>
            <span style={{color:"#F59E0B"}}>{"★".repeat(Math.floor(product.rating))}{"☆".repeat(5-Math.floor(product.rating))}</span>
            <span style={{fontSize:13,color:"var(--muted)"}}>{product.rating} · {product.reviews.toLocaleString()} reviews</span>
          </div>
          <p style={{color:"var(--muted)",fontSize:14,lineHeight:1.75,marginBottom:20}}>{product.desc}</p>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:22}}>
            <span style={{fontSize:28,fontWeight:900,color:"var(--accent)"}}>₹{product.price.toLocaleString()}</span>
            {disc>0&&<><span style={{fontSize:16,color:"var(--muted)",textDecoration:"line-through"}}>₹{product.orig.toLocaleString()}</span>
            <span style={{background:"#DCFCE7",color:"#166534",borderRadius:8,padding:"4px 10px",fontSize:13,fontWeight:700}}>Save ₹{(product.orig-product.price).toLocaleString()}</span></>}
          </div>
          <div style={{display:"flex",gap:12,alignItems:"center"}}>
            <div style={{display:"flex",alignItems:"center",gap:12,border:"1px solid var(--border)",borderRadius:10,padding:"8px 14px"}}>
              <button onClick={()=>setQty(q=>Math.max(1,q-1))} style={{background:"none",border:"none",cursor:"pointer",fontWeight:700,fontSize:20,color:"var(--text)",lineHeight:1}}>−</button>
              <span style={{fontWeight:700,fontSize:16,minWidth:24,textAlign:"center"}}>{qty}</span>
              <button onClick={()=>setQty(q=>q+1)} style={{background:"none",border:"none",cursor:"pointer",fontWeight:700,fontSize:20,color:"var(--text)",lineHeight:1}}>+</button>
            </div>
            <button onClick={handleAdd} className="btn btn-primary" style={{flex:1,justifyContent:"center",padding:14,fontSize:15,background:added?"var(--success)":"var(--accent)"}}>
              {added?"✓ Added to Cart!":"Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
