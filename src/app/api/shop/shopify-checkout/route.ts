import {json,readJson,sameOrigin,clientKey} from "@/lib/tracking/http";
import {publishedProducts} from "@/lib/shop/managed-store";
import {parseCheckoutLines,resolveLine,checkoutUrl} from "@/lib/shop/shopify-checkout";
import {onlineProduct} from "@/lib/shop/shopify-public";
import snapshot from "@/lib/shop/shopify-catalog-snapshot.json";
export const runtime="nodejs";
export const dynamic="force-dynamic";
const limit=new Map<string,{count:number;until:number}>();let global={count:0,until:0};
function allowed(req:Request){const now=Date.now();if(global.until<now)global={count:0,until:now+60_000};if(global.count>=60)return false;for(const [k,v] of limit)if(v.until<now)limit.delete(k);if(limit.size>=2000)return false;const k=clientKey(req);const entry=limit.get(k)??{count:0,until:now+60_000};if(entry.count>=8)return false;entry.count++;global.count++;limit.set(k,entry);return true;}
export async function POST(req:Request){
 if(!sameOrigin(req))return json({error:"Invalid origin"},403);
 if(Number(req.headers.get("content-length")??0)>20000)return json({error:"Cart too large"},413);
 if(!allowed(req))return json({error:"Please try again shortly."},429);
 try{
  const body=await readJson(req,20000);const lines=parseCheckoutLines(body.lines);
  const local=new Map(publishedProducts().map(p=>[p.id,p]));
  const sum=new Map<string,number>();
  for(const l of lines){if(!local.has(l.id))throw Error("A product is no longer published.");const key=JSON.stringify([l.id,l.size,l.color]);if(sum.has(key))throw Error("Combine duplicate cart lines first.");sum.set(key,l.qty);}
  const ids=[...new Set(lines.map(l=>l.id))];
  const entries=await Promise.all(ids.map(async id=>[id,await onlineProduct(id)] as const));
  const remote=new Map(entries);
  const resolved=lines.map(l=>resolveLine(local.get(l.id)!,l,remote.get(l.id)!,snapshot.products.find(p=>p.handle===l.id)?.id));
  return json({url:checkoutUrl(resolved)});
 }catch(e){return json({error:e instanceof Error?e.message.slice(0,200):"Shopify checkout temporarily unavailable. Use WhatsApp."},422);}
}
