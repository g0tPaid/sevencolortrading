// Presentation-only enhancement of the authorized upstream dashboard.
const icons={Profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>'};
const svg=(path:string)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';
const tiers:Record<string,string>={bronze:'Bronze',silver:'Silver',gold:'Gold',platinum:'Platinum'};
function membership(tier:string){
  const label=tiers[tier];
  const benefits=['Private customer dashboard','Order and shipment updates','Access to invoices and quality-control photos'];
  return '<div id="portal-profile" class="customer-tier-line sc-member-anchor"><details class="sc-membership sc-tier-'+tier+' wallet-details" data-order="membership-benefits"><summary>'+svg('<path d="m3 7 5 4 4-7 4 7 5-4-3 12H6Z M6 22h12"/>')+'<span><strong>'+label.toUpperCase()+' MEMBER</strong></span><svg class="sc-member-logo" viewBox="0 0 720 120" role="img" aria-label="sourcing.center" width="108" height="18"><text x="360" y="78" text-anchor="middle" font-family="Georgia, Times New Roman, Times, serif" font-size="72" font-weight="700" letter-spacing="-1.5" fill="currentColor"><tspan>sourcing</tspan><tspan>.center</tspan></text></svg>'+svg('<path d="m6 9 6 6 6-6"/>')+'</summary><div class="sc-member-benefits"><p>'+label+' membership · Sourcing Center</p>'+benefits.map(b=>'<div>'+svg('<path d="m5 12 4 4L19 6"/>')+b+'</div>').join('')+'</div></details></div>';
}
// Engraved ornamental lattice, with contrast matched to each metal.
const royalOrnament=(ink:string)=>'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="38" viewBox="0 0 40 38"><g fill="none" stroke="'+ink+'" stroke-width=".65" opacity=".19"><path d="M20 0Q20 10 10 19Q20 28 20 38Q20 28 30 19Q20 10 20 0ZM0 0Q0 10 10 19Q0 28 0 38M40 0Q40 10 30 19Q40 28 40 38"/><path d="M20 19C3 8 7 0 15 7C23 15 8 19 20 19C32 19 17 15 25 7C33 0 37 8 20 19ZM20 19C3 30 7 38 15 31C23 23 8 19 20 19C32 19 17 23 25 31C33 38 37 30 20 19Z"/><circle cx="20" cy="19" r="2.3"/></g></svg>')+'")';
const styles=[
'.sc-member-anchor{width:min(100%,430px);margin:2px auto 6px!important}',
'.sc-profile-link{display:inline-flex;align-items:center;gap:4px;color:#8e1744;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:0;line-height:1.3;margin-top:5px;padding:4px 8px;border-radius:8px}.sc-profile-link svg{width:13px;height:13px}.sc-profile-link:focus-visible{outline:2px solid #a72543}',
'.sc-membership{width:100%;box-sizing:border-box;text-align:left;border:1px solid var(--sc-edge);border-radius:14px;box-shadow:inset 0 0 0 3px #ffffff10,inset 0 1px 0 #ffffff40,0 3px 14px #24243512;overflow:hidden;color:var(--sc-ink);background:linear-gradient(100deg,var(--sc-a) 0%,transparent 45%),var(--sc-ornament),linear-gradient(116deg,var(--sc-a) 4%,var(--sc-b) 52%,var(--sc-c) 100%);background-size:100% 100%,40px 38px,100% 100%;background-repeat:no-repeat,repeat,no-repeat}',
'.sc-tier-bronze{--sc-a:#42251a;--sc-b:#925c3a;--sc-c:#58321e;--sc-ink:#ffe4c5;--sc-ornament:'+royalOrnament('#ffe4c5')+';--sc-pattern:rgba(255,235,215,.13);--sc-edge:#a57653;--sc-crown:#ffe0b7}',
'.sc-tier-silver{--sc-a:#98a3b4;--sc-b:#eef2f7;--sc-c:#a0acbd;--sc-ink:#344357;--sc-ornament:'+royalOrnament('#344357')+';--sc-pattern:rgba(47,61,78,.13);--sc-edge:#a0aab9;--sc-crown:#3f536c}',
'.sc-tier-gold{--sc-a:#3e2b0b;--sc-b:#947031;--sc-c:#503710;--sc-ink:#ffe6ad;--sc-ornament:'+royalOrnament('#ffe6ad')+';--sc-pattern:rgba(255,235,180,.14);--sc-edge:#af8c46;--sc-crown:#ffe1a0}',
'.sc-tier-platinum{--sc-a:#202c43;--sc-b:#536682;--sc-c:#263349;--sc-ink:#e3edff;--sc-ornament:'+royalOrnament('#e3edff')+';--sc-pattern:rgba(216,230,255,.13);--sc-edge:#8b98ae;--sc-crown:#dae7ff}',
'.sc-membership summary{display:flex!important;align-items:center;gap:8px;min-height:36px;box-sizing:border-box;padding:5px 12px!important;cursor:pointer;list-style:none;color:inherit!important;border:0!important;border-radius:13px}',
'.sc-membership summary::-webkit-details-marker{display:none}',
'.sc-membership summary>svg{width:19px;height:19px;flex:none}.sc-membership summary>svg:first-child{color:var(--sc-crown);filter:drop-shadow(0 1px 1px #00000030)}',
'.sc-membership summary>svg:last-child{width:17px;height:17px;flex:none;margin-left:0;transition:transform .18s}',
'.sc-membership summary>.sc-member-logo{display:block!important;width:clamp(64px,25%,108px)!important;height:18px!important;max-width:108px!important;min-width:0;flex:0 1 auto;margin:0 0 0 auto!important;padding:0!important;border:0!important;background:transparent!important;color:var(--sc-crown);opacity:.82;filter:drop-shadow(0 1px 0 #00000040)}',
'.sc-membership[open] summary>svg:last-child{transform:rotate(180deg)}',
'.sc-membership summary span{min-width:0;display:flex;flex-direction:column;gap:3px;flex:1 1 auto}.sc-membership summary span strong{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.sc-membership summary strong{font-size:12px;font-weight:750;letter-spacing:1px;line-height:1.2;color:var(--sc-ink);text-shadow:0 1px 1px #00000018}',
'.sc-membership summary:focus-visible{outline:2px solid #a72543;outline-offset:-2px}',
'.sc-member-benefits{border-top:1px solid #ffffff96;background:#ffffffe8;padding:10px 15px;font-size:12px;color:#3f4855}',
'.sc-member-benefits p{font-size:11px;margin:0 0 8px;font-weight:650}',
'.sc-member-benefits>div{display:flex;gap:8px;align-items:center;margin:7px 0}',
'.sc-member-benefits svg{width:15px;height:15px;color:#23844d;flex:none}',
'.sc-support-panel{margin:20px 0 12px;padding:15px;border:1px solid #e5e7eb;border-radius:18px;background:#fff;text-align:center}',
'.sc-support-panel h2{margin:0 0 7px;font-size:16px}',
'.sc-support-panel p{font-size:12px;color:#626672;margin:7px 0 12px}',
'.sc-support-panel a.sc-contact{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:40px;border-radius:12px;padding:4px 14px;background:#16894f;color:white;text-decoration:none;font-size:13px;font-weight:700}',
'.sc-support-panel a.sc-contact svg{width:18px;height:18px}',
'@media(prefers-reduced-motion:reduce){.sc-membership summary>svg:last-child{transition:none}}'
].join('\n');
function footer(code:string,telegramEnabled:boolean){
 return '<section id="portal-support" class="sc-support-panel"><h2>Customer support</h2><p>Contact your sourcing team</p>'+(telegramEnabled?'<a class="sc-contact" style="background:#229ed9" href="/c/'+code+'/telegram">'+svg('<path d="m22 3-7 19-4-9-9-4 20-6ZM11 13 22 3"/>')+'Telegram Notification</a>':'')+'</section>';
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
