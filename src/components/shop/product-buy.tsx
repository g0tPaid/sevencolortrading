"use client";

import Link from "next/link";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { available, quoteUnit, type PublicShopProduct } from "@/lib/shop/managed-model";
import { SHOP_CART_KEY, productUrl, shopMoney, shopWhatsApp, type ShopCartLine } from "@/lib/shop/storefront";

const button = "inline-flex min-h-12 items-center justify-center rounded-xl px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50";
const primary = button + " bg-[#d60000] text-white hover:bg-[#b80000]";
const secondary = button + " border border-line bg-paper text-ink hover:bg-canvas";

function readCart(): ShopCartLine[] {
  const saved: unknown = JSON.parse(localStorage.getItem(SHOP_CART_KEY) || "[]");
  return Array.isArray(saved) ? saved.filter((l): l is ShopCartLine => !!l && typeof l.id === "string" && typeof l.size === "string" && typeof l.color === "string" && Number.isInteger(l.qty)) : [];
}

function Options({ legend, values, value, onChange }: { legend: string; values: string[]; value: string; onChange: (value: string) => void }) {
  if (!values.length) return null;
  return (
    <fieldset className="mt-5">
      <legend className="mb-2 text-sm font-semibold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {values.map((v) => (
          <button key={v} type="button" aria-pressed={value === v} onClick={() => onChange(value === v ? "" : v)} className={"min-h-11 rounded-xl border px-3.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-accent " + (value === v ? "border-accent text-accent ring-1 ring-accent" : "border-line bg-paper hover:bg-canvas")}>{v}</button>
        ))}
      </div>
    </fieldset>
  );
}

/** Buying controls for a product page. Shares its cart with the shop page. */
export function ProductBuy({ product: p }: { product: PublicShopProduct }) {
  const [size, setSize] = useState(p.sizes.length === 1 ? p.sizes[0] : "");
  const [color, setColor] = useState(p.colors.length === 1 ? p.colors[0] : "");
  const [qty, setQty] = useState(p.moq);
  const [status, setStatus] = useState("");
  const [added, setAdded] = useState(false);
  const unit = quoteUnit(p, size, color, qty);
  const soldOut = available(p, size, color) === 0;
  const clamp = (n: number) => Math.max(p.moq, Math.min(9999, Math.floor(n) || p.moq));
  const details = [size && "Size: " + size, color && "Color: " + color, "Qty: " + qty].filter(Boolean).join(", ");
  const whatsapp = shopWhatsApp("Hi Sourcing Center, I want to buy " + p.name + " (" + shopMoney(unit) + " each). " + details + ". " + productUrl(p.id) + " " + (p.freeShipping ? "Free shipping listed." : "Shipping is flat $9.99 worldwide.") + " Please confirm stock and size/color.");

  function addToCart() {
    try {
      const cart = readCart();
      const same = cart.find((l) => l.id === p.id && l.size === size && l.color === color);
      if (same) same.qty = Math.min(9999, same.qty + qty);
      else cart.push({ id: p.id, size, color, qty });
      localStorage.setItem(SHOP_CART_KEY, JSON.stringify(cart));
      setAdded(true);
      setStatus("Added to cart.");
    } catch {
      setAdded(false);
      setStatus("Your browser blocked the cart. Please buy on WhatsApp.");
    }
  }

  return (
    <div>
      <p className="mt-4 text-4xl font-bold tabular-nums tracking-tight text-accent">{shopMoney(unit)} <span className="text-sm font-normal text-muted">USD each</span>{!!p.was && p.was > unit && <s className="ml-2 text-base font-normal text-muted">{shopMoney(p.was)}</s>}</p>
      <Options legend="Size" values={p.sizes} value={size} onChange={setSize} />
      <Options legend="Colour" values={p.colors} value={color} onChange={setColor} />
      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="text-sm font-semibold">Quantity{p.moq > 1 && <span className="font-normal text-muted"> (minimum {p.moq})</span>}</span>
        <div className="flex items-center rounded-xl border border-line">
          <button type="button" aria-label="Decrease quantity" disabled={qty <= p.moq} onClick={() => setQty((n) => clamp(n - 1))} className="grid size-11 place-items-center disabled:opacity-30"><Minus size={18} /></button>
          <input aria-label="Quantity" type="number" inputMode="numeric" min={p.moq} max={9999} value={qty} onChange={(e) => setQty(clamp(Number(e.target.value)))} className="w-14 bg-transparent text-center text-base" />
          <button type="button" aria-label="Increase quantity" onClick={() => setQty((n) => clamp(n + 1))} className="grid size-11 place-items-center"><Plus size={18} /></button>
        </div>
      </div>
      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        {soldOut ? <span className={secondary + " opacity-60"}>Out of stock</span> : <a href={whatsapp} target="_blank" rel="noreferrer" className={primary}>Buy on WhatsApp</a>}
        <button type="button" disabled={soldOut} onClick={addToCart} className={secondary}>Add to cart</button>
      </div>
      <p role="status" className="mt-2 min-h-5 text-sm font-medium text-accent">{status} {added && <Link href="/shop#cart" className="underline">View cart</Link>}</p>
    </div>
  );
}
