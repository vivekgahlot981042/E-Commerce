import { useState } from "react";
import { PRODUCTS, CATEGORIES } from "../context/AppContext";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";

export default function ShopPage() {
  const [search,   setSearch]   = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy,   setSortBy]   = useState("default");
  const [modal,    setModal]    = useState(null);

  const filtered = PRODUCTS
    .filter(p=>category==="All"||p.cat===category)
    .filter(p=>p.name.toLowerCase().includes(search.toLowerCase())||p.sub.toLowerCase().includes(search.toLowerCase()))
    .sort((a,b)=>{
      if(sortBy==="price_asc")  return a.price-b.price;
      if(sortBy==="price_desc") return b.price-a.price;
      if(sortBy==="rating")     return b.rating-a.rating;
      if(sortBy==="discount")   return (b.orig-b.price)-(a.orig-a.price);
      return 0;
    });

  return (
    <main style={{maxWidth:1280,margin:"0 auto",padding:"32px 24px"}}>
      {/* Hero */}
      <div style={{background:"linear-gradient(135deg,#4F46E5,#7C3AED,#9333EA)",borderRadius:24,padding:"48px 52px",marginBottom:36,color:"#fff",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-50,right:-50,width:280,height:280,borderRadius:"50%",background:"rgba(255,255,255,.05)"}}/>
        <div style={{position:"relative",zIndex:1,maxWidth:560}}>
          <div style={{fontSize:12,fontWeight:700,letterSpacing:2,textTransform:"uppercase",opacity:.75,marginBottom:12}}>🛍️ Summer Sale — Up to 40% Off</div>
          <h1 style={{fontSize:40,fontWeight:900,lineHeight:1.15,margin:"0 0 14px"}}>Shop Smarter,<br/>Live Better</h1>
          <p style={{opacity:.85,fontSize:16,margin:"0 0 28px",lineHeight:1.65}}>32+ premium products. Free shipping on orders over ₹999.</p>
          <div style={{display:"flex",alignItems:"center",gap:10,background:"rgba(255,255,255,.15)",border:"1.5px solid rgba(255,255,255,.3)",borderRadius:12,padding:"12px 18px",maxWidth:380}}>
            <span>🔍</span>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search products…"
              style={{background:"none",border:"none",outline:"none",color:"#fff",fontSize:15,flex:1}}/>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:32}}>
        {[["32+","Products"],["4.6★","Avg Rating"],["Free","Shipping ₹999+"],["30d","Easy Returns"]].map(([v,l])=>(
          <div key={l} style={{display:"flex",alignItems:"center",gap:12,padding:"16px 20px",background:"var(--surface)",borderRadius:12,border:"1px solid var(--border)"}}>
            <span style={{fontSize:20,fontWeight:900,color:"var(--accent)"}}>{v}</span>
            <span style={{fontSize:13,color:"var(--muted)"}}>{l}</span>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:24,flexWrap:"wrap"}}>
        <div style={{display:"flex",gap:6,flex:1,flexWrap:"wrap"}}>
          {CATEGORIES.map(c=>(
            <button key={c} onClick={()=>setCategory(c)} style={{padding:"8px 18px",borderRadius:8,border:"1.5px solid",borderColor:category===c?"var(--accent)":"var(--border)",background:category===c?"var(--accent-light)":"none",color:category===c?"var(--accent)":"var(--muted)",fontSize:13,fontWeight:category===c?700:400,cursor:"pointer"}}>
              {c}
            </button>
          ))}
        </div>
        <select value={sortBy} onChange={e=>setSortBy(e.target.value)} className="input" style={{width:"auto",padding:"9px 14px"}}>
          <option value="default">Sort: Default</option>
          <option value="price_asc">Price: Low → High</option>
          <option value="price_desc">Price: High → Low</option>
          <option value="rating">Top Rated</option>
          <option value="discount">Best Discount</option>
        </select>
      </div>

      <div style={{fontSize:13,color:"var(--muted)",marginBottom:18,fontWeight:500}}>
        {filtered.length} product{filtered.length!==1?"s":""}
        {category!=="All"?` in ${category}`:""}
        {search?` matching "${search}"`:""}
      </div>

      {filtered.length>0
        ?<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(230px,1fr))",gap:20}}>
          {filtered.map(p=><ProductCard key={p.id} product={p} onView={setModal}/>)}
        </div>
        :<div style={{textAlign:"center",padding:"80px 0",color:"var(--muted)"}}>
          <div style={{fontSize:52,marginBottom:12}}>🔍</div>
          <div style={{fontSize:18,fontWeight:600,marginBottom:8}}>No products found</div>
          <button onClick={()=>{setSearch("");setCategory("All");}} className="btn btn-primary" style={{marginTop:8}}>Clear Filters</button>
        </div>
      }

      {modal&&<ProductModal product={modal} onClose={()=>setModal(null)}/>}
    </main>
  );
}
