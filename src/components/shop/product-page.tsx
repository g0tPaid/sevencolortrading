/* eslint-disable @next/next/no-img-element -- Shop photos are merchant-managed remote images. */
import Link from "next/link";
import type { PublicShopProduct } from "@/lib/shop/managed-model";
import { productQuestions } from "@/lib/shop/product-details";
import { productJsonLd, productText, relatedProducts, searchable } from "@/lib/shop/product-seo";
import { categoryLabel, productPath, shopMoney } from "@/lib/shop/storefront";
import { ProductBuy } from "./product-buy";

export function ProductPage({ product: p, all }: { product: PublicShopProduct; all: PublicShopProduct[] }) {
  const { title, intro } = productText(p);
  const extra = p.media.filter((m) => m.url !== p.image);
  const facts: Array<[string, string]> = [
    ["Item", p.name],
    ["Category", categoryLabel(p.category)],
    ["Sizes", p.sizes.join(", ")],
    ["Minimum order", p.moq + (p.moq === 1 ? " piece" : " pieces")],
    ["Shipping", p.freeShipping ? "Free" : "Flat $9.99 worldwide"],
    ["Estimated delivery", p.delivery || "7-15 days"],
  ];
  return (
    <>
      {searchable(p) && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd(p)).replace(/</g, "\\u003c") }} />}
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted"><Link href="/shop" className="hover:underline">Shop</Link> / <span>{categoryLabel(p.category)}</span></nav>
      <div className="grid gap-6 md:grid-cols-2 md:gap-10">
        <div className="min-w-0">
          <img src={p.image} alt={title} fetchPriority="high" className="aspect-square w-full rounded-3xl border border-line bg-white object-contain" />
          {extra.length > 0 && (
            <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-5">
              {extra.map((m, i) => m.kind === "image"
                ? <a key={m.url} href={m.url} target="_blank" rel="noreferrer"><img src={m.url} alt={title + ", photo " + (i + 2)} loading="lazy" className="aspect-square w-full rounded-xl border border-line bg-white object-cover" /></a>
                : <video key={m.url} src={m.url} controls preload="none" className="col-span-2 w-full rounded-xl bg-black" />)}
            </div>
          )}
        </div>
        <section className="min-w-0">
          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{title}</h1>
          <p className="mt-2 text-sm text-muted">{p.stock === 0 ? "Out of stock" : p.stock === null ? "We confirm availability before you pay" : "In stock"}</p>
          <ProductBuy product={p} />
          {intro && <p className="mt-4 whitespace-pre-wrap leading-relaxed">{intro}</p>}
          {p.tiers.length > 0 && <div className="mt-5 rounded-2xl border border-line p-4 text-sm"><h2 className="font-semibold">Wholesale prices</h2>{p.tiers.map((t) => <p key={t.quantity} className="mt-1">{t.quantity}+ pieces: {shopMoney(t.price)} each</p>)}</div>}
          <dl className="mt-5 divide-y divide-line rounded-2xl border border-line px-4 text-sm">
            {facts.filter(([, value]) => value).map(([name, value]) => <div key={name} className="flex justify-between gap-4 py-2.5"><dt className="shrink-0 text-muted">{name}</dt><dd className="text-right font-medium">{value}</dd></div>)}
          </dl>
          <p className="mt-4 text-sm leading-relaxed text-muted">We send QC photos and video before shipping. Defective or damaged items are replaced or refunded. Customs duties may apply in your country. See <Link href="/shop/policies/shipping" className="underline">shipping</Link>, <Link href="/shop/policies/returns" className="underline">returns</Link> and <Link href="/shop/policies/payment" className="underline">payment</Link>.</p>
        </section>
      </div>
      <section className="mt-12 max-w-3xl">
        <h2 className="text-2xl font-bold tracking-tight">Questions about this item</h2>
        <dl className="mt-4 divide-y divide-line">
          {productQuestions(title, p).map((x) => (
            <div key={x.q} className="py-4">
              <dt className="font-semibold">{x.q}</dt>
              <dd className="mt-1 leading-relaxed text-muted">{x.a}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-sm text-muted">Buying for a business? Read <Link href="/knowledge/small-orders-from-china" className="underline">how to buy small quantities from China</Link> and <Link href="/knowledge/us-import-duty-from-china" className="underline">how US import duty works</Link>.</p>
      </section>
      <section className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight">More from the shop</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {relatedProducts(p, all).map((x) => (
            <Link key={x.id} href={productPath(x.id)} className="overflow-hidden rounded-2xl border border-line bg-paper-elevated hover:shadow-md">
              <img src={x.image} alt="" loading="lazy" className="aspect-square w-full object-cover" />
              <span className="block p-3"><span className="line-clamp-2 text-sm font-semibold">{productText(x).title}</span><span className="mt-1 block font-bold text-accent">{shopMoney(x.price)}</span></span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
