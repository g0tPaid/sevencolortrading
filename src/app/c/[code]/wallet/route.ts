export const runtime='nodejs';
export const dynamic='force-dynamic';
const api='https://api-production-acd5.up.railway.app/api/v1/dropship-portal/wallet';
const badge='https://developers.google.com/static/wallet/images/branding/temp-wallet-primary.png';
const valid=(code:string)=>/^[A-Za-z0-9_-]{22}$/.test(code);
const enabled=()=>process.env.GOOGLE_WALLET_PORTAL_ENABLED==='true';
const headers={'Cache-Control':'private, no-store','Referrer-Policy':'no-referrer','X-Robots-Tag':'noindex, nofollow, noarchive','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; img-src https://developers.google.com; form-action 'self' https://pay.google.com; base-uri 'none'; frame-ancestors 'none'"};
function page(code:string,body:string,status=200){
 const back=valid(code)?'/c/'+code:'/';
 return new Response('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Membership card | Sourcing Center</title><style>body{font:16px system-ui;background:#f4f4f5;color:#232327;margin:0;padding:24px}main{max-width:460px;margin:36px auto;background:#fff;border:1px solid #e5e5e8;border-radius:22px;padding:24px}h1{font-size:25px}p{line-height:1.55}a{color:#a72543}button{background:none;padding:8px;border:0;cursor:pointer}img{display:block;width:230px;height:auto;max-width:100%}</style></head><body><main><p><strong>sourcing.center</strong></p><h1>Membership card</h1>'+body+'<p><a href="'+back+'">Back to private dashboard</a></p></main></body></html>',{status,headers:{...headers,'Content-Type':'text/html; charset=utf-8'}});
}
function unavailable(code:string,status=503){return page(code,'<p>Google Wallet membership cards are not available for this dashboard yet.</p>',status);}
async function call(code:string,operation:'status'|'save'){
 return fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:code,operation}),cache:'no-store',redirect:'error',signal:AbortSignal.timeout(55000)});
}
export async function GET(_request:Request,{params}:{params:Promise<{code:string}>}){
 const {code}=await params;
 if(!valid(code)||!enabled())return unavailable(code,404);
 try{
  const r=await call(code,'status');
  if(!r.ok)return unavailable(code,r.status===404?404:503);
  const data=await r.json() as {enabled?:boolean};
  if(data.enabled!==true)return unavailable(code);
  return page(code,'<p>Save your current Sourcing Center membership card to Google Wallet. Your name, member ID and tier will be shared with Google Wallet to create your pass.</p><form method="post"><input type="hidden" name="operation" value="save"><button type="submit" aria-label="Add to Google Wallet"><img src="'+badge+'" alt="Add to Google Wallet" referrerpolicy="no-referrer"></button></form>');
 }catch{return unavailable(code);}
}
export async function POST(request:Request,{params}:{params:Promise<{code:string}>}){
 const {code}=await params;
 if(!valid(code)||!enabled())return unavailable(code,404);
 const origin=request.headers.get('origin');
 if(!origin||!['https://sourcing.center','https://www.sourcing.center'].includes(origin)||request.headers.get('content-type')?.split(';')[0]!=='application/x-www-form-urlencoded')return page(code,'<p>Invalid request. Reopen your private dashboard.</p>',403);
 try{
  const data=await request.text();
  if(data!=='operation=save')return page(code,'<p>Invalid request.</p>',400);
  const r=await call(code,'save');
  if(!r.ok)return unavailable(code,r.status===404?404:503);
  const result=await r.json() as {url?:string;test?:boolean};
  if(result.test!==false||!result.url||!/^https:\/\/pay\.google\.com\/gp\/v\/save\/[A-Za-z0-9_.-]+$/.test(result.url))return unavailable(code);
  return new Response(null,{status:303,headers:{...headers,Location:result.url}});
 }catch{return unavailable(code);}
}
