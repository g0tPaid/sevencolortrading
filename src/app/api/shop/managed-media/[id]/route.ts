import {getManagedMedia} from "@/lib/shop/managed-store";
import {requireAdmin} from "@/lib/tracking/http";
export const runtime="nodejs";export const dynamic="force-dynamic";
export async function GET(req:Request,{params}:{params:Promise<{id:string}>}){
 const {id}=await params;try{
  const m=getManagedMedia(id);if(!m)return new Response(null,{status:404});
  if(!m.published){const a=await requireAdmin(req);if(!a.ok)return new Response(null,{status:404});}
  const data=new Uint8Array(m.data);const headers:Record<string,string>={"Content-Type":m.mime,"X-Content-Type-Options":"nosniff","Content-Security-Policy":"default-src 'none'; sandbox","Cache-Control":m.published?"public, max-age=300":"private, no-store","Accept-Ranges":"bytes"};
  const range=req.headers.get("range");if(range){const match=/^bytes=(\d*)-(\d*)$/.exec(range);if(!match)return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+data.length}});const start=match[1]?Number(match[1]):Math.max(0,data.length-Number(match[2]));const end=match[1]&&match[2]?Math.min(data.length-1,Number(match[2])):data.length-1;if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||start>end||end>=data.length)return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+data.length}});return new Response(data.slice(start,end+1),{status:206,headers:{...headers,"Content-Range":"bytes "+start+"-"+end+"/"+data.length,"Content-Length":String(end-start+1)}});}
  return new Response(data,{headers:{...headers,"Content-Length":String(data.length)}});
 }catch{return new Response(null,{status:404});}
}
