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
