import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GET, POST } from './route';
import { NextRequest } from 'next/server';

const code = 'a'.repeat(22);
const token = 'b'.repeat(43);
const params = Promise.resolve({ code, token });

test('rejects malformed private NDA paths without calling the API', async () => {
  const response = await GET(new NextRequest('https://sourcing.center/c/short/nda/token'), { params: Promise.resolve({ code: 'short', token: 'token' }) });
  assert.equal(response.status, 404);
  assert.match(await response.text(), /signing link/i);
});

test('renders a pending NDA and the signature consent control', async t => {
  t.mock.method(globalThis, 'fetch', async () => Response.json({
    id: 'nda1', number: 'NDA-20261207-ABC123', status: 'PENDING',
    snapshot: { company: { legalName: 'Seven Color Trading Co Ltd', tradingName: 'Sourcing Center', representative: 'Director', title: 'Managing Director' },
      customer: { name: 'Customer Example' }, clauses: [{ title: '1. PURPOSE', body: 'Protect product ideas and designs.' }] }
  }));
  const response = await GET(new NextRequest('https://sourcing.center/c/'+code+'/nda/'+token), { params });
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Mutual Non-Disclosure Agreement/);
  assert.match(html, /Customer Example/);
  assert.match(html, /I accept the agreement and consent to electronic signing/);
  assert.match(html, /Sign &amp; Complete/);
  assert.match(response.headers.get('cache-control') || '', /no-store/);
});

test('rejects signing POSTs from an untrusted origin', async () => {
  const response = await POST(new NextRequest('https://sourcing.center/c/'+code+'/nda/'+token, {
    method: 'POST', headers: { origin: 'https://evil.example', 'content-type': 'application/json' },
    body: JSON.stringify({ action: 'sign', consent: true, signatureData: 'data:image/jpeg;base64,AAAA' })
  }), { params });
  assert.equal(response.status, 403);
});
