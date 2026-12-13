export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const apiBase = 'https://api-production-acd5.up.railway.app/api/v1/public-ndas';
const validCode = (value: string) => /^[A-Za-z0-9_-]{22}$/.test(value);
const validToken = (value: string) => /^[A-Za-z0-9_-]{43}$/.test(value);
const headers = {
  'Content-Type': 'text/html; charset=utf-8',
  'Cache-Control': 'private, no-store',
  // Preserve the HTTPS form POST Origin while never disclosing the private URL path.
  'Referrer-Policy': 'strict-origin',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'X-Content-Type-Options': 'nosniff',
  'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
};
const css = [
  'html{color-scheme:light}*{box-sizing:border-box}body{margin:0;background:#f3f4f7;color:#222631;font:15px/1.55 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}',
  'main{width:min(100%,760px);margin:0 auto;padding:24px 16px 48px}header{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:4px 0 22px}header strong{color:#a72543;font-size:15px;letter-spacing:.04em}header span{font-size:12px;color:#737784}',
  'h1{font-size:clamp(25px,5vw,34px);line-height:1.15;letter-spacing:-.7px;margin:0 0 8px}h2{font-size:17px;margin:0 0 12px}h3{font-size:13px;text-transform:uppercase;letter-spacing:.06em;margin:0 0 7px;color:#626875}',
  'p{margin:7px 0 13px}.muted{color:#737784;font-size:13px}.card{background:#fff;border:1px solid #e7e8ed;border-radius:18px;padding:19px;margin:16px 0;box-shadow:0 7px 24px #20243a0a}',
  '.eyebrow{font-size:11px;text-transform:uppercase;letter-spacing:.12em;font-weight:750;color:#a72543;margin:0 0 8px}.number{font-size:12px;color:#6d7280;font-variant-numeric:tabular-nums}',
  '.parties{display:grid;grid-template-columns:1fr 1fr;gap:12px}.party{border:1px solid #ececf1;border-radius:13px;padding:13px;min-width:0}.party p{margin:3px 0;overflow-wrap:anywhere}.party strong{display:block;overflow-wrap:anywhere}',
  'details summary{cursor:pointer;font-weight:700;color:#a72543}details[open] summary{margin-bottom:12px}.clause{padding:11px 0;border-top:1px solid #ececf1}.clause:first-of-type{border-top:0}.clause h3{color:#2b303b;font-size:13px;margin:0 0 5px}.clause p{white-space:pre-wrap;margin:0;font-size:13px;color:#4e5360}',
  '.notice{border:1px solid #d8e8df;background:#f1faf4;color:#215b3a;border-radius:13px;padding:13px}.error{border-color:#f1d2d9;background:#fff5f7;color:#8d2442}',
  'label{display:flex;align-items:flex-start;gap:10px;font-size:14px;font-weight:600;margin:14px 0}input[type=checkbox]{width:18px;height:18px;flex:none;margin:2px 0 0;accent-color:#a72543}',
  'canvas{display:block;width:100%;height:170px;border:1px dashed #c7c9d2;border-radius:13px;background:#fff;touch-action:none;cursor:crosshair}.signature-actions{display:flex;justify-content:space-between;gap:10px;align-items:center;margin-top:8px}',
  'button{border:0;border-radius:12px;padding:13px 17px;font:700 14px system-ui;cursor:pointer}.primary{background:#a72543;color:#fff;width:100%;margin-top:14px}.secondary{background:#f1f1f5;color:#343844;padding:8px 12px;font-size:12px}.primary:focus-visible,button:focus-visible,summary:focus-visible{outline:2px solid #a72543;outline-offset:3px}',
  '.foot{font-size:12px;color:#7b7f89;text-align:center;margin-top:22px}@media(max-width:520px){main{padding:18px 12px 36px}.parties{grid-template-columns:1fr}.card{padding:15px}}',
].join('');
type NdaSnapshot = {
  number?: string;
  company?: Record<string, unknown>;
  customer?: Record<string, unknown>;
  clauses?: Array<{ title?: unknown; body?: unknown }>;
};
type PublicNda = {
  number?: string;
  status?: string;
  snapshot?: NdaSnapshot;
  signedAt?: string | null;
  signerName?: string | null;
  canDownload?: boolean;
};
const text = (value: unknown) => typeof value === 'string' ? value : '';
const escape = (value: unknown) => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char] ?? char));

function page(body: string, status = 200) {
  return new Response(
    '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow,noarchive"><title>Non-Disclosure Agreement | Sourcing Center</title><style>' +
      css +
      '</style></head><body><main><header><strong>SOURCING CENTER</strong><span>Secure electronic signing</span></header>' +
      body +
      '<p class="foot">Seven Color Trading Co Ltd · Confidential document</p></main></body></html>',
    { status, headers },
  );
}

function unavailable(status = 404) {
  return page(
    '<section class="card"><p class="eyebrow">Private document</p><h1>This NDA link is unavailable</h1><p class="muted">The link may have expired, been cancelled, or already been replaced. Please contact your Sourcing Center representative for a new link.</p></section>',
    status,
  );
}

