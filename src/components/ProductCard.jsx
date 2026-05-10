import { useState } from "react";
import { useCart, useWish, BADGE_COLORS } from "../context/AppContext";

export default function ProductCard({ product, onView }) {
  const { cartDispatch } = useCart();
  const { toggleWish, isWishlisted } = useWish();
  const [added, setAdded] = useState(false);
  const [imgErr, setImgErr] = useState(false);
  const wishlisted = isWishlisted(product.id);
  const disc = product.orig > product.price ? Math.round((1-product.price/product.orig)*100) : 0;

  const addToCart = e => {
    e.stopPropagation();
    cartDispatch({type:"ADD",item:product});
    setAdded(true);
    setTimeout(()=>setAdded(false),1500);
  };

  return (
    <div onClick={()=>onView(product)} className="card" style={{display:"flex",flexDirection:"column",cursor:"pointer",overflow:"hidden",transition:"transform .18s,box-shadow .18s"}}
      onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-4px)";e.currentTarget.style.boxShadow="0 16px 40px rgba(99,102,241,.13)"}}
      onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow=""}}>

      {/* Image */}
      <div style={{position:"relative",background:"var(--surface)",height:200,overflow:"hidden"}}>
        {!imgErr
          ? <img src={product.image} alt={product.name} onError={()=>setImgErr(true)} style={{width:"100%",height:"100%",objectFit:"cover",transition:"transform .3s"}}
              onMouseEnter={e=>e.currentTarget.style.transform="scale(1.06)"}
              onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}/>
          : <div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:56}}>🛍️</div>
        }
        {/* Badges */}
        <div style={{position:"absolute",top:10,left:10,display:"flex",flexDirection:"column",gap:4}}>
          {product.badge&&<span style={{...BADGE_COLORS[product.badge],borderRadius:6,padding:"3px 8px",fontSize:11,fontWeight:700}}>{product.badge}</span>}
          {disc>0&&<span style={{background:"#DCFCE7",color:"#166534",borderRadius:6,padding:"3px 8px",fontSize:11,fontWeight:700}}>-{disc}%</span>}
        </div>
        {/* Wishlist */}
        <button onClick={e=>{e.stopPropagation();toggleWish(product)}} style={{position:"absolute",top:10,right:10,background:"rgba(255,255,255,.9)",border:"none",borderRadius:"50%",width:34,height:34,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",fontSize:17,transition:"transform .15s"}}
          onMouseEnter={e=>e.currentTarget.style.transform="scale(1.15)"}
          onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
          {wishlisted?"❤️":"🤍"}
        </button>
      </div>

      {/* Info */}
      <div style={{padding:"14px 14px 12px",flex:1,display:"flex",flexDirection:"column",gap:4}}>
        <div style={{fontSize:11,color:"var(--muted)",textTransform:"uppercase",letterSpacing:.8,fontWeight:500}}>{product.sub}</div>
        <div style={{fontWeight:600,fontSize:14,color:"var(--text)",lineHeight:1.35,minHeight:38}}>{product.name}</div>
        <div style={{display:"flex",alignItems:"center",gap:4}}>
          <span style={{color:"#F59E0B",fontSize:12}}>{"★".repeat(Math.floor(product.rating))}{"☆".repeat(5-Math.floor(product.rating))}</span>
          <span style={{fontSize:11,color:"var(--muted)"}}>{product.rating} ({product.reviews.toLocaleString()})</span>
        </div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginTop:"auto",paddingTop:10}}>
          <div>
            <span style={{fontSize:17,fontWeight:800,color:"var(--accent)"}}>₹{product.price.toLocaleString()}</span>
            {disc>0&&<span style={{fontSize:12,color:"var(--muted)",textDecoration:"line-through",marginLeft:6}}>₹{product.orig.toLocaleString()}</span>}
          </div>
          <button onClick={addToCart} className="btn" style={{background:added?"var(--success)":"var(--accent)",color:"#fff",padding:"8px 14px",fontSize:12,fontWeight:700,borderRadius:8}}>
            {added?"✓ Added":"+ Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
