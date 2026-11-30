import {merchantFeed} from "@/lib/shop/model";import {products,checkoutReady} from "@/lib/shop/store";
export const runtime="nodejs";export const dynamic="force-dynamic";
export async function GET(){try{return new Response(merchantFeed(products().filter(p=>p.category&&p.weight&&p.length&&p.width&&p.height),checkoutReady()&&process.env.SHOP_MERCHANT_VERIFIED==="true"),{headers:{"Content-Type":"application/rss+xml; charset=utf-8","Cache-Control":"no-store"}})}catch{return new Response("Feed unavailable",{status:503,headers:{"Cache-Control":"no-store"}})}}
