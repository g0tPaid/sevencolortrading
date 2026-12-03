// Presentation-only enhancement of the authorized upstream dashboard.
const icons:Record<string,string>={
 Home:'<path d="m3 10 9-7 9 7v10H15v-7H9v7H3Z"/>',
 Orders:'<path d="m3 7 9-4 9 4v10l-9 4-9-4Z M3 7l9 4 9-4 M12 11v10"/>',
 Payments:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M21 10h-6a2 2 0 0 0 0 4h6"/>',
 Support:'<path d="M21 11a9 9 0 0 1-9 9H4l2-5a9 9 0 1 1 15-4Z"/>',
 Profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
};
const svg=(path:string)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';
const tiers:Record<string,string>={bronze:'Bronze',silver:'Silver',gold:'Gold',platinum:'Platinum'};
function membership(tier:string){
  const label=tiers[tier];
  const benefits=['Private customer dashboard','Order and shipment updates','Access to invoices and quality-control photos'];
  return '<div id="portal-profile" class="customer-tier-line sc-member-anchor"><details class="sc-membership sc-tier-'+tier+' wallet-details" data-order="membership-benefits"><summary>'+svg('<path d="m3 7 5 4 4-7 4 7 5-4-3 12H6Z M6 22h12"/>')+'<span><strong>'+label.toUpperCase()+' MEMBER</strong><small>View your membership benefits</small></span>'+svg('<path d="m6 9 6 6 6-6"/>')+'</summary><div class="sc-member-benefits"><p>'+label+' membership · Sourcing Center</p>'+benefits.map(b=>'<div>'+svg('<path d="m5 12 4 4L19 6"/>')+b+'</div>').join('')+'</div></details></div>';
}
const styles=[
'html{scroll-padding-top:16px;scroll-padding-bottom:110px}',
'main{padding-bottom:calc(130px + env(safe-area-inset-bottom,0px))!important}',
'.sc-member-anchor{width:min(100%,430px);margin:4px auto 10px!important}',
'.sc-membership{width:100%;box-sizing:border-box;text-align:left;border:1px solid #ffffffd9;border-radius:14px;box-shadow:0 3px 14px #24243512;overflow:hidden;color:var(--sc-ink);background:linear-gradient(116deg,var(--sc-a),var(--sc-b) 45%,var(--sc-c))}',
'.sc-tier-bronze{--sc-a:#d4ae94;--sc-b:#f5e4d9;--sc-c:#b58b6e;--sc-ink:#70452e}',
'.sc-tier-silver{--sc-a:#c1c8d1;--sc-b:#f9fafc;--sc-c:#b5bfcb;--sc-ink:#49596a}',
'.sc-tier-gold{--sc-a:#d9b562;--sc-b:#fff3cf;--sc-c:#d4b05c;--sc-ink:#6e4b15}',
'.sc-tier-platinum{--sc-a:#b9becd;--sc-b:#fafbff;--sc-c:#aeb5c5;--sc-ink:#424b60}',
'.sc-membership summary{display:flex!important;align-items:center;gap:12px;min-height:58px;box-sizing:border-box;padding:10px 15px!important;cursor:pointer;list-style:none;color:inherit!important;border:0!important;border-radius:13px}',
'.sc-membership summary::-webkit-details-marker{display:none}',
'.sc-membership summary>svg{width:25px;height:25px;flex:none}',
'.sc-membership summary>svg:last-child{width:17px;height:17px;margin-left:auto;transition:transform .18s}',
'.sc-membership[open] summary>svg:last-child{transform:rotate(180deg)}',
'.sc-membership summary span{min-width:0;display:flex;flex-direction:column;gap:3px}',
'.sc-membership summary strong{font-size:14px;font-weight:750;letter-spacing:1.5px;line-height:1.2}',
'.sc-membership summary small{font-size:10px;letter-spacing:.2px;line-height:1.35}',
'.sc-member-benefits{border-top:1px solid #ffffff96;background:#ffffff87;padding:10px 15px;font-size:12px;color:#3f4855}',
'.sc-member-benefits p{font-size:11px;margin:0 0 8px;font-weight:650}',
'.sc-member-benefits>div{display:flex;gap:8px;align-items:center;margin:7px 0}',
'.sc-member-benefits svg{width:15px;height:15px;color:#23844d;flex:none}',
'.sc-nav{position:fixed;z-index:100;left:50%;bottom:calc(10px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);box-sizing:border-box;width:min(520px,calc(100% - 20px));padding:7px;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:3px;background:rgba(255,255,255,.87);border:1px solid #fff;border-radius:23px;box-shadow:0 5px 32px #20243b26;backdrop-filter:blur(22px) saturate(150%);-webkit-backdrop-filter:blur(22px) saturate(150%)}',
'.sc-nav a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:9px 1px;min-height:45px;border-radius:15px;text-decoration:none;font-size:10px;line-height:1.2;color:#666671;font-weight:600;box-sizing:border-box}',
'.sc-nav a svg{width:22px;height:22px;flex:none}',
'.sc-nav a:focus-visible,.sc-membership summary:focus-visible{outline:2px solid #a72543;outline-offset:1px}',
'.sc-nav a[data-tab="Home"]{background:#fbe8ee;color:#be2349}',
'body:has(#portal-orders:target) .sc-nav a[data-tab="Home"],body:has(#portal-payments:target) .sc-nav a[data-tab="Home"],body:has(#portal-support:target) .sc-nav a[data-tab="Home"],body:has(#portal-profile:target) .sc-nav a[data-tab="Home"]{background:transparent;color:#666671}',
'body:has(#portal-orders:target) .sc-nav a[data-tab="Orders"],body:has(#portal-payments:target) .sc-nav a[data-tab="Payments"],body:has(#portal-support:target) .sc-nav a[data-tab="Support"],body:has(#portal-profile:target) .sc-nav a[data-tab="Profile"]{background:#fbe8ee;color:#be2349}',
'.sc-support-panel{margin:20px 0 12px;padding:15px;border:1px solid #e5e7eb;border-radius:18px;background:#fff;text-align:center}',
'.sc-support-panel h2{margin:0 0 7px;font-size:16px}',
'.sc-support-panel p{font-size:12px;color:#626672;margin:7px 0 12px}',
'.sc-support-panel a.sc-contact{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:40px;border-radius:12px;padding:4px 14px;background:#16894f;color:white;text-decoration:none;font-size:13px;font-weight:700}',
'.sc-support-panel a.sc-contact svg{width:18px;height:18px}',
'.sc-nav ~ .wallet-support{bottom:calc(100px + env(safe-area-inset-bottom,0px))}',
'@media(max-width:480px){.sc-nav ~ .wallet-support{min-height:40px;font-size:12px;padding:7px 12px;bottom:calc(94px + env(safe-area-inset-bottom,0px))}.sc-nav ~ .wallet-support svg{width:16px;height:16px}}',
'@media(prefers-reduced-transparency:reduce){.sc-nav{background:#fff;backdrop-filter:none;-webkit-backdrop-filter:none}}',
'@media(prefers-reduced-motion:reduce){.sc-membership summary>svg:last-child{transition:none}}'
].join('\n');
function footer(code:string,telegramEnabled:boolean){
 const links=[['Home','home'],['Orders','orders'],['Payments','payments'],['Support','support'],['Profile','profile']];
 return '<section id="portal-support" class="sc-support-panel"><h2>Customer support</h2><p>Contact your sourcing team</p><a class="sc-contact" href="https://wa.me/8618059262730" target="_blank" rel="noopener noreferrer">'+svg(icons.Support)+'WhatsApp</a>'+(telegramEnabled?'<a class="sc-contact" style="background:#229ed9;margin-left:6px" href="/c/'+code+'/telegram">'+svg('<path d="m22 3-7 19-4-9-9-4 20-6ZM11 13 22 3"/>')+'Manage Telegram</a>':'')+'</section><nav class="sc-nav" aria-label="Dashboard navigation">'+links.map(([label,id])=>'<a data-tab="'+label+'" href="#portal-'+id+'">'+svg(icons[label])+'<span>'+label+'</span></a>').join('')+'</nav>';
}
type Replacement={marker:string;replace:(v:string)=>string;done:boolean};
function replacements(code:string,telegramEnabled:boolean):Replacement[]{
 const rules:Replacement[]=[
 {marker:'</style>',replace:v=>styles+v,done:false},
 {marker:'<img class="portal-brand"',replace:v=>'<span id="portal-home" aria-hidden="true"></span>'+v,done:false},
 {marker:'<nav class="wallet-tabs" aria-label="Order filter">',replace:()=>'<nav id="portal-orders" class="wallet-tabs" aria-label="Order filter">',done:false},
 {marker:'<section class="wallet-payment-summary" aria-label="Invoice payments">',replace:()=>'<section id="portal-payments" class="wallet-payment-summary" aria-label="Invoice payments">',done:false},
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
