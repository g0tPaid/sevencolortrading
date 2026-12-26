import type {ManagedShopProduct} from "./managed-model";

/** Imported with "Black" and "Natural" as filler; the owner confirmed neither is a real colour. */
const fillerColours=new Set([
  "100-cotton-blanks-high-quality",
  "artists-sock-set-of-3",
  "arty-caps",
  "bigass-side-table",
  "black-heart-pinky",
  "cali-jacket",
  "cat-cult-100-cotton",
  "coral-t-shirt",
  "cross-american-flag",
  "davinci-socks-set-of-8",
  "emotion-love-hate-generic",
  "eyeher-shirt",
  "frl-jacket",
  "generic-jean-jacket",
  "generic-travel-bag",
  "generic-winter-jacket",
  "handy-socks-generic-set-of-5",
  "handyman-ring",
  "heart-ring",
  "hearty-jacket",
  "last-supper-tag-for-bags",
  "leather-heavy-generic",
  "modern-generic-daily-side-bag",
  "nfc-tag-30-piece-set-915-mhz-213-inlay",
  "no-war-shirt",
  "nuclear-explosion-shirt-80-cotton",
  "retro-pendant",
  "samurai-jacket-for-men",
  "sider-shorts-generic",
  "sofa",
  "spacey-shirt",
  "starry-pure-silver-ear-rings",
  "sunshine-freedom-shirt",
  "the-half-red",
  "tool-keychain",
  "usa-100-cotton",
  "vintage-jacket",
  "wifi-surv-camera-with-app-support",
]);
const same=(a:string[],b:string[])=>a.length===b.length&&a.every((x,i)=>x===b[i]);

/** Returns the corrected product, or null when there is nothing to correct or it was edited since. */
export function fixImportedOptions(p:ManagedShopProduct):ManagedShopProduct|null{
  if(p.variants.length)return null;
  if(fillerColours.has(p.id)&&same(p.colors,["Black","Natural"]))return {...p,colors:[]};
  // Length, height and width had been imported as three sizes to choose from.
  if(p.id==="teeny-leather-bag-generic"&&same(p.sizes,["L23CM","H16.5CM","W8CM"]))return {...p,sizes:["23 x 16.5 x 8 cm"]};
  return null;
}
