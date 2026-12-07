import type { NextRequest } from 'next/server';
import { officialSealBase64 } from '@/components/nda/official-seal';

const portalOrigin = 'https://soloflow.practicalthings.store';
const privacyHeaders = {
  'Cache-Control': 'private, no-store',
  'Referrer-Policy': 'no-referrer',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Content-Security-Policy': "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'self'; form-action 'none'; frame-ancestors 'none'; base-uri 'none'",
};

function escapeHtml(value: unknown) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character] as string);
}

function page(status: number, title: string, message: string) {
  const html = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
    escapeHtml(title) + ' | Sourcing Center</title></head><body style="margin:0;background:#f7f8fb;color:#1e293b;font:16px/1.6 Arial,sans-serif"><main style="max-width:680px;margin:8vh auto;padding:32px 22px;background:white;border:1px solid #e5e7eb;border-radius:22px"><p style="color:#e40046;font-weight:700;letter-spacing:.12em;font-size:12px">SOURCING CENTER</p><h1>' +
    escapeHtml(title) + '</h1><p>' + escapeHtml(message) + '</p></main></body></html>';
  return new Response(html, { status, headers: { ...privacyHeaders, 'Content-Type': 'text/html; charset=utf-8' } });
}

type Clause = { title: string; body: string };
type Snapshot = {
  number: string;
  company: { legalName: string; tradingName: string; representative: string; title: string; address?: string; email?: string; phone?: string; website?: string };
  customer: { name: string; company?: string; email?: string; phone?: string; address?: string };
  clauses: Clause[];
};
type NdaRead = { id: string; number: string; status: 'PENDING' | 'SIGNED'; snapshot: Snapshot; signedAt?: string | null; signerName?: string | null; canDownload?: boolean };

