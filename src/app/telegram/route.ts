import { randomBytes } from 'node:crypto';

export const dynamic = 'force-dynamic';
const privacy = {
  'Cache-Control': 'private, no-store, max-age=0',
  'Referrer-Policy': 'no-referrer',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'X-Content-Type-Options': 'nosniff',
};

export function GET() {
  const nonce = randomBytes(18).toString('base64');
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Sourcing Center | Telegram</title>
<script src="https://telegram.org/js/telegram-web-app.js?65"></script>
<style nonce="${nonce}">
*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 90% 5%,#f8e2e1,transparent 45%),#f4f5f8;color:#18202c;font:15px/1.6 system-ui,sans-serif;min-height:100vh;padding:calc(22px + env(safe-area-inset-top)) 18px calc(22px + env(safe-area-inset-bottom));display:grid;place-items:center}main{width:100%;max-width:460px}.brand{display:flex;justify-content:center;margin:0 0 24px}.brand img{width:180px;max-height:88px;object-fit:contain}.panel{border:1px solid #fff;border-radius:26px;background:rgba(255,255,255,.88);box-shadow:0 12px 40px #1722380b;padding:26px 22px;text-align:center}.mark{display:grid;place-items:center;width:54px;height:54px;border-radius:18px;background:#f8e9e8;color:#aa302e;margin:auto;font-size:24px;font-weight:700}.tag{font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:#777;font-weight:700;margin-top:17px}h1{font-size:25px;line-height:1.2;margin:10px 0}p{color:#596270;margin:12px 0 20px}button,a.action{font:inherit;font-weight:650;border:0;border-radius:13px;text-align:center;padding:13px 10px;display:block;width:100%;text-decoration:none;cursor:pointer}button{background:#a9232b;color:#fff}button:disabled{opacity:.5;cursor:wait}a.action{background:#eef0f4;color:#242a34}.actions{display:grid;gap:9px;margin-top:18px}.footer{text-align:center;color:#707987;font-size:12px;margin-top:20px}.spinner{width:24px;height:24px;border:3px solid #edd1d0;border-top-color:#a9232b;border-radius:50%;margin:18px auto;animation:spin .8s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}[hidden]{display:none!important}@media(prefers-reduced-motion:reduce){.spinner{animation:none}}
</style></head><body><main><div class="brand"><img src="/sourcing-center-logo.png" alt="Sourcing Center"></div>
<section class="panel"><div class="mark" aria-hidden="true">7</div><div class="tag">Your China sourcing partner</div>
<h1 id="heading">Your customer dashboard</h1><p id="status" role="status" aria-live="polite">Connecting securely to Telegram…</p><div id="loading" class="spinner" aria-hidden="true"></div>
<button id="retry" hidden>Try again</button><div class="actions" id="guest" hidden><a class="action" href="/contact">Request a quote</a><a class="action" href="/track">Track a shipment</a><a class="action" href="https://t.me/SourcingCenterbot" id="chat">Open Telegram bot</a></div>
</section><div class="footer">Sourcing Center · Secure customer access</div></main>
<script nonce="${nonce}">
(function(){
const app=window.Telegram&&window.Telegram.WebApp;
const status=document.getElementById('status'),heading=document.getElementById('heading'),loading=document.getElementById('loading'),retry=document.getElementById('retry'),guest=document.getElementById('guest');
function show(title,message,canRetry){heading.textContent=title;status.textContent=message;loading.hidden=true;retry.hidden=!canRetry;guest.hidden=false;}
async function connect(){
if(!app||!app.initData){show('Open in Telegram','Open @SourcingCenterbot in Telegram to securely access your account.',false);return;}
loading.hidden=false;retry.hidden=true;guest.hidden=true;status.textContent='Verifying your Telegram account…';
try{
const r=await fetch('/telegram',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:app.initData}),cache:'no-store',credentials:'same-origin',signal:AbortSignal.timeout(15000)});
const result=await r.json();
if(r.ok&&result.state==='connected'&&/^\\/c\\/[A-Za-z0-9_-]{22}$/.test(result.path)){location.replace(result.path);return;}
if(r.ok&&result.state==='unlinked'){show('Connect your account','Already a customer? Open your existing private dashboard, select Connect Telegram and press Start in the bot. Then reopen this app. New customers can request a quote below.',true);return;}
if(r.status===401){show('Session expired','Close this Mini App and open it again from Telegram to refresh your secure session.',false);return;}
show('Temporarily unavailable','We could not connect to your dashboard. Please try again.',true);
}catch{show('Temporarily unavailable','Check your connection and try again.',true);}
}
retry.addEventListener('click',connect);
document.getElementById('chat').addEventListener('click',function(e){if(app&&app.initData&&typeof app.openTelegramLink==='function'){e.preventDefault();app.openTelegramLink(this.href);}});
if(app&&app.initData){try{app.ready();app.expand();app.setHeaderColor('#f4f5f8');app.setBackgroundColor('#f4f5f8');}catch{}}
connect();
})();
</script></body></html>`;
  return new Response(html, {headers: {...privacy, 'Content-Type':'text/html; charset=utf-8',
    'Content-Security-Policy': "default-src 'none'; script-src https://telegram.org 'nonce-" + nonce + "'; style-src 'nonce-" + nonce + "'; img-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'self' https://web.telegram.org https://*.telegram.org"}});
}

export async function POST(request: Request) {
  const reply = (state: string, status: number) => Response.json({state},{status,headers:privacy});
  if (request.headers.get('origin') !== 'https://sourcing.center' ||
      request.headers.get('content-type')?.split(';')[0] !== 'application/json') return reply('unauthorized',403);
  try {
    if(Number(request.headers.get('content-length') || 0)>16384) return reply('invalid',413);
    const reader=request.body?.getReader();
    if(!reader) return reply('invalid',400);
    const decoder=new TextDecoder();let raw='',size=0;
    for(;;){const {value,done}=await reader.read();if(done)break;size+=value.byteLength;if(size>16384){await reader.cancel();return reply('invalid',413);}raw+=decoder.decode(value,{stream:true});}
    raw+=decoder.decode();
    const {initData}=JSON.parse(raw);
    if(typeof initData!=='string'||initData.length>8192||!initData) return reply('unauthorized',401);
    const upstream=await fetch('https://api-production-acd5.up.railway.app/api/v1/telegram/mini-app',{
      method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData}),redirect:'error',cache:'no-store',signal:AbortSignal.timeout(12000),
    });
    if(upstream.status===401) return reply('unauthorized',401);
    if(!upstream.ok) return reply('unavailable',503);
    const result=await upstream.json();
    if(result.state==='connected'&&typeof result.path==='string'&&/^\/c\/[A-Za-z0-9_-]{22}$/.test(result.path))
      return Response.json({state:'connected',path:result.path},{headers:privacy});
    return result.state==='unlinked'?reply('unlinked',200):reply('unavailable',503);
  } catch { return reply('unavailable',503); }
}