async function call(action: 'read' | 'sign' | 'download', code: string, token: string, extra: Record<string, unknown> = {}) {
  return fetch(apiBase + '/' + action, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ portalToken: code, ndaToken: token, ...extra }),
    cache: 'no-store',
    redirect: 'error',
    signal: AbortSignal.timeout(20000),
  });
}

function render(data: PublicNda) {
  const snapshot = data.snapshot ?? {};
  const company = snapshot.company ?? {};
  const customer = snapshot.customer ?? {};
  const clauses = Array.isArray(snapshot.clauses) ? snapshot.clauses : [];
  const number = text(data.number) || text(snapshot.number) || 'NDA';
  const party = (value: Record<string, unknown>) =>
    '<p><strong>' + escape(text(value.legalName) || text(value.name)) + '</strong></p>' +
    (text(value.tradingName) ? '<p>Trading as ' + escape(value.tradingName) + '</p>' : '') +
    (text(value.company) ? '<p>' + escape(value.company) + '</p>' : '') +
    (text(value.representative) ? '<p>' + escape(value.representative) + '</p>' : '') +
    (text(value.title) ? '<p>' + escape(value.title) + '</p>' : '') +
    (text(value.email) ? '<p>' + escape(value.email) + '</p>' : '') +
    (text(value.phone) ? '<p>' + escape(value.phone) + '</p>' : '') +
    (text(value.address) ? '<p>' + escape(value.address) + '</p>' : '');
  const agreement = clauses.map(clause =>
    '<section class="clause"><h3>' + escape(clause.title) + '</h3><p>' + escape(clause.body) + '</p></section>',
  ).join('');
  const heading =
    '<p class="eyebrow">Mutual agreement</p><h1>Non-Disclosure Agreement</h1>' +
    '<p class="muted">Review the agreement carefully before signing electronically.</p>' +
    '<p class="number">Reference: ' + escape(number) + '</p>' +
    '<section class="card"><div class="parties"><div class="party"><h3>Party A · Sourcing Center</h3>' +
    party(company) +
    '</div><div class="party"><h3>Party B · Customer</h3>' +
    party(customer) +
    '</div></div></section>' +
    '<section class="card"><details><summary>Review full agreement · ' + clauses.length + ' sections</summary>' +
    agreement +
    '</details></section>';

  if (data.status === 'SIGNED') {
    return page(
      heading +
      '<section class="card"><p class="eyebrow">Agreement completed</p><h2>Signed successfully</h2>' +
      '<p class="notice">This agreement has been electronically signed and recorded.</p>' +
      '<p><strong>Signed by:</strong> ' + escape(data.signerName || text(customer.name)) + '</p>' +
      '<p><strong>Signed at:</strong> ' + escape(data.signedAt || 'Recorded') + '</p>' +
      (data.canDownload
        ? '<form method="post"><input type="hidden" name="operation" value="download"><button class="primary" type="submit">Download signed NDA PDF</button></form>'
        : '<p class="muted">The signed PDF is not available for download at this time.</p>') +
      '</section>',
    );
  }

  if (data.status !== 'PENDING') return unavailable();

  const form =
    '<section class="card"><p class="eyebrow">Customer signature</p><h2>Sign this agreement</h2>' +
    '<p class="muted">Draw your usual signature below using your finger, stylus, or mouse.</p>' +
    '<form id="nda-sign-form" method="post">' +
    '<input type="hidden" name="operation" value="sign"><input type="hidden" id="signatureData" name="signatureData" value="">' +
    '<canvas id="signature" width="900" height="240" aria-label="Draw your signature here"></canvas>' +
    '<div class="signature-actions"><span class="muted">Signature must be drawn in the box</span><button class="secondary" type="button" id="clear-signature">Clear signature</button></div>' +
    '<label><input type="checkbox" name="consent" value="yes" id="nda-consent" required><span>I accept this agreement and consent to electronic signing. I understand that my electronic signature will be attached to this agreement and recorded with the signing time and available audit information.</span></label>' +
    '<p id="nda-message" class="muted" role="status">Review the full agreement, draw your signature, and confirm consent to continue.</p>' +
    '<button class="primary" type="submit">Sign &amp; Complete</button>' +
    '</form></section>';
  const script =
    '<script>(()=>{const canvas=document.getElementById("signature");const form=document.getElementById("nda-sign-form");if(!canvas||!form)return;const ctx=canvas.getContext("2d");const hidden=document.getElementById("signatureData");const consent=document.getElementById("nda-consent");const message=document.getElementById("nda-message");let drawing=false;let hasInk=false;ctx.lineWidth=4;ctx.lineCap="round";ctx.lineJoin="round";ctx.strokeStyle="#172033";const point=e=>{const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height}};canvas.addEventListener("pointerdown",e=>{e.preventDefault();drawing=true;canvas.setPointerCapture(e.pointerId);const p=point(e);ctx.beginPath();ctx.moveTo(p.x,p.y)});canvas.addEventListener("pointermove",e=>{if(!drawing)return;e.preventDefault();const p=point(e);ctx.lineTo(p.x,p.y);ctx.stroke();hasInk=true});const stop=()=>{drawing=false};canvas.addEventListener("pointerup",stop);canvas.addEventListener("pointercancel",stop);document.getElementById("clear-signature").addEventListener("click",()=>{ctx.clearRect(0,0,canvas.width,canvas.height);hasInk=false;hidden.value="";message.textContent="Signature cleared. Draw your signature before continuing."});form.addEventListener("submit",e=>{if(!consent.checked||!hasInk){e.preventDefault();message.textContent=!consent.checked?"Please confirm that you accept the agreement.":"Please draw your signature before continuing.";return}hidden.value=canvas.toDataURL("image/jpeg",0.82);if(hidden.value.length>220000){e.preventDefault();message.textContent="Your signature image is too large. Clear it and draw a simpler signature."}})})();</script>';
  return page(heading + form + script);
}

