"use client";
import { useMemo, useState } from "react";
import products from "@/lib/shop/clean-products.json";

type P = (typeof products)[number];
const WA = "8618059262730";

export function CleanCatalog() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [cart, setCart] = useState<string[]>([]);
  const [sel, setSel] = useState<P | null>(null);
  const cats = useMemo(() => ["All", ...Array.from(new Set(products.map((p) => p.category)))], []);
  const list = products.filter(
    (p) => (cat === "All" || p.category === cat) && p.name.toLowerCase().includes(q.toLowerCase())
  );
  const cartItems = products.filter((p) => cart.includes(p.id));
  const total = cartItems.reduce((s, p) => s + p.price, 0);
  const waText = encodeURIComponent(
    "Hi Sourcing Center, I want to order from your shop:\n" +
      cartItems.map((p) => `- ${p.name} ($${p.price}) https://sourcing.center/shop#${p.id}`).join("\n") +
      `\nTotal shown: $${total}. Please confirm shipping to my country.`
  );
  const toggle = (id: string) =>
    setCart((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));

  const supportText = encodeURIComponent("Hi Sourcing Center, I need support with your shop. Please help me.");
  const buyText = (p: P) => encodeURIComponent(`Hi Sourcing Center, I want to buy: ${p.name} ($${p.price}) https://sourcing.center/shop#${p.id}. Please confirm stock, size/color and shipping to my country.`);

  return (
    <section className="mb-10">
      <div className="flex flex-wrap items-center gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search products"
          className="min-w-48 flex-1 rounded-full border border-line bg-white px-5 py-3 text-sm outline-none"
        />
        <a href={`https://wa.me/${WA}?text=${waText}`} target="_blank" rel="noreferrer" className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper">
          Quote cart ({cart.length}){cart.length ? ` · $${total}` : ""}
        </a>
        <a href={`https://wa.me/${WA}?text=${supportText}`} target="_blank" rel="noreferrer" className="rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white">
          Contact support
        </a>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`rounded-full border px-4 py-2 text-sm ${cat === c ? "bg-ink text-paper" : "border-line bg-white"}`}>{c}</button>
        ))}
      </div>

      <p className="mt-5 text-sm text-muted">{list.length} products shown</p>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {list.map((p) => (
          <article key={p.id} id={p.id} className="overflow-hidden rounded-2xl border border-line bg-white">
            <button onClick={() => setSel(p)} className="block w-full text-left">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.name} loading="lazy" className="aspect-[3/4] w-full object-cover" />
              <div className="p-3">
                <p className="text-[11px] uppercase tracking-wide text-muted">{p.category}</p>
                <h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-semibold">{p.name}</h3>
                <p className="mt-1 text-lg font-bold text-accent">
                  ${p.price}
                  {p.was ? <span className="ml-2 text-sm font-normal text-muted line-through">${p.was}</span> : null}
                </p>
                <p className="mt-1 text-[11px] text-muted">Sample 1 pc · QC photo/video</p>
              </div>
            </button>
            <div className="flex flex-wrap gap-2 p-3 pt-0">
              <button
                onClick={() => toggle(p.id)}
                className={`flex-1 rounded-full border px-3 py-2 text-xs font-semibold ${cart.includes(p.id) ? "bg-ink text-paper" : "border-line"}`}
              >
                {cart.includes(p.id) ? "In quote cart" : "Add to quote"}
              </button>
              <a
                href={`https://wa.me/${WA}?text=${buyText(p)}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 rounded-full bg-accent px-3 py-2 text-center text-xs font-semibold text-white"
              >
                Buy
              </a>
              <a href={`https://wa.me/${WA}?text=${supportText}`} target="_blank" rel="noreferrer" className="w-full rounded-full bg-[#25D366] px-3 py-2 text-center text-xs font-semibold text-white">Contact support</a>
            </div>
          </article>
        ))}
      </div>

      {sel ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-3 sm:items-center" onClick={() => setSel(null)}>
          <div className="max-h-[92vh] w-full max-w-2xl overflow-auto rounded-3xl bg-white p-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wide text-muted">{sel.category}</p>
                <h3 className="mt-1 text-2xl font-semibold">{sel.name}</h3>
              </div>
              <button onClick={() => setSel(null)} className="rounded-full border border-line px-3 py-1">Close</button>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={sel.image} alt={sel.name} className="mt-4 aspect-[4/3] w-full rounded-2xl object-cover" />
            <p className="mt-4 text-3xl font-bold text-accent">
              ${sel.price}
              {sel.was ? <span className="ml-2 text-base font-normal text-muted line-through">${sel.was}</span> : null}
            </p>
            {sel.sizes.length ? <p className="mt-3 text-sm"><strong>Sizes:</strong> {sel.sizes.join(", ")}</p> : null}
            {sel.colors.length ? <p className="mt-1 text-sm"><strong>Colors:</strong> {sel.colors.join(", ")}</p> : null}
            <p className="mt-3 text-sm text-muted">
              Send your size, color, quantity and country on WhatsApp. We confirm stock and shipping, get it for
              you, and send QC photos and video from our China warehouse before shipping.
            </p>
            <div className="mt-5 flex gap-3">
              <button onClick={() => toggle(sel.id)} className="flex-1 rounded-full border border-line px-4 py-3 text-sm font-semibold">
                {cart.includes(sel.id) ? "Remove from quote cart" : "Add to quote cart"}
              </button>
              <a
                href={`https://wa.me/${WA}?text=${buyText(sel)}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 rounded-full bg-accent px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Buy
              </a>
              <a href={`https://wa.me/${WA}?text=${supportText}`} target="_blank" rel="noreferrer" className="flex-1 rounded-full bg-[#25D366] px-4 py-3 text-center text-sm font-semibold text-white">Contact support</a>
            </div>
          </div>
        </div>
      ) : null}
      <a href={`https://wa.me/${WA}?text=${supportText}`} target="_blank" rel="noreferrer" aria-label="Contact support on WhatsApp" className="fixed bottom-5 right-5 z-40 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-white shadow-lg">
        Contact support
      </a>
    </section>
  );
}
