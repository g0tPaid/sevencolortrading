"use client";

/* eslint-disable @next/next/no-img-element -- Catalog supports merchant-managed remote images. */
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Search, Heart, ShoppingBag, LayoutGrid, UserRound, House, X, Plus, Minus, SlidersHorizontal, ShieldCheck, Globe, PackageCheck, MessageCircle, ArrowUpRight, Share2, ChevronLeft, ChevronRight, ArrowRight, ShoppingCart, Truck } from "lucide-react";
import {quoteUnit,available,type PublicShopProduct} from "@/lib/shop/managed-model";

type P = PublicShopProduct;
type Line = { id: string; size: string; color: string; qty: number };
const WA = "8618059262730";
const money = (n:number) => "$" + n.toFixed(2).replace(/\.00$/, "");
const url = (p:P) => "https://sourcing.center/shop#" + p.id;
const wa = (message:string) => "https://wa.me/" + WA + "?text=" + encodeURIComponent(message);
const support = wa("Hi Sourcing Center, I need support with your shop.");
const labels:Record<string,string> = {"Women Shirts":"Women's tops","Men T-Shirts":"Men's tees","Men Shorts":"Men's shorts","General":"More finds"};
const keyOf = (l:Line) => JSON.stringify([l.id,l.size,l.color]);
const button = "inline-flex min-h-11 items-center justify-center rounded-xl px-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const primary = button + " bg-[#d60000] text-white hover:bg-[#b80000]";
const secondary = button + " border border-line bg-paper text-ink hover:bg-canvas";
const navClass = "relative flex min-h-12 flex-1 flex-col items-center justify-center gap-1 rounded-2xl text-[10px] font-semibold leading-none focus-visible:outline-2 focus-visible:outline-accent";
const imgClass = "w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.025]";

export function CleanCatalog({ sourcing, retail, products }: { sourcing?: ReactNode; retail?: ReactNode; products: P[] }) {
  const groups = ["All", ...Array.from(new Set(products.map(p=>p.category)))];
  const productById = (id:string) => products.find(p=>p.id===id);
  const [mode,setMode] = useState<"shop"|"source">("shop");
  const [q,setQ] = useState("");
  const [cat,setCat] = useState("All");
  const [sort,setSort] = useState("featured");
  const [limit,setLimit] = useState(48);
  const [cardQty,setCardQty] = useState<Record<string,number>>({});
  const [favorites,setFavorites] = useState<string[]>([]);
  const [onlySaved,setOnlySaved] = useState(false);
  const [cart,setCart] = useState<Line[]>([]);
  const [loaded,setLoaded] = useState(false);
  const [panel,setPanel] = useState<"cart"|"filter"|null>(null);
  const [sel,setSel] = useState<P|null>(null);
  const [size,setSize] = useState("");
  const [color,setColor] = useState("");
  const [qty,setQty] = useState(1);
  const [status,setStatus] = useState("");
  const [shopifyBusy,setShopifyBusy] = useState(false);
  async function shopifyCheckout(lines:Line[]){setShopifyBusy(true);setStatus("");try{const r=await fetch("/api/shop/shopify-checkout",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({lines})});const b=await r.json();if(!r.ok)throw Error(b.error||"Shopify checkout unavailable.");const u=new URL(b.url);if(u.origin!=="https://store.sourcing.center"||!u.pathname.startsWith("/cart/"))throw Error("Invalid checkout link.");window.location.assign(u.href);}catch(e){setStatus(e instanceof Error?e.message:"Shopify checkout unavailable. Please use WhatsApp.");}finally{setShopifyBusy(false);}}
  const searchRef = useRef<HTMLInputElement>(null);
  const categoryRef = useRef<HTMLDivElement>(null);
  const categoryRail = useRef<HTMLDivElement>(null);
  const heroProducts = [...products.filter(p=>p.featured),...products.filter(p=>!p.featured)].slice(0,3);
  const gridRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement|null>(null);
  const open = (p:P) => { setPanel(null);setSel(p);setSize("");setColor("");setQty(p.moq);setStatus(""); };
  useEffect(()=>{
    try {
      const fav:unknown = JSON.parse(localStorage.getItem("sc-shop-favorites-v1")||"[]");
      const saved:unknown = JSON.parse(localStorage.getItem("sc-shop-quote-v2")||"[]");
      if(Array.isArray(fav))setFavorites(fav.filter((id):id is string=>typeof id==="string"&&!!productById(id)));
      if(Array.isArray(saved))setCart(saved.filter((l):l is Line=>!!l&&typeof l.id==="string"&&!!productById(l.id)&&typeof l.size==="string"&&typeof l.color==="string"&&Number.isInteger(l.qty)&&l.qty>0&&l.qty<=9999).map(l=>({...l,qty:Math.max(l.qty,productById(l.id)?.moq??1)})));
    } catch {}
    setLoaded(true);
    const fromHash=()=>{const p=productById(window.location.hash.slice(1));if(p){setMode("shop");open(p);}};
    fromHash();
    window.addEventListener("hashchange",fromHash);
    return ()=>window.removeEventListener("hashchange",fromHash);
  },[]);
  useEffect(()=>{if(loaded)try{localStorage.setItem("sc-shop-favorites-v1",JSON.stringify(favorites));localStorage.setItem("sc-shop-quote-v2",JSON.stringify(cart));}catch{}},[loaded,favorites,cart]);
  const modal = !!sel||!!panel;
  useEffect(()=>{
    const d=dialogRef.current;
    if(!d)return;
    if(modal&&!d.open){opener.current=document.activeElement instanceof HTMLElement?document.activeElement:null;d.showModal();}
    if(!modal&&d.open){d.close();opener.current?.focus();}
    if(modal){const prev=document.body.style.overflow;document.body.style.overflow="hidden";return ()=>{document.body.style.overflow=prev;};}
  },[modal]);
  const close = ()=>{setSel(null);setPanel(null);setStatus("");if(productById(window.location.hash.slice(1)))window.history.replaceState(null,"",window.location.pathname+window.location.search);};
  const switchMode = (next:"shop"|"source")=>{setMode(next);setOnlySaved(false);setStatus("");};
  const scrollTo = (target:"search"|"categories"|"grid")=>{setMode("shop");requestAnimationFrame(()=>{if(target==="search"){searchRef.current?.scrollIntoView({block:"center"});searchRef.current?.focus();}else (target==="categories"?categoryRef:gridRef).current?.scrollIntoView({block:"start"});});};
  const toggleFavorite = (id:string)=>setFavorites(prev=>prev.includes(id)?prev.filter(x=>x!==id):[...prev,id]);
  const add = (p:P, s="",c="",n=1)=>{
    if(available(p,s,c)===0){setStatus("This option is currently out of stock.");return;}
    const line={id:p.id,size:s,color:c,qty:Math.max(p.moq,n)};
    setCart(prev=>{const k=keyOf(line);const exists=prev.find(x=>keyOf(x)===k);return exists?prev.map(x=>keyOf(x)===k?{...x,qty:Math.min(9999,x.qty+line.qty)}:x):[...prev,line];});
    setStatus("Added to cart");
  };
  const changeQty = (line:Line,delta:number)=>setCart(prev=>prev.map(x=>keyOf(x)===keyOf(line)?{...x,qty:Math.max(productById(x.id)?.moq??1,Math.min(9999,x.qty+delta))}:x));
  const list = products.filter(p=>(cat==="All"||p.category===cat)&&(!onlySaved||favorites.includes(p.id))&&[p.name,p.category,p.brand,...p.tags,labels[p.category]||""].join(" ").toLowerCase().includes(q.trim().toLowerCase())).sort((a,b)=>sort==="low"?a.price-b.price:sort==="high"?b.price-a.price:0);
  const total = cart.reduce((s,l)=>{const p=productById(l.id);return s+(p?quoteUnit(p,l.size,l.color,l.qty):0)*l.qty;},0);
  const allFree=cart.length>0&&cart.every(l=>productById(l.id)?.freeShipping===true);
  const unavailableCart=cart.some(l=>{const p=productById(l.id);return !p||available(p,l.size,l.color)===0;});
  const count=cart.reduce((s,l)=>s+l.qty,0);
  const detail=(l:Line)=>[l.size&&"Size: "+l.size,l.color&&"Color: "+l.color,"Qty: "+l.qty].filter(Boolean).join(", ");
  const quoteLink = wa("Hi Sourcing Center, I want to checkout these shop products:\n"+cart.map(l=>{const p=productById(l.id)!;return "- "+p.name+" ("+money(quoteUnit(p,l.size,l.color,l.qty))+" each), "+detail(l)+" "+url(p);}).join("\n")+"\nSubtotal: "+money(total)+" USD. "+(allFree?"Free shipping listed for all items.":"Shipping is flat $9.99 worldwide.")+" Please confirm availability and delivery timing.");
  const buyLink = (p:P,s="",c="",n=1)=>wa("Hi Sourcing Center, I want to buy "+p.name+" ("+money(quoteUnit(p,s,c,n))+" each). "+detail({id:p.id,size:s,color:c,qty:n})+". "+url(p)+" "+(p.freeShipping?"Free shipping listed.":"Shipping is flat $9.99 worldwide.")+" "+(p.delivery?"Delivery estimate: "+p.delivery+".":"")+" Please confirm stock and size/color.");
  const share = async(p:P)=>{try{if(navigator.share)await navigator.share({title:p.name,url:url(p)});else{await navigator.clipboard.writeText(url(p));setStatus("Product link copied");}}catch{setStatus("Share this link: "+url(p));}};
  return (
    <section className="mb-8 min-w-0 pb-20 md:pb-0">
      <div className="mb-3 flex items-center gap-1 rounded-2xl border border-line bg-paper-elevated p-1.5 sm:mb-4">
        <button onClick={()=>switchMode("shop")} aria-pressed={mode==="shop"} className={"flex flex-1 items-center justify-center gap-2 rounded-xl px-2 py-2.5 text-sm font-semibold "+(mode==="shop"?"bg-ink text-paper shadow-sm":"text-muted")}><ShoppingBag size={17}/> Shop products</button>
        <button onClick={()=>switchMode("source")} aria-pressed={mode==="source"} className={"flex flex-1 items-center justify-center gap-2 rounded-xl px-2 py-2.5 text-sm font-semibold "+(mode==="source"?"bg-ink text-paper shadow-sm":"text-muted")}><Search size={17}/> Source from China</button>
      </div>
      <div hidden={mode!=="shop"}>
        <div className="relative isolate overflow-hidden rounded-[24px] bg-[#221b1b] text-white shadow-[0_9px_30px_rgba(38,22,22,.11)] sm:rounded-[30px]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_90%_30%,#7b2225_0%,transparent_65%)]" aria-hidden="true"/>
          <div className="relative grid min-h-[176px] grid-cols-[1.15fr_.85fr] items-center gap-2 px-4 py-5 sm:min-h-[230px] sm:grid-cols-[1fr_1fr] sm:gap-8 sm:px-9 sm:py-8">
            <div className="z-10 min-w-0">
              <p className="mb-2 text-[10px] font-semibold tracking-[.18em] text-[#ffaaa5] sm:text-xs">SOURCING CENTER SHOP</p>
              <h1 className="text-[clamp(25px,5.6vw,50px)] font-bold leading-[1.04] tracking-[-.045em]">Find it in China.<br/><span className="text-[#ffb9b4]">Ship it worldwide.</span></h1>
              <p className="mt-2 max-w-sm text-[11px] leading-relaxed text-white/80 sm:mt-3 sm:text-sm">Shop directly from China, from samples to wholesale orders.</p>
              <button onClick={()=>scrollTo("grid")} className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-full bg-white px-3.5 text-xs font-bold text-[#241919] transition hover:bg-[#ffdedb] sm:mt-5 sm:min-h-11 sm:px-5 sm:text-sm">Explore products <ArrowRight size={15}/></button>
            </div>
            <div className="relative h-[142px] sm:h-[190px] lg:h-[200px]" aria-label="Featured products">
              {heroProducts[0]&&<button onClick={()=>open(heroProducts[0])} aria-label={"View "+heroProducts[0].name} className="absolute left-[5%] top-[1%] z-[2] h-[88%] w-[66%] overflow-hidden rounded-2xl border-2 border-white/60 bg-[#eaddd2] shadow-xl transition-transform hover:scale-[1.02] sm:left-[18%] sm:w-[48%] sm:rounded-3xl"><img src={heroProducts[0].image} alt={heroProducts[0].name} className="h-full w-full object-cover" decoding="async"/></button>}
              {heroProducts[1]&&<button onClick={()=>open(heroProducts[1])} aria-label={"View "+heroProducts[1].name} className="absolute right-0 top-[16%] z-[3] h-[60%] w-[43%] rotate-[7deg] overflow-hidden rounded-xl border-2 border-white/70 bg-[#eaddd2] shadow-xl transition-transform hover:rotate-0 sm:right-[10%] sm:w-[31%] sm:rounded-2xl"><img src={heroProducts[1].image} alt={heroProducts[1].name} className="h-full w-full object-cover" decoding="async"/></button>}
              {heroProducts[2]&&<button onClick={()=>open(heroProducts[2])} aria-label={"View "+heroProducts[2].name} className="absolute bottom-0 right-[12%] z-[4] h-[42%] w-[36%] -rotate-6 overflow-hidden rounded-xl border-2 border-white/70 bg-[#eaddd2] shadow-xl transition-transform hover:rotate-0 sm:right-[27%] sm:w-[24%]"><img src={heroProducts[2].image} alt={heroProducts[2].name} className="h-full w-full object-cover" decoding="async"/></button>}
            </div>
          </div>
        </div>
        <div className="mt-2.5 grid grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-paper-elevated py-3 text-center sm:mt-3">
          <div className="flex min-w-0 flex-col items-center gap-1 px-1 sm:flex-row sm:justify-center sm:gap-2"><PackageCheck className="shrink-0 text-accent" size={19}/><span className="text-[10px] font-semibold leading-tight sm:text-xs">Sample orders</span></div>
          <div className="flex min-w-0 flex-col items-center gap-1 px-1 sm:flex-row sm:justify-center sm:gap-2"><ShieldCheck className="shrink-0 text-accent" size={19}/><span className="text-[10px] font-semibold leading-tight sm:text-xs">QC photos &amp; video</span></div>
          <Link href="/shop/shipping-calculator" className="flex min-w-0 flex-col items-center gap-1 px-1 hover:text-accent sm:flex-row sm:justify-center sm:gap-2"><Truck className="shrink-0 text-accent" size={19}/><span className="text-[10px] font-semibold leading-tight sm:text-xs">Shipping calculator</span></Link>
        </div>
        <div ref={categoryRef} className="mt-4 scroll-mt-28 sm:mt-5">
          <div className="flex gap-2">
            <div className="flex min-w-0 flex-1 items-center gap-2 rounded-2xl border border-line bg-paper-elevated px-3 focus-within:ring-2 focus-within:ring-accent/30">
              <Search size={19} className="shrink-0 text-muted"/>
              <input ref={searchRef} value={q} onChange={e=>{setQ(e.target.value);setLimit(48);}} placeholder="Search products" aria-label="Search shop products" className="min-h-12 min-w-0 flex-1 bg-transparent text-base outline-none"/>
              {q&&<button aria-label="Clear search" onClick={()=>setQ("")}><X size={18}/></button>}
            </div>
            <button aria-label="Filters and sorting" onClick={()=>setPanel("filter")} className={secondary+" aspect-square px-3"}><SlidersHorizontal size={20}/></button>
            <button aria-label={"Cart ("+count+")"} onClick={()=>setPanel("cart")} className={secondary+" hidden gap-2 md:inline-flex"}><ShoppingBag size={18}/> Cart ({count})</button>
            <button aria-label="Wishlist" aria-pressed={onlySaved} onClick={()=>{setOnlySaved(v=>!v);setCat("All");setLimit(48);}} className={secondary+" hidden md:inline-flex"}><Heart size={18} fill={onlySaved?"currentColor":"none"}/></button>
          </div>
          <div className="mb-2 mt-5 flex items-center justify-between">
            <h2 className="text-sm font-bold sm:text-base">Shop by category</h2>
            <div className="hidden items-center gap-1.5 sm:flex">
              <button aria-label="Previous categories" onClick={()=>categoryRail.current?.scrollBy({left:-360,behavior:"smooth"})} className="grid size-8 place-items-center rounded-full border border-line bg-paper-elevated hover:text-accent"><ChevronLeft size={17}/></button>
              <button aria-label="More categories" onClick={()=>categoryRail.current?.scrollBy({left:360,behavior:"smooth"})} className="grid size-8 place-items-center rounded-full border border-line bg-paper-elevated hover:text-accent"><ChevronRight size={17}/></button>
            </div>
          </div>
          <div ref={categoryRail} className="flex snap-x gap-2.5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-3">
            {groups.map(c=>{const p=products.find(p=>p.category===c);return <button key={c} aria-pressed={cat===c&&!onlySaved} onClick={()=>{setCat(c);setOnlySaved(false);setLimit(48);}} className="flex w-[72px] shrink-0 snap-start flex-col items-center gap-1.5 rounded-xl py-1 text-center focus-visible:outline-2 focus-visible:outline-accent sm:w-[88px]">
              <span className={"flex size-[58px] items-center justify-center overflow-hidden rounded-[18px] border-2 sm:size-[70px] "+(cat===c&&!onlySaved?"border-accent ring-2 ring-accent/15":"border-line")+" bg-paper shadow-sm"}>
                {p? /* eslint-disable-next-line @next/next/no-img-element */ <img src={p.image} alt="" className="h-full w-full object-cover" loading="lazy"/>:<LayoutGrid size={23}/>}
              </span><span className={"text-[11px] font-medium leading-tight "+(cat===c&&!onlySaved?"text-accent":"text-ink")}>{labels[c]||c}</span>
            </button>;})}
          </div>
        </div>
        <div ref={gridRef} className="mt-5 scroll-mt-28 sm:mt-7">
          <div className="mb-3 flex items-end justify-between gap-2 sm:mb-4">
            <div><h2 className="text-[22px] font-bold tracking-[-.04em] sm:text-[28px]">{onlySaved?"Your wishlist":cat==="All"?"Discover products":labels[cat]||cat}</h2><p className="mt-1 text-xs text-muted">{list.length} products · USD</p></div>
            <button className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-line bg-paper-elevated px-3 text-xs font-semibold text-ink" onClick={()=>setPanel("filter")}><SlidersHorizontal size={14}/>{sort==="low"?"Price: low to high":sort==="high"?"Price: high to low":"Featured"}</button>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
            {list.slice(0,limit).map(p=><article key={p.id} id={p.id} className="group relative flex min-w-0 flex-col overflow-hidden rounded-[19px] border border-line bg-paper-elevated shadow-[0_2px_9px_rgba(30,20,20,.035)] transition-shadow hover:shadow-[0_8px_24px_rgba(30,20,20,.09)] sm:rounded-[22px]">
              <button onClick={()=>open(p)} className="block w-full flex-1 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent">
                <div className="relative overflow-hidden bg-canvas">{p.featured&&<span className="absolute bottom-2 left-2 z-10 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold text-[#262626] shadow-sm">Featured</span>}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.name} loading="lazy" decoding="async" className={imgClass+" aspect-[4/4.4] sm:aspect-[4/4.6]"}/>
                  {!!p.was&&p.was>p.price&&<span className="absolute left-2 top-2 rounded-md bg-[#d60000] px-1.5 py-1 text-[10px] font-bold text-white">-{Math.round((1-p.price/p.was)*100)}%</span>}
                </div>
                <div className="px-3 pb-2 pt-3 sm:px-3.5">
                  <p className="truncate text-[10px] font-medium text-muted sm:text-[11px]">{labels[p.category]||p.category}</p>
                  <h3 className="mt-1 min-h-[38px] line-clamp-2 text-[13px] font-semibold leading-[19px] sm:min-h-10 sm:text-sm sm:leading-5">{p.name}</h3>
                  <p className="mt-1 flex flex-wrap items-baseline gap-1.5"><strong className="text-[20px] font-bold tabular-nums tracking-tight text-accent sm:text-[22px]">{money(p.price)}</strong>{!!p.was&&p.was>p.price&&<span className="text-xs text-muted line-through">{money(p.was)}</span>}</p>
                  <p className="mt-1 flex items-center gap-1 text-[10px] leading-tight text-muted"><span className={"size-1.5 shrink-0 rounded-full "+(p.stock===0?"bg-neutral-400":p.stock===null?"bg-neutral-400":"bg-emerald-500")}/>{p.stock===0?"Out of stock":p.moq>1?"MOQ "+p.moq+" pcs":p.stock===null?"Confirm availability":"In stock"}</p>
                </div>
              </button>
              <button aria-label={favorites.includes(p.id)?"Remove "+p.name+" from wishlist":"Save "+p.name+" to wishlist"} aria-pressed={favorites.includes(p.id)} onClick={()=>toggleFavorite(p.id)} className="absolute right-2 top-2 flex size-10 items-center justify-center rounded-full border border-black/5 bg-white/95 text-[#1d1d1f] shadow-sm transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-accent"><Heart size={18} className={favorites.includes(p.id)?"text-[#d60000]":""} fill={favorites.includes(p.id)?"#d60000":"none"}/></button>
              <div className="space-y-2 px-3 pb-3 sm:px-3.5">
                <div className="flex items-center justify-between rounded-xl border border-line bg-canvas/50">
                  <button aria-label={"Decrease "+p.name+" quantity"} className="grid min-h-9 min-w-9 place-items-center rounded-lg hover:bg-paper" onClick={()=>setCardQty(prev=>({...prev,[p.id]:Math.max(p.moq,(prev[p.id]??p.moq)-1)}))}><Minus size={14}/></button>
                  <span className="text-xs font-bold">{cardQty[p.id]??p.moq}</span>
                  <button aria-label={"Increase "+p.name+" quantity"} className="grid min-h-9 min-w-9 place-items-center rounded-lg hover:bg-paper" onClick={()=>setCardQty(prev=>({...prev,[p.id]:Math.min(9999,(prev[p.id]??p.moq)+1)}))}><Plus size={14}/></button>
                </div>
                <div className="flex gap-1.5">
                  <button disabled={p.stock===0} onClick={()=>add(p,"","",cardQty[p.id]??p.moq)} aria-label={"Add "+p.name+" to cart"} className={secondary+" size-11 shrink-0 !px-0 disabled:opacity-50"}><ShoppingCart size={18}/></button>
                  {p.stock===0?<span className={primary+" min-w-0 flex-1 !min-h-11 !px-2 text-xs opacity-50"}>Sold out</span>:<a href={buyLink(p,"","",cardQty[p.id]??p.moq)} target="_blank" rel="noreferrer" className={primary+" min-w-0 flex-1 !min-h-11 !px-2 rounded-xl text-xs shadow-sm"}>Buy now</a>}
                </div>
                <button onClick={()=>open(p)} className="w-full rounded-lg py-1.5 text-center text-[11px] font-medium text-muted hover:bg-canvas hover:text-ink">View details</button>
              </div>
            </article>)}
          </div>
          {!list.length&&<div className="rounded-2xl border border-line bg-paper p-8 text-center text-sm text-muted">{onlySaved?"Tap a heart to save products here.":"No products match your search."}<button className="mt-3 block w-full font-semibold text-accent" onClick={()=>{setCat("All");setQ("");setOnlySaved(false);}}>Browse all products</button></div>}
          {list.length>limit&&<button onClick={()=>setLimit(v=>v+48)} className={secondary+" mx-auto mt-5 flex w-full max-w-xs"}>Load more ({list.length-limit} remaining)</button>}
          <div className="mt-5 rounded-2xl border border-line bg-paper p-4 text-sm"><h3 className="font-semibold">Looking for something else?</h3><p className="mt-1 text-xs text-muted">Search 1688 or submit your own marketplace product link.</p><button onClick={()=>{switchMode("source");window.scrollTo({top:0,behavior:"smooth"});}} className="mt-3 inline-flex items-center gap-2 font-semibold text-accent">Source from China <ArrowUpRight size={15}/></button></div>
        </div>
        {retail}
      </div>
      <div hidden={mode!=="source"}>{sourcing}</div>
      {status&&<button onClick={()=>setPanel("cart")} className="fixed bottom-24 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper shadow-xl md:bottom-8">{status} · View cart ({count})</button>}
      <a href={support} target="_blank" rel="noreferrer" className="fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-3 z-[42] flex size-11 items-center justify-center rounded-full bg-[#167c42] text-white shadow-lg md:bottom-6 md:size-auto md:gap-2 md:px-4 md:py-3" aria-label="Contact support on WhatsApp"><MessageCircle size={22}/><span className="hidden text-sm font-semibold md:inline">Contact support</span></a>
      <nav aria-label="Shop navigation" className="fixed inset-x-0 bottom-0 z-[45] border-t border-line bg-paper/95 px-2 pt-2 pb-[calc(.5rem+env(safe-area-inset-bottom))] shadow-[0_-6px_30px_rgba(0,0,0,.08)] backdrop-blur-xl md:hidden">
        <div className="mx-auto flex max-w-lg">
          <button className={navClass+(mode==="shop"&&!onlySaved?" text-accent":" text-muted")} onClick={()=>{switchMode("shop");setCat("All");setQ("");window.scrollTo({top:0,behavior:"smooth"});}}><House size={21}/>Shop</button>
          <button className={navClass+" text-muted"} onClick={()=>{setOnlySaved(false);scrollTo("categories");}}><LayoutGrid size={21}/>Categories</button>
          <button className={navClass+(onlySaved?" text-accent":" text-muted")} onClick={()=>{setMode("shop");setOnlySaved(true);setQ("");setCat("All");setLimit(48);scrollTo("grid");}}><Heart size={21}/>Wishlist</button>
          <button className={navClass+" text-muted"} onClick={()=>setPanel("cart")}><ShoppingBag size={21}/>{count>0&&<span className="absolute right-[18%] top-0 rounded-full bg-[#d60000] px-1.5 py-0.5 text-[9px] font-bold text-white">{count}</span>}Cart</button>
          <Link href="/shop/account" className={navClass+" text-muted"}><UserRound size={21}/>Account</Link>
        </div>
      </nav>
      <dialog ref={dialogRef} onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===e.currentTarget)close();}} className={"fixed inset-x-0 bottom-0 top-auto m-0 max-h-[94dvh] w-full max-w-none overflow-y-auto rounded-t-3xl border border-line bg-paper text-ink shadow-2xl backdrop:bg-black/55 md:inset-0 md:m-auto md:w-[min(92vw,720px)] md:rounded-3xl "+(sel?"max-h-[100dvh] h-[100dvh] rounded-none md:h-auto md:max-h-[92dvh]":"")} aria-label={sel?.name||(panel==="cart"?"Cart":"Filters and sorting")}>
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-paper/95 px-4 py-3 backdrop-blur-lg sm:px-5">
          <h2 className="text-base font-semibold">{sel?"Product details":panel==="cart"?"Cart":"Filters and sorting"}</h2><button onClick={close} aria-label="Close" className="flex size-10 items-center justify-center rounded-full border border-line"><X size={21}/></button>
        </div>
        {sel&&<>
          <div className="grid gap-5 p-4 md:grid-cols-2 md:p-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className="space-y-2"><img src={sel.image} alt={sel.name} className="aspect-square w-full rounded-[22px] border border-line bg-canvas object-contain"/>{sel.media.length>1&&<div className="flex gap-2 overflow-x-auto">{sel.media.slice(1).map((m,i)=>m.kind==="image"?<a key={i} href={m.url} target="_blank" rel="noreferrer"><img src={m.url} alt={sel.name+" gallery "+(i+2)} className="size-20 rounded-lg object-cover"/></a>:<video key={i} src={m.url} controls preload="none" className="h-24 w-36 shrink-0 rounded-lg bg-black"/>)}</div>}</div>
            <div>
              <p className="text-xs text-muted">{labels[sel.category]||sel.category}</p><h3 className="mt-1 text-2xl font-bold leading-tight">{sel.name}</h3>
              <p className="mt-3 text-[34px] font-bold tabular-nums tracking-tight text-accent">{money(quoteUnit(sel,size,color,qty))} <span className="text-xs font-normal text-muted">USD / shown unit</span></p>{sel.brand&&<p className="mt-2 text-sm text-muted">{sel.brand}</p>}{sel.description&&<p className="mt-2 whitespace-pre-wrap text-sm">{sel.description}</p>}{sel.tiers.length>0&&<div className="mt-3 space-y-1 rounded-xl border border-line p-3 text-xs"><strong>Wholesale pricing</strong>{sel.tiers.map(t=><p key={t.quantity}>{t.quantity}+ pcs · {money(t.price)} each</p>)}</div>}
              <div className="mt-3 flex gap-2"><button className={secondary+" gap-2"} onClick={()=>toggleFavorite(sel.id)}><Heart size={17} fill={favorites.includes(sel.id)?"currentColor":"none"}/> {favorites.includes(sel.id)?"Saved":"Save"}</button><button className={secondary+" gap-2"} onClick={()=>share(sel)}><Share2 size={17}/> Share</button></div>
              {sel.sizes.length>0&&<fieldset className="mt-5"><legend className="mb-2 text-sm font-semibold">Size preference</legend><div className="flex flex-wrap gap-2">{sel.sizes.map(s=><button key={s} aria-pressed={size===s} onClick={()=>setSize(size===s?"":s)} className={secondary+" "+(size===s?"!border-accent text-accent":"")}>{s}</button>)}</div></fieldset>}
              {sel.colors.length>0&&<fieldset className="mt-4"><legend className="mb-2 text-sm font-semibold">Colour preference</legend><div className="flex flex-wrap gap-2">{sel.colors.map(c=><button key={c} aria-pressed={color===c} onClick={()=>setColor(color===c?"":c)} className={secondary+" "+(color===c?"!border-accent text-accent":"")}>{c}</button>)}</div></fieldset>}
              <div className="mt-5 flex items-center justify-between"><span className="text-sm font-semibold">Quantity</span><div className="flex items-center rounded-xl border border-line"><button aria-label="Decrease quantity" disabled={qty<=sel.moq} onClick={()=>setQty(n=>Math.max(sel.moq,n-1))} className="p-3 disabled:opacity-30"><Minus size={18}/></button><input aria-label="Quantity" type="number" min={sel.moq} max={9999} value={qty} onChange={e=>setQty(Math.max(sel.moq,Math.min(9999,Math.floor(Number(e.target.value)||sel.moq))))} className="w-16 bg-transparent text-center text-base"/><button aria-label="Increase quantity" onClick={()=>setQty(n=>Math.min(9999,n+1))} className="p-3"><Plus size={18}/></button></div></div>
              <div className="mt-4 rounded-xl border border-line bg-canvas p-3"><div className="flex items-center gap-2 text-sm font-semibold"><Globe size={17} className="text-accent"/> {sel.freeShipping?"Free shipping":"Flat $9.99 shipping worldwide"} · Estimated delivery: {sel.delivery||"7-15 days"}</div><p className="mt-1 text-xs text-muted">Defective or damaged items are replaced or refunded. Destination and customs may affect delivery.</p></div>
              <p className="mt-4 text-xs leading-relaxed text-muted">Stock and variants are confirmed by our team before payment. Payment by Wise or Kem USDT. QC photos and videos provided before shipping.</p><Link href="/shop/shipping-calculator" className="mt-3 inline-block text-sm font-semibold text-accent">Estimate shipping ↗</Link>
            </div>
          </div>
          <div className="sticky bottom-0 border-t border-line bg-paper/95 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(0,0,0,.06)] backdrop-blur-xl">
            {status&&<p className="mb-2 break-all text-xs font-medium text-accent" role="status">{status}</p>}
            <div className="grid grid-cols-2 gap-2"><button className={secondary+" disabled:opacity-50"} disabled={available(sel,size,color)===0} onClick={()=>add(sel,size,color,qty)}>Add to cart</button>{available(sel,size,color)===0?<span className={secondary}>Out of stock</span>:<a className={primary} href={buyLink(sel,size,color,qty)} target="_blank" rel="noreferrer">Buy on WhatsApp</a>}</div>
            <button className={secondary+" mt-2 w-full disabled:opacity-50"} disabled={shopifyBusy||available(sel,size,color)===0} onClick={()=>void shopifyCheckout([{id:sel.id,size,color,qty}])}>{shopifyBusy?"Checking Shopify…":"Checkout with Shopify"}</button><p className="mt-1 text-xs text-muted">Final price, checkout currency and shipping are shown by Shopify. Supplier availability may need confirmation.</p>
            <button onClick={()=>{setSel(null);setPanel("cart");setStatus("");}} className="mt-2 w-full py-2 text-center text-xs font-semibold text-muted">View cart ({count})</button>
          </div>
        </>}
        {panel==="filter"&&<div className="space-y-5 p-5 pb-8"><label className="block text-sm font-semibold">Category<select value={cat} onChange={e=>{setCat(e.target.value);setLimit(48);}} className="mt-2 block w-full rounded-xl border border-line bg-paper p-3">{groups.map(c=><option key={c} value={c}>{labels[c]||c}</option>)}</select></label><label className="block text-sm font-semibold">Sort by<select value={sort} onChange={e=>{setSort(e.target.value);setLimit(48);}} className="mt-2 block w-full rounded-xl border border-line bg-paper p-3"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label><button className={primary+" w-full"} onClick={close}>Show {list.length} products</button></div>}
        {panel==="cart"&&<div className="p-5">
          <div className="mb-3 rounded-xl border border-line bg-canvas p-3"><div className="flex items-center gap-2 text-sm font-semibold"><Globe size={17} className="text-accent"/> {allFree?"Free shipping":"Flat $9.99 shipping worldwide"} · Estimated delivery: 7-15 days</div><p className="mt-1 text-xs text-muted">Defective or damaged items are replaced or refunded. Destination and customs may affect delivery.</p></div>
          {!cart.length?<p className="py-8 text-center text-muted">Your cart is empty. Add a product to start shopping.</p>:<>
            <div className="divide-y divide-line">{cart.map(l=>{const p=productById(l.id)!;return <div key={keyOf(l)} className="flex gap-3 py-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.name} className="size-20 shrink-0 rounded-xl object-cover"/>
              <div className="min-w-0 flex-1"><h3 className="text-sm font-semibold">{p.name}</h3><p className="text-xs text-muted">{[l.size,l.color].filter(Boolean).join(" · ")||"Variants to confirm"}</p><p className="mt-1 font-semibold text-accent">{money(quoteUnit(p,l.size,l.color,l.qty)*l.qty)}</p><div className="mt-2 flex items-center gap-2"><button aria-label={"Decrease "+p.name+" quantity"} className={secondary+" !min-h-9"} onClick={()=>changeQty(l,-1)}><Minus size={14}/></button><span className="text-sm">{l.qty}</span><button aria-label={"Increase "+p.name+" quantity"} className={secondary+" !min-h-9"} onClick={()=>changeQty(l,1)}><Plus size={14}/></button><button className="ml-auto text-xs text-muted underline" onClick={()=>setCart(prev=>prev.filter(x=>keyOf(x)!==keyOf(l)))}>Remove</button></div></div>
            </div>;})}</div>
            <div className="mt-4 space-y-1 border-t border-line pt-4 text-sm"><div className="flex justify-between"><span>Quote subtotal</span><span>{money(total)} USD</span></div><div className="flex justify-between"><span>Shipping</span><span>{allFree?"Free":"$9.99"}</span></div><div className="flex justify-between text-base font-bold"><span>Estimated quote total</span><span>{money(total+(allFree?0:9.99))} USD</span></div></div><p className="my-3 text-xs text-muted">{allFree?"Free shipping listed.":"Shipping: flat $9.99 worldwide."} Delivery and availability confirmed by our team. Payment by Wise or Kem USDT after confirmation.</p>{unavailableCart?<p className="text-sm text-accent">Remove unavailable items before checkout.</p>:<a className={primary+" w-full"} href={quoteLink} target="_blank" rel="noreferrer">Checkout on WhatsApp</a>}
            {status&&<p className="my-2 text-sm text-accent" role="status">{status}</p>}{!unavailableCart&&<><button className={secondary+" mt-2 w-full disabled:opacity-50"} disabled={shopifyBusy} onClick={()=>void shopifyCheckout(cart)}>{shopifyBusy?"Checking Shopify…":"Checkout with Shopify"}</button><p className="mt-1 text-xs text-muted">Shopify shows its own final price, currency and shipping. All selected variants must match.</p></>}
          </>}
          <button onClick={close} className={secondary+" mt-3 w-full"}>Continue shopping</button>
        </div>}
      </dialog>
    </section>
  );
}
