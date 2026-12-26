"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {useRouter} from "next/navigation";
import { ArrowUpRight, Camera, ChevronLeft, ChevronRight, ImageIcon, Link2, Package, Search, ShoppingCart, ShieldCheck, Truck, X } from "lucide-react";
import { Container } from "@/components/ui/primitives";
import { RfqForm } from "@/components/home/rfq-form";
import { formatOfferPrice, parseOfferId, type CatalogOffer, type CatalogResult } from "@/lib/catalog1688/model";
import { whatsappHref } from "@/lib/whatsapp";


type Mode = "keyword" | "offer" | "image";
type Currency = "CNY" | "USD" | "AED";
type CartItem = { offer: CatalogOffer; quantity: number; variant?: string };
type LinkItem = { url: string; platform: string; quantity: number; variant: string };

function marketplaceLink(value: string): { url: string; platform: string } | null {
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.username || url.password || url.port || url.href.length > 300) return null;
    const allowed = [
      { name: "1688", hosts: ["detail.1688.com", "m.1688.com", "qr.1688.com", "www.1688.com"] },
      { name: "Taobao", hosts: ["item.taobao.com", "m.taobao.com", "h5.m.taobao.com", "m.tb.cn", "detail.tmall.com"] },
      { name: "Weidian", hosts: ["weidian.com", "www.weidian.com", "k.youshop10.com"] },
    ];
    const platform = allowed.find(p => p.hosts.includes(url.hostname));
    if (!platform || url.pathname === "/") return null;
    url.hash = "";
    return { url: url.href, platform: platform.name };
  } catch { return null; }
}
type Sort = "" | "price-asc" | "price-desc" | "sales-desc";

const categories = [
  { label: "Sneakers", term: "运动鞋" }, { label: "Apparel", term: "服装" }, { label: "Bags", term: "包包" }, { label: "Headphones", term: "耳机" }, { label: "Accessories", term: "配饰" },
  { label: "Furniture", term: "furniture" }, { label: "Home & kitchen", term: "home kitchen accessories" },
  { label: "Electronics", term: "consumer electronics" }, { label: "Fashion", term: "clothing" },
  { label: "Packaging", term: "custom packaging" }, { label: "Industrial", term: "industrial tools" },
  { label: "Beauty", term: "beauty accessories" }, { label: "Office supplies", term: "office supplies" },
];

const modes = [{ value: "keyword", label: "Keyword", icon: Search }, { value: "offer", label: "1688 link", icon: Link2 }, { value: "image", label: "Search by image", icon: Camera }] as const;

async function compressPhoto(file: File) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size > 10_000_000) throw new Error("Choose a JPEG, PNG or WebP image under 10 MB.");
  const bitmap = await createImageBitmap(file);
  try {
    for (const maxSide of [750, 500, 320]) {
      const ratio = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(bitmap.width * ratio));
      canvas.height = Math.max(1, Math.round(bitmap.height * ratio));
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Could not prepare this image.");
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      for (const quality of [0.86, 0.7, 0.5]) {
        const output = canvas.toDataURL("image/jpeg", quality).split(",")[1];
        if (output && output.length <= 132_000) return output;
      }
    }
    throw new Error("This image is too large. Try a smaller photo.");
  } finally { bitmap.close(); }
}

