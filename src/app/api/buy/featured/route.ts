import {NextResponse} from "next/server";
import {unstable_cache} from "next/cache";
import {catalogEnabled,lookup1688} from "@/lib/catalog1688/provider";
import type {CatalogResult} from "@/lib/catalog1688/model";
export const runtime="nodejs";
export const dynamic="force-dynamic";
const categories=["运动鞋","服装","包包","配饰","耳机","家居用品","美妆工具","办公用品","运动用品","玩具"];
// Each category has its own stale-while-revalidate cache. A failed refresh leaves its previous result intact.
const categoryCache=unstable_cache(async(query:string)=>{
 const result=await lookup1688({mode:"keyword",query,page:1});
 if(!result.offers.length)throw Error("Empty featured category");
 return result;
},["buy-featured-category-v2"],{revalidate:84600});
async function featured(){
 const rows: {query:string;result:CatalogResult}[]=[];
 for(let i=0;i<categories.length;i+=2){const settled=await Promise.allSettled(categories.slice(i,i+2).map(async query=>({query,result:await categoryCache(query)})));rows.push(...settled.flatMap(r=>r.status==="fulfilled"?[r.value]:[]))}
 if(!rows.length)throw Error("No featured catalog");
 const groups=Object.fromEntries(rows.map(r=>[r.query,r.result]));
 // Round-robin so every category appears in the first screen, not just shoes.
 const offers=[] as CatalogResult["offers"];
 for(let i=0;i<20;i++)for(const row of rows){const offer=row.result.offers[i];if(offer)offers.push(offer)}
 return {offers:[...new Map(offers.map(o=>[o.id,o])).values()],rates:rows.find(r=>r.result.rates.USD)?.result.rates||rows[0].result.rates,fetchedAt:rows.map(r=>r.result.fetchedAt).sort().at(-1)!,page:1,hasMore:false,groups};
}
let pending:ReturnType<typeof featured>|undefined;let retryAfter=0;let lastUntil=0;let last:Awaited<ReturnType<typeof featured>>|undefined;
export async function GET(){if(!catalogEnabled())return NextResponse.json({ok:false},{status:503});if(last&&Date.now()<lastUntil)return NextResponse.json({ok:true,...last},{headers:{"Cache-Control":"public, max-age=300"}});if(Date.now()<retryAfter)return last?NextResponse.json({ok:true,...last},{headers:{"Cache-Control":"public, max-age=300"}}):NextResponse.json({ok:false},{status:503});try{pending??=featured().finally(()=>{pending=undefined});last=await pending;lastUntil=Date.now()+21600000;return NextResponse.json({ok:true,...last},{headers:{"Cache-Control":"public, max-age=300, stale-while-revalidate=3600"}})}catch{retryAfter=Date.now()+300000;return last?NextResponse.json({ok:true,...last},{headers:{"Cache-Control":"public, max-age=300"}}):NextResponse.json({ok:false},{status:503})}}