function renderNda(record: NdaRead) {
  const snapshot = record.snapshot;
  const customer = snapshot.customer;
  const clauses = Array.isArray(snapshot.clauses) ? snapshot.clauses : [];
  const clauseHtml = clauses.map(clause =>
    '<section class="clause"><h3>' + escapeHtml(clause.title) + '</h3><p>' + escapeHtml(clause.body) + '</p></section>'
  ).join('');
  const signed = record.status === 'SIGNED';
  const title = signed ? 'NDA completed' : 'Mutual Non-Disclosure Agreement';
  const signing = signed ? '' : `
    <section class="sign-card" id="sign-card">
      <h2>Customer signature</h2>
      <p>Draw your signature below using your finger, mouse or trackpad.</p>
      <canvas id="signature" width="900" height="240" aria-label="Draw your signature"></canvas>
      <div class="actions">
        <button class="secondary" id="clear" type="button">Clear signature</button>
      </div>
      <label class="consent"><input id="consent" type="checkbox"><span>I accept the agreement and consent to electronic signing. I understand my electronic signature will be attached to this agreement and recorded with the signing time and available audit information.</span></label>
      <button class="primary" id="sign" type="button" disabled>Sign &amp; Complete</button>
      <p id="form-message" class="form-message" role="status"></p>
      <p class="fine">This signing link is specific to your Sourcing Center customer account. Your signature, consent, signing time, browser information and available network information will be recorded.</p>
    </section>`;
  const script = signed ? `
    document.getElementById('download').addEventListener('click', downloadSigned);
    async function downloadSigned(){
      const button=document.getElementById('download');button.disabled=true;button.textContent='Preparing PDF…';
      try{
        const response=await fetch(location.pathname,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'download'})});
        if(!response.ok)throw new Error('The signed PDF is not available yet.');
        const blob=await response.blob();const url=URL.createObjectURL(blob);const a=document.createElement('a');
        a.href=url;a.download='${escapeHtml(record.number)}-signed.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
      }catch(error){document.getElementById('signed-message').textContent=error.message||'Download failed.';}
      finally{button.disabled=false;button.textContent='Download signed NDA';}
    }` : `
    const canvas=document.getElementById('signature'),ctx=canvas.getContext('2d'),consent=document.getElementById('consent'),signButton=document.getElementById('sign');
    let drawing=false,hasInk=false;
    function white(){ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);}
    white();ctx.strokeStyle='#172033';ctx.lineWidth=5;ctx.lineCap='round';ctx.lineJoin='round';
    function point(event){const rect=canvas.getBoundingClientRect();return {x:(event.clientX-rect.left)*canvas.width/rect.width,y:(event.clientY-rect.top)*canvas.height/rect.height};}
    canvas.addEventListener('pointerdown',event=>{event.preventDefault();canvas.setPointerCapture(event.pointerId);drawing=true;const p=point(event);ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x+.1,p.y+.1);ctx.stroke();hasInk=true;update();});
    canvas.addEventListener('pointermove',event=>{if(!drawing)return;event.preventDefault();const p=point(event);ctx.lineTo(p.x,p.y);ctx.stroke();});
    function stop(){drawing=false;}
    canvas.addEventListener('pointerup',stop);canvas.addEventListener('pointercancel',stop);canvas.addEventListener('lostpointercapture',stop);
    function update(){signButton.disabled=!(hasInk&&consent.checked);}
    consent.addEventListener('change',update);
    document.getElementById('clear').addEventListener('click',()=>{white();hasInk=false;update();});
    signButton.addEventListener('click',async()=>{
      if(!hasInk||!consent.checked)return;
      signButton.disabled=true;signButton.textContent='Submitting signature…';
      const message=document.getElementById('form-message');
      try{
        const signatureData=canvas.toDataURL('image/jpeg',.9);
        const response=await fetch(location.pathname,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'sign',signatureData,consent:true})});
        const result=await response.json().catch(()=>({}));
        if(!response.ok)throw new Error(result.message||'The signature could not be saved. Please try again.');
        document.getElementById('sign-card').remove();
        const state=document.getElementById('status');
        state.className='status signed';state.innerHTML='<strong>Agreement signed successfully</strong><span>Your electronic signature has been recorded.</span>';
        document.getElementById('download-area').hidden=false;
        document.getElementById('download').addEventListener('click',downloadSigned);
      }catch(error){message.textContent=error.message||'The signature could not be saved.';signButton.disabled=false;signButton.textContent='Sign & Complete';}
    });
    async function downloadSigned(){
      const button=document.getElementById('download');button.disabled=true;button.textContent='Preparing PDF…';
      try{
        const response=await fetch(location.pathname,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'download'})});
        if(!response.ok)throw new Error('The signed PDF is not available yet.');
        const blob=await response.blob();const url=URL.createObjectURL(blob);const a=document.createElement('a');
        a.href=url;a.download='${escapeHtml(record.number)}-signed.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
      }catch(error){document.getElementById('signed-message').textContent=error.message||'Download failed.';}
      finally{button.disabled=false;button.textContent='Download signed NDA';}
    }`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(title)} | Sourcing Center</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f4f6fa;color:#172033;font:15px/1.65 Inter,Arial,sans-serif}.shell{max-width:860px;margin:0 auto;padding:26px 16px 64px}.brand{display:flex;align-items:center;gap:12px;margin:8px 0 24px}.mark{width:42px;height:42px;border-radius:14px;background:#e40046;color:#fff;display:grid;place-items:center;font-weight:800;font-size:18px;box-shadow:0 8px 20px #e4004625}.brand small{display:block;color:#667085;font-size:11px;letter-spacing:.16em;font-weight:700}.brand strong{font-size:16px}.hero,.paper,.sign-card{background:#fff;border:1px solid #e4e7ec;border-radius:22px;box-shadow:0 12px 34px #1d293910}.hero{padding:26px;margin-bottom:16px}.eyebrow{color:#e40046;font-size:11px;font-weight:800;letter-spacing:.16em}.hero h1{font-size:clamp(25px,5vw,34px);line-height:1.18;margin:10px 0}.muted{color:#667085}.status{display:flex;flex-direction:column;gap:3px;padding:14px 16px;border-radius:14px;margin-top:18px;font-size:13px}.status.pending{background:#fff8e8;color:#8a5a00}.status.signed{background:#ecfdf3;color:#067647}.paper{padding:24px;margin-bottom:16px}.paper-head{border-bottom:1px solid #eaecf0;padding-bottom:16px;margin-bottom:16px}.paper-head h2{font-size:20px;margin:0 0 6px}.party{padding:14px;border-radius:13px;background:#f8fafc;margin:10px 0;font-size:13px}.party strong{display:block;color:#344054}.seal{display:block;width:220px;max-width:100%;height:auto;margin-top:12px}.clause{padding:13px 0;border-bottom:1px solid #f0f1f4}.clause:last-child{border:0}.clause h3{font-size:13px;margin:0 0 6px}.clause p{margin:0;color:#475467;font-size:13px;line-height:1.7}.sign-card{padding:24px}.sign-card h2{font-size:20px;margin:0 0 4px}.sign-card p{color:#667085;font-size:13px;margin:5px 0 14px}canvas{display:block;width:100%;height:auto;min-height:140px;border:1px solid #d0d5dd;border-radius:13px;background:#fff;touch-action:none}.actions{display:flex;justify-content:flex-end;margin:8px 0 18px}.button,button{border:0;border-radius:11px;padding:12px 16px;font-weight:700;cursor:pointer;font-size:14px}.primary{width:100%;background:#e40046;color:white;margin-top:14px}.primary:disabled{opacity:.45;cursor:not-allowed}.secondary{background:#f2f4f7;color:#344054}.consent{display:flex;align-items:flex-start;gap:10px;font-size:13px;color:#344054}.consent input{width:18px;height:18px;flex:none;margin-top:2px;accent-color:#e40046}.fine{font-size:11px!important;line-height:1.5!important;margin-top:16px!important}.form-message{color:#b42318!important;min-height:18px}.download-area{margin-top:18px}.download-area[hidden]{display:none}.download{width:100%;background:#128c7e;color:#fff}.footer{text-align:center;color:#98a2b3;font-size:11px;margin-top:24px}@media(min-width:640px){.shell{padding-top:42px}.hero,.paper,.sign-card{padding:30px}.party-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.party{margin:0}}
