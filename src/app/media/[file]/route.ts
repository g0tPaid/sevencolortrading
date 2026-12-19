import {productMedia} from "@/lib/shop/product-media-data";
export const runtime="nodejs";
export async function GET(_req:Request,{params}:{params:Promise<{file:string}>}){
 const {file}=await params;const data=productMedia[file];
 if(!data)return new Response(null,{status:404});
 return new Response(Buffer.from(data,"base64"),{headers:{"Content-Type":"image/jpeg","Cache-Control":"public, max-age=86400","X-Content-Type-Options":"nosniff"}});
}
