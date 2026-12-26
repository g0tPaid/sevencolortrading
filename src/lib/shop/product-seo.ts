import type { PublicShopProduct } from "./managed-model";
import { productCopy } from "./product-copy";
import { absoluteUrl, categoryLabel, productUrl, shopOrigin } from "./storefront";

/**
 * Products whose photo or name shows another company's brand, team or
 * character. Their pages open for buyers but are not offered to search engines.
 * Remove an id once the right to sell it is confirmed or its photo is replaced.
 */
const heldFromSearch = new Set([
  "500-socks-set-of-3",
  "artist-portrait-socks-set",
  "cutey-bunny-corduroy-tote-bag",
  "f1-brick-racing-car-1-10",
  "leather-bag",
  "los-angel-cotton-100",
  "madee-extreme-college-jacket",
  "oil-rig-aluminum-toy-set",
  "oklohoma-city-100-cotton",
  "patterned-flap-backpack",
  "plush-bouquet-led-lights",
  "shinjian-tissue-dispenser",
  "stafdrone-cotton",
  "wrigleyville",
]);
export const searchable = (p: Pick<PublicShopProduct, "id">) => !heldFromSearch.has(p.id);

/** Text written in the shop admin always wins over the built-in copy. */
export function productText(p: PublicShopProduct) {
  const copy = p.description ? undefined : productCopy[p.id];
  const title = copy?.title || p.name;
  const intro = p.description || copy?.text || "";
  const summary = (intro || p.name + " from China.") + (p.description ? "" : " From " + p.moq + (p.moq === 1 ? " piece" : " pieces") + ", with QC photos and video before shipping.");
  return { title, intro, summary, meta: shorten(summary, 155) };
}

export function shorten(text: string, max: number) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return clean.slice(0, max - 1).replace(/\s+\S*$/, "").replace(/[\s,;:.-]+$/, "") + "…";
}

export function relatedProducts(p: PublicShopProduct, all: PublicShopProduct[], count = 5) {
  const others = all.filter((x) => x.id !== p.id);
  return [...others.filter((x) => x.category === p.category), ...others.filter((x) => x.category !== p.category)].slice(0, count);
}

export function productJsonLd(p: PublicShopProduct) {
  const { title, summary } = productText(p);
  const url = productUrl(p.id);
  const images = p.media.filter((m) => m.kind === "image").map((m) => absoluteUrl(m.url));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": url + "#product",
        name: title,
        description: summary,
        url,
        sku: p.id,
        image: images.length ? images : [absoluteUrl(p.image)],
        category: categoryLabel(p.category),
        ...(p.brand ? { brand: { "@type": "Brand", name: p.brand } } : {}),
        offers: {
          "@type": "Offer",
          url,
          price: p.price.toFixed(2),
          priceCurrency: "USD",
          itemCondition: "https://schema.org/NewCondition",
          // Unknown stock is left out rather than claimed.
          ...(p.stock === null ? {} : { availability: "https://schema.org/" + (p.stock > 0 ? "InStock" : "OutOfStock") }),
          seller: { "@type": "Organization", name: "Sourcing Center" },
          hasMerchantReturnPolicy: { "@type": "MerchantReturnPolicy", merchantReturnLink: shopOrigin + "/shop/policies/returns" },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Shop", item: shopOrigin + "/shop" },
          { "@type": "ListItem", position: 2, name: title, item: url },
        ],
      },
    ],
  };
}
