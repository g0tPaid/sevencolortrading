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
