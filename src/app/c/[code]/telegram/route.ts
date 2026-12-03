import { NextResponse } from 'next/server';
export const runtime='nodejs';
export const dynamic='force-dynamic';
const headers={'Cache-Control':'private, no-store','Referrer-Policy':'no-referrer','X-Robots-Tag':'noindex, nofollow, noarchive','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; form-action 'self' https://t.me; base-uri 'none'; frame-ancestors 'none'"};
const api='https://api-production-acd5.up.railway.app/api/v1/dropship-portal/telegram';
const valid=(code:string)=>/^[A-Za-z0-9_-]{22}$/.test(code);
function page(code:string,body:string,status=200){
  const back=valid(code)?'/c/'+code:'/';
  return new NextResponse('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Telegram notifications | Sourcing Center</title><style>body{font:16px system-ui;background:#f2f5f8;color:#23303b;margin:0;padding:24px}main{max-width:440px;margin:30px auto;background:white;border:1px solid #e4e9ed;border-radius:24px;padding:26px}h1{font-size:24px}p{line-height:1.6}button{width:100%;border:0;padding:15px;border-radius:14px;font-size:16px;font-weight:700;background:#229ed9;color:#fff;cursor:pointer}button.disconnect{background:#e9eef2;color:#273846}a{color:#197eb4}.muted{color:#66747f;font-size:13px}</style></head><body><main><p><b>sourcing.center</b></p><h1>Telegram notifications</h1>'+body+'<p><a href="'+back+'">← Back to private dashboard</a></p></main></body></html>',{status,headers:{...headers,'Content-Type':'text/html; charset=utf-8'}});
}
async function call(code:string,operation:'status'|'connect'|'disconnect'){
  const r=await fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:code,operation}),cache:'no-store',redirect:'error',signal:AbortSignal.timeout(10000)});
  if(!r.ok)return null;
  return await r.json() as {connected:boolean;url?:string};
}
function unavailable(code:string){return page(code,'<p>Telegram notifications are not available for this dashboard yet.</p>',503)}
export async function GET(_request:Request,{params}:{params:Promise<{code:string}>}){
  const {code}=await params;
  if(!valid(code))return page(code,'<p>This private link is unavailable.</p>',404);
  try{
    const state=await call(code,'status');if(!state)return unavailable(code);
    return page(code,state.connected?'<p><b>Connected</b> · Your Telegram account receives invoice, order and QC photo notifications.</p><form method="post"><input type="hidden" name="operation" value="disconnect"><button class="disconnect">Disconnect Telegram</button></form>':'<p>Receive new invoices, payment updates, warehouse arrivals, shipping updates and QC photos from our official bot.</p><p class="muted">By connecting, you agree to receive these updates and have private QC photos sent to Telegram. You can disconnect here or send /stop at any time.</p><form method="post"><input type="hidden" name="operation" value="connect"><button>Connect Telegram ↗</button></form><p class="muted">Press Start when Telegram opens to finish connecting. The connection link expires after 10 minutes.</p>');
  }catch{return unavailable(code)}
}
export async function POST(request:Request,{params}:{params:Promise<{code:string}>}){
  const {code}=await params;
  const origin=request.headers.get('origin');
  if(!valid(code)||!origin||!['https://sourcing.center','https://www.sourcing.center'].includes(origin)||request.headers.get('content-type')?.split(';')[0]!=='application/x-www-form-urlencoded')return page(code,'<p>Invalid request. Reopen your private dashboard.</p>',403);
  try{
    const data=await request.text();if(data.length>256)return page(code,'<p>Invalid request.</p>',400);
    const operation=new URLSearchParams(data).get('operation');
    if(operation!=='connect'&&operation!=='disconnect')return page(code,'<p>Invalid request.</p>',400);
    const result=await call(code,operation);if(!result)return unavailable(code);
    if(operation==='connect'&&!result.connected){
      if(!result.url||!/^https:\/\/t\.me\/SourcingCenterbot\?start=[A-Za-z0-9_-]{43}$/.test(result.url))return unavailable(code);
      return new NextResponse(null,{status:303,headers:{...headers,Location:result.url}});
    }
    return new NextResponse(null,{status:303,headers:{...headers,Location:'/c/'+code+'/telegram'}});
  }catch{return unavailable(code)}
}