export async function GET(request: Request, { params }: { params: Promise<{ code: string; token: string }> }) {
  const { code, token } = await params;
  if (!validCode(code) || !validToken(token)) return unavailable();
  if (/WhatsApp|facebookexternalhit|Facebot|Twitterbot|TelegramBot|Slackbot|Discordbot|LinkedInBot|SkypeUriPreview|Googlebot|bingbot|Applebot|preview/i.test(request.headers.get('user-agent') || '')) {
    return page('<section class="card"><h1>Secure NDA signing</h1><p class="muted">Open this link in your browser to review and sign your agreement.</p></section>');
  }
  try {
    const response = await call('read', code, token);
    if (!response.ok) return unavailable(response.status === 404 ? 404 : 503);
    const data = await response.json() as PublicNda;
    if (!data || typeof data !== 'object' || !data.snapshot) return unavailable();
    return render(data);
  } catch {
    return unavailable(503);
  }
}

export async function POST(request: Request, { params }: { params: Promise<{ code: string; token: string }> }) {
  const { code, token } = await params;
  const origin = request.headers.get('origin');
  if (!validCode(code) || !validToken(token)) return unavailable();
  if (!origin || !['https://sourcing.center', 'https://www.sourcing.center'].includes(origin) ||
    request.headers.get('content-type')?.split(';')[0] !== 'application/x-www-form-urlencoded') {
    return page('<section class="card"><h1>Invalid request</h1><p class="muted">Reopen the secure NDA link and try again.</p></section>', 403);
  }
  try {
    const raw = await request.text();
    if (raw.length > 300000) return page('<section class="card"><h1>Request too large</h1><p class="muted">Please clear your signature and try again.</p></section>', 413);
    const form = new URLSearchParams(raw);
    const operation = form.get('operation');
    if (form.getAll('operation').length !== 1) return unavailable();
    if (operation === 'download') {
      const response = await call('download', code, token);
      if (!response.ok || response.headers.get('content-type')?.split(';')[0] !== 'application/pdf') return unavailable(response.status === 404 ? 404 : 503);
      const filename = 'Signed-NDA.pdf';
      return new Response(response.body, {
        headers: {
          ...headers,
          'Content-Type': 'application/pdf',
          'Content-Disposition': 'attachment; filename="' + filename + '"',
          'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
        },
      });
    }
    if (operation !== 'sign' || form.getAll('signatureData').length !== 1 || form.getAll('consent').length !== 1 ||
      form.get('consent') !== 'yes') return page('<section class="card"><h1>Signature not completed</h1><p class="muted">Confirm consent and draw your signature before submitting.</p></section>', 400);
    const signatureData = form.get('signatureData') || '';
    if (signatureData.length > 220000 || !/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(signatureData)) {
      return page('<section class="card"><h1>Signature not accepted</h1><p class="muted">Please draw your signature again and submit.</p></section>', 400);
    }
    const forwarded = request.headers.get('x-forwarded-for') || '';
    const clientIp = forwarded.split(',')[0].trim().slice(0, 80) || request.headers.get('x-real-ip') || '';
    const userAgent = (request.headers.get('user-agent') || '').slice(0, 300);
    const response = await call('sign', code, token, { signatureData, consent: true, clientIp, userAgent });
    const result = await response.json().catch(() => ({})) as { state?: string };
    if (!response.ok || !['signed', 'already_signed'].includes(result.state || '')) {
      const message = result.state === 'already_signed'
        ? 'This agreement has already been signed. Refresh the page to view the completed copy.'
        : 'We could not complete the signature. The link may have expired or been cancelled. Please contact your sourcing team.';
      return page('<section class="card"><h1>Signature not completed</h1><p class="notice error">' + escape(message) + '</p><p><a href="/c/' + code + '/nda/' + token + '">Refresh NDA</a></p></section>', response.status === 404 ? 404 : 409);
    }
    return new Response(null, { status: 303, headers: { ...headers, Location: '/c/' + code + '/nda/' + token } });
  } catch {
    return unavailable(503);
  }
}
