import type {ShopifySnapshot} from "./shopify-reconciliation";
import type {OnlineProduct} from "./shopify-checkout";
import {SHOPIFY_HOST} from "./shopify-checkout";
import snapshot from "./shopify-catalog-snapshot.json";
const baseline:ShopifySnapshot=snapshot;
const api="https://8sguqy-0s.myshopify.com/api/2026-10/graphql.json";
type StorefrontVariant={id:string;sku:string|null;availableForSale:boolean;selectedOptions:{name:string;value:string}[];price:{amount:string;currencyCode:string}};
type StorefrontProduct={id:string;handle:string;title:string;variants:{nodes:StorefrontVariant[];pageInfo:{hasNextPage:boolean}}};
type StorefrontPage={data?:{products:{nodes:StorefrontProduct[];pageInfo:{hasNextPage:boolean;endCursor:string|null}}};errors?:unknown[]};
const numericId=(gid:string,kind:string)=>{const prefix="gid://shopify/"+kind+"/";if(!gid.startsWith(prefix)||!/^\d+$/.test(gid.slice(prefix.length)))throw Error("Unexpected Shopify ID");return gid.slice(prefix.length);};
let saved:{snapshot:ShopifySnapshot;expires:number}|null=null;
let inFlight:Promise<ShopifySnapshot>|null=null;
let retryAfter=0;
async function fetchSnapshot(){
 const products:ShopifySnapshot["products"]=[];let cursor:string|null=null;let currency="";
 const known=new Map(baseline.products.flatMap(p=>p.variants.map(v=>[v.id,v] as const)));
 const query="query ChannelCatalogue($after:String){products(first:15,after:$after){pageInfo{hasNextPage endCursor} nodes{id handle title variants(first:30){pageInfo{hasNextPage} nodes{id sku availableForSale selectedOptions{name value} price{amount currencyCode}}}}}}";
 for(let page=0;page<40;page++){
  const res=await fetch(api,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({query,variables:{after:cursor}}),cache:"no-store",signal:AbortSignal.timeout(8000)});
  if(!res.ok)throw Error("Shopify catalogue unavailable");
  const result=await res.json() as StorefrontPage;const group=result.data?.products;
  if(result.errors?.length||!group||!Array.isArray(group.nodes))throw Error("Shopify catalogue query unavailable");
  for(const p of group.nodes){
   if(p.variants.pageInfo.hasNextPage)throw Error("A product has more variants than the safe sync limit");
   products.push({id:numericId(p.id,"Product"),handle:p.handle,title:p.title,status:"ACTIVE",variants:p.variants.nodes.map(v=>{
    const id=numericId(v.id,"ProductVariant");if(currency&&currency!==v.price.currencyCode)throw Error("Mixed Shopify currencies");currency=v.price.currencyCode;
    if(!Number.isFinite(Number(v.price.amount)))throw Error("Invalid Shopify price");
    const prev=known.get(id);
    return {id,sku:v.sku??"",price:v.price.amount,tracked:prev?.tracked??null,inventoryPolicy:prev?.inventoryPolicy??"UNKNOWN",options:v.selectedOptions,available:v.availableForSale};
   })});
  }
  if(!group.pageInfo.hasNextPage){if(!currency||!products.length)throw Error("Empty Shopify catalogue");return {...baseline,products,currency,checkedOn:new Date().toISOString()};}
  if(!group.pageInfo.endCursor||group.pageInfo.endCursor===cursor)throw Error("Shopify paging did not advance");
  cursor=group.pageInfo.endCursor;
 }
 throw Error("Shopify paging exceeded safety limit");
}
export async function channelSnapshot(){
 const now=Date.now();
 if(saved&&saved.expires>now)return {snapshot:saved.snapshot,source:"storefront" as const,adminCheckedOn:baseline.checkedOn};
 if(retryAfter>now)return {snapshot:saved?.snapshot??baseline,source:"snapshot" as const,adminCheckedOn:baseline.checkedOn};
 try{
  if(!inFlight)inFlight=fetchSnapshot().finally(()=>{inFlight=null;});
  const fresh=await inFlight;saved={snapshot:fresh,expires:Date.now()+5*60_000};
  return {snapshot:fresh,source:"storefront" as const,adminCheckedOn:baseline.checkedOn};
 }catch{retryAfter=Date.now()+60_000;return {snapshot:saved?.snapshot??baseline,source:"snapshot" as const,adminCheckedOn:baseline.checkedOn};}
}
type AjaxProduct={id:number;handle:string;options:(string|{name:string})[];variants:{id:number;sku:string|null;available:boolean;options:string[]}[]};
const productCache=new Map<string,{data:OnlineProduct;expires:number}>();
export async function onlineProduct(handle:string):Promise<OnlineProduct>{
 if(!/^[a-z0-9][a-z0-9-]{0,79}$/.test(handle))throw Error("Invalid handle");
 const hit=productCache.get(handle);if(hit&&hit.expires>Date.now())return hit.data;
 const reply=await fetch("https://"+SHOPIFY_HOST+"/products/"+handle+".js",{headers:{Accept:"application/json"},cache:"no-store",redirect:"error",signal:AbortSignal.timeout(8000)});
 if(!reply.ok)throw Error("Shopify product is not available.");
 const p=await reply.json() as AjaxProduct;
 if(p.handle!==handle||!Number.isSafeInteger(p.id)||!Array.isArray(p.options)||!Array.isArray(p.variants))throw Error("Shopify product response is invalid.");
 const data={id:String(p.id),handle:p.handle,variants:p.variants.map(v=>{if(!Number.isSafeInteger(v.id)||!Array.isArray(v.options)||v.options.length!==p.options.length)throw Error("Shopify variants are invalid.");return {id:String(v.id),sku:v.sku??"",available:v.available===true,options:v.options.map((value,i)=>{const option=p.options[i];return {name:typeof option==="string"?option:option.name,value};})};})};
 if(productCache.size>500)productCache.clear();
 productCache.set(handle,{data,expires:Date.now()+30_000});
 return data;
}
