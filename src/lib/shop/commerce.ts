import {clean,integer,type Product,type Policies} from "./model";
export const collections=["Trending Products","New Arrivals","Best Sellers","Wholesale Deals","Electronics & Accessories","Home & Living","Fashion & Accessories"] as const;
export type Tier={min:number;price:number};
export type ShippingRate={country:string;enabled:boolean;rate:number;base:number;step:number;minimum:number;divisor:number;days:string};
export type ReturnRule={country:string;category:string;terms:string};
export type CurrencyRate={code:string;perUsd:number};
export const currencyCodes=["USD","AED","CNY","EUR","GBP","CAD","AUD","NZD","SAR","QAR","OMR","KWD","BHD","JPY","INR","SGD","HKD","CHF","SEK","NOK","DKK","PLN"] as const;
function rows(v:unknown,max:number){if(v===undefined)return [];if(!Array.isArray(v)||v.length>max||v.some(x=>!x||typeof x!=="object"||Array.isArray(x)))throw Error("Invalid configuration rows");return v as Record<string,unknown>[]}
export function productFields(v:Record<string,unknown>){const tiers=rows(v.tiers,12).map(x=>({min:integer(x.min,2,100),price:integer(x.price,1,100000000)})).sort((a,b)=>a.min-b.min);const price=integer(v.price,0,100000000);if(tiers.some((x,i)=>x.price>=(i?tiers[i-1].price:price)||(i>0&&x.min===tiers[i-1].min)))throw Error("Wholesale tiers must have unique increasing quantities and decreasing unit prices.");
 const category=clean(v.category,100);const tags=Array.isArray(v.collections)?[...new Set(v.collections.filter((x):x is string=>typeof x==="string"&&(collections as readonly string[]).includes(x)))]:[];
 return {category,collections:tags,weight:integer(v.weight??0,0,1000000),length:integer(v.length??0,0,100000),width:integer(v.width??0,0,100000),height:integer(v.height??0,0,100000),tiers};
}
export function policyFields(v:Record<string,unknown>){
 const rates=rows(v.rates,249).map(x=>{const country=clean(x.country,2).toUpperCase();if(!/^[A-Z]{2}$/.test(country))throw Error("Enter a two-letter country code.");return {country,enabled:x.enabled===true,rate:integer(x.rate,0,10000000),base:integer(x.base,0,10000000),step:integer(x.step,1,1000000),minimum:integer(x.minimum,0,1000000),divisor:integer(x.divisor,1000,100000),days:clean(x.days,100)}});
 if(new Set(rates.map(x=>x.country)).size!==rates.length)throw Error("Only one manual rate per country.");
 if(rates.some(x=>x.enabled&&!x.days))throw Error("Enter a delivery estimate for each enabled destination.");
 const returnsByMarket=rows(v.returnsByMarket,500).map(x=>{const country=clean(x.country,2).toUpperCase(),category=clean(x.category,100),terms=clean(x.terms,4000);if(!/^[A-Z]{2}$/.test(country)||!category||terms.length<20)throw Error("Return rule needs country, category and actual terms.");return {country,category,terms}});
 if(new Set(returnsByMarket.map(x=>x.country+"|"+x.category.toLowerCase())).size!==returnsByMarket.length)throw Error("Duplicate return rule.");
 const currencies=rows(v.currencies,30).map(x=>{const code=clean(x.code,3).toUpperCase();const perUsd=x.perUsd;if(code==="USD"||!(currencyCodes as readonly string[]).includes(code)||typeof perUsd!=="number"||!Number.isFinite(perUsd)||perUsd<=0||perUsd>100000)throw Error("Invalid currency conversion rate.");return {code,perUsd}});
 if(new Set(currencies.map(x=>x.code)).size!==currencies.length)throw Error("Duplicate currency.");
 return {rates,returnsByMarket,currencies};
}
export function unitPrice(p:Product,quantity:number){return (p.tiers??[]).reduce((price,t)=>quantity>=t.min?t.price:price,p.price)}
export function enabledRates(p:Policies){return (p.rates??[]).filter(x=>x.enabled)}
export function returnRule(p:Policies,country:string,category:string){const a=(p.returnsByMarket??[]).filter(x=>x.country===country);return a.find(x=>x.category.toLowerCase()===category.toLowerCase())??a.find(x=>x.category==="*")}
export function shippingQuote(lines:{product:Product;quantity:number}[],p:Policies,country:string){
 const r=enabledRates(p).find(x=>x.country===country);if(!r)return null;
 let actual=0,volume=0,chargeable=0;
 for(const l of lines){const x=l.product;if(!x.weight||!x.length||!x.width||!x.height||!x.category||!returnRule(p,country,x.category))return null;const vg=Math.ceil(x.length*x.width*x.height/r.divisor);actual+=x.weight*l.quantity;volume+=vg*l.quantity;chargeable+=Math.max(x.weight,vg)*l.quantity}
 const grams=Math.ceil(Math.max(chargeable,r.minimum)/r.step)*r.step;const cents=r.base+Math.ceil(grams*r.rate/1000);if(!Number.isSafeInteger(cents)||cents>100000000)return null;
 return {cents,actual,volume,grams,days:r.days,country};
}
export function countryName(code:string){try{return new Intl.DisplayNames(["en"],{type:"region"}).of(code)||code}catch{return code}}
