import { createContext, useContext, useReducer, useState } from "react";

export const BADGE_COLORS = {
  Bestseller:{ background:"#FEF3C7", color:"#92400E" },
  New:       { background:"#DBEAFE", color:"#1E40AF" },
  Sale:      { background:"#FCE7F3", color:"#9D174D" },
  Hot:       { background:"#FFE4E6", color:"#9F1239" },
};

export const CATEGORIES = ["All","Electronics","Fashion","Home & Kitchen","Sports"];

export const PRODUCTS = [
  {id:1, name:"Sony WH-1000XM5 Headphones",  price:24999,orig:32999, cat:"Electronics",  sub:"Audio",      rating:4.8,reviews:2341,badge:"Bestseller",desc:"Industry-leading noise cancellation, 30hr battery, multipoint connection, crystal-clear call quality.",                image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop"},
  {id:2, name:"MacBook Air M3 13\"",          price:114900,orig:119900,cat:"Electronics", sub:"Laptops",    rating:4.9,reviews:1876,badge:"Hot",        desc:"Apple M3 chip, 18-hour battery, Liquid Retina display, 8GB RAM, 256GB SSD, fanless design.",                          image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop"},
  {id:3, name:"Samsung 65\" QLED 4K TV",      price:84999,orig:109999,cat:"Electronics",  sub:"TVs",        rating:4.7,reviews:943, badge:"Sale",       desc:"Quantum Dot display, 120Hz, Dolby Atmos, smart TV with Netflix/Prime, wall-mount ready.",                             image:"https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500&h=500&fit=crop"},
  {id:4, name:"iPhone 15 Pro Max",            price:134900,orig:134900,cat:"Electronics", sub:"Phones",     rating:4.8,reviews:5621,badge:"New",        desc:"A17 Pro chip, titanium build, 48MP ProRAW camera, Action button, USB-C with fast charging.",                          image:"https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=500&h=500&fit=crop"},
  {id:5, name:"iPad Pro 12.9\" M4",           price:99900,orig:109900, cat:"Electronics", sub:"Tablets",    rating:4.7,reviews:1102,badge:"New",        desc:"Ultra Retina XDR OLED display, M4 chip, Apple Pencil Pro support, Wi-Fi 6E, 5G optional.",                           image:"https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&h=500&fit=crop"},
  {id:6, name:"Mechanical Keyboard RGB",      price:7999,orig:9999,   cat:"Electronics",  sub:"Peripherals",rating:4.6,reviews:789, badge:"Sale",       desc:"Cherry MX Blue switches, per-key RGB, aluminium frame, USB-C detachable cable, 100% anti-ghosting.",                image:"https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=500&fit=crop"},
  {id:7, name:"Canon EOS R50 Camera",         price:64999,orig:74999, cat:"Electronics",  sub:"Cameras",    rating:4.7,reviews:412, badge:"",           desc:"24.2MP APS-C sensor, 4K video, Dual Pixel CMOS AF, compact mirrorless design, Wi-Fi & Bluetooth.",                   image:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&h=500&fit=crop"},
  {id:8, name:"Apple Watch Series 9",         price:41900,orig:44900, cat:"Electronics",  sub:"Wearables",  rating:4.8,reviews:3209,badge:"Bestseller", desc:"Double Tap gesture, Always-On Retina display, health tracking, GPS+Cellular, crash detection.",                      image:"https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&h=500&fit=crop"},
  {id:9, name:"Men's Slim Fit Suit",          price:8999,orig:14999,  cat:"Fashion",      sub:"Men's",      rating:4.5,reviews:328, badge:"Sale",       desc:"Italian wool blend, slim cut, two-button single breasted jacket + matching trousers, 4 colours.",                    image:"https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=500&h=500&fit=crop"},
  {id:10,name:"Women's Floral Maxi Dress",    price:2499,orig:3999,   cat:"Fashion",      sub:"Women's",    rating:4.4,reviews:567, badge:"Sale",       desc:"Lightweight chiffon, adjustable spaghetti straps, flowy summer silhouette, sizes XS–3XL.",                          image:"https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&h=500&fit=crop"},
  {id:11,name:"Nike Air Max 270",             price:11995,orig:13995, cat:"Fashion",      sub:"Footwear",   rating:4.6,reviews:1843,badge:"",           desc:"Max Air heel unit, breathable engineered mesh upper, foam midsole, versatile street-to-gym sneaker.",                image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop"},
  {id:12,name:"Leather Crossbody Bag",        price:3499,orig:5999,   cat:"Fashion",      sub:"Bags",       rating:4.3,reviews:214, badge:"Sale",       desc:"Full-grain genuine leather, gold hardware, adjustable strap, card slots + zip compartments.",                       image:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=500&fit=crop"},
  {id:13,name:"Aviator Sunglasses",           price:1999,orig:2999,   cat:"Fashion",      sub:"Accessories",rating:4.2,reviews:932, badge:"",           desc:"UV400 polarized lenses, lightweight stainless steel frame, classic teardrop shape, unisex.",                         image:"https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop"},
  {id:14,name:"Premium Denim Jacket",         price:4499,orig:6999,   cat:"Fashion",      sub:"Men's",      rating:4.5,reviews:421, badge:"",           desc:"100% cotton selvedge denim, vintage wash, button closure, two chest & two side pockets.",                           image:"https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=500&h=500&fit=crop"},
  {id:15,name:"Running Shoes Elite",          price:8999,orig:11999,  cat:"Fashion",      sub:"Footwear",   rating:4.7,reviews:2103,badge:"Hot",        desc:"Carbon fibre plate, nitrogen-infused foam midsole, engineered mesh, designed for PB marathon runs.",                image:"https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500&h=500&fit=crop"},
  {id:16,name:"Pure Silk Scarf",              price:1299,orig:1799,   cat:"Fashion",      sub:"Accessories",rating:4.4,reviews:187, badge:"New",        desc:"100% pure silk, 90×90cm, hand-rolled edges, vibrant digitally-printed botanical pattern.",                          image:"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500&h=500&fit=crop"},
  {id:17,name:"Instant Pot Duo 7-in-1",       price:6999,orig:9999,   cat:"Home & Kitchen",sub:"Appliances",rating:4.8,reviews:4521,badge:"Bestseller", desc:"Pressure cooker, slow cooker, rice cooker, steamer, sauté pan, yogurt maker & food warmer in one.",               image:"https://images.unsplash.com/photo-1585515320310-259814833e62?w=500&h=500&fit=crop"},
  {id:18,name:"Dyson V15 Detect Vacuum",      price:49900,orig:56900, cat:"Home & Kitchen",sub:"Appliances",rating:4.7,reviews:1234,badge:"",           desc:"Laser reveals invisible dust, HEPA filtration, 60-min battery, LCD real-time particle count screen.",                image:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop"},
  {id:19,name:"Ceramic Dinnerware Set 16pc",  price:3999,orig:5499,   cat:"Home & Kitchen",sub:"Dining",    rating:4.5,reviews:678, badge:"Sale",       desc:"Service for 4: dinner plates, side plates, bowls, mugs. Dishwasher & microwave safe.",                             image:"https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500&h=500&fit=crop"},
  {id:20,name:"Soy Candle Gift Set",          price:1499,orig:1999,   cat:"Home & Kitchen",sub:"Decor",     rating:4.6,reviews:892, badge:"New",        desc:"3 hand-poured soy wax candles, 40hr burn each. Scents: Lavender, Vanilla Bean & Cedarwood.",                      image:"https://images.unsplash.com/photo-1603006905003-be475563bc59?w=500&h=500&fit=crop"},
  {id:21,name:"French Press Coffee Maker",    price:2499,orig:3499,   cat:"Home & Kitchen",sub:"Kitchen",   rating:4.7,reviews:1678,badge:"Bestseller", desc:"34oz borosilicate glass carafe, stainless plunger, double-wall insulated, dishwasher safe.",                       image:"https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&h=500&fit=crop"},
  {id:22,name:"Bamboo Cutting Board Set",     price:1199,orig:1599,   cat:"Home & Kitchen",sub:"Kitchen",   rating:4.4,reviews:543, badge:"",           desc:"3-piece organic bamboo set with juice groove, non-slip feet, easy-grip handle, knife-friendly.",                    image:"https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500&h=500&fit=crop"},
  {id:23,name:"Indoor Plant Trio + Pots",     price:1799,orig:2199,   cat:"Home & Kitchen",sub:"Decor",     rating:4.5,reviews:321, badge:"New",        desc:"Pothos, Snake Plant & ZZ Plant. Includes 3 matte ceramic pots. Easy-care, air-purifying.",                         image:"https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500&h=500&fit=crop"},
  {id:24,name:"Weighted Blanket 15lbs",       price:3799,orig:4999,   cat:"Home & Kitchen",sub:"Bedding",   rating:4.6,reviews:2109,badge:"Sale",       desc:"Premium glass bead fill, 100% cotton cover, machine washable, helps anxiety & better sleep.",                     image:"https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=500&fit=crop"},
  {id:25,name:"Adjustable Dumbbell Set",      price:12999,orig:17999, cat:"Sports",       sub:"Weights",    rating:4.8,reviews:1543,badge:"Hot",        desc:"5–52.5 lbs per dumbbell, 15 settings, replaces 30 separate dumbbells, compact tray storage.",                       image:"https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=500&fit=crop"},
  {id:26,name:"Premium Yoga Mat 6mm",         price:2499,orig:3499,   cat:"Sports",       sub:"Yoga",       rating:4.7,reviews:2341,badge:"Bestseller", desc:"Eco TPE foam, alignment guides printed both sides, non-slip texture, includes carry strap.",                        image:"https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop"},
  {id:27,name:"Resistance Bands Set x5",      price:999,orig:1499,    cat:"Sports",       sub:"Fitness",    rating:4.5,reviews:3421,badge:"Sale",       desc:"5 latex-free bands 10–50 lbs, door anchor, ankle straps, foam handles, carry bag included.",                       image:"https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=500&h=500&fit=crop"},
  {id:28,name:"Smart Hydration Bottle",       price:2999,orig:3999,   cat:"Sports",       sub:"Hydration",  rating:4.5,reviews:743, badge:"New",        desc:"LED hydration reminder, temperature display, 24oz double-wall stainless, BPA-free, USB charged.",                  image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&h=500&fit=crop"},
  {id:29,name:"Grid Foam Roller",             price:1299,orig:1799,   cat:"Sports",       sub:"Recovery",   rating:4.4,reviews:987, badge:"",           desc:"High-density EVA grid texture, 18-inch, 3 surface zones for deep tissue massage & recovery.",                      image:"https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&h=500&fit=crop"},
  {id:30,name:"Trekking Backpack 50L",        price:5999,orig:8999,   cat:"Sports",       sub:"Outdoor",    rating:4.7,reviews:876, badge:"Sale",       desc:"Waterproof 600D nylon, padded hip belt, hydration bladder sleeve, 50L, ventilated back panel.",                    image:"https://images.unsplash.com/photo-1622260614927-5b9f9e5e68e4?w=500&h=500&fit=crop"},
  {id:31,name:"MIPS Cycling Helmet",          price:3999,orig:5499,   cat:"Sports",       sub:"Cycling",    rating:4.6,reviews:567, badge:"",           desc:"MIPS rotational protection, 22 vents, BOA dial-fit system, CE EN1078 certified, 280g.",                            image:"https://images.unsplash.com/photo-1593764592116-bfb2a97c642a?w=500&h=500&fit=crop"},
  {id:32,name:"Speed Skipping Rope",          price:799,orig:999,     cat:"Sports",       sub:"Fitness",    rating:4.3,reviews:1234,badge:"",           desc:"Ball bearing swivel handles, adjustable PVC rope, digital jump counter, suitable for all levels.",                 image:"https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=500&h=500&fit=crop"},
];

// ── Contexts ──────────────────────────────────────────────────────────────────
const CartCtx     = createContext(null);
const AuthCtx     = createContext(null);
const WishCtx     = createContext(null);
const OrderCtx    = createContext(null);
const PageCtx     = createContext(null);

// ── Cart reducer ──────────────────────────────────────────────────────────────
function cartReducer(state, a) {
  switch(a.type){
    case "ADD":{
      const ex=state.find(i=>i.id===a.item.id);
      return ex ? state.map(i=>i.id===a.item.id?{...i,qty:i.qty+1}:i) : [...state,{...a.item,qty:1}];
    }
    case "REMOVE":     return state.filter(i=>i.id!==a.id);
    case "UPDATE_QTY": return state.map(i=>i.id===a.id?{...i,qty:a.qty}:i).filter(i=>i.qty>0);
    case "CLEAR":      return [];
    default:           return state;
  }
}

// ── Provider ──────────────────────────────────────────────────────────────────
export function AppProvider({children}){
  const [cart,   cartDispatch] = useReducer(cartReducer,[]);
  const [user,   setUser]      = useState(null);
  const [wish,   setWish]      = useState([]);
  const [orders, setOrders]    = useState([
    {id:"ORD-10042",date:"2 May 2026", status:"Delivered",total:24999,items:[{name:"Sony WH-1000XM5 Headphones",qty:1,image:PRODUCTS[0].image}]},
    {id:"ORD-10031",date:"18 Apr 2026",status:"Delivered",total:13994,items:[{name:"Nike Air Max 270",qty:1,image:PRODUCTS[10].image},{name:"Aviator Sunglasses",qty:1,image:PRODUCTS[12].image}]},
    {id:"ORD-10019",date:"3 Apr 2026", status:"Delivered",total:6999, items:[{name:"Instant Pot Duo 7-in-1",qty:1,image:PRODUCTS[16].image}]},
  ]);
  const [page, setPage] = useState("shop");
  const [cartOpen, setCartOpen] = useState(false);

  const login  = (email,name) => setUser({email,name:name||email.split("@")[0],avatar:(name||email)[0].toUpperCase()});
  const logout = () => { setUser(null); setPage("shop"); };

  const toggleWish  = p  => setWish(w=>w.find(x=>x.id===p.id)?w.filter(x=>x.id!==p.id):[...w,p]);
  const isWishlisted= id => wish.some(p=>p.id===id);

  const placeOrder = (items, total, address) => {
    const id = "ORD-" + (10000+orders.length+1);
    const date = new Date().toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});
    setOrders(o=>[{id,date,status:"Confirmed",total,address,items:items.map(i=>({name:i.name,qty:i.qty,image:i.image}))}, ...o]);
    cartDispatch({type:"CLEAR"});
    return id;
  };

  return (
    <PageCtx.Provider  value={{page,setPage,cartOpen,setCartOpen}}>
    <AuthCtx.Provider  value={{user,login,logout}}>
    <WishCtx.Provider  value={{wish,toggleWish,isWishlisted}}>
    <OrderCtx.Provider value={{orders,placeOrder}}>
    <CartCtx.Provider  value={{cart,cartDispatch}}>
      {children}
    </CartCtx.Provider>
    </OrderCtx.Provider>
    </WishCtx.Provider>
    </AuthCtx.Provider>
    </PageCtx.Provider>
  );
}

export const useCart   = () => useContext(CartCtx);
export const useAuth   = () => useContext(AuthCtx);
export const useWish   = () => useContext(WishCtx);
export const useOrders = () => useContext(OrderCtx);
export const usePage   = () => useContext(PageCtx);