</style>
</head>
<body><main class="shell">
  <div class="brand"><div class="mark">7</div><div><small>SOURCING CENTER</small><strong>Seven Color Trading Co Ltd</strong></div></div>
  <section class="hero">
    <p class="eyebrow">CUSTOMER CONFIDENTIALITY</p><h1>${escapeHtml(title)}</h1>
    <p class="muted">Hello ${escapeHtml(customer.name)}. Review the agreement below before signing.</p>
    <div class="status ${signed ? 'signed' : 'pending'}" id="status"><strong>${signed ? 'Agreement signed successfully' : 'Awaiting your signature'}</strong><span>${signed ? 'Signed at ' + escapeHtml(record.signedAt ?? '') : 'Secure electronic signing · ' + escapeHtml(record.number)}</span></div>
  </section>
  <section class="paper">
    <div class="paper-head"><h2>Mutual Non-Disclosure Agreement</h2><p class="muted" style="font-size:12px;margin:0">Agreement reference: ${escapeHtml(record.number)} · Effective on the date of the Customer electronic signature</p></div>
    <div class="party-grid">
      <div class="party"><strong>Party A · Sourcing Center</strong>${escapeHtml(snapshot.company.legalName)}<br>${escapeHtml(snapshot.company.tradingName)}<br>Representative: ${escapeHtml(snapshot.company.representative)} · ${escapeHtml(snapshot.company.title)}<img class="seal" src="data:image/jpeg;base64,${officialSealBase64}" alt="Company signature and stamp"></div>
      <div class="party"><strong>Party B · Customer</strong>${escapeHtml(customer.name)}${customer.company ? '<br>' + escapeHtml(customer.company) : ''}${customer.email ? '<br>' + escapeHtml(customer.email) : ''}${customer.phone ? '<br>' + escapeHtml(customer.phone) : ''}${customer.address ? '<br>' + escapeHtml(customer.address) : ''}</div>
    </div>
    <details open style="margin-top:18px"><summary style="cursor:pointer;font-weight:700;padding:8px 0">Review full agreement</summary>${clauseHtml}</details>
  </section>
  ${signing}
  <div class="download-area" id="download-area" ${signed ? '' : 'hidden'}>
    <button class="download" id="download" type="button">Download signed NDA</button>
    <p id="signed-message" class="muted" style="font-size:12px;text-align:center"></p>
  </div>
  <p class="footer">Secure customer-specific signing link · Sourcing Center</p>
