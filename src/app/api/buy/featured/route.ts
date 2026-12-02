import {NextResponse} from "next/server";
import {unstable_cache} from "next/cache";
import {catalogEnabled,lookup1688} from "@/lib/catalog1688/provider";
export const runtime="nodejs";
export const dynamic="force-dynamic";
const featured=unstable_cache(async()=>{
 const settled=await Promise.allSettled([lookup1688({mode:"keyword",query:"运动鞋",page:1}),lookup1688({mode:"keyword",query:"包包",page:1})]);
 const results=settled.flatMap(r=>r.status==="fulfilled"?[r.value]:[]);
 const offers=results.flatMap(r=>r.offers);
 if(!offers.length)throw Error("No featured catalog");
 return {offers:[...new Map(offers.map(o=>[o.id,o])).values()],rates:results[0].rates,fetchedAt:new Date().toISOString(),page:1,hasMore:false};
},["buy-featured-v1"],{revalidate:86400});
let pending:ReturnType<typeof featured>|undefined;let retryAfter=0;
export async function GET(){if(!catalogEnabled())return NextResponse.json({ok:false},{status:503});if(Date.now()<retryAfter)return NextResponse.json({ok:false},{status:503});try{pending??=featured().finally(()=>{pending=undefined});return NextResponse.json({ok:true,...await pending},{headers:{"Cache-Control":"public, max-age=300, stale-while-revalidate=3600"}})}catch{retryAfter=Date.now()+300000;return NextResponse.json({ok:false},{status:503})}}
