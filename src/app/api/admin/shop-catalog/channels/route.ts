import {requireAdmin,json} from "@/lib/tracking/http";
import {managedProducts} from "@/lib/shop/managed-store";
import {reconcileShopify} from "@/lib/shop/shopify-reconciliation";
import snapshot from "@/lib/shop/shopify-catalog-snapshot.json";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function GET(req:Request){
  const admin=await requireAdmin(req);if(!admin.ok)return admin.response;
  try{return json(reconcileShopify(managedProducts(),snapshot));}
  catch{return json({error:"Catalogue comparison unavailable."},503);}
}
