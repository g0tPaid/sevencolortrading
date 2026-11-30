import {productFields,policyFields,type Tier,type ShippingRate,type ReturnRule,type CurrencyRate} from "./commerce";
export type Product = { id:string; title:string; description:string; image:string; price:number; stock:number; brand:string; gtin:string; mpn:string; identifierExists:boolean; approved:boolean; sourceId:string; category?:string; collections?:string[]; weight?:number; length?:number; width?:number; height?:number; tiers?:Tier[] };
export type Policies = { shipping:string; returns:string; payment:string; privacy:string; terms:string; countries:string; shippingPrice:number; approved:boolean; rates?:ShippingRate[]; returnsByMarket?:ReturnRule[]; currencies?:CurrencyRate[] };
export const emptyPolicies:Policies={shipping:"",returns:"",payment:"",privacy:"",terms:"",countries:"",shippingPrice:0,approved:false,rates:[],returnsByMarket:[],currencies:[]};
export const emptyProduct:Product={id:"",title:"",description:"",image:"",price:0,stock:0,brand:"",gtin:"",mpn:"",identifierExists:true,approved:false,sourceId:"",category:"",collections:[],weight:0,length:0,width:0,height:0,tiers:[]};
export const base="https://sourcing.center";
export function money(cents:number){return (cents/100).toFixed(2)+" USD"}
export function clean(v:unknown,max:number){return typeof v==="string"?v.trim().slice(0,max):""}
export function integer(v:unknown,min:number,max:number){if(typeof v!=="number"||!Number.isSafeInteger(v)||v<min||v>max)throw Error("Invalid numeric value");return v}
export function imageUrl(v:unknown){const u=new URL(clean(v,2000));if(u.protocol!=="https:"||u.username||u.password||u.port||!u.hostname.includes(".")||!(/\.(jpe?g|png|webp)(?:$|\?)/i.test(u.pathname+u.search)))throw Error("Use a public HTTPS JPG, PNG or WebP product image.");return u.href}
export function validateProduct(v:Record<string,unknown>):Product{
 const p={id:clean(v.id,80),title:clean(v.title,150),description:clean(v.description,5000),image:clean(v.image,2000),price:integer(v.price,0,100000000),stock:integer(v.stock,0,1000000),brand:clean(v.brand,70),gtin:clean(v.gtin,14),mpn:clean(v.mpn,70),identifierExists:v.identifierExists!==false,approved:v.approved===true,sourceId:clean(v.sourceId,20),...productFields(v)};
 if(!/^[a-z0-9][a-z0-9-]{0,79}$/.test(p.id)||!p.title)throw Error("Enter a unique lowercase SKU and product title.");
 if(p.image)p.image=imageUrl(p.image);
 if(p.gtin&&!/^(\d{8}|\d{12}|\d{13}|\d{14})$/.test(p.gtin))throw Error("Invalid GTIN length.");
 if(p.gtin){const digits=p.gtin.split("").map(Number);const check=digits.pop();const sum=digits.reverse().reduce((n,d,i)=>n+d*(i%2===0?3:1),0);if((10-sum%10)%10!==check)throw Error("Invalid GTIN checksum.");}
 if(p.approved&&(!p.description||!p.image||p.price<1||(!p.identifierExists&&(p.gtin||p.mpn||p.brand))||(p.identifierExists&&(!p.brand||(!p.gtin&&!p.mpn)))))throw Error("Reviewed products need a description, image, price and genuine identifiers (or confirmed no identifiers).");
 return p;
}
export function validatePolicies(v:Record<string,unknown>):Policies{
 const countries=clean(v.countries,300).toUpperCase().split(/[\s,]+/).filter(Boolean);
 if(countries.some(c=>!/^[A-Z]{2}$/.test(c)))throw Error("Use comma-separated two-letter country codes.");
 const p={shipping:clean(v.shipping,12000),returns:clean(v.returns,12000),payment:clean(v.payment,12000),privacy:clean(v.privacy,12000),terms:clean(v.terms,12000),countries:[...new Set(countries)].join(","),shippingPrice:integer(v.shippingPrice,0,1000000),approved:v.approved===true,...policyFields(v)};
 p.countries=p.rates.filter(x=>x.enabled).map(x=>x.country).join(",");
 if(p.approved&&(!p.countries||!p.rates.filter(x=>x.enabled).every(r=>p.returnsByMarket.some(x=>x.country===r.country))||[p.shipping,p.returns,p.payment,p.privacy,p.terms].some(x=>x.length<30)))throw Error("Complete all five actual policies and supported destinations before approval.");
 return p;
}
export type CartLine={id:string;quantity:number};
export function validateCart(v:unknown):CartLine[]{if(!Array.isArray(v)||!v.length||v.length>20)throw Error("Select 1–20 different products.");const seen=new Set<string>();return v.map(x=>{if(!x||typeof x!=="object"||typeof x.id!=="string"||!/^[a-z0-9][a-z0-9-]{0,79}$/.test(x.id)||seen.has(x.id))throw Error("Invalid or duplicate product.");seen.add(x.id);return {id:x.id,quantity:integer(x.quantity,1,100)}})}
const xmlEscapes:Record<string,string>={"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;","'":"&apos;"};
const esc=(v:unknown)=>String(v).replace(/[<>&"']/g,c=>xmlEscapes[c]||c);
export function merchantFeed(products:Product[],ready:boolean){
 const items=ready?products.filter(p=>p.approved).map(p=>"<item>"+Object.entries({id:p.id,title:p.title,description:p.description,link:base+"/shop/"+p.id,image_link:p.image,availability:p.stock>0?"in_stock":"out_of_stock",price:money(p.price),condition:"new",...(p.brand?{brand:p.brand}:{}),...(p.gtin?{gtin:p.gtin}:{}),...(p.mpn?{mpn:p.mpn}:{}),identifier_exists:p.identifierExists?"yes":"no"}).map(([k,v])=>"<g:"+k+">"+esc(v)+"</g:"+k+">").join("")+"</item>").join(""):"";
 return '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:g="http://base.google.com/ns/1.0"><channel><title>Sourcing Center Shop</title><link>'+base+'/shop</link><description>Reviewed retail products</description>'+items+'</channel></rss>';
}
export function productSchema(p:Product,ready:boolean){return {"@context":"https://schema.org","@type":"Product",name:p.title,description:p.description,image:p.image,sku:p.id,...(p.brand?{brand:{"@type":"Brand",name:p.brand}}:{}),...(p.gtin?{gtin:p.gtin}:{}),...(p.mpn?{mpn:p.mpn}:{}),...(ready?{offers:{"@type":"Offer",url:base+"/shop/"+p.id,price:(p.price/100).toFixed(2),priceCurrency:"USD",availability:"https://schema.org/"+(p.stock>0?"InStock":"OutOfStock"),itemCondition:"https://schema.org/NewCondition"}}:{})}}
