/** Shop constants and links that are safe to load in the browser. */
export const shopOrigin = "https://sourcing.center";
export const SHOP_WHATSAPP = "8618059262730";
export const SHOP_CART_KEY = "sc-shop-quote-v2";
/** Set to true once the Shopify store can take payments. Until then buyers use WhatsApp. */
export const SHOPIFY_CHECKOUT_OPEN: boolean = false;
export type ShopCartLine = { id: string; size: string; color: string; qty: number };

export const shopMoney = (n: number) => "$" + n.toFixed(2).replace(/\.00$/, "");
export const shopWhatsApp = (message: string) => "https://wa.me/" + SHOP_WHATSAPP + "?text=" + encodeURIComponent(message);
export const productPath = (id: string) => "/shop/" + encodeURIComponent(id);
export const productUrl = (id: string) => shopOrigin + productPath(id);
export const absoluteUrl = (url: string) => (url.startsWith("/") ? shopOrigin + url : url);

export const categoryLabels: Record<string, string> = {
  "Women Shirts": "Women's tops",
  "Men T-Shirts": "Men's tees",
  "Men Shorts": "Men's shorts",
  General: "More finds",
};
export const categoryLabel = (category: string) => categoryLabels[category] || category;

/** Fixed pages under /shop, so the shell can tell them from product pages. */
const fixedShopPages = new Set(["account", "cart", "checkout", "policies", "shipping-calculator", "source", "sourcing-cart", "test-checkout"]);
export function isProductPath(pathname: string) {
  const match = /^\/shop\/([^/]+)\/?$/.exec(pathname);
  return !!match && !fixedShopPages.has(match[1]);
}
