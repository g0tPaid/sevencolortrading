import {merchantFeed} from "@/lib/shop/model";import {products,checkoutReady} from "@/lib/shop/store";
export const runtime="nodejs";export const dynamic="force-dynamic";
export async function GET(){try{return new Response(merchantFeed(products(),checkoutReady()),{headers:{"Content-Type":"application/rss+xml; charset=utf-8","Cache-Control":"no-store"}})}catch{return new Response("Feed unavailable",{status:503,headers:{"Cache-Control":"no-store"}})}}
