import type {ManagedShopProduct} from "./managed-model";
import {skuBelongsTo} from "./shopify-checkout";

export type ShopifySnapshot = {
  checkedOn:string; currency:string; storeHost:string; presentmentCurrencies:string[]; googleChannelPublished:number;
  products:{id:string;handle:string;title:string;status:string;variants:{id:string;sku:string;price:string;tracked:boolean|null;inventoryPolicy:string;available?:boolean;options:{name:string;value:string}[]}[]}[];
};
type LocalProduct=Pick<ManagedShopProduct,"id"|"name"|"status"|"price"|"sizes"|"colors"|"variants"|"stock"|"moq"|"tiers">;
const norm=(value:string)=>value.trim().toLowerCase();
const key=(size:string,color:string)=>JSON.stringify([norm(size),norm(color)]);
export function reconcileShopify(local:LocalProduct[], snapshot:ShopifySnapshot) {
  const bySku=new Map<string, ShopifySnapshot["products"]>();
  for(const p of snapshot.products){
    const skus=new Set(p.variants.map(v=>skuBelongsTo(v.sku,p.handle)?p.handle:v.sku).filter(Boolean));
    for(const sku of skus){const existing=bySku.get(sku)??[];existing.push(p);bySku.set(sku,existing);}
  }
  const linked=new Set<string>();
  const rows=local.map(p=>{
    const candidates=bySku.get(p.id)??[];
    const match=candidates.length===1&&candidates[0].handle===p.id?candidates[0]:null;
    if(match)linked.add(match.id);
    const expected=new Set(p.variants.length?p.variants.map(v=>key(v.size,v.color)):
      (p.sizes.length?p.sizes:[""]).flatMap(size=>(p.colors.length?p.colors:[""]).map(color=>key(size,color))));
    const actual=new Set((match?.variants??[]).filter(v=>v.options.every(o=>["size","color","colour","title"].includes(norm(o.name)))).map(v=>{
      const value=(names:string[])=>v.options.find(o=>names.includes(norm(o.name)))?.value??"";
      return key(value(["size"]),value(["color","colour"]));
    }));
    const missingOptions=[...expected].filter(x=>!actual.has(x)).length;
    const extraOptions=[...actual].filter(x=>!expected.has(x)).length;
    const prices=(match?.variants??[]).map(v=>Number(v.price)).filter(Number.isFinite);
    return {sku:p.id,name:p.name,status:p.status,usd:p.price,
      match:match?{id:match.id,handle:match.handle,title:match.title,status:match.status}:null,
      matchStatus:match?"matched" as const:candidates.length?"review" as const:"unmatched" as const,
      expectedOptions:expected.size,shopifyVariants:match?.variants.length??0,missingOptions,extraOptions,
      minPrice:prices.length?Math.min(...prices):null,maxPrice:prices.length?Math.max(...prices):null,
      stockUntracked:match?match.variants.some(v=>v.tracked===false):null,localStockUnknown:p.stock===null,
      quantityRules:p.moq>1||p.tiers.length>0};
  });
  const published=rows.filter(r=>r.status==="published");
  const unmatchedShopify=snapshot.products.filter(p=>!linked.has(p.id)).map(p=>({id:p.id,handle:p.handle,title:p.title}));
  return {checkedOn:snapshot.checkedOn,currency:snapshot.currency,presentmentCurrencies:snapshot.presentmentCurrencies,googleChannelPublished:snapshot.googleChannelPublished,shopifyCount:snapshot.products.length,rows,unmatchedShopify,
    summary:{published:published.length,matched:published.filter(r=>r.match).length,
      needsOptions:published.filter(r=>r.match&&(r.missingOptions>0||r.extraOptions>0)).length,
      stockUntracked:published.filter(r=>r.stockUntracked).length,
      unmatched:published.filter(r=>!r.match).length}};
}
export type ShopifyReconciliation=ReturnType<typeof reconcileShopify>;
