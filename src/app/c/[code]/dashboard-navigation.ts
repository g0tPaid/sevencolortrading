// Presentation-only enhancement of the authorized upstream dashboard.
const icons={Profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>'};
const svg=(path:string)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';
const tiers:Record<string,string>={bronze:'Bronze',silver:'Silver',gold:'Gold',platinum:'Platinum'};
function membership(tier:string){
  const label=tiers[tier];
  const benefits=['Private customer dashboard','Order and shipment updates','Access to invoices and quality-control photos'];
  return '<div id="portal-profile" class="customer-tier-line sc-member-anchor"><details class="sc-membership sc-tier-'+tier+' wallet-details" data-order="membership-benefits"><summary>'+svg('<path d="m3 7 5 4 4-7 4 7 5-4-3 12H6Z M6 22h12"/>')+'<span><strong>'+label.toUpperCase()+' MEMBER</strong></span>'+svg('<path d="m6 9 6 6 6-6"/>')+'</summary><div class="sc-member-benefits"><p>'+label+' membership · Sourcing Center</p>'+benefits.map(b=>'<div>'+svg('<path d="m5 12 4 4L19 6"/>')+b+'</div>').join('')+'</div></details></div>';
}
const styles=[
'body::before{background-color:#f4f3f5;background-image:repeating-linear-gradient(45deg,transparent 0 39px,rgba(142,23,68,.045) 39px 40px,transparent 40px 80px),repeating-linear-gradient(-45deg,transparent 0 39px,rgba(142,23,68,.045) 39px 40px,transparent 40px 80px),radial-gradient(ellipse at 5% 8%,#fff 0%,transparent 46%),radial-gradient(ellipse at 98% 28%,#f1e0e5 0%,transparent 42%),linear-gradient(150deg,#fafafa,#e8e9ed 60%,#f5f5f7)}',
'@media(prefers-reduced-transparency:reduce){body::before{display:none}}',
'.sc-member-anchor{width:min(100%,430px);margin:2px auto 6px!important}',
'.sc-profile-link{display:inline-flex;align-items:center;gap:4px;color:#8e1744;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:0;line-height:1.3;margin-top:5px;padding:4px 8px;border-radius:8px}.sc-profile-link svg{width:13px;height:13px}.sc-profile-link:focus-visible{outline:2px solid #a72543}',
'.sc-membership{width:100%;box-sizing:border-box;text-align:left;border:1px solid #ffffffd9;border-radius:14px;box-shadow:0 3px 14px #24243512;overflow:hidden;color:var(--sc-ink);background:linear-gradient(116deg,var(--sc-a),var(--sc-b) 45%,var(--sc-c))}',
'.sc-tier-bronze{--sc-a:#d4ae94;--sc-b:#f5e4d9;--sc-c:#b58b6e;--sc-ink:#70452e}',
'.sc-tier-silver{--sc-a:#c1c8d1;--sc-b:#f9fafc;--sc-c:#b5bfcb;--sc-ink:#49596a}',
'.sc-tier-gold{--sc-a:#d9b562;--sc-b:#fff3cf;--sc-c:#d4b05c;--sc-ink:#6e4b15}',
'.sc-tier-platinum{--sc-a:#b9becd;--sc-b:#fafbff;--sc-c:#aeb5c5;--sc-ink:#424b60}',
'.sc-membership summary{display:flex!important;align-items:center;gap:8px;min-height:36px;box-sizing:border-box;padding:5px 12px!important;cursor:pointer;list-style:none;color:inherit!important;border:0!important;border-radius:13px}',
'.sc-membership summary::-webkit-details-marker{display:none}',
'.sc-membership summary>svg{width:19px;height:19px;flex:none}',
'.sc-membership summary>svg:last-child{width:17px;height:17px;margin-left:auto;transition:transform .18s}',
'.sc-membership[open] summary>svg:last-child{transform:rotate(180deg)}',
'.sc-membership summary span{min-width:0;display:flex;flex-direction:column;gap:3px}',
'.sc-membership summary strong{font-size:12px;font-weight:750;letter-spacing:1px;line-height:1.2}',
'.sc-membership summary:focus-visible{outline:2px solid #a72543;outline-offset:-2px}',
'.sc-member-benefits{border-top:1px solid #ffffff96;background:#ffffff87;padding:10px 15px;font-size:12px;color:#3f4855}',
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
