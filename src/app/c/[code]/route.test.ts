import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GET, POST } from './route';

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
  assert.equal(html.split('Edit profile').length,2);
  assert.ok(html.includes('<h1>Hello, Customer</h1>'));
  assert.ok(html.indexOf('Edit profile')>html.indexOf('id="portal-support"'));
  assert.ok(html.indexOf('Edit profile')<html.indexOf('<footer class="wallet-footer">'));
  assert.match(html,/\.sc-member-anchor\{width:min\(100%,430px\);margin:2px auto 6px!important\}/);
  assert.match(html,/\.sc-membership summary\{[^}]*min-height:36px;box-sizing:border-box;padding:5px 12px!important/);
  assert.match(html,/\.sc-tier-gold\{[^}]*--sc-ink:#ffe6ad[^}]*--sc-crown:#ffe1a0/);
  assert.match(html,/\.sc-membership summary>svg:first-child\{color:var\(--sc-crown\)/);
  assert.match(html,/\.sc-membership\{[^}]*var\(--sc-ornament\)/);
  assert.match(html,/data:image\/svg\+xml,/);
  assert.match(html,/<svg class="sc-royal-crown" viewBox="0 0 32 30"/);
  assert.doesNotMatch(html,/class="sc-member-logo"/);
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

test('forwards customer-only attachment bytes and rejects invalid ids and unexpected content types', async t => {
  const id = 'b'.repeat(24);
  const captured: URL[] = [];
  let mime = 'image/png';
  let status = 200;
  t.mock.method(globalThis, 'fetch', async (input: URL) => {
    captured.push(new URL(input));
    return new Response(new Uint8Array([137,80,78,71]), {status,headers:{'content-type':mime,'content-disposition':'inline; filename="photo.png"'}});
  });
  const request = (id: string) => GET(new Request('https://sourcing.center/c/'+code+'?updateAttachment='+id), {params:Promise.resolve({code})});
  const photo = await request(id);
  assert.equal(photo.status,200);
  assert.equal(photo.headers.get('content-type'),'image/png');
  assert.equal(photo.headers.get('cache-control'),'private, no-store');
  assert.match(photo.headers.get('content-disposition')||'',/^inline/);
  assert.deepEqual([...new Uint8Array(await photo.arrayBuffer())],[137,80,78,71]);
  assert.equal(captured.at(-1)?.pathname,'/api/v1/partner-shipments/'+code);
  assert.equal(captured.at(-1)?.searchParams.get('updateAttachment'),id);
  assert.equal((await request('bad')).status,404);
  assert.equal(captured.length,1);
  mime='text/html';
  assert.equal((await request(id)).status,503);
  status=404;
  assert.equal((await request(id)).status,404);
});

test('forwards read acknowledgment for the exact private link and rejects invalid requests', async t => {
  const through='2026-12-11T07:00:00.000Z';
  const captured: {url:string;body:unknown}[]=[];
  t.mock.method(globalThis,'fetch',async(input:string,options:RequestInit)=>{
    captured.push({url:input,body:JSON.parse(String(options.body))});
    return Response.json({ok:true});
  });
  const request=(date:string,origin='https://sourcing.center')=>POST(new Request('https://sourcing.center/c/'+code,{method:'POST',headers:{'Content-Type':'application/json',Origin:origin},body:JSON.stringify({action:'customer-updates-mark-read',through:date})}),{params:Promise.resolve({code})});
  assert.equal((await request(through)).status,200);
  assert.deepEqual(captured,[{url:'https://soloflow.practicalthings.store/api/v1/partner-shipments/'+code,body:{action:'customer-updates-mark-read',through}}]);
  assert.equal((await request('invalid')).status,400);
  assert.equal((await request(through,'https://example.com')).status,403);
  assert.equal(captured.length,1);
});

test('forwards older customer update page navigation',async t=>{
  const captured:URL[]=[];
  t.mock.method(globalThis,'fetch',async(input:URL)=>{
    captured.push(new URL(input));
    return new Response('<main>Updates</main>',{headers:{'x-portal-representation':'sourcing-center'}});
  });
  const response=await GET(new Request('https://sourcing.center/c/'+code+'?updatesPage=2'),{params:Promise.resolve({code})});
  assert.equal(response.status,200);
  assert.equal(captured.at(-1)?.searchParams.get('updatesPage'),'2');
});

test('shared photos, files and customer uploads work on the private link', async t => {
  const calls: { url: URL; options: RequestInit }[] = [];
  t.mock.method(globalThis, 'fetch', async (input: URL | string, options: RequestInit) => {
    const url = new URL(input); calls.push({ url, options });
    if (options.method === 'POST') return Response.json({ ok: true });
    if (url.searchParams.has('cabinetFile')) return new Response('pic', { headers: { 'content-type': url.searchParams.get('cabinetFile')!.startsWith('s') ? 'image/svg+xml' : 'image/jpeg', 'content-disposition': 'inline; filename="a.jpg"' } });
    return new Response('<h1>Customer Files</h1>', { headers: { 'content-security-policy': "default-src 'none'; script-src 'nonce-x'" } });
  });
  const get = (query: string) => GET(new Request('https://sourcing.center/c/' + code + '?' + query), { params: Promise.resolve({ code }) });
  const page = await get('cabinet=1');
  assert.match(await page.text(), /Customer Files/);
  assert.match(page.headers.get('content-security-policy')!, /nonce-x/);
  const photo = await get('cabinetFile=' + 'a'.repeat(25) + '&preview=1');
  assert.equal(photo.headers.get('content-type'), 'image/jpeg');
  assert.match(photo.headers.get('content-disposition')!, /^inline/);
  assert.equal(calls.at(-1)!.url.searchParams.get('preview'), '1');
  assert.match((await get('cabinetFile=' + 's'.repeat(25) + '&preview=1')).headers.get('content-disposition')!, /^attachment/);
  const before = calls.length;
  assert.equal((await get('cabinetFile=../../x')).status, 404);
  assert.equal(calls.length, before);
  const post = (body: unknown, origin = 'https://sourcing.center') => POST(new Request('https://sourcing.center/c/' + code, { method: 'POST', headers: { origin, 'content-type': 'application/json' }, body: JSON.stringify(body) }), { params: Promise.resolve({ code }) });
  assert.equal((await post({ action: 'cabinet-read' })).status, 200);
  assert.equal((await post({ action: 'cabinet-upload', name: 'a.jpg', folder: '', data: 'A'.repeat(20000) })).status, 200);
  assert.equal(JSON.parse(String(calls.at(-1)!.options.body)).data.length, 20000);
  assert.equal((await post({ action: 'other', data: 'A'.repeat(20000) })).status, 413);
  assert.equal((await post({ action: 'cabinet-read' }, 'https://evil.example')).status, 403);
});

test('passes Samsung Wallet through and refuses any other address',async()=>{
  const original=globalThis.fetch;
  const post=(action:string)=>POST(new Request('https://sourcing.center/c/'+'a'.repeat(22),{method:'POST',headers:{origin:'https://sourcing.center','content-type':'application/json'},body:JSON.stringify({action})}),{params:Promise.resolve({code:'a'.repeat(22)})});
  try{
    globalThis.fetch=async()=>Response.json({enabled:true,samsung:true});
    assert.deepEqual(await (await post('google-wallet-status')).json(),{enabled:true,samsung:true});
    const url='https://a.swallet.link/atw/v3/abc123#Clip?cdata=a.b.c';
    globalThis.fetch=async()=>Response.json({url});
    assert.equal((await (await post('add-samsung-wallet')).json()).url,url);
    assert.equal((await post('add-google-wallet')).status,503);
    globalThis.fetch=async()=>Response.json({url:'https://evil.example/atw/v3/abc123#Clip?cdata=a.b.c'});
    assert.equal((await post('add-samsung-wallet')).status,503);
  }finally{globalThis.fetch=original;}
});


test('forwards RFQ history and photo submissions to SoloFlow and preserves its JSON response', async t => {
  const calls: {url:string;body:unknown;origin:unknown}[] = [];
  const requests = [{id:'request-1',description:'Sourcing sample',status:'RECEIVED'}];
  t.mock.method(globalThis,'fetch',async (input:string,options:RequestInit)=>{
    const body=JSON.parse(String(options.body));
    calls.push({url:input,body,origin:(options.headers as Record<string,string>).Origin});
    return Response.json(body.action==='rfq-list'?{requests}:{id:'request-1'});
  });
  const post=(body:unknown,origin='https://sourcing.center')=>POST(new Request('https://sourcing.center/c/'+code,{
    method:'POST',headers:{origin,'content-type':'application/json'},body:JSON.stringify(body),
  }),{params:Promise.resolve({code})});
  const list=await post({action:'rfq-list'});
  assert.equal(list.status,200);
  assert.deepEqual(await list.json(),{requests});
  assert.equal(list.headers.get('cache-control'),'private, no-store');
  const submission={action:'rfq-submit',description:'Sourcing sample',links:['https://example.com/product'],quantity:1,
    photos:['data:image/jpeg;base64,'+'A'.repeat(50000)],clientRequestId:'12345678-1234-4123-8123-123456789abc'};
  const submitted=await post({...submission,token:'another-token'});
  assert.equal(submitted.status,200);
  assert.deepEqual(await submitted.json(),{id:'request-1'});
  assert.deepEqual(calls.map(c=>c.body),[{action:'rfq-list'},submission]);
  for(const call of calls){
    assert.equal(call.url,'https://soloflow.practicalthings.store/api/v1/partner-shipments/'+code);
    assert.equal(call.origin,'https://sourcing.center');
  }
  assert.equal((await post({action:'rfq-list'},'https://evil.example')).status,403);
  assert.equal((await post({action:'other',data:'A'.repeat(20000)})).status,413);
  assert.equal((await post({...submission,photos:['A'.repeat(8_500_001)]})).status,413);
  assert.equal(calls.length,2);
});

test('RFQ validation errors reach the customer without being routed to QC', async t => {
  let status=400;
  t.mock.method(globalThis,'fetch',async()=>Response.json({message:'Invalid product link.'},{status}));
  const post=()=>POST(new Request('https://sourcing.center/c/'+code,{
    method:'POST',headers:{origin:'https://sourcing.center','content-type':'application/json'},body:JSON.stringify({action:'rfq-submit'}),
  }),{params:Promise.resolve({code})});
  const invalid=await post();
  assert.equal(invalid.status,400);
  assert.deepEqual(await invalid.json(),{message:'Invalid product link.'});
  status=404;
  assert.equal((await post()).status,404);
  status=413;
  assert.equal((await post()).status,413);
  status=500;
  assert.equal((await post()).status,503);
});
