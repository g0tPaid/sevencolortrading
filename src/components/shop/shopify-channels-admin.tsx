"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {ArrowLeft,ExternalLink,RefreshCw,Search} from "lucide-react";
import type {ShopifyReconciliation} from "@/lib/shop/shopify-reconciliation";
const card="rounded-2xl border border-line bg-paper-elevated p-4 sm:p-5";
const button="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-line bg-paper px-3 py-2 text-sm font-semibold";
const price=(n:number|null,currency:string)=>n===null?"—":new Intl.NumberFormat("en-US",{style:"currency",currency}).format(n);
export function ShopifyChannelsAdmin(){
  const [data,setData]=useState<ShopifyReconciliation|null>(null),[error,setError]=useState(""),[busy,setBusy]=useState(false),[search,setSearch]=useState(""),[filter,setFilter]=useState("all");
  async function load(){setBusy(true);setError("");try{const r=await fetch("/api/admin/shop-catalog/channels",{cache:"no-store"});const j=await r.json();if(!r.ok)throw Error(j.error||"Unable to compare catalogues.");setData(j);}catch(e){setError(e instanceof Error?e.message:"Unable to compare catalogues.");}finally{setBusy(false);}}
  useEffect(()=>{void load();},[]);
  const rows=(data?.rows??[]).filter(r=>(filter==="all"||filter==="options"&&r.match&&(r.missingOptions>0||r.extraOptions>0)||filter==="unmatched"&&!r.match||filter==="matched"&&r.match)&&[r.name,r.sku,r.match?.title??""].join(" ").toLowerCase().includes(search.trim().toLowerCase()));
  return <div className="min-w-0 space-y-4">
    <Link className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink" href="/dashboard/shop"><ArrowLeft size={16}/>Shop Manager</Link>
    <header className="flex flex-wrap items-end justify-between gap-3"><div><h1 className="text-3xl font-semibold tracking-tight">Sales channels</h1><p className="mt-1 text-sm text-muted">Compare your catalogue with Shopify before enabling automatic synchronization.</p></div><button className={button} onClick={()=>void load()} disabled={busy}><RefreshCw size={15}/>{busy?"Comparing…":"Reload local catalogue"}</button></header>
    {error&&<p role="alert" className="rounded-xl border border-red-500/40 p-3 text-sm text-accent">{error}</p>}
    {data&&<>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className={card}><p className="text-xs text-muted">Sourcing Center · Published</p><p className="mt-1 text-3xl font-semibold">{data.summary.published}</p><Link className="mt-2 inline-block text-xs font-semibold underline" href="/shop">View shop</Link></div>
        <div className={card}><p className="text-xs text-muted">Shopify · {data.currency}</p><p className="mt-1 text-3xl font-semibold">{data.shopifyCount}</p><a className="mt-2 inline-flex items-center gap-1 text-xs font-semibold underline" href="https://store.sourcing.center" target="_blank" rel="noreferrer">View store <ExternalLink size={12}/></a></div>
        <div className={card}><p className="text-xs text-muted">Published products matched by SKU</p><p className="mt-1 text-3xl font-semibold">{data.summary.matched} / {data.summary.published}</p><p className="mt-2 text-xs text-muted">{data.summary.unmatched} need SKU review</p></div>
      </div>
      <section className={card}><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-base font-semibold">Integration readiness</h2><span className="rounded-full border border-line px-2.5 py-1 text-xs font-medium">Read-only comparison</span></div>
        <p className="mt-2 text-sm text-muted">Shopify catalogue snapshot: {data.checkedOn}. Local products are read from the current Shop Manager. Shopify prices and options are not live-synced yet.</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {[["Product options",data.summary.needsOptions+" need review"],["Inventory",data.summary.stockUntracked+" untracked products"],["Currency","USD ↔ "+data.presentmentCurrencies.join(", ")+" · review"],["Google & YouTube",data.googleChannelPublished+" published to channel"]].map(([k,v])=><div key={k} className="rounded-xl border border-line bg-paper p-3"><p className="text-xs text-muted">{k}</p><p className="mt-1 text-sm font-semibold">{v}</p></div>)}
        </div><p className="mt-3 text-xs text-muted">No prices, stock, Shopify listings or checkout settings are changed by this screen. Confirm options, supplier availability, currency and shipping before switching checkout. Shopify channel publication does not confirm Merchant Center approval.</p>
      </section>
      <section className={card}><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-semibold">Product mapping</h2><span className="text-xs text-muted">{rows.length} results</span></div>
        <div className="mt-3 flex flex-wrap gap-2"><label className="flex min-w-[180px] flex-1 items-center gap-2 rounded-xl border border-line bg-paper px-3"><Search size={16}/><input className="min-h-10 min-w-0 flex-1 bg-transparent text-sm outline-none" placeholder="Search SKU or name" aria-label="Search product mapping" value={search} onChange={e=>setSearch(e.target.value)}/></label><select aria-label="Mapping filter" className="rounded-xl border border-line bg-paper p-2 text-sm" value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">All products</option><option value="matched">Matched SKU</option><option value="options">Options need review</option><option value="unmatched">Unmatched / conflicting SKU</option></select></div>
        <div className="mt-3 divide-y divide-line">{rows.map(r=><article key={r.sku} className="grid gap-2 py-3 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] sm:items-center"><div className="min-w-0"><p className="text-sm font-semibold">{r.name}</p><p className="break-all text-xs text-muted">{r.sku} · {r.status}</p><p className="mt-1 text-xs font-medium">{r.match?"SKU matched":r.matchStatus==="review"?"Conflicting match":"No Shopify match"}</p></div><div><p className="text-xs text-muted">Sourcing Center / Shopify</p><p className="text-sm font-semibold">{price(r.usd,"USD")} / {price(r.minPrice,data.currency)}{r.maxPrice!==r.minPrice?" – "+price(r.maxPrice,data.currency):""}</p><p className="mt-1 text-xs text-muted">Prices in original currencies</p></div><div><p className="text-xs font-medium">{r.match?(r.missingOptions||r.extraOptions?r.missingOptions+" missing, "+r.extraOptions+" extra options":"Options match"):"Options not compared"}</p>{r.match&&<p className="text-xs text-muted">{r.shopifyVariants} Shopify variants · {r.stockUntracked?"Stock untracked":"Stock tracked"}</p>}{r.quantityRules&&<p className="text-xs text-muted">Quantity rules need review</p>}{r.match&&<a href={"https://admin.shopify.com/store/8sguqy-0s/products/"+r.match.id} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-xs font-semibold underline">Open in Shopify <ExternalLink size={12}/></a>}</div></article>)}</div>
        {!rows.length&&<p className="py-5 text-sm text-muted">No matching products.</p>}
        {data.unmatchedShopify.length>0&&<div className="mt-4 border-t border-line pt-3"><h3 className="text-sm font-semibold">Shopify-only / unlinked products</h3>{data.unmatchedShopify.map(p=><p key={p.id} className="mt-1 text-sm text-muted">{p.title} · {p.handle}</p>)}</div>}
      </section>
    </>}{!data&&!error&&<p className="text-sm text-muted">Loading catalogue comparison…</p>}
  </div>;
}
