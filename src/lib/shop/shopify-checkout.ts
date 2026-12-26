import type {PublicShopProduct} from "./managed-model";
export const SHOPIFY_HOST="store.sourcing.center";
export type ShopLine={id:string;size:string;color:string;qty:number};
export type OnlineVariant={id:string;sku:string;available:boolean;options:{name:string;value:string}[]};
export type OnlineProduct={id:string;handle:string;variants:OnlineVariant[]};
/** Shopify variants may add the option to the product code, such as "knit-scarf-green". */
export const skuBelongsTo=(sku:string,id:string)=>sku===id||sku.startsWith(id+"-");
const norm=(s:string)=>s.trim().toLowerCase();
const idPattern=/^[a-z0-9][a-z0-9-]{0,79}$/;
export function parseCheckoutLines(value:unknown):ShopLine[]{
 if(!Array.isArray(value)||value.length<1||value.length>12)throw Error("Select 1–12 cart lines, or request a WhatsApp quote.");
 return value.map(x=>{
   if(!x||typeof x!=="object"||typeof x.id!=="string"||!idPattern.test(x.id)||typeof x.size!=="string"||typeof x.color!=="string"||x.size.length>100||x.color.length>100||!Number.isInteger(x.qty)||x.qty<1||x.qty>100)throw Error("Invalid cart selection.");
   return {id:x.id,size:x.size,color:x.color,qty:x.qty};
 });
}
export function resolveLine(product:PublicShopProduct,line:ShopLine,online:OnlineProduct,knownId?:string){
 if(product.id!==line.id||online.handle!==product.id||(knownId&&online.id!==knownId))throw Error("The product mapping changed. Please request a quote.");
 if(line.qty<product.moq||product.tiers.some(t=>line.qty>=t.quantity))throw Error(product.name+": wholesale quantity requires a WhatsApp quote.");
 const hasSize=product.sizes.length>0,hasColor=product.colors.length>0;
 if((hasSize&&!product.sizes.includes(line.size))||(!hasSize&&line.size)||(hasColor&&!product.colors.includes(line.color))||(!hasColor&&line.color))throw Error(product.name+": select every size and colour option.");
 const local=product.variants.find(v=>v.size===line.size&&v.color===line.color);
 if(product.variants.length&&!local)throw Error(product.name+": this combination is not listed.");
 const stock=local?.stock??product.stock;
 if(stock!==null&&stock<line.qty)throw Error(product.name+": requested quantity is not available.");
 const matches=online.variants.filter(v=>{
   if(!v.available||!skuBelongsTo(v.sku,product.id)||!/^\d+$/.test(v.id))return false;
   const accepted=v.options.every(o=>["size","color","colour","title"].includes(norm(o.name))&&(norm(o.name)!=="title"||norm(o.value)==="default title"));
   if(!accepted)return false;
   const option=(names:string[])=>v.options.find(o=>names.includes(norm(o.name)))?.value??"";
   return norm(option(["size"]))===norm(line.size)&&norm(option(["color","colour"]))===norm(line.color);
 });
 if(matches.length!==1)throw Error(product.name+": the exact option is not yet available in Shopify. Use WhatsApp checkout.");
 return {id:matches[0].id,qty:line.qty};
}
export function checkoutUrl(lines:{id:string;qty:number}[]){
 const quantities=new Map<string,number>();
 for(const l of lines){
  if(!/^\d+$/.test(l.id)||!Number.isInteger(l.qty)||l.qty<1)throw Error("Invalid Shopify cart line.");
  const n=(quantities.get(l.id)??0)+l.qty;if(n>100)throw Error("For more than 100 units, use WhatsApp.");
  quantities.set(l.id,n);
 }
 if(!quantities.size)throw Error("Cart is empty.");
 return "https://"+SHOPIFY_HOST+"/cart/"+[...quantities].map(([id,qty])=>id+":"+qty).join(",")+"?ref=sourcing-center&attributes%5Bsales_channel%5D=sourcing.center";
}