function OfferCard({ offer, currency, result, inCart, onAdd, onView }: { offer: CatalogOffer; currency: Currency; result: CatalogResult; inCart: boolean; onAdd: () => void; onView: () => void }) {
  const converted = formatOfferPrice(offer.priceCny, currency, result.rates);
  const cny = formatOfferPrice(offer.priceCny, "CNY", result.rates);
  return <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-sm transition hover:shadow-lg">
    <button type="button" onClick={onView} aria-label={"View " + offer.title} className="relative block aspect-square w-full overflow-hidden bg-canvas">
      {offer.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={offer.image} alt={offer.title} loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-contain transition group-hover:scale-[1.025]" onError={event => { event.currentTarget.style.visibility = "hidden"; }} />
      ) : <div className="grid h-full place-items-center text-muted"><ImageIcon size={34} /></div>}
      {offer.singleUnit && <span className="absolute left-2 top-2 rounded-full bg-paper px-2 py-1 text-[10px] font-semibold text-ink">Single unit</span>}
    </button>
    <div className="flex flex-1 flex-col p-3 sm:p-4">
      <button type="button" onClick={onView} className="line-clamp-2 text-left text-sm font-medium leading-snug text-ink hover:text-accent" title={offer.title}>{offer.title}</button>
      {offer.originalTitle && <p className="mt-1 line-clamp-1 text-xs text-muted" lang="zh">{offer.originalTitle}</p>}
      <p className="mt-3 text-xl font-semibold text-accent">{converted || cny || "Price on request"}</p>
      {currency !== "CNY" && converted && cny && <p className="text-xs text-muted">Est. {cny} supplier price</p>}
      <p className="mt-1 text-xs text-muted">{offer.moq ? `MOQ ${offer.moq.toLocaleString()} units` : "MOQ to confirm"}{offer.monthlySold !== undefined ? ` · ${offer.monthlySold.toLocaleString()} sold/month (1688)` : ""}</p>
      <div className="mt-auto pt-4">
        <button type="button" onClick={onAdd} className="flex w-full items-center justify-center gap-2 rounded-xl border border-accent/30 bg-accent-soft px-3 py-2.5 text-xs font-semibold text-accent hover:bg-accent hover:text-white"><ShoppingCart size={15} />{inCart ? "In quote cart" : "Add to quote"}</button>
        <a href={offer.url} target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center justify-between gap-1 text-[11px] text-muted hover:text-accent"><span>1688 ID {offer.id}</span><ArrowUpRight size={13} /></a>
      </div>
    </div>
  </article>;
}

/** The quick buttons search in Chinese; customers should see the English label. */
const englishName = (text: string) => categories.find(cat => cat.term === text)?.label ?? text;

