// Presentation-only enhancement of the authorized upstream dashboard.
const icons={Profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>'};
const svg=(path:string)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';
const tiers:Record<string,string>={bronze:'Bronze',silver:'Silver',gold:'Gold',platinum:'Platinum'};
function membership(tier:string){
  const label=tiers[tier];
  const benefits=['Private customer dashboard','Order and shipment updates','Access to invoices and quality-control photos'];
  return '<div id="portal-profile" class="customer-tier-line sc-member-anchor"><details class="sc-membership sc-tier-'+tier+' wallet-details" data-order="membership-benefits"><summary class="sc-flag-badge" aria-label="'+label+' membership — view benefits"><span class="sc-flag-face" aria-hidden="true"><svg class="sc-flag-crown" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 7.5 8.5 11 12 4.5 15.5 11 20 7.5 18 17H6Z"/><rect x="6" y="18.5" width="12" height="1.5" rx=".65"/><circle cx="4" cy="6.5" r="1.4"/><circle cx="12" cy="3.5" r="1.4"/><circle cx="20" cy="6.5" r="1.4"/></svg><strong>'+label.toUpperCase()+'</strong><small>MEMBER</small></span></summary><div class="sc-member-benefits"><p>'+label+' membership · Sourcing Center</p>'+benefits.map(b=>'<div>'+svg('<path d="m5 12 4 4L19 6"/>')+b+'</div>').join('')+'</div></details></div>';
}
const styles=[
'.sc-member-anchor{width:min(100%,430px);margin:2px auto 6px!important}',
'.sc-profile-link{display:inline-flex;align-items:center;gap:4px;color:#8e1744;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:0;line-height:1.3;margin-top:5px;padding:4px 8px;border-radius:8px}.sc-profile-link svg{width:13px;height:13px}.sc-profile-link:focus-visible{outline:2px solid #a72543}',
'.sc-membership{width:100%;box-sizing:border-box;text-align:center;border:0;background:none;box-shadow:none;overflow:visible;color:var(--sc-ink)}',
'.sc-tier-bronze{--sc-a:#e2ae8c;--sc-b:#f9e5d4;--sc-c:#c98b65;--sc-ink:#62341f;--sc-edge:#b67c55;--sc-glint:#fff1e6;--sc-crown:#94502c}',
'.sc-tier-silver{--sc-a:#c0c5ca;--sc-b:#f7f8fa;--sc-c:#9fa8b4;--sc-ink:#364353;--sc-edge:#9ca4b0;--sc-glint:#fff;--sc-crown:#596575}',
'.sc-tier-gold{--sc-a:#d6a43d;--sc-b:#fff1ba;--sc-c:#d8a637;--sc-ink:#69450d;--sc-edge:#b98824;--sc-glint:#fff9db;--sc-crown:#9b6b14}',
'.sc-tier-platinum{--sc-a:#65738b;--sc-b:#929db1;--sc-c:#344158;--sc-ink:#fff;--sc-edge:#35435c;--sc-glint:#bac5d6;--sc-crown:#f1f5ff}',
'.sc-membership summary.sc-flag-badge{display:block!important;width:112px;max-width:100%;height:88px;min-height:0;margin:0 auto;box-sizing:border-box;padding:0!important;cursor:pointer;list-style:none;background:none;color:inherit!important;border:0!important;border-radius:5px;filter:drop-shadow(0 3px 3px #30323d26)}',
'.sc-membership summary::-webkit-details-marker{display:none}',
'.sc-membership .sc-flag-face{isolation:isolate;position:relative;width:100%;height:100%;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:2px;padding:9px 3px 12px;clip-path:polygon(0 0,100% 0,100% 100%,50% 86%,0 100%);border-radius:6px 6px 0 0;background:var(--sc-edge)}',
'.sc-flag-face::before,.sc-flag-face::after{content:"";position:absolute;z-index:-1;pointer-events:none;clip-path:polygon(0 0,100% 0,100% 100%,50% 86%,0 100%);border-radius:4px 4px 0 0}',
'.sc-flag-face::before{inset:1px;background:linear-gradient(150deg,var(--sc-glint),var(--sc-a) 45%,var(--sc-glint) 65%,var(--sc-c))}',
'.sc-flag-face::after{inset:2px;background:linear-gradient(135deg,var(--sc-b),var(--sc-a) 58%,var(--sc-c))}',
'.sc-flag-face .sc-flag-crown{display:block;width:23px;height:23px;color:var(--sc-crown);flex:none;filter:drop-shadow(0 1px 0 var(--sc-glint))}',
'.sc-flag-face strong{display:block;font-size:12px;font-weight:800;letter-spacing:.25px;line-height:1.2;color:var(--sc-ink)}',
'.sc-flag-face small{display:block;font-size:9px;font-weight:700;letter-spacing:1.1px;line-height:1.2;color:var(--sc-ink)}',
'.sc-membership summary:focus-visible{outline:2px solid #a72543;outline-offset:3px}',
'.sc-membership[open] .sc-member-benefits{margin:8px auto 0;border-radius:12px;text-align:left}',
'.sc-member-benefits{border-top:1px solid #ffffff96;background:#ffffffe8;padding:10px 15px;font-size:12px;color:#3f4855}',
'.sc-member-benefits p{font-size:11px;margin:0 0 8px;font-weight:650}',
'.sc-member-benefits>div{display:flex;gap:8px;align-items:center;margin:7px 0}',
'.sc-member-benefits svg{width:15px;height:15px;color:#23844d;flex:none}',
'.sc-support-panel{margin:20px 0 12px;padding:15px;border:1px solid #e5e7eb;border-radius:18px;background:#fff;text-align:center}',
'.sc-support-panel h2{margin:0 0 7px;font-size:16px}',
'.sc-support-panel p{font-size:12px;color:#626672;margin:7px 0 12px}',
'.sc-support-panel a.sc-contact{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:40px;border-radius:12px;padding:4px 14px;background:#16894f;color:white;text-decoration:none;font-size:13px;font-weight:700}',
'.sc-support-panel a.sc-contact svg{width:18px;height:18px}'
].join('\n');
function footer(code:string,telegramEnabled:boolean){
 return '<section id="portal-support" class="sc-support-panel"><h2>Customer support</h2><p>Contact your sourcing team</p>'+(telegramEnabled?'<a class="sc-contact" style="background:#229ed9" href="/c/'+code+'/telegram">'+svg('<path d="m22 3-7 19-4-9-9-4 20-6ZM11 13 22 3"/>')+'Manage Telegram</a>':'')+'</section>';
}
type Replacement={marker:string;replace:(v:string)=>string;done:boolean};
function replacements(code:string,telegramEnabled:boolean):Replacement[]{
 const rules:Replacement[]=[
 {marker:'</style>',replace:v=>styles+v,done:false},
 {marker:'</h1>',replace:v=>'<br><a class="sc-profile-link" href="/c/'+code+'/profile">'+svg(icons.Profile)+'Edit profile</a>'+v,done:false},
 {marker:'<footer class="wallet-footer">',replace:v=>footer(code,telegramEnabled)+v,done:false},
 ];
 for(const [tier,label] of Object.entries(tiers)){
  const marker='<div class="customer-tier-line"><span class="customer-tier tier-'+tier+'"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.5 20 6v7c0 4-4 7-8 8.5C8 20 4 17 4 13V6l8-3.5Z" fill="currentColor" opacity=".17" stroke="currentColor" stroke-width="1.6"/><path d="m12 6.5 1.6 3.2 3.5.5-2.5 2.5.6 3.5-3.2-1.7-3.2 1.7.6-3.5-2.5-2.5 3.5-.5Z" fill="currentColor"/></svg>'+label+' Tier Customer</span></div>';
  rules.push({marker,replace:()=>membership(tier),done:false});
 }
 return rules;
}
export function enhanceDashboard(body:ReadableStream<Uint8Array>|null,code:string,telegramEnabled:boolean){
 if(!body||!/^[A-Za-z0-9_-]{22}$/.test(code))return body;
 const rules=replacements(code,telegramEnabled),decoder=new TextDecoder(),encoder=new TextEncoder();
 let carry='';
 const max=Math.max(...rules.map(r=>r.marker.length));
 const transform=(chunk:string,final:boolean)=>{
  let value=carry+chunk;carry='';let out='';
  while(value.length){
   let best:Replacement|undefined,index=Infinity;
   for(const rule of rules){if(rule.done)continue;const i=value.indexOf(rule.marker);if(i>=0&&i<index){index=i;best=rule;}}
   const limit=final?value.length:Math.max(0,value.length-max+1);
   if(best&&index<limit){out+=value.slice(0,index)+best.replace(best.marker);value=value.slice(index+best.marker.length);best.done=true;continue;}
   out+=value.slice(0,limit);carry=value.slice(limit);break;
  }
  return out;
 };
 return body.pipeThrough(new TransformStream<Uint8Array,Uint8Array>({
  transform(chunk,controller){const output=transform(decoder.decode(chunk,{stream:true}),false);if(output)controller.enqueue(encoder.encode(output));},
  flush(controller){const output=transform(decoder.decode(),true);if(output)controller.enqueue(encoder.encode(output));}
 }));
}
