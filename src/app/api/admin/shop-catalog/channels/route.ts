import {requireAdmin,json} from "@/lib/tracking/http";
import {managedProducts} from "@/lib/shop/managed-store";
import {reconcileShopify} from "@/lib/shop/shopify-reconciliation";
import {channelSnapshot} from "@/lib/shop/shopify-public";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function GET(req:Request){
  const admin=await requireAdmin(req);if(!admin.ok)return admin.response;
  try{const live=await channelSnapshot();return json({...reconcileShopify(managedProducts(),live.snapshot),source:live.source,adminCheckedOn:live.adminCheckedOn});}
  catch{return json({error:"Catalogue comparison unavailable."},503);}
}
