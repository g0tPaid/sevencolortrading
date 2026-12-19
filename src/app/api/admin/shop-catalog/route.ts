import {requireAdmin,sameOrigin,readJson,json} from "@/lib/tracking/http";
import {managedProducts,saveManaged,importManaged,bulkManaged,addManagedMedia} from "@/lib/shop/managed-store";
import sharp from "sharp";
export const runtime="nodejs";export const dynamic="force-dynamic";
export async function GET(req:Request){const a=await requireAdmin(req);if(!a.ok)return a.response;try{return json({products:managedProducts()});}catch{return json({error:"Catalogue storage unavailable."},503);}}
export async function POST(req:Request){
 const a=await requireAdmin(req);if(!a.ok)return a.response;if(!sameOrigin(req))return json({error:"Invalid origin"},403);
 try{
  if(req.headers.get("content-type")?.includes("multipart/form-data")){
   const length=Number(req.headers.get("content-length"));if(!Number.isFinite(length)||length<=0||length>22*1024*1024)throw Error("Upload one file at a time (maximum 20 MB).");
   const fd=await req.formData();const f=fd.get("file");if(!(f instanceof File)||!f.size||f.size>20*1024*1024)throw Error("Select an image or MP4/WebM video under 20 MB.");
   const data=Buffer.from(await f.arrayBuffer());
   if(f.type==="video/mp4"||f.type==="video/webm"){const mp4=data.length>12&&data.subarray(4,8).toString()==="ftyp",webm=data.length>4&&data.subarray(0,4).equals(Buffer.from([0x1a,0x45,0xdf,0xa3]));if((f.type==="video/mp4"&&!mp4)||(f.type==="video/webm"&&!webm))throw Error("Invalid video format.");return json({media:{url:addManagedMedia(f.type,data),kind:"video"}});}
   if(!["image/jpeg","image/png","image/webp","image/avif"].includes(f.type)||f.size>10*1024*1024)throw Error("Use JPG, PNG, WebP or AVIF under 10 MB.");
   const image=await sharp(data,{limitInputPixels:40000000}).rotate().resize({width:1600,height:1600,fit:"inside",withoutEnlargement:true}).webp({quality:86}).toBuffer();
   return json({media:{url:addManagedMedia("image/webp",image),kind:"image"}});
  }
  const v=await readJson(req,2000000);
  if(v.action==="save"&&v.product&&typeof v.product==="object"&&!Array.isArray(v.product))return json({product:saveManaged(v.product as Record<string,unknown>)});
  if(v.action==="bulk")return json({products:bulkManaged(v.selection,v.percent,v.status)});
  if(v.action==="import"&&Array.isArray(v.products))return json({products:importManaged(v.products)});
  return json({error:"Unknown action"},400);
 }catch(e){return json({error:e instanceof Error?e.message.slice(0,220):"Unable to save catalogue."},400);}
}