export function Marketplace1688({ connected, demo = false }: { connected: boolean; demo?: boolean }) {
  const router=useRouter();
  const [mode, setMode] = useState<Mode>("keyword");
  const [query, setQuery] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [consent, setConsent] = useState(false);
  const [currency, setCurrency] = useState<Currency>("USD");
  const [sort, setSort] = useState<Sort>("");
  const [result, setResult] = useState<CatalogResult | null>(null);
  const [resultQuery, setResultQuery] = useState("");
  const [resultMode, setResultMode] = useState<Mode>("keyword");
  const [status, setStatus] = useState("");
  const [missed, setMissed] = useState("");
  const [detail, setDetail] = useState<CatalogOffer | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailNotice, setDetailNotice] = useState("");
  const [detailImage, setDetailImage] = useState("");
  const [detailVariant, setDetailVariant] = useState("");
  const [detailQty, setDetailQty] = useState(1);
  const detailRequest = useRef<AbortController | null>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [linkCart, setLinkCart] = useState<LinkItem[]>([]);
  const [productLink, setProductLink] = useState("");
  const [linkQuantity, setLinkQuantity] = useState(1);
  const [variant, setVariant] = useState("");
  const [linkError, setLinkError] = useState("");
  const count = cart.length + linkCart.length;
  const [cartReady,setCartReady] = useState(false);
  useEffect(()=>{if(demo){try{const saved=JSON.parse(localStorage.getItem("sc-agent-demo-cart-v1")||"{}");if(Array.isArray(saved.cart))setCart(saved.cart.slice(0,6));if(Array.isArray(saved.links))setLinkCart(saved.links.slice(0,6));}catch{}setCartReady(true)}},[demo]);
  useEffect(()=>{if(demo&&cartReady)try{localStorage.setItem("sc-agent-demo-cart-v1",JSON.stringify({cart,links:linkCart}))}catch{}},[cart,linkCart,demo,cartReady]);
  function addLink(event: FormEvent) {
    event.preventDefault();
    setLinkError("");
    const item = marketplaceLink(productLink);
    if (!item) { setLinkError("Paste a valid HTTPS product or share link from 1688, Taobao or Weidian (up to 300 characters)."); return; }
    if (count >= 6) { setLinkError("Submit this cart before adding more than six products."); return; }
    if (linkCart.some(row => row.url === item.url && row.variant === variant.trim())) { setLinkError("This product and variant are already in your cart."); return; }
    setLinkCart(previous => [...previous, { ...item, quantity: linkQuantity, variant: variant.trim() }]);
    setProductLink(""); setVariant(""); setLinkQuantity(1);
    setNotice("Product link added. Our buying team will confirm price and stock.");
  }
  const [quoteSeed, setQuoteSeed] = useState<{ description: string; version: number } | null>(null);
  const [notice, setNotice] = useState("");
  const requestRef = useRef<AbortController | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const quoteVersion = useRef(0);
  useEffect(() => () => { requestRef.current?.abort(); detailRequest.current?.abort(); }, []);

  function resetMode(next: Mode) {
    requestRef.current?.abort();
    setLoading(false);
    setMode(next); setQuery(""); setResult(null); setStatus(""); setMissed(""); setImage(null); setConsent(false);
  }

  async function search(nextQuery = query, page = 1, nextSort = sort) {
    requestRef.current?.abort();
    detailRequest.current?.abort(); setDetail(null);
    const controller = new AbortController();
    requestRef.current = controller;
    setStatus(""); setMissed(""); setResult(null);
    // Results sit well below the search box on phones, so bring them into view.
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" }), 50);
    const text = nextQuery.trim();
    const actualMode = mode === "keyword" && parseOfferId(text) ? "offer" : mode;
    if (actualMode === "offer" && !parseOfferId(text)) { setStatus("Paste a complete detail.1688.com product link or numeric offer ID. Short links can be sent through the sourcing request instead."); setLoading(false); return; }
    if (actualMode === "keyword" && (text.length < 2 || text.length > 100)) { setStatus("Enter a product keyword between 2 and 100 characters."); setLoading(false); return; }
    if (mode === "image" && (!image || !consent)) { setStatus("Choose a product image and confirm that you want to send it to 1688."); setLoading(false); return; }
    if (!connected) { setStatus("Direct 1688 catalog access is pending. Our sourcing team can still find this product and verify its current price for you."); setLoading(false); return; }
    setLoading(true);
    const wanted = mode === "image" ? "a product from a photo" : englishName(text);
    try {
      const url = new URLSearchParams({ mode: actualMode, q: text, page: String(page), sort: nextSort });
      const response = mode === "image" && image ? await fetch("/api/1688/catalog", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ image: await compressPhoto(image), consent }), signal: controller.signal }) : await fetch(`/api/1688/catalog?${url}`, { signal: controller.signal });
      const body = await response.json();
      if (controller.signal.aborted) return;
      if (!response.ok || body.ok !== true) { setStatus(body.message || "We could not load products right now. Tell us what you are looking for and our China team will find it for you."); setMissed(wanted); return; }
      setResult(body as CatalogResult); setResultMode(actualMode); setResultQuery(mode === "image" ? image?.name || "Product photo" : text);
      if (!body.offers?.length) { setStatus("No matching products found. Try another word, or tell us what you are looking for and our China team will find it for you."); setMissed(wanted); }
    } catch (error) {
      if (!controller.signal.aborted) { setStatus(error instanceof Error && mode === "image" ? error.message : "We could not load products right now. Try again, or tell us what you are looking for and our China team will find it for you."); setMissed(wanted); }
    } finally { if (!controller.signal.aborted) setLoading(false); }
  }

  function onSearch(e: FormEvent) { e.preventDefault(); void search(); }
  function addOffer(offer: CatalogOffer, quantity = offer.moq ?? 1, variant?: string) {
    if (cart.some(row => row.offer.id === offer.id)) { setNotice("This product is already in your quote cart."); return; }
    if (count >= 6) { setNotice("Your cart holds up to six products. Submit this request before starting another."); return; }
    setCart(previous => [...previous, { offer, quantity, variant }]); setNotice(`${offer.title.slice(0, 70)} added to the quote cart.`);
  }

  async function viewOffer(offer: CatalogOffer) {
    if(demo){router.push("/shop/source/"+encodeURIComponent(offer.id));return;}
    detailRequest.current?.abort();
    const controller = new AbortController(); detailRequest.current = controller;
    setDetail(offer); setDetailImage(offer.image || ""); setDetailVariant(""); setDetailQty(offer.moq || 1); setDetailNotice(""); setDetailLoading(true);
    setTimeout(() => detailRef.current?.scrollIntoView({behavior:"smooth",block:"start"}), 50);
    try {
      const res = await fetch("/api/1688/catalog?mode=offer&q="+encodeURIComponent(offer.id),{signal:controller.signal});
      const body = await res.json();
      if (controller.signal.aborted) return;
      if (!res.ok || !body.ok || !body.offers?.[0]) { setDetailNotice("Full supplier details unavailable. You can still request a verified quote."); return; }
      const item = body.offers[0] as CatalogOffer;
      setDetail(item); setDetailImage(item.image || offer.image || ""); setDetailQty(item.moq || 1);
    } catch { if (!controller.signal.aborted) setDetailNotice("Full supplier details unavailable. You can still request a quote."); }
    finally { if (!controller.signal.aborted) setDetailLoading(false); }
  }
  function openQuote() {
    const items = [...cart.map(({ offer, quantity, variant }) => `${offer.title.slice(0, 150)}\n1688 ID ${offer.id} | ${offer.url}\nRequested quantity: ${quantity}\nSize / color / variant: ${variant || "To confirm"}`), ...linkCart.map(row => `${row.platform} product: ${row.url}\nQuantity: ${row.quantity}\nSize / color / variant: ${row.variant || "To confirm"}`)];
    const context = items.length ? items.map((item, index) => `${index + 1}. ${item}`).join("\n\n") : `${mode === "offer" ? "1688 link or ID" : "Product to source"}: ${englishName(query.trim()) || (image ? image.name : "Please describe the product")}`;
    setQuoteSeed({ description: `China shopping agent purchase request\n${context}\n\nAdditional specifications / destination: `, version: ++quoteVersion.current });
    setTimeout(() => quoteRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  return <>
    <section className="relative overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-white via-accent-soft to-paper py-8 shadow-sm sm:py-12">
      <Container className="relative">
        <div className="text-center"><p className="text-xs font-semibold uppercase tracking-[.2em] text-accent">China shopping agent marketplace</p><h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-accent sm:text-5xl">Source from China, Ship Worldwide</h1><p className="mx-auto mt-3 max-w-2xl text-sm text-muted sm:text-base">Shop from 1688, Taobao and Weidian — we purchase, inspect, consolidate and ship to you.</p></div>
        <div className="mx-auto mt-6 max-w-4xl rounded-[1.6rem] border border-white/80 bg-white/90 p-3 shadow-xl backdrop-blur-xl sm:p-5">
          <p className="mb-3 text-sm font-semibold text-ink">Search products or paste a 1688 link</p>
          <div role="group" aria-label="Search type" className="flex flex-wrap gap-2">{modes.map(({ value, label, icon: Icon }) => <button key={value} type="button" aria-pressed={mode === value} onClick={() => resetMode(value)} className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-medium sm:px-4 sm:text-sm ${mode === value ? "bg-accent text-white" : "bg-canvas text-muted hover:text-ink"}`}><Icon size={15} />{label}</button>)}</div>
          <form onSubmit={onSearch} className="mt-4">
            {mode === "image" ? <div className="rounded-xl border border-dashed border-line bg-canvas p-4"><label className="flex flex-col gap-2 text-sm font-medium text-ink">Choose a product photo<input type="file" accept="image/jpeg,image/png,image/webp" onChange={e => setImage(e.target.files?.[0] ?? null)} className="mt-1 w-full text-xs text-muted file:mr-3 file:rounded-lg file:border-0 file:bg-paper file:px-3 file:py-2 file:text-ink" /></label><label className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted"><input type="checkbox" checked={consent} onChange={event => setConsent(event.target.checked)} className="mt-0.5 accent-accent" /> I agree to send this product image to our catalog provider and 1688 for a match. Do not upload personal or confidential photos.</label></div> : <div className="flex items-center gap-3 rounded-xl border border-line bg-canvas px-4 py-1"><Search className="shrink-0 text-muted" size={20} /><input name="q" aria-label={mode === "offer" ? "1688 product link or offer ID" : "Search 1688 products"} autoComplete="off" value={query} onChange={e => setQuery(e.target.value)} maxLength={500} placeholder={mode === "offer" ? "Paste a full 1688 product link or ID" : "Search products or paste a 1688 product link"} className="min-w-0 flex-1 bg-transparent py-3 text-sm text-ink outline-none sm:text-base" /></div>}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3"><span className="text-xs text-muted">{connected ? "Supplier catalog · Availability and final price subject to confirmation" : "Live catalog connection pending · Our desk can source products now"}</span><button disabled={loading} type="submit" className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60"><Search size={17} />{loading ? "Searching…" : "Search"}</button></div>
          </form>
          {mode === "keyword" && <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-3"><span className="self-center text-xs text-muted">Explore:</span>{categories.map(cat => <button key={cat.term} type="button" onClick={() => { setQuery(cat.term); void search(cat.term); }} className="rounded-full border border-line px-3 py-1.5 text-xs text-ink transition hover:border-accent/50 hover:text-accent">{cat.label}</button>)}</div>}
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-2">{["1688","Taobao","Weidian"].map(platform => <button key={platform} type="button" onClick={() => { if (platform === "1688") resetMode("offer"); else document.getElementById("marketplace-link")?.setAttribute("open",""); }} className="rounded-full border border-white bg-white/90 px-5 py-2 text-sm font-semibold text-accent shadow-sm">{platform}</button>)}<Link href={demo?"/shop/sourcing-cart":"#shopping-cart"} className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white"><ShoppingCart size={16}/> Cart ({count})</Link>{demo&&<Link href="/shop/account" className="rounded-full border border-line bg-white px-5 py-2 text-sm font-semibold text-accent">My account</Link>}</div>
        <div className="mx-auto mt-5 grid max-w-5xl grid-cols-2 gap-2 sm:grid-cols-4">
          {[{ title: "My orders & QC", description: "Use your private customer dashboard", icon: Camera }, { title: "My warehouse", description: "Request storage or consolidation", icon: Package }, { title: "My parcels", description: "Track international shipments", icon: Truck }, { title: "Payments", description: "Receive a verified quote first", icon: ShieldCheck }].map((item, index) => <div key={item.title} className="glass-card rounded-2xl p-3 sm:p-4"><item.icon size={20} className="text-accent" /><p className="mt-2 text-sm font-semibold text-ink">{item.title}</p><p className="mt-1 text-xs text-muted">{item.description}</p>{index === 0 ? <a href={whatsappHref("Hello, please send my private Sourcing Center customer dashboard link.")} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs font-medium text-accent">Request my link</a> : index === 1 ? <Link href="/3pl" className="mt-2 inline-block text-xs font-medium text-accent">Warehouse services</Link> : index === 2 ? <Link href="/track" className="mt-2 inline-block text-xs font-medium text-accent">Track parcel</Link> : <span className="mt-2 inline-block text-xs text-muted">No online wallet yet</span>}</div>)}
        </div>

        <details id="marketplace-link" className="mx-auto mt-5 max-w-4xl rounded-2xl border border-line bg-paper/90 p-4"><summary className="cursor-pointer text-sm font-semibold text-accent">Buy by link · 1688, Taobao or Weidian</summary><div className="mt-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div><p className="section-kicker">Buy for me</p><h2 className="mt-1 font-display text-2xl font-semibold text-ink">Paste a product link</h2></div>
            <div className="flex flex-wrap gap-2 text-xs font-semibold">{[{ name: "1688", url: "https://www.1688.com/", color: "#ea580c" }, { name: "Taobao", url: "https://www.taobao.com/", color: "#f97316" }, { name: "Weidian", url: "https://www.weidian.com/", color: "#dc2626" }].map(p => <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line bg-paper px-3 py-2" style={{ color: p.color }}>{p.name} ↗</a>)}</div>
          </div>
          <form onSubmit={addLink} className="mt-4 space-y-3">
            <label className="block text-xs font-medium text-muted">Product URL<input required type="url" maxLength={300} value={productLink} onChange={e => setProductLink(e.target.value)} placeholder="https://detail.1688.com/offer/..." className="mt-1 w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink" /></label>
            <div className="grid gap-3 sm:grid-cols-[1fr_100px_auto] sm:items-end">
              <label className="text-xs font-medium text-muted">Size / color / variant<input value={variant} maxLength={100} onChange={e => setVariant(e.target.value)} placeholder="e.g. Black, size M" className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-3 text-sm text-ink" /></label>
              <label className="text-xs font-medium text-muted">Quantity<input type="number" min={1} max={100000} required value={linkQuantity} onChange={e => setLinkQuantity(Math.max(1, Math.min(100000, Math.floor(Number(e.target.value)) || 1)))} className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-3 text-sm text-ink" /></label>
              <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white"><ShoppingCart size={17} /> Add to cart</button>
            </div>
            {linkError && <p role="alert" className="text-sm text-accent">{linkError}</p>}
            <p className="text-xs text-muted">Price and stock are verified by our team. No payment or automatic purchase is made when you add a link.</p>
          </form>
          <a href="#shopping-cart" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-accent"><ShoppingCart size={16} /> View cart ({count})</a>
        </div></details>

      </Container>
    </section>
    <Container className="grid gap-8 py-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start sm:py-14">
      <div className="min-w-0">
        {detail && <div ref={detailRef} className="mb-8 scroll-mt-28 rounded-[1.75rem] border border-line bg-paper p-4 shadow-lg sm:p-6"><div className="mb-4 flex items-center justify-between"><p className="text-xs font-semibold uppercase tracking-widest text-accent">Product details · 1688</p><button type="button" onClick={()=>{detailRequest.current?.abort();setDetail(null)}} aria-label="Close product details" className="rounded-full border border-line p-2"><X size={18}/></button></div>
          <div className="grid gap-5 md:grid-cols-2"><div><div className="grid aspect-square place-items-center overflow-hidden rounded-2xl bg-canvas">{detailImage ? <img src={detailImage} alt={detail.title} className="h-full w-full object-contain" referrerPolicy="no-referrer"/> : <ImageIcon size={40}/>}</div>{detail.images && detail.images.length>1 && <div className="mt-3 flex gap-2 overflow-x-auto">{detail.images.map(src=><button key={src} type="button" onClick={()=>setDetailImage(src)} className={"shrink-0 overflow-hidden rounded-lg border "+(src===detailImage?"border-accent":"border-line")}><img src={src} alt="Product view" className="size-14 object-contain" referrerPolicy="no-referrer"/></button>)}</div>}</div>
          <div><h2 className="text-2xl font-semibold tracking-tight text-ink">{detail.title}</h2><p className="mt-4 text-3xl font-semibold text-accent">{formatOfferPrice(detail.priceCny,currency,result?.rates??{}) || formatOfferPrice(detail.priceCny,"CNY",{}) || "Price on request"}</p><p className="mt-1 text-xs text-muted">Indicative supplier price · {formatOfferPrice(detail.priceCny,"CNY",{}) || "To confirm"}</p><p className="mt-3 text-xs text-muted">{detailLoading?"Loading supplier variants…":detailNotice}</p>
          <label className="mt-4 block text-sm font-semibold">Size / color / variant{detail.variants?.length ? <select value={detailVariant} onChange={e=>setDetailVariant(e.target.value)} className="mt-2 w-full rounded-xl border border-line bg-paper p-3 text-sm"><option value="">Select variant</option>{detail.variants.map(sku=><option disabled={sku.stock===0} key={sku.id} value={sku.label+" (SKU "+sku.id+")"}>{sku.label}{sku.priceCny?" · ¥"+sku.priceCny:""}{sku.stock===0?" · Out of stock":""}</option>)}</select>:<input value={detailVariant} onChange={e=>setDetailVariant(e.target.value)} maxLength={250} placeholder="Enter preferred size or color" className="mt-2 w-full rounded-xl border border-line bg-paper p-3 text-sm"/>}</label>
          <label className="mt-4 block text-sm font-semibold">Quantity <span className="text-xs font-normal text-muted">· MOQ {detail.moq??"to confirm"}</span><input type="number" min={detail.moq??1} max={100000} value={detailQty} onChange={e=>setDetailQty(Math.max(detail.moq??1,Math.min(100000,Math.floor(Number(e.target.value))||1)))} className="mt-2 block w-28 rounded-xl border border-line bg-paper p-3"/></label><button type="button" disabled={detailLoading} onClick={()=>addOffer(detail,detailQty,detailVariant)} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3 font-semibold text-white disabled:opacity-50"><ShoppingCart size={18}/> Add to quote cart</button></div></div>
          <div className="mt-5 grid gap-2 sm:grid-cols-2"><div className="rounded-xl bg-canvas p-4"><Truck className="text-accent" size={18}/><p className="mt-2 text-sm font-semibold">International shipping</p><p className="text-xs text-muted">Final cost and delivery estimate confirmed by our team.</p></div><div className="rounded-xl bg-canvas p-4"><ShieldCheck className="text-accent" size={18}/><p className="mt-2 text-sm font-semibold">QC &amp; inspection</p><p className="text-xs text-muted">Warehouse photos and inspection before international shipment.</p></div></div></div>}
        <div ref={resultsRef} className="flex scroll-mt-28 flex-wrap items-end justify-between gap-3"><div><p className="section-kicker">Discover offers</p><h2 className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl">{result ? `${result.offers.length} products · ${englishName(resultQuery)}` : "Sourcing catalog"}</h2></div><div className="flex flex-wrap gap-2"><label className="text-xs text-muted"><span className="sr-only">Currency</span><select aria-label="Currency" value={currency} onChange={e => setCurrency(e.target.value as Currency)} className="rounded-lg border border-line bg-paper px-3 py-2 text-ink"><option value="CNY">CNY ¥</option><option value="USD">USD $</option><option value="AED">AED د.إ</option></select></label>{connected && resultMode === "keyword" && <label className="text-xs text-muted"><span className="sr-only">Sort results</span><select aria-label="Sort results" value={sort} onChange={e => { const next = e.target.value as Sort; setSort(next); if (result) void search(resultQuery, 1, next); }} className="rounded-lg border border-line bg-paper px-3 py-2 text-ink"><option value="">Relevance</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="sales-desc">Sales</option></select></label>}</div></div>
        <div aria-live="polite" className="mt-4">
          {loading && <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{Array.from({ length: 6 }, (_, i) => <div key={i} className="h-64 animate-pulse rounded-2xl border border-line bg-paper" />)}</div>}
          {!loading && result && result.offers.length > 0 && <><div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">{result.offers.map(offer => <OfferCard key={offer.id} offer={offer} currency={currency} result={result} inCart={cart.some(row => row.offer.id === offer.id)} onAdd={() => addOffer(offer)} onView={() => void viewOffer(offer)} />)}</div><p className="mt-4 text-xs leading-relaxed text-muted">Supplier prices retrieved {new Date(result.fetchedAt).toLocaleString()}. {currency !== "CNY" ? (result.rates[currency] ? `Converted with an indicative ${currency} reference rate dated ${result.rates[currency]?.date}. ` : "Conversion unavailable; showing CNY. ") : ""} Price excludes shipping, sourcing fees, duties and inspection. We confirm SKU, quantity-tier pricing and availability before any purchase.</p>{resultMode === "keyword" && <div className="mt-5 flex items-center justify-center gap-3"><button type="button" disabled={result.page <= 1} onClick={() => void search(resultQuery, result.page - 1)} className="rounded-full border border-line bg-paper p-2 disabled:opacity-30" aria-label="Previous page"><ChevronLeft size={20} /></button><span className="text-sm text-muted">Page {result.page}</span><button type="button" disabled={!result.hasMore} onClick={() => void search(resultQuery, result.page + 1)} className="rounded-full border border-line bg-paper p-2 disabled:opacity-30" aria-label="Next page"><ChevronRight size={20} /></button></div>}</>}
          {!loading && (!result || result.offers.length === 0) && <div className="rounded-2xl border border-line bg-paper p-7 text-center shadow-sm sm:p-10"><div className="mx-auto grid size-14 place-items-center rounded-2xl bg-accent-soft text-accent"><Package size={27} /></div><h3 className="mt-4 font-display text-xl font-semibold text-ink">{status ? "Let's find your product" : connected ? "Start with a search" : "Find your product with our China desk"}</h3><p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-muted">{status || (connected ? "Search using a keyword, full product link or photo to see matching 1688 offers." : "Live supplier listings will appear when approved API access is connected. For now, send any 1688 link, product idea or photo and we'll verify supplier options, availability and pricing.")}</p><div className="mt-5 flex flex-wrap justify-center gap-2">{missed && <a href={whatsappHref(`Hi Sourcing Center, I searched for this on your 1688 page and would like a quote.\n\nProduct: ${missed}\nQuantity:\nCountry:`)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white">Ask for this on WhatsApp <ArrowUpRight size={14} /></a>}<button type="button" onClick={openQuote} className={missed ? "rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink hover:text-accent" : "rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white"}>Request a sourcing quote</button><a href="https://www.1688.com/" rel="noopener noreferrer" target="_blank" className="inline-flex items-center gap-1 rounded-full border border-line px-5 py-2.5 text-sm text-ink hover:text-accent">Browse 1688 <ArrowUpRight size={14} /></a></div></div>}
        </div>
      </div>
      <aside id="shopping-cart" className="scroll-mt-28 rounded-2xl border border-line bg-paper p-5 shadow-sm lg:sticky lg:top-24"><div className="flex items-center justify-between"><div className="flex items-center gap-2"><ShoppingCart className="text-accent" size={21} /><h2 className="font-display text-xl font-semibold text-ink">Shopping cart</h2></div><span className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent">{count}</span></div><p className="mt-2 text-xs leading-relaxed text-muted">Save products and quantities to one request. No payment is taken here.</p>{notice && <p role="status" className="mt-2 text-xs text-accent">{notice}</p>}
        {linkCart.length > 0 && <div className="mt-4 space-y-3">{linkCart.map((row, index) => <div key={row.url + row.variant} className="rounded-xl border border-line p-3"><div className="flex items-center justify-between gap-2"><strong className="text-xs text-ink">{row.platform} product</strong><button type="button" aria-label="Remove product link" onClick={() => setLinkCart(prev => prev.filter((_, i) => i !== index))}><X size={16} /></button></div><a className="mt-1 block truncate text-xs text-accent" href={row.url} target="_blank" rel="noopener noreferrer">{row.url}</a>{row.variant && <p className="mt-1 text-xs text-muted">{row.variant}</p>}<label className="mt-2 flex items-center gap-2 text-xs text-muted">Qty <input type="number" min={1} max={100000} value={row.quantity} onChange={e => setLinkCart(prev => prev.map((item, i) => i === index ? { ...item, quantity: Math.max(1, Math.min(100000, Math.floor(Number(e.target.value)) || 1)) } : item))} className="w-20 rounded-md border border-line bg-canvas px-2 py-1 text-ink" /></label></div>)}</div>}{cart.length ? <div className="mt-4 max-h-[400px] space-y-3 overflow-y-auto">{cart.map(({ offer, quantity, variant }) => <div key={offer.id} className="relative rounded-xl border border-line p-3"><button type="button" className="absolute right-2 top-2 text-muted hover:text-accent" aria-label={`Remove ${offer.title}`} onClick={() => setCart(prev => prev.filter(row => row.offer.id !== offer.id))}><X size={16} /></button><p className="pr-5 text-xs font-medium text-ink">{offer.title}</p><label className="mt-2 block text-xs text-muted">Size / color / variant{offer.variants?.length ? <select value={variant || ""} onChange={e => setCart(prev => prev.map(row => row.offer.id === offer.id ? {...row,variant:e.target.value} : row))} className="mt-1 w-full rounded-md border border-line bg-canvas p-2 text-ink"><option value="">Select variant</option>{offer.variants.map(sku => <option key={sku.id} value={sku.label + " (SKU " + sku.id + ")"}>{sku.label}{sku.priceCny ? " · ¥" + sku.priceCny : ""}{sku.stock === 0 ? " · Out of stock" : ""}</option>)}</select> : <input value={variant || ""} maxLength={250} placeholder="Enter preferred variant" onChange={e => setCart(prev => prev.map(row => row.offer.id === offer.id ? {...row,variant:e.target.value} : row))} className="mt-1 w-full rounded-md border border-line bg-canvas p-2 text-ink"/>}</label><label className="mt-2 flex items-center gap-2 text-xs text-muted">Qty <input type="number" min={1} max={100000} value={quantity} onChange={e => setCart(prev => prev.map(row => row.offer.id === offer.id ? { ...row, quantity: Math.max(1, Math.min(100000, Math.floor(Number(e.target.value)) || 1)) } : row))} className="w-20 rounded-md border border-line bg-canvas px-2 py-1 text-ink" /></label></div>)}</div> : count === 0 ? <p className="mt-5 rounded-xl bg-canvas p-4 text-center text-xs text-muted">Your cart is empty. Paste a marketplace product link or add a catalog item.</p> : null}
        {demo&&<Link href="/shop/test-checkout" className="mt-4 block w-full rounded-xl bg-accent px-3 py-3 text-center text-sm font-semibold text-white">Test checkout · no charge</Link>}
        <button type="button" onClick={openQuote} className="mt-5 w-full rounded-xl bg-ink px-3 py-3 text-sm font-semibold text-paper hover:opacity-90">{count ? "Submit purchase request" : "Start sourcing request"}</button><Link href="/1688-sourcing" className="mt-3 block text-center text-xs font-medium text-accent">Learn how our 1688 buying service works</Link>
      </aside>
      {quoteSeed && <div ref={quoteRef} className="scroll-mt-28 lg:col-span-2"><RfqForm key={quoteSeed.version} sourcePath="/1688" defaultDescription={quoteSeed.description} /><a className="mt-4 inline-flex rounded-full border border-line bg-paper px-4 py-2 text-sm font-medium text-ink" href={whatsappHref(quoteSeed.description)} target="_blank" rel="noopener noreferrer">Send the product brief on WhatsApp <ArrowUpRight size={15} /></a></div>}
    </Container>
    <Container className="pb-12"><div className="rounded-2xl border border-line bg-paper p-5 text-sm leading-relaxed text-muted"><strong className="text-ink">Independent sourcing desk.</strong> Sourcing Center is an independent shopping agent, not 1688, Taobao or Weidian and does not represent itself as an official partner of these marketplaces. Available listings originate from the 1688 catalog when connected; we independently confirm quotations, shipping, product compliance and supplier details before orders.</div></Container>
  </>;
}

