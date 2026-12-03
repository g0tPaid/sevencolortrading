export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const api = 'https://api-production-acd5.up.railway.app/api/v1/dropship-portal/profile';
const headers = {
  'Content-Type': 'text/html; charset=utf-8',
  'Cache-Control': 'private, no-store',
  'Referrer-Policy': 'same-origin',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'X-Content-Type-Options': 'nosniff',
  'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
};
const fields = [
  {key:'line1', label:'Address line 1', autocomplete:'address-line1', required:true, max:250},
  {key:'line2', label:'Address line 2 (optional)', autocomplete:'address-line2', required:false, max:250},
  {key:'city', label:'City', autocomplete:'address-level2', required:false, max:250},
  {key:'state', label:'State / province', autocomplete:'address-level1', required:false, max:250},
  {key:'postalCode', label:'Postal / ZIP code', autocomplete:'postal-code', required:false, max:40},
  {key:'country', label:'Country', autocomplete:'country-name', required:true, max:250},
] as const;
type Address = Record<string,string>;
type Profile = {name:string; phone?:string|null; alternatePhone?:string|null; address:Address};
const valid = (code:string) => /^[A-Za-z0-9_-]{22}$/.test(code);
const escape = (value:unknown) => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c] ?? c));
const css = 'html{color-scheme:light}body{margin:0;background:#f2f3f7;color:#24252c;font:15px system-ui,-apple-system,sans-serif}main{box-sizing:border-box;width:min(100%,520px);margin:auto;padding:22px 16px 36px}a{color:#a72543;text-decoration:none;font-weight:650}header{display:flex;align-items:center;justify-content:space-between;margin:4px 0 22px}header strong{font-size:14px;color:#a72543}h1{font-size:28px;margin:0 0 6px;letter-spacing:-.5px}h2{font-size:17px;margin:0 0 12px}p{line-height:1.5;margin:6px 0 14px;color:#666671}.card{background:#fff;border:1px solid #fff;box-shadow:0 4px 22px #24243512;border-radius:20px;padding:18px;margin:15px 0}.name{font-size:19px;font-weight:750;overflow-wrap:anywhere}.eyebrow{font-size:11px;color:#72727e;font-weight:650;text-transform:uppercase;letter-spacing:1px;margin-bottom:7px}.address{white-space:pre-line;overflow-wrap:anywhere;line-height:1.6;color:#464751;margin-bottom:16px}label{display:block;font-size:13px;font-weight:650;margin:12px 0 6px}input{box-sizing:border-box;width:100%;padding:12px;border:1px solid #dedfe6;border-radius:11px;background:#fafafd;color:#24252c;font:16px system-ui}input:focus{outline:2px solid #a72543;outline-offset:1px}button{margin-top:19px;width:100%;padding:14px;background:#a72543;color:#fff;border:0;border-radius:13px;font:700 15px system-ui;cursor:pointer}.notice{padding:12px 15px;border-radius:12px;background:#e7f4eb;color:#21623e}.error{background:#fbe9ed;color:#8d2442}.small{font-size:12px}.row{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media(max-width:350px){.row{grid-template-columns:1fr}}';
function page(code:string, body:string, status=200) {
  const back=valid(code)?'/c/'+code:'/';
  return new Response('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>My profile | Sourcing Center</title><style>'+css+'</style></head><body><main><header><a href="'+back+'">← Dashboard</a><strong>sourcing.center</strong></header><h1>My profile</h1>'+body+'</main></body></html>',{status,headers});
}
function render(code:string,profile:Profile,saved:string|null=null) {
  const address=profile.address;
  const current=[address.line1,address.line2,[address.city,address.state,address.postalCode].filter(Boolean).join(', '),address.country].filter(Boolean).join('\n');
  const inputs=fields.map(f=>'<div><label for="'+f.key+'">'+f.label+(f.required?' *':'')+'</label><input id="'+f.key+'" name="'+f.key+'" autocomplete="'+f.autocomplete+'" value="'+escape(address[f.key])+'" maxlength="'+f.max+'"'+(f.required?' required':'')+'></div>');
  return page(code,'<p>Manage your customer details and billing address.</p>'+(saved==='1'?'<p role="status" class="notice">Your address has been saved.</p>':saved==='contact'?'<p role="status" class="notice">Your contact details have been saved.</p>':'')+'<section class="card"><h2>Contact details</h2><form method="post" action="/c/'+code+'/profile"><input type="hidden" name="operation" value="contact"><label for="name">Customer name *</label><input id="name" name="name" autocomplete="name" value="'+escape(profile.name)+'" maxlength="150" required><label for="primary-phone">Primary phone</label><input id="primary-phone" type="tel" value="'+escape(profile.phone||'Not saved')+'" readonly><label for="alternatePhone">Additional phone (optional)</label><input id="alternatePhone" name="alternatePhone" type="tel" autocomplete="tel" placeholder="+971 50 123 4567" value="'+escape(profile.alternatePhone)+'" maxlength="40"><p class="small">Use the international country code. Your primary phone and messaging connections will not change.</p><button type="submit">Save contact details</button></form></section><section class="card"><h2>Billing address</h2><div class="address">'+(current?escape(current):'No address saved yet. Enter your address below.')+'</div><form method="post" action="/c/'+code+'/profile">'+inputs[0]+inputs[1]+'<div class="row">'+inputs[2]+inputs[3]+'</div><div class="row">'+inputs[4]+inputs[5]+'</div><button type="submit">Save address</button><p class="small">Your address is saved directly to your customer record. It does not change the delivery address on existing orders.</p></form></section>');
}
async function call(code:string,operation:'read'|'save'|'save-contact',address?:Address) {
  return fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:code,operation,address}),cache:'no-store',redirect:'error',signal:AbortSignal.timeout(12000)});
}
function unavailable(code:string,status=503) {
  return page(code,'<p class="notice error">'+(status===404?'This private link is unavailable.':'Your profile is temporarily unavailable. Please try again.')+'</p>',status);
}
export async function GET(request:Request,{params}:{params:Promise<{code:string}>}) {
  const {code}=await params;
  if(!valid(code))return unavailable(code,404);
  if(/WhatsApp|facebookexternalhit|Facebot|Twitterbot|TelegramBot|Slackbot|Discordbot|LinkedInBot|SkypeUriPreview|Googlebot|bingbot|Applebot|preview/i.test(request.headers.get('user-agent')||''))return page(code,'<p>Open your private dashboard in your browser.</p>');
  try {
    const r=await call(code,'read');
    if(!r.ok)return unavailable(code,r.status===404?404:503);
    const profile=await r.json() as Profile;
    if(typeof profile.name!=='string'||!profile.address||typeof profile.address!=='object')return unavailable(code);
    return render(code,profile,new URL(request.url).searchParams.get('saved'));
  } catch {return unavailable(code);}
}
export async function POST(request:Request,{params}:{params:Promise<{code:string}>}) {
  const {code}=await params;
  const origin=request.headers.get('origin');
  if(!valid(code))return unavailable(code,404);
  if(!origin||!['https://sourcing.center','https://www.sourcing.center'].includes(origin)||request.headers.get('content-type')?.split(';')[0]!=='application/x-www-form-urlencoded')return page(code,'<p class="notice error">Invalid request. Reopen your profile.</p>',403);
  try {
    const raw=await request.text();
    if(raw.length>20000)return page(code,'<p class="notice error">Address is too long. Please try again.</p>',400);
    const data=new URLSearchParams(raw),address:Address={};
    if(data.get('operation')==='contact'){
      const name=data.get('name'), phone=data.get('alternatePhone');
      const validPhone=phone?.replace(/[ ()-]/g,'')??'';
      if(data.getAll('operation').length!==1||data.getAll('name').length!==1||data.getAll('alternatePhone').length!==1||!name?.trim()||name.length>150||/[\u0000-\u001f\u007f]/.test(name)||phone===null||phone.length>40||/[\u0000-\u001f\u007f]/.test(phone)||(validPhone&&!/^\+[1-9]\d{6,14}$/.test(validPhone)))return page(code,'<p class="notice error">Enter your name and a valid additional phone with international country code (or leave the phone empty).</p><a href="/c/'+code+'/profile">Return to profile</a>',400);
      const r=await call(code,'save-contact',{name:name.trim(),alternatePhone:validPhone});
      if(!r.ok)return unavailable(code,r.status===404?404:503);
      return new Response(null,{status:303,headers:{...headers,Location:'/c/'+code+'/profile?saved=contact'}});
    }
    for(const f of fields){
      const value=data.get(f.key);
      if(value===null||data.getAll(f.key).length!==1||value.length>f.max||(f.required&&!value.trim())||/[\u0000-\u001f\u007f]/.test(value))return page(code,'<p class="notice error">Please enter a valid address, including address line 1 and country.</p><a href="/c/'+code+'/profile">Return to profile</a>',400);
      address[f.key]=value.trim();
    }
    const r=await call(code,'save',address);
    if(!r.ok)return unavailable(code,r.status===404?404:503);
    return new Response(null,{status:303,headers:{...headers,Location:'/c/'+code+'/profile?saved=1'}});
  }catch{return unavailable(code);}
}