</main>
<script>${script}</script>
</body></html>`;
}

async function readJson(request: Request): Promise<Record<string, unknown>> {
  const text = await request.text();
  if (text.length > 260_000) throw new Error('Request too large');
  const parsed: unknown = JSON.parse(text);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Invalid request body');
  return parsed as Record<string, unknown>;
}

function clientMeta(request: Request) {
  const forwarded = request.headers.get('x-forwarded-for') || '';
  return {
    clientIp: forwarded.split(',')[0].trim().slice(0, 80),
    userAgent: (request.headers.get('user-agent') || '').slice(0, 300),
  };
}

export async function GET(_request: NextRequest, { params }: { params: Promise<{ code: string; token: string }> }) {
  const { code, token } = await params;
  if (!/^[A-Za-z0-9_-]{22}$/.test(code) || !/^[A-Za-z0-9_-]{43}$/.test(token)) return page(404, 'Signing link unavailable', 'This NDA signing link is not valid.');
  try {
    const meta = clientMeta(_request);
    const response = await fetch(portalOrigin + '/api/v1/public-ndas/read', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ portalToken: code, ndaToken: token, clientIp: meta.clientIp, userAgent: meta.userAgent }),
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) return page(response.status === 404 ? 404 : 503, 'Signing link unavailable', response.status === 404 ? 'This NDA link is expired, cancelled or no longer active. Please contact your sourcing team.' : 'The agreement is temporarily unavailable. Please try again.');
    const record = await response.json() as NdaRead;
    if (!record?.snapshot?.customer?.name || !Array.isArray(record.snapshot.clauses) || !['PENDING', 'SIGNED'].includes(record.status)) {
      return page(404, 'Signing link unavailable', 'This NDA signing link is not valid.');
    }
    return new Response(renderNda(record), { status: 200, headers: { ...privacyHeaders, 'Content-Type': 'text/html; charset=utf-8' } });
  } catch {
    return page(503, 'Agreement temporarily unavailable', 'Please try again or contact your sourcing team.');
  }
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ code: string; token: string }> }) {
  const { code, token } = await params;
  const origin = request.headers.get('origin');
  if (!/^[A-Za-z0-9_-]{22}$/.test(code) || !/^[A-Za-z0-9_-]{43}$/.test(token) ||
      !origin || !['https://sourcing.center', 'https://www.sourcing.center'].includes(origin) ||
      request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
    return Response.json({ message: 'Forbidden' }, { status: 403, headers: privacyHeaders });
  }
  let body: Record<string, unknown>;
  try { body = await readJson(request); }
  catch { return Response.json({ message: 'Invalid request' }, { status: 400, headers: privacyHeaders }); }
  const meta = clientMeta(request);
  if (body.action === 'sign') {
    if (body.consent !== true || typeof body.signatureData !== 'string') {
      return Response.json({ message: 'Please accept the agreement and draw your signature.' }, { status: 400, headers: privacyHeaders });
    }
    try {
      const response = await fetch(portalOrigin + '/api/v1/public-ndas/sign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ portalToken: code, ndaToken: token, signatureData: body.signatureData, consent: true, clientIp: meta.clientIp, userAgent: meta.userAgent }),
        cache: 'no-store',
        redirect: 'error',
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json().catch(() => ({}));
      return Response.json(result, { status: response.status, headers: privacyHeaders });
    } catch {
      return Response.json({ message: 'The signature could not be submitted. Please try again.' }, { status: 503, headers: privacyHeaders });
    }
  }
  if (body.action === 'download') {
    try {
      const response = await fetch(portalOrigin + '/api/v1/public-ndas/download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ portalToken: code, ndaToken: token, clientIp: meta.clientIp, userAgent: meta.userAgent }),
        cache: 'no-store',
        redirect: 'error',
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok || response.headers.get('content-type')?.split(';')[0] !== 'application/pdf') {
        return Response.json({ message: 'The signed PDF is not available.' }, { status: response.status === 404 ? 404 : 503, headers: privacyHeaders });
      }
      return new Response(response.body, {
        status: 200,
        headers: {
          ...privacyHeaders,
          'Content-Type': 'application/pdf',
          'Content-Disposition': 'attachment; filename="Sourcing-Center-NDA-signed.pdf"',
          'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
        },
      });
    } catch {
      return Response.json({ message: 'The signed PDF could not be downloaded.' }, { status: 503, headers: privacyHeaders });
    }
  }
  return Response.json({ message: 'Unsupported action' }, { status: 400, headers: privacyHeaders });
}
