import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GET } from './route';

const code = 'a'.repeat(22);
test('private dashboard preserves paid, unpaid and active filters on navigation and refresh', async (t) => {
  const captured: URL[] = [];
  t.mock.method(globalThis, 'fetch', async (input: URL) => {
    captured.push(new URL(input));
    return new Response('<main>Orders</main>', { headers: { 'x-portal-representation': 'sourcing-center' } });
  });
  for (const filter of ['paid','unpaid','active','unexpected']) {
    for (const refresh of ['', '&enriched=1']) {
      const response = await GET(new Request('https://sourcing.center/c/' + code + '?orders=' + filter + refresh), { params: Promise.resolve({ code }) });
      assert.equal(response.status, 200);
      assert.equal(captured.at(-1)?.searchParams.get('orders'), filter === 'unexpected' ? null : filter);
      assert.equal(captured.at(-1)?.searchParams.get('brand'), 'sourcing-center');
      assert.equal(captured.at(-1)?.searchParams.get('enriched'), refresh ? '1' : null);
    }
  }
});

test('forwards payment actions and permits only expected checkout destinations', async (t) => {
  const captured: URL[] = [];
  const kem = 'https://soloflow.practicalthings.store/api/pdf/public-invoice/p1_abc.'+'a'.repeat(43)+'/kem';
  let location = 'https://wise.com/pay/me/ajmala214';
  t.mock.method(globalThis,'fetch',async(input: URL, options: RequestInit)=>{
    captured.push(new URL(input));
    assert.equal(options.redirect,'manual');
    return new Response(null,{status:303,headers:{Location:location}});
  });
  const request=(query:string)=>GET(new Request('https://sourcing.center/c/'+code+'?'+query),{params:Promise.resolve({code})});
  let response=await request('payWise=INV-1');
  assert.equal(response.status,303);
  assert.equal(response.headers.get('location'),location);
  assert.equal(captured.at(-1)?.searchParams.get('payWise'),'INV-1');
  location=kem;
  response=await request('payKem=INV-2');
  assert.equal(response.status,303);
  assert.equal(response.headers.get('location'),kem);
  assert.equal(captured.at(-1)?.searchParams.get('payKem'),'INV-2');
  location='https://evil.example/payment';
  assert.equal((await request('payKem=INV-2')).status,503);
  assert.equal((await request('payWise=INV-1&payKem=INV-2')).status,404);
});


test('branded dashboard adds a thinner membership and profile shortcut without bottom navigation without modifying payment, QC or original art',async t=>{
  const originalBadge='<div class="customer-tier-line"><span class="customer-tier tier-platinum"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.5 20 6v7c0 4-4 7-8 8.5C8 20 4 17 4 13V6l8-3.5Z" fill="currentColor" opacity=".17" stroke="currentColor" stroke-width="1.6"/><path d="m12 6.5 1.6 3.2 3.5.5-2.5 2.5.6 3.5-3.2-1.7-3.2 1.7.6-3.5-2.5-2.5 3.5-.5Z" fill="currentColor"/></svg>Platinum Tier Customer</span></div>';
  const original='<html><style>.vip-camera-flash{opacity:1}</style><main><img class="portal-brand" src="/icons/partner-portal-logo.webp"><h1>Hello, Customer</h1><div class="vip-arrival">Original carpet</div>'+originalBadge+'<nav class="wallet-tabs" aria-label="Order filter"></nav><section class="wallet-payment-summary" aria-label="Invoice payments"><a href="?payWise=INV-1">Wise</a></section><img src="?qcPhoto=aaaaaaaaaaaaaaaaaaaa"><footer class="wallet-footer">Secure private portal</footer></main></html>';
  const bytes=new TextEncoder().encode(original);
  t.mock.method(globalThis,'fetch',async()=>new Response(new ReadableStream({start(controller){for(let i=0;i<bytes.length;i+=13)controller.enqueue(bytes.slice(i,i+13));controller.close();}}),{headers:{'x-portal-representation':'sourcing-center'}}));
  const response=await GET(new Request('https://sourcing.center/c/'+code),{params:Promise.resolve({code})});
  assert.equal(response.status,200);
  const html=await response.text();
  assert.match(html,/<strong>PLATINUM MEMBER<\/strong>/);
  assert.doesNotMatch(html,/<details class="sc-membership[^>]* open/);
  assert.match(html,/data-order="membership-benefits"/);
  assert.ok(html.includes('href="/c/'+code+'/profile"'));
  assert.match(html,/Edit profile/);
  assert.match(html,/\.sc-member-anchor\{width:min\(100%,430px\);margin:2px auto 6px!important\}/);
  assert.match(html,/\.sc-membership summary\{[^}]*min-height:36px;box-sizing:border-box;padding:5px 12px!important/);
  assert.match(html,/\.sc-tier-gold\{[^}]*--sc-ink:#ffe6ad[^}]*--sc-crown:#ffe1a0/);
  assert.match(html,/\.sc-membership summary>svg:first-child\{color:var\(--sc-crown\)/);
  assert.match(html,/\.sc-membership\{[^}]*var\(--sc-ornament\)/);
  assert.match(html,/data:image\/svg\+xml,/);
  assert.match(html,/<svg class="sc-member-logo" viewBox="0 0 720 120" role="img" aria-label="sourcing.center" width="108" height="18">/);
  assert.match(html,/\.sc-membership summary>\.sc-member-logo\{[^}]*background:transparent!important;color:var\(--sc-crown\)/);
  assert.doesNotMatch(html,/<img class="sc-member-logo"/);
  assert.match(html,/\.sc-membership summary>\.sc-member-logo\{[^}]*height:18px!important/);
  assert.doesNotMatch(html,/body::before\{[^}]*repeating-linear-gradient/);
  for (const tier of ['bronze','silver','gold','platinum']) assert.ok(html.includes('.sc-tier-'+tier+'{') && html.includes('--sc-pattern:'));
  assert.doesNotMatch(html,/View your membership benefits/);
  assert.ok(html.includes('Original carpet'));
  assert.ok(html.includes('.vip-camera-flash{opacity:1}'));
  assert.ok(html.includes('src="/icons/partner-portal-logo.webp"'));
  assert.ok(html.includes('href="?payWise=INV-1"'));
  assert.ok(html.includes('src="?qcPhoto=aaaaaaaaaaaaaaaaaaaa"'));
  assert.doesNotMatch(html,/aria-label="Dashboard navigation"|class="sc-nav"|data-tab=/);
  assert.ok(!html.includes(originalBadge));
});
