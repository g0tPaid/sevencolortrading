import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GET, POST } from './route';

const code = 'a'.repeat(22);
const token = 'b'.repeat(43);
const params = Promise.resolve({ code, token });
const snapshot = {
  number: 'NDA-20261207-ABC123',
  company: {
    legalName: 'Xiamen Ajmal Seven Color Trading Co Ltd',
    tradingName: 'Sourcing Center',
    representative: 'Company Representative',
    title: 'Managing Director',
    address: 'Xiamen, China',
  },
  customer: { name: 'Customer <script>alert(1)</script>', email: 'customer@example.com', phone: '+971500000000', address: 'Dubai, UAE' },
  clauses: [{ title: '1. PURPOSE', body: 'Confidential sourcing discussions.' }],
};

test('NDA page fetches the customer-specific agreement and safely renders the parties and clauses', async (t) => {
  let called = false;
  t.mock.method(globalThis, 'fetch', async (input: URL | RequestInfo, init?: RequestInit) => {
    called = true;
    assert.equal(new URL(String(input)).pathname, '/api/v1/public-ndas/read');
    assert.equal(init?.method, 'POST');
    assert.equal(init?.cache, 'no-store');
    const body = JSON.parse(String(init?.body));
    assert.equal(body.portalToken, code);
    assert.equal(body.ndaToken, token);
    return Response.json({ number: snapshot.number, status: 'PENDING', snapshot });
  });
  const response = await GET(new Request('https://sourcing.center/c/' + code + '/nda/' + token), { params });
  assert.equal(response.status, 200);
  assert.equal(called, true);
  assert.equal(response.headers.get('referrer-policy'), 'strict-origin');
  const html = await response.text();
  assert.match(html, /Mutual agreement/);
  assert.match(html, /Xiamen Ajmal Seven Color Trading Co Ltd/);
  assert.match(html, /Trading as Sourcing Center/);
  assert.match(html, /Customer &lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(html, /<script>alert\(1\)<\/script>/);
  assert.match(html, /Review full agreement/);
  assert.match(html, /Draw your usual signature/);
  assert.match(html, /Sign &amp; Complete/);
  assert.match(html, /noindex,nofollow,noarchive/);
});

test('NDA signature submission forwards consent, signature and audit context, then redirects to the same secure page', async (t) => {
  let received: Record<string, unknown> | undefined;
  t.mock.method(globalThis, 'fetch', async (input: URL | RequestInfo, init?: RequestInit) => {
    assert.equal(new URL(String(input)).pathname, '/api/v1/public-ndas/sign');
    received = JSON.parse(String(init?.body));
    return Response.json({ state: 'signed', signedAt: '2026-12-07T12:00:00.000Z' });
  });
  const form = new URLSearchParams({
    operation: 'sign',
    consent: 'yes',
    signatureData: 'data:image/jpeg;base64,' + 'A'.repeat(120),
  });
  const request = new Request('https://sourcing.center/c/' + code + '/nda/' + token, {
    method: 'POST',
    headers: {
      origin: 'https://sourcing.center',
      'content-type': 'application/x-www-form-urlencoded',
      'user-agent': 'NDA test browser',
      'x-forwarded-for': '203.0.113.7, 10.0.0.1',
    },
    body: form.toString(),
  });
  const response = await POST(request, { params });
  assert.equal(response.status, 303);
  assert.equal(response.headers.get('location'), '/c/' + code + '/nda/' + token);
  assert.equal(received?.portalToken, code);
  assert.equal(received?.ndaToken, token);
  assert.equal(received?.consent, true);
  assert.equal(received?.signatureData, 'data:image/jpeg;base64,' + 'A'.repeat(120));
  assert.equal(received?.clientIp, '203.0.113.7');
  assert.equal(received?.userAgent, 'NDA test browser');
});

test('invalid NDA paths are rejected without contacting the API', async (t) => {
  let called = false;
  t.mock.method(globalThis, 'fetch', async () => {
    called = true;
    return Response.json({});
  });
  const response = await GET(new Request('https://sourcing.center/c/invalid/nda/invalid'), {
    params: Promise.resolve({ code: 'invalid', token: 'invalid' }),
  });
  assert.equal(response.status, 404);
  assert.equal(called, false);
});


test('NDA form still rejects missing, opaque and foreign origins without contacting the API', async (t) => {
  let called = false;
  t.mock.method(globalThis, 'fetch', async () => {
    called = true;
    return Response.json({});
  });
  for (const origin of [undefined, 'null', 'https://example.com']) {
    const headers = new Headers({ 'content-type': 'application/x-www-form-urlencoded' });
    if (origin !== undefined) headers.set('origin', origin);
    const response = await POST(new Request('https://sourcing.center/c/' + code + '/nda/' + token, {
      method: 'POST', headers, body: 'operation=download',
    }), { params });
    assert.equal(response.status, 403);
  }
  assert.equal(called, false);
});
