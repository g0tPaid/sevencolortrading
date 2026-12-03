const portalOrigin = 'https://soloflow.practicalthings.store';
const previewImage = 'https://sourcing.center/sourcing-center-logo.png';
const previewTitle = 'Your private order dashboard | Sourcing Center';
const previewDescription = 'Track your sourcing orders, quality checks and shipments with Seven Color Trading Co Ltd.';
export const dynamic = 'force-dynamic';
const privacyHeaders = {
  'Content-Type': 'text/html; charset=utf-8',
  'Cache-Control': 'private, no-store',
  'Referrer-Policy': 'no-referrer',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'X-Content-Type-Options': 'nosniff',
};
const previewMeta = '<meta property="og:type" content="website"><meta property="og:site_name" content="Sourcing Center"><meta property="og:title" content="' + previewTitle + '"><meta property="og:description" content="' + previewDescription + '"><meta property="og:image" content="' + previewImage + '"><meta property="og:image:type" content="image/png"><meta property="og:image:width" content="1536"><meta property="og:image:height" content="1024"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="' + previewTitle + '"><meta name="twitter:description" content="' + previewDescription + '"><meta name="twitter:image" content="' + previewImage + '">';
function genericPage(status: number, message: string) {
  return new Response('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + previewTitle + '</title>' + previewMeta + '</head><body><h1>Sourcing Center</h1><p>' + message + '</p></body></html>', { status, headers: { ...privacyHeaders, 'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'" } });
}

function telegramControl(code: string) {
  return '<section aria-label="Telegram notifications" style="margin:18px 0;padding:15px;border:1px solid #e5e7eb;border-radius:16px;background:#fff;text-align:center"><strong>Telegram notifications</strong><p style="font-size:12px;color:#626672;margin:7px 0 12px">Invoice updates, order progress &amp; QC photos</p><a href="/c/'+code+'/telegram" style="display:inline-flex;align-items:center;gap:8px;border-radius:12px;padding:10px 18px;background:#229ed9;color:#fff;text-decoration:none;font-weight:700"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.7 3.2 2.8 10.5c-1.3.5-1.3 1.2-.2 1.6l4.8 1.5 1.8 5.5c.2.6.1.8.7.8.5 0 .7-.2.9-.5l2.4-2.4 5 3.7c.9.5 1.5.2 1.7-.8L23 4.8c.3-1.3-.5-1.9-1.3-1.6ZM9 13.3l9.5-6c.5-.3 1-.1.6.3l-7.8 7.1-.3 3.1-2-4.5Z"/></svg> Connect / manage Telegram</a></section>';
}
function addTelegramControl(body: ReadableStream<Uint8Array> | null, code: string) {
  if (!body || process.env.TELEGRAM_PORTAL_ENABLED !== 'true') return body;
  // Preserve streaming and only retain enough text to find the fixed footer marker.
  const marker='<footer class="wallet-footer">', decoder=new TextDecoder(), encoder=new TextEncoder();
  let carry='', inserted=false;
  return body.pipeThrough(new TransformStream<Uint8Array,Uint8Array>({
    transform(chunk,controller){
      let value=carry+decoder.decode(chunk,{stream:true});carry='';
      if(!inserted){
        const index=value.indexOf(marker);
        if(index>=0){value=value.slice(0,index)+telegramControl(code)+value.slice(index);inserted=true;}
        else if(value.length<marker.length){carry=value;return;}
        else{carry=value.slice(-(marker.length-1));value=value.slice(0,-(marker.length-1));}
      }
      if(value)controller.enqueue(encoder.encode(value));
    },
    flush(controller){const rest=carry+decoder.decode();if(rest)controller.enqueue(encoder.encode(rest));}
  }));
}

export async function GET(request: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code: rawCode } = await params;
  // Meta's template editor can append its dynamic variable to a URL already containing {{1}}.
  // Strip only the exact known literal prefix; still require the original 128-bit private alias.
  const code = /^\{\{1\}\}[A-Za-z0-9_-]{22}$/.test(rawCode) ? rawCode.slice(5) : rawCode;
  if (code !== rawCode) {
    const canonical = new URL(request.url);
    canonical.pathname = '/c/' + code;
    return new Response(null, { status: 307, headers: { ...privacyHeaders, Location: canonical.pathname + canonical.search } });
  }
  if (!/^[A-Za-z0-9_-]{22}$/.test(code)) return genericPage(404, 'This private link is unavailable.');
  // Preview services get branding only, never the customer's invoices or identity.
  if (/WhatsApp|facebookexternalhit|Facebot|Twitterbot|TelegramBot|Slackbot|Discordbot|LinkedInBot|SkypeUriPreview|Googlebot|bingbot|Applebot|preview/i.test(request.headers.get('user-agent') || '')) {
    return genericPage(200, 'Open your private order dashboard in your browser.');
  }
  const query = new URL(request.url).searchParams;
  const url = new URL('/api/v1/partner-shipments/' + code, portalOrigin);
  if (query.get('view') === 'grid') url.searchParams.set('view', 'grid');
  const orderFilter = query.get('orders');
  if (orderFilter === 'active' || orderFilter === 'paid' || orderFilter === 'unpaid') url.searchParams.set('orders', orderFilter);
  if (query.get('enriched') === '1') url.searchParams.set('enriched', '1');
  url.searchParams.set('brand', 'sourcing-center');
  const wise = query.get('payWise'), kem = query.get('payKem');
  if (wise !== null || kem !== null) {
    const number = wise ?? kem!;
    if ((wise !== null && kem !== null) || !number.trim() || number.length > 250) return genericPage(404, 'This payment link is unavailable.');
    url.searchParams.set(wise !== null ? 'payWise' : 'payKem', number);
    try {
      const payment = await fetch(url, { cache: 'no-store', redirect: 'manual', signal: AbortSignal.timeout(20000) });
      const location = payment.headers.get('location');
      const allowed = wise !== null ? location === 'https://wise.com/pay/me/ajmala214' :
        !!location && /^https:\/\/soloflow\.practicalthings\.store\/api\/pdf\/public-invoice\/p1_[A-Za-z0-9_-]+\.[A-Za-z0-9_-]{43}\/kem$/.test(location);
      if (payment.status !== 303 || !allowed || !location) {
        return genericPage(payment.status === 404 ? 404 : 503, 'This payment link is currently unavailable. Please contact your sourcing team.');
      }
      return new Response(null, { status: 303, headers: { ...privacyHeaders, Location: location } });
    } catch { return genericPage(503, 'This payment link is temporarily unavailable. Please try again.'); }
  }
  const receipt = query.get('receipt');
  const invoice = query.get('invoice');
  const documentNumber = receipt ?? invoice;
  if (documentNumber !== null) {
    if (!documentNumber.trim() || documentNumber.length > 250) return new Response(null, { status: 404, headers: privacyHeaders });
    url.searchParams.set(receipt !== null ? 'receipt' : 'invoice', documentNumber);
    try {
      const pdf = await fetch(url, { cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(30000) });
      if (!pdf.ok || pdf.headers.get('content-type')?.split(';')[0] !== 'application/pdf') {
        return new Response(null, { status: pdf.status === 404 ? 404 : 503, headers: privacyHeaders });
      }
      const filename = (receipt !== null ? 'Payment-receipt-' : 'Invoice-') + documentNumber.replace(/[^a-zA-Z0-9_.-]/g, '_').slice(0, 100) + '.pdf';
      return new Response(pdf.body, { headers: { ...privacyHeaders, 'Content-Type': 'application/pdf', 'Content-Disposition': 'attachment; filename="' + filename + '"', 'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'" } });
    } catch { return new Response(null, { status: 503, headers: privacyHeaders }); }
  }
  const qcPhoto = query.get('qcPhoto');
  if (qcPhoto !== null) {
    if (!/^[a-z0-9]{20,40}$/.test(qcPhoto)) return new Response(null, { status: 404, headers: privacyHeaders });
    url.searchParams.set('qcPhoto', qcPhoto);
    try {
      const image = await fetch(url, { cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(20000) });
      if (!image.ok || image.headers.get('content-type')?.split(';')[0] !== 'image/jpeg') {
        return new Response(null, { status: image.status === 404 ? 404 : 503, headers: privacyHeaders });
      }
      return new Response(image.body, { headers: { ...privacyHeaders, 'Content-Type': 'image/jpeg', 'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'" } });
    } catch { return new Response(null, { status: 503, headers: privacyHeaders }); }
  }
  try {
    const requestHeaders = new Headers();
    // Only automatic refreshes need conditional requests; initial navigation must receive HTML.
    if (query.get('enriched') === '1') {
      const etag = request.headers.get('if-none-match');
      if (etag) requestHeaders.set('if-none-match', etag);
    }
    const upstream = await fetch(url, { headers: requestHeaders, cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(30000) });
    const headers = new Headers(privacyHeaders);
    for (const key of ['content-security-policy', 'etag']) {
      const value = upstream.headers.get(key);
      if (value) headers.set(key, value);
    }
    if (upstream.status === 304) return new Response(null, { status: 304, headers });
    if (!upstream.ok) return genericPage(upstream.status === 404 ? 404 : 503, upstream.status === 404 ? 'This private link is unavailable.' : 'Your dashboard is temporarily unavailable. Please try again.');
    // The branded upstream representation is ready to stream, without another HTML buffer.
    if (upstream.headers.get('x-portal-representation') === 'sourcing-center') {
      return new Response(addTelegramControl(upstream.body, code), { status: 200, headers });
    }
    // Maintain compatibility during the rolling SoloFlow release.
    const html = (await upstream.text())
      .replace('Customer orders &amp; shipments · SoloFlow', 'Customer orders &amp; shipments · Sourcing Center')
      .replace(/(src="|url\(')(\/(?:icons|uploads)\/)/g, '$1' + portalOrigin + '$2');
    return new Response(process.env.TELEGRAM_PORTAL_ENABLED === 'true' ? html.replace('<footer class="wallet-footer">', telegramControl(code)+'<footer class="wallet-footer">') : html, { status: 200, headers });
  } catch {
    return genericPage(503, 'Your dashboard is temporarily unavailable. Please try again.');
  }
}

export async function POST(request: Request, {params}: {params: Promise<{code:string}>}) {
  const {code}=await params;
  const origin=request.headers.get('origin');
  if(!/^[A-Za-z0-9_-]{22}$/.test(code)||!origin||!['https://sourcing.center','https://www.sourcing.center'].includes(origin)||request.headers.get('content-type')?.split(';')[0]!=='application/json') return Response.json({ok:false},{status:403,headers:{'Cache-Control':'private,no-store'}});
  try {
    const raw=await request.text();
    if(raw.length>6000)return Response.json({ok:false},{status:413,headers:{'Cache-Control':'private,no-store'}});
    const {number,revision,decision,reason}=JSON.parse(raw);
    const response=await fetch(portalOrigin+'/api/v1/partner-shipments/'+code,{method:'POST',headers:{'Content-Type':'application/json',Origin:origin},body:JSON.stringify({number,revision,decision,reason}),cache:'no-store',redirect:'error',signal:AbortSignal.timeout(20000)});
    return Response.json({ok:response.ok},{status:response.ok?200:response.status===409?409:response.status===404?404:503,headers:{'Cache-Control':'private,no-store','Referrer-Policy':'no-referrer'}});
  }catch{return Response.json({ok:false},{status:503,headers:{'Cache-Control':'private,no-store'}})}
}
