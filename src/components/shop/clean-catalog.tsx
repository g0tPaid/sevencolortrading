"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Search, Heart, ShoppingBag, LayoutGrid, UserRound, House, X, Plus, Minus, SlidersHorizontal, ShieldCheck, Globe, PackageCheck, MessageCircle, ArrowUpRight, Share2 } from "lucide-react";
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
const navClass = "relative flex min-h-12 flex-1 flex-col items-center justify-center gap-1 text-[10px] font-medium leading-none";
const imgClass = "w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.025]";

export function CleanCatalog({ sourcing, retail, products }: { sourcing?: ReactNode; retail?: ReactNode; products: P[] }) {
  const groups = ["All", ...Array.from(new Set(products.map(p=>p.category)))];
  const productById = (id:string) => products.find(p=>p.id===id);
  const [mode,setMode] = useState<"shop"|"source">("shop");
  const [q,setQ] = useState("");
  const [cat,setCat] = useState("All");
  const [sort,setSort] = useState("featured");
  const [limit,setLimit] = useState(20);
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
  const searchRef = useRef<HTMLInputElement>(null);
  const categoryRef = useRef<HTMLDivElement>(null);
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
    setStatus("Added to quote cart");
  };
  const changeQty = (line:Line,delta:number)=>setCart(prev=>prev.map(x=>keyOf(x)===keyOf(line)?{...x,qty:Math.max(productById(x.id)?.moq??1,Math.min(9999,x.qty+delta))}:x));
  const list = products.filter(p=>(cat==="All"||p.category===cat)&&(!onlySaved||favorites.includes(p.id))&&[p.name,p.category,p.brand,...p.tags,labels[p.category]||""].join(" ").toLowerCase().includes(q.trim().toLowerCase())).sort((a,b)=>sort==="low"?a.price-b.price:sort==="high"?b.price-a.price:0);
  const total = cart.reduce((s,l)=>{const p=productById(l.id);return s+(p?quoteUnit(p,l.size,l.color,l.qty):0)*l.qty;},0);
  const allFree=cart.length>0&&cart.every(l=>productById(l.id)?.freeShipping===true);
  const unavailableCart=cart.some(l=>{const p=productById(l.id);return !p||available(p,l.size,l.color)===0;});
  const count=cart.reduce((s,l)=>s+l.qty,0);
  const detail=(l:Line)=>[l.size&&"Size: "+l.size,l.color&&"Color: "+l.color,"Qty: "+l.qty].filter(Boolean).join(", ");
  const quoteLink = wa("Hi Sourcing Center, please quote these shop products:\n"+cart.map(l=>{const p=productById(l.id)!;return "- "+p.name+" ("+money(quoteUnit(p,l.size,l.color,l.qty))+" each), "+detail(l)+" "+url(p);}).join("\n")+"\nProduct estimate: "+money(total)+" USD. "+(allFree?"Free shipping listed for all items.":"Shipping is flat $9.99 worldwide.")+" Please confirm availability and delivery timing.");
  const buyLink = (p:P,s="",c="",n=1)=>wa("Hi Sourcing Center, I want to buy "+p.name+" ("+money(quoteUnit(p,s,c,n))+" each). "+detail({id:p.id,size:s,color:c,qty:n})+". "+url(p)+" "+(p.freeShipping?"Free shipping listed.":"Shipping is flat $9.99 worldwide.")+" "+(p.delivery?"Delivery estimate: "+p.delivery+".":"")+" Please confirm stock and size/color.");
  const share = async(p:P)=>{try{if(navigator.share)await navigator.share({title:p.name,url:url(p)});else{await navigator.clipboard.writeText(url(p));setStatus("Product link copied");}}catch{setStatus("Share this link: "+url(p));}};
  return (
    <section className="mb-8 min-w-0 pb-20 md:pb-0">
      <div className="mb-3 flex items-center gap-2 rounded-2xl border border-line bg-paper-elevated p-1.5 shadow-sm">
        <button onClick={()=>switchMode("shop")} aria-pressed={mode==="shop"} className={"flex-1 rounded-xl px-2 py-3 text-sm font-semibold "+(mode==="shop"?"bg-ink text-paper":"text-muted")}>Shop products</button>
        <button onClick={()=>switchMode("source")} aria-pressed={mode==="source"} className={"flex-1 rounded-xl px-2 py-3 text-sm font-semibold "+(mode==="source"?"bg-ink text-paper":"text-muted")}>Source from China</button>
      </div>
      <div hidden={mode!=="shop"}>
        <div className="relative isolate overflow-hidden rounded-3xl bg-[#1d1d1f] px-5 py-6 text-white sm:px-8 sm:py-9">
          <div aria-hidden className="absolute inset-y-0 right-0 -z-10 w-[42%] overflow-hidden opacity-60 [mask-image:linear-gradient(to_right,transparent,black_45%)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {products.length>0&&<img src={(products[2]??products[0]).image} alt="" className="h-full w-full object-cover" />}
          </div>
          <div className="relative max-w-[75%] sm:max-w-xl">
            <p className="mb-2 text-xs font-semibold text-white/80">Sourcing Center Shop</p>
            <h1 className="text-[1.65rem] font-bold leading-[1.08] tracking-tight sm:text-4xl">Discover products<br/>from China.</h1>
            <p className="mt-3 text-xs leading-relaxed text-white/85 sm:text-sm">Order from 1 piece. We inspect, consolidate and ship worldwide.</p>
            <button className="mt-4 rounded-xl bg-[#d60000] px-4 py-2.5 text-sm font-semibold" onClick={()=>scrollTo("grid")}>Explore products <span aria-hidden>↗</span></button>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1 rounded-2xl border border-line bg-paper-elevated p-3 text-center text-[10px] font-medium sm:text-xs">
          <span className="flex flex-col items-center gap-1 sm:flex-row sm:justify-center"><ShieldCheck size={16} className="text-accent"/> QC photo & video</span>
          <span className="flex flex-col items-center gap-1 sm:flex-row sm:justify-center"><PackageCheck size={16} className="text-accent"/> Sample orders</span>
          <span className="flex flex-col items-center gap-1 sm:flex-row sm:justify-center"><Globe size={16} className="text-accent"/> Worldwide delivery</span>
        </div>
        <div ref={categoryRef} className="mt-5 scroll-mt-28">
          <div className="flex gap-2">
            <div className="flex min-w-0 flex-1 items-center gap-2 rounded-2xl border border-line bg-paper-elevated px-3 shadow-sm focus-within:ring-2 focus-within:ring-accent/30">
              <Search size={19} className="shrink-0 text-muted"/>
              <input ref={searchRef} value={q} onChange={e=>{setQ(e.target.value);setLimit(20);}} placeholder="Search products" aria-label="Search shop products" className="min-h-12 min-w-0 flex-1 bg-transparent text-base outline-none"/>
              {q&&<button aria-label="Clear search" onClick={()=>setQ("")}><X size={18}/></button>}
            </div>
            <button aria-label="Filters and sorting" onClick={()=>setPanel("filter")} className={secondary+" aspect-square px-3"}><SlidersHorizontal size={20}/></button>
            <button aria-label={"Quote cart ("+count+")"} onClick={()=>setPanel("cart")} className={secondary+" hidden gap-2 md:inline-flex"}><ShoppingBag size={18}/> Quote cart ({count})</button>
            <button aria-label="Wishlist" aria-pressed={onlySaved} onClick={()=>{setOnlySaved(v=>!v);setCat("All");setLimit(20);}} className={secondary+" hidden md:inline-flex"}><Heart size={18} fill={onlySaved?"currentColor":"none"}/></button>
          </div>
          <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
            {groups.map(c=>{const p=products.find(p=>p.category===c);return <button key={c} aria-pressed={cat===c&&!onlySaved} onClick={()=>{setCat(c);setOnlySaved(false);setLimit(20);}} className="flex w-[72px] shrink-0 flex-col items-center gap-1.5 text-center sm:w-24">
              <span className={"flex size-14 items-center justify-center overflow-hidden rounded-2xl border-2 sm:size-[68px] "+(cat===c&&!onlySaved?"border-accent":"border-transparent")+" bg-paper"}>
                {p? /* eslint-disable-next-line @next/next/no-img-element */ <img src={p.image} alt="" className="h-full w-full object-cover" loading="lazy"/>:<LayoutGrid size={23}/>}
              </span><span className={"text-[11px] font-medium leading-tight "+(cat===c&&!onlySaved?"text-accent":"text-ink")}>{labels[c]||c}</span>
            </button>;})}
          </div>
        </div>
        <div ref={gridRef} className="mt-4 scroll-mt-28">
          <div className="mb-3 flex items-end justify-between gap-2">
            <div><h2 className="text-xl font-semibold tracking-tight sm:text-2xl">{onlySaved?"Your wishlist":cat==="All"?"Discover products":labels[cat]||cat}</h2><p className="mt-1 text-xs text-muted">{list.length} products · USD</p></div>
            <button className="text-xs font-semibold text-muted underline underline-offset-4" onClick={()=>setPanel("filter")}>{sort==="low"?"Price: low to high":sort==="high"?"Price: high to low":"Featured"}</button>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
            {list.slice(0,limit).map(p=><article key={p.id} id={p.id} className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-paper-elevated shadow-sm transition-shadow hover:shadow-md">
              <button onClick={()=>open(p)} className="block w-full flex-1 text-left">
                <div className="relative overflow-hidden bg-canvas">{p.featured&&<span className="absolute bottom-2 left-2 z-10 rounded-md bg-black/75 px-2 py-1 text-[10px] text-white">Featured</span>}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.name} loading="lazy" decoding="async" className={imgClass+" aspect-[4/5]"}/>
                  {!!p.was&&p.was>p.price&&<span className="absolute left-2 top-2 rounded-md bg-[#d60000] px-1.5 py-1 text-[10px] font-bold text-white">-{Math.round((1-p.price/p.was)*100)}%</span>}
                </div>
                <div className="px-2.5 pb-2 pt-3 sm:px-3">
                  <p className="truncate text-[10px] font-medium text-muted">{labels[p.category]||p.category}</p>
                  <h3 className="mt-1 min-h-10 line-clamp-2 text-[13px] font-semibold leading-5 sm:text-sm">{p.name}</h3>
                  <p className="mt-1 flex flex-wrap items-baseline gap-1.5"><strong className="text-lg font-bold text-accent">{money(p.price)}</strong>{!!p.was&&p.was>p.price&&<span className="text-xs text-muted line-through">{money(p.was)}</span>}</p>
                  <p className="mt-1 text-[10px] leading-tight text-muted">{p.stock===0?"Out of stock":p.moq===1?"Sample 1 pc · QC before ship":"MOQ "+p.moq+" pcs · QC before ship"}</p>
                </div>
              </button>
              <button aria-label={favorites.includes(p.id)?"Remove "+p.name+" from wishlist":"Save "+p.name+" to wishlist"} aria-pressed={favorites.includes(p.id)} onClick={()=>toggleFavorite(p.id)} className="absolute right-2 top-2 flex size-9 items-center justify-center rounded-full bg-white/95 text-[#1d1d1f] shadow"><Heart size={18} className={favorites.includes(p.id)?"text-[#d60000]":""} fill={favorites.includes(p.id)?"#d60000":"none"}/></button>
              <div className="flex items-center gap-1.5 px-2.5 pb-2.5 sm:px-3">
                <button onClick={()=>open(p)} className={primary+" min-w-0 flex-1 text-xs"}>Buy now</button>
                <button aria-label={"Add "+p.name+" to quote"} onClick={()=>{open(p);}} className={secondary+" !px-2.5"}><ShoppingBag size={17}/><Plus size={11}/></button>
              </div>
            </article>)}
          </div>
          {!list.length&&<div className="rounded-2xl border border-line bg-paper p-8 text-center text-sm text-muted">{onlySaved?"Tap a heart to save products here.":"No products match your search."}<button className="mt-3 block w-full font-semibold text-accent" onClick={()=>{setCat("All");setQ("");setOnlySaved(false);}}>Browse all products</button></div>}
          {list.length>limit&&<button onClick={()=>setLimit(v=>v+20)} className={secondary+" mx-auto mt-5 flex w-full max-w-xs"}>Load more ({list.length-limit} remaining)</button>}
          <div className="mt-5 rounded-2xl border border-line bg-paper p-4 text-sm"><h3 className="font-semibold">Looking for something else?</h3><p className="mt-1 text-xs text-muted">Search 1688 or submit your own marketplace product link.</p><button onClick={()=>{switchMode("source");window.scrollTo({top:0,behavior:"smooth"});}} className="mt-3 inline-flex items-center gap-2 font-semibold text-accent">Source from China <ArrowUpRight size={15}/></button></div>
        </div>
        {retail}
      </div>
      <div hidden={mode!=="source"}>{sourcing}</div>
      <p role="status" aria-live="polite" className="sr-only">{status}</p>
      <a href={support} target="_blank" rel="noreferrer" className="fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-4 z-[42] flex size-12 items-center justify-center rounded-full bg-[#167c42] text-white shadow-lg md:bottom-6 md:size-auto md:gap-2 md:px-4 md:py-3" aria-label="Contact support on WhatsApp"><MessageCircle size={22}/><span className="hidden text-sm font-semibold md:inline">Support</span></a>
      <nav aria-label="Shop navigation" className="fixed inset-x-0 bottom-0 z-[45] border-t border-line bg-paper/95 px-2 pt-1.5 pb-[calc(.5rem+env(safe-area-inset-bottom))] shadow-[0_-5px_24px_rgba(0,0,0,.07)] backdrop-blur-xl md:hidden">
        <div className="mx-auto flex max-w-lg">
          <button className={navClass+(mode==="shop"&&!onlySaved?" text-accent":" text-muted")} onClick={()=>{switchMode("shop");setCat("All");setQ("");window.scrollTo({top:0,behavior:"smooth"});}}><House size={21}/>Shop</button>
          <button className={navClass+" text-muted"} onClick={()=>{setOnlySaved(false);scrollTo("categories");}}><LayoutGrid size={21}/>Categories</button>
          <button className={navClass+(onlySaved?" text-accent":" text-muted")} onClick={()=>{setMode("shop");setOnlySaved(true);setQ("");setCat("All");setLimit(20);scrollTo("grid");}}><Heart size={21}/>Wishlist</button>
          <button className={navClass+" text-muted"} onClick={()=>setPanel("cart")}><ShoppingBag size={21}/>{count>0&&<span className="absolute right-[18%] top-0 rounded-full bg-[#d60000] px-1.5 py-0.5 text-[9px] font-bold text-white">{count}</span>}Quote cart</button>
          <Link href="/shop/account" className={navClass+" text-muted"}><UserRound size={21}/>Account</Link>
        </div>
      </nav>
      <dialog ref={dialogRef} onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===e.currentTarget)close();}} className={"fixed inset-x-0 bottom-0 top-auto m-0 max-h-[94dvh] w-full max-w-none overflow-y-auto rounded-t-3xl border border-line bg-paper text-ink shadow-2xl backdrop:bg-black/55 md:inset-0 md:m-auto md:w-[min(92vw,720px)] md:rounded-3xl "+(sel?"max-h-[100dvh] h-[100dvh] rounded-none md:h-auto md:max-h-[92dvh]":"")} aria-label={sel?.name||(panel==="cart"?"Quote cart":"Filters and sorting")}>
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-paper/95 px-5 py-3 backdrop-blur-lg">
          <h2 className="text-base font-semibold">{sel?"Product details":panel==="cart"?"Quote cart":"Filters and sorting"}</h2><button onClick={close} aria-label="Close" className="flex size-10 items-center justify-center rounded-full border border-line"><X size={21}/></button>
        </div>
        {sel&&<>
          <div className="grid gap-5 p-4 md:grid-cols-2 md:p-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className="space-y-2"><img src={sel.image} alt={sel.name} className="aspect-square w-full rounded-2xl bg-canvas object-contain"/>{sel.media.length>1&&<div className="flex gap-2 overflow-x-auto">{sel.media.slice(1).map((m,i)=>m.kind==="image"?<a key={i} href={m.url} target="_blank" rel="noreferrer"><img src={m.url} alt={sel.name+" gallery "+(i+2)} className="size-20 rounded-lg object-cover"/></a>:<video key={i} src={m.url} controls preload="none" className="h-24 w-36 shrink-0 rounded-lg bg-black"/>)}</div>}</div>
            <div>
              <p className="text-xs text-muted">{labels[sel.category]||sel.category}</p><h3 className="mt-1 text-2xl font-bold leading-tight">{sel.name}</h3>
              <p className="mt-3 text-3xl font-bold text-accent">{money(quoteUnit(sel,size,color,qty))} <span className="text-xs font-normal text-muted">USD / shown unit</span></p>{sel.brand&&<p className="mt-2 text-sm text-muted">{sel.brand}</p>}{sel.description&&<p className="mt-2 whitespace-pre-wrap text-sm">{sel.description}</p>}{sel.tiers.length>0&&<div className="mt-3 space-y-1 rounded-xl border border-line p-3 text-xs"><strong>Wholesale pricing</strong>{sel.tiers.map(t=><p key={t.quantity}>{t.quantity}+ pcs · {money(t.price)} each</p>)}</div>}
              <div className="mt-3 flex gap-2"><button className={secondary+" gap-2"} onClick={()=>toggleFavorite(sel.id)}><Heart size={17} fill={favorites.includes(sel.id)?"currentColor":"none"}/> {favorites.includes(sel.id)?"Saved":"Save"}</button><button className={secondary+" gap-2"} onClick={()=>share(sel)}><Share2 size={17}/> Share</button></div>
              {sel.sizes.length>0&&<fieldset className="mt-5"><legend className="mb-2 text-sm font-semibold">Size preference</legend><div className="flex flex-wrap gap-2">{sel.sizes.map(s=><button key={s} aria-pressed={size===s} onClick={()=>setSize(size===s?"":s)} className={secondary+" "+(size===s?"!border-accent text-accent":"")}>{s}</button>)}</div></fieldset>}
              {sel.colors.length>0&&<fieldset className="mt-4"><legend className="mb-2 text-sm font-semibold">Colour preference</legend><div className="flex flex-wrap gap-2">{sel.colors.map(c=><button key={c} aria-pressed={color===c} onClick={()=>setColor(color===c?"":c)} className={secondary+" "+(color===c?"!border-accent text-accent":"")}>{c}</button>)}</div></fieldset>}
              <div className="mt-5 flex items-center justify-between"><span className="text-sm font-semibold">Quantity</span><div className="flex items-center rounded-xl border border-line"><button aria-label="Decrease quantity" disabled={qty<=sel.moq} onClick={()=>setQty(n=>Math.max(sel.moq,n-1))} className="p-3 disabled:opacity-30"><Minus size={18}/></button><input aria-label="Quantity" type="number" min={sel.moq} max={9999} value={qty} onChange={e=>setQty(Math.max(sel.moq,Math.min(9999,Math.floor(Number(e.target.value)||sel.moq))))} className="w-16 bg-transparent text-center text-base"/><button aria-label="Increase quantity" onClick={()=>setQty(n=>Math.min(9999,n+1))} className="p-3"><Plus size={18}/></button></div></div>
              <div className="mt-4 rounded-xl border border-line bg-canvas p-3"><div className="flex items-center gap-2 text-sm font-semibold"><Globe size={17} className="text-accent"/> {sel.freeShipping?"Free shipping":"Flat $9.99 shipping worldwide"} · Estimated delivery: {sel.delivery||"7-15 days"}</div><p className="mt-1 text-xs text-muted">Defective or damaged items are replaced or refunded. Destination and customs may affect delivery.</p></div>
              <p className="mt-4 text-xs leading-relaxed text-muted">Stock and variants are confirmed by our team before payment. Payment by Wise or Kem USDT. QC photos and videos provided before shipping.</p><Link href="/shop/shipping-calculator" className="mt-3 inline-block text-sm font-semibold text-accent">Estimate shipping ↗</Link>
            </div>
          </div>
          <div className="sticky bottom-0 border-t border-line bg-paper/95 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] backdrop-blur-xl">
            {status&&<p className="mb-2 break-all text-xs font-medium text-accent" role="status">{status}</p>}
            <div className="grid grid-cols-2 gap-2"><button className={secondary+" disabled:opacity-50"} disabled={available(sel,size,color)===0} onClick={()=>add(sel,size,color,qty)}>Add to quote</button>{available(sel,size,color)===0?<span className={secondary}>Out of stock</span>:<a className={primary} href={buyLink(sel,size,color,qty)} target="_blank" rel="noreferrer">Buy on WhatsApp</a>}</div>
            <button onClick={()=>{setSel(null);setPanel("cart");setStatus("");}} className="mt-2 w-full py-2 text-center text-xs font-semibold text-muted">View quote cart ({count})</button>
          </div>
        </>}
        {panel==="filter"&&<div className="space-y-5 p-5 pb-8"><label className="block text-sm font-semibold">Category<select value={cat} onChange={e=>{setCat(e.target.value);setLimit(20);}} className="mt-2 block w-full rounded-xl border border-line bg-paper p-3">{groups.map(c=><option key={c} value={c}>{labels[c]||c}</option>)}</select></label><label className="block text-sm font-semibold">Sort by<select value={sort} onChange={e=>{setSort(e.target.value);setLimit(20);}} className="mt-2 block w-full rounded-xl border border-line bg-paper p-3"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label><button className={primary+" w-full"} onClick={close}>Show {list.length} products</button></div>}
        {panel==="cart"&&<div className="p-5">
          <div className="mb-3 rounded-xl border border-line bg-canvas p-3"><div className="flex items-center gap-2 text-sm font-semibold"><Globe size={17} className="text-accent"/> {allFree?"Free shipping":"Flat $9.99 shipping worldwide"} · Estimated delivery: 7-15 days</div><p className="mt-1 text-xs text-muted">Defective or damaged items are replaced or refunded. Destination and customs may affect delivery.</p></div>
          {!cart.length?<p className="py-8 text-center text-muted">Your quote cart is empty. Add a product to request a quote.</p>:<>
            <div className="divide-y divide-line">{cart.map(l=>{const p=productById(l.id)!;return <div key={keyOf(l)} className="flex gap-3 py-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.name} className="size-20 shrink-0 rounded-xl object-cover"/>
              <div className="min-w-0 flex-1"><h3 className="text-sm font-semibold">{p.name}</h3><p className="text-xs text-muted">{[l.size,l.color].filter(Boolean).join(" · ")||"Variants to confirm"}</p><p className="mt-1 font-semibold text-accent">{money(quoteUnit(p,l.size,l.color,l.qty)*l.qty)}</p><div className="mt-2 flex items-center gap-2"><button aria-label={"Decrease "+p.name+" quantity"} className={secondary+" !min-h-9"} onClick={()=>changeQty(l,-1)}><Minus size={14}/></button><span className="text-sm">{l.qty}</span><button aria-label={"Increase "+p.name+" quantity"} className={secondary+" !min-h-9"} onClick={()=>changeQty(l,1)}><Plus size={14}/></button><button className="ml-auto text-xs text-muted underline" onClick={()=>setCart(prev=>prev.filter(x=>keyOf(x)!==keyOf(l)))}>Remove</button></div></div>
            </div>;})}</div>
            <div className="mt-4 flex justify-between border-t border-line pt-4 font-semibold"><span>Product estimate</span><span>{money(total)} USD</span></div><p className="my-3 text-xs text-muted">{allFree?"Free shipping listed.":"Shipping: flat $9.99 worldwide."} Delivery and availability confirmed by our team. Payment by Wise or Kem USDT after confirmation.</p>{unavailableCart?<p className="text-sm text-accent">Remove unavailable items before requesting a quote.</p>:<a className={primary+" w-full"} href={quoteLink} target="_blank" rel="noreferrer">Request quote on WhatsApp</a>}
          </>}
          <button onClick={close} className={secondary+" mt-3 w-full"}>Continue shopping</button>
        </div>}
      </dialog>
    </section>
  );
}
