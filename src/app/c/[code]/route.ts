import { enhanceDashboard } from './dashboard-navigation';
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
  const updateAttachment = query.get('updateAttachment');
  if (updateAttachment !== null) {
    const fileHeaders = { ...privacyHeaders, 'Content-Security-Policy': "default-src 'none'; sandbox; frame-ancestors 'none'" };
    if (!/^[a-z0-9]{20,40}$/.test(updateAttachment)) return new Response(null, { status: 404, headers: fileHeaders });
    url.searchParams.set('updateAttachment', updateAttachment);
    try {
      const file = await fetch(url, { cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(20000) });
      const mime = file.headers.get('content-type')?.split(';')[0];
      if (!file.ok || !mime || !['image/jpeg', 'image/png', 'application/pdf', 'video/mp4'].includes(mime)) {
        return new Response(null, { status: file.status === 404 ? 404 : 503, headers: fileHeaders });
      }
      const inline = mime === 'image/jpeg' || mime === 'image/png';
      const upstreamName = /filename="([A-Za-z0-9._-]{1,120})"/.exec(file.headers.get('content-disposition') || '')?.[1];
      const filename = upstreamName || 'attachment';
      return new Response(file.body, { headers: { ...fileHeaders, 'Content-Type': mime, 'Content-Disposition': (inline ? 'inline' : 'attachment') + '; filename="' + filename + '"' } });
    } catch { return new Response(null, { status: 503, headers: fileHeaders }); }
  }
  // Shared files and photos: the private code is still checked by SoloFlow for every file.
  const cabinetFile = query.get('cabinetFile');
  if (cabinetFile !== null) {
    const fileHeaders = { ...privacyHeaders, 'Content-Security-Policy': "default-src 'none'; sandbox; frame-ancestors 'none'" };
    if (!/^[a-z0-9]{20,40}$/i.test(cabinetFile)) return new Response(null, { status: 404, headers: fileHeaders });
    url.searchParams.set('cabinetFile', cabinetFile);
    if (query.get('preview') === '1') url.searchParams.set('preview', '1');
    try {
      const file = await fetch(url, { cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(30000) });
      if (!file.ok) return new Response(null, { status: file.status === 404 ? 404 : 503, headers: fileHeaders });
      const mime = file.headers.get('content-type')?.split(';')[0] || 'application/octet-stream';
      const disposition = file.headers.get('content-disposition') || 'attachment';
      const inline = disposition.startsWith('inline;') && ['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(mime);
      return new Response(file.body, { headers: { ...fileHeaders, 'Content-Type': mime, 'Content-Disposition': inline ? disposition : disposition.replace(/^inline/, 'attachment') } });
    } catch { return new Response(null, { status: 503, headers: fileHeaders }); }
  }
  if (query.get('cabinet') === '1') {
    url.searchParams.set('cabinet', '1');
    try {
      const page = await fetch(url, { cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(20000) });
      if (!page.ok) return genericPage(page.status === 404 ? 404 : 503, page.status === 404 ? 'This private link is unavailable.' : 'Your files are temporarily unavailable. Please try again.');
      return new Response(page.body, { headers: { ...privacyHeaders, 'Content-Security-Policy': page.headers.get('content-security-policy') || "default-src 'none'; frame-ancestors 'none'" } });
    } catch { return genericPage(503, 'Your files are temporarily unavailable. Please try again.'); }
  }
  const updatesPage = query.get('updatesPage');
  if (updatesPage && /^[1-9][0-9]{0,5}$/.test(updatesPage)) url.searchParams.set('updatesPage', updatesPage);
  const packagePhoto = query.get('packagePhoto');
  const qcPhoto = packagePhoto ?? query.get('qcPhoto');
  if (qcPhoto !== null) {
    if (!/^[a-z0-9]{20,40}$/.test(qcPhoto)) return new Response(null, { status: 404, headers: privacyHeaders });
    url.searchParams.set(packagePhoto !== null ? 'packagePhoto' : 'qcPhoto', qcPhoto);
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
      return new Response(enhanceDashboard(upstream.body, code, process.env.TELEGRAM_PORTAL_ENABLED === 'true'), { status: 200, headers });
    }
    // Maintain compatibility during the rolling SoloFlow release.
    const html = (await upstream.text())
      .replace('Customer orders &amp; shipments · SoloFlow', 'Customer orders &amp; shipments · Sourcing Center')
      .replace(/(src="|url\(')(\/(?:icons|uploads)\/)/g, '$1' + portalOrigin + '$2');
    return new Response(enhanceDashboard(new Response(html).body, code, process.env.TELEGRAM_PORTAL_ENABLED === 'true'), { status: 200, headers });
  } catch {
    return genericPage(503, 'Your dashboard is temporarily unavailable. Please try again.');
  }
}

async function cabinetPost(code:string,origin:string,body:Record<string,unknown>){
  const response=await fetch(portalOrigin+'/api/v1/partner-shipments/'+code,{method:'POST',headers:{'Content-Type':'application/json',Origin:origin},body:JSON.stringify(body),cache:'no-store',redirect:'error',signal:AbortSignal.timeout(45000)});
  return Response.json({ok:response.ok},{status:response.ok?200:[400,404,413].includes(response.status)?response.status:503,headers:{'Cache-Control':'private, no-store','Referrer-Policy':'no-referrer'}});
}

export async function POST(request: Request, {params}: {params: Promise<{code:string}>}) {
  const {code}=await params;
  const origin=request.headers.get('origin');
  if(!/^[A-Za-z0-9_-]{22}$/.test(code)||!origin||!['https://sourcing.center','https://www.sourcing.center'].includes(origin)||request.headers.get('content-type')?.split(';')[0]!=='application/json') return Response.json({ok:false},{status:403,headers:{'Cache-Control':'private,no-store'}});
  try {
    // Customer uploads are up to 5 MB each, sent as base64.
    if(Number(request.headers.get('content-length')||0)>8_500_000)return Response.json({ok:false},{status:413,headers:{'Cache-Control':'private,no-store'}});
    const raw=await request.text();
    if (Buffer.byteLength(raw, 'utf8') > 8_500_000) return Response.json({ok:false},{status:413,headers:{'Cache-Control':'private,no-store'}});
    const parsed = JSON.parse(raw);
    const {action,number,revision,decision,reason,through,name,folder,data:fileData}=parsed;
    if (action === 'rfq-list' || action === 'rfq-submit') {
      const rfqHeaders = {'Cache-Control':'private, no-store','Referrer-Policy':'no-referrer'};
      // The authenticated SoloFlow portal validates and stores the RFQ; only forward its supported fields.
      const body = action === 'rfq-list' ? {action} : {
        action, description:parsed.description, links:parsed.links, quantity:parsed.quantity,
        photos:parsed.photos, clientRequestId:parsed.clientRequestId,
      };
      const response = await fetch(portalOrigin+'/api/v1/partner-shipments/'+code,{
        method:'POST',headers:{'Content-Type':'application/json',Origin:origin},
        body:JSON.stringify(body),cache:'no-store',redirect:'error',signal:AbortSignal.timeout(50_000),
      });
      if (response.ok) return Response.json(await response.json(),{headers:rfqHeaders});
      const status = [400,404,413].includes(response.status) ? response.status : 503;
      const data = status === 400 ? await response.json().catch(()=>({})) : {};
      return Response.json({message:typeof data?.message==='string'?data.message:status===413?'Your quote request is too large. Try fewer product photos.':'Could not complete quote request. Please try again.'},{status,headers:rfqHeaders});
    }
    // Larger payloads are only supported for quote requests and cabinet uploads.
    if(raw.length>6000&&action!=='cabinet-upload')return Response.json({ok:false},{status:413,headers:{'Cache-Control':'private,no-store'}});
    if(action==='cabinet-read')return cabinetPost(code,origin,{action});
    if(action==='cabinet-upload')return cabinetPost(code,origin,{action,name,folder,data:fileData});
    if (action === 'customer-updates-mark-read') {
      const readHeaders = {'Cache-Control':'private, no-store','Referrer-Policy':'no-referrer'};
      if (typeof through !== 'string' || through.length > 30 || !Number.isFinite(Date.parse(through))) return Response.json({ok:false},{status:400,headers:readHeaders});
      const response = await fetch(portalOrigin+'/api/v1/partner-shipments/'+code,{
        method:'POST',headers:{'Content-Type':'application/json',Origin:origin},
        body:JSON.stringify({action,through}),cache:'no-store',redirect:'error',signal:AbortSignal.timeout(15000),
      });
      return Response.json({ok:response.ok},{status:response.ok?200:response.status===400?400:response.status===404?404:503,headers:readHeaders});
    }
    if(action==='google-wallet-status'||action==='add-google-wallet'||action==='add-samsung-wallet'){
      const checking=action==='google-wallet-status';
      const wallet=await fetch(portalOrigin+'/api/v1/partner-shipments/'+code,{
        method:'POST',
        headers:{'Content-Type':'application/json',Origin:origin},
        body:JSON.stringify({action}),
        cache:'no-store',
        redirect:'error',
        signal:AbortSignal.timeout(checking?5000:60000),
      });
      const walletHeaders={'Cache-Control':'private, no-store','Referrer-Policy':'no-referrer'};
      if(!wallet.ok)return Response.json({ok:false},{status:503,headers:walletHeaders});
      const data=await wallet.json();
      if(checking)return Response.json({enabled:data.enabled===true,samsung:data.samsung===true},{headers:walletHeaders});
      const walletUrl=action==='add-samsung-wallet'?/^https:\/\/a\.swallet\.link\/atw\/v3\/[A-Za-z0-9]+#Clip\?cdata=[A-Za-z0-9_.-]+$/:/^https:\/\/pay\.google\.com\/gp\/v\/save\/[A-Za-z0-9_.-]+$/;
      if(typeof data.url!=='string'||!walletUrl.test(data.url)){
        return Response.json({ok:false},{status:503,headers:walletHeaders});
      }
      return Response.json({url:data.url},{headers:walletHeaders});
    }
    const response=await fetch(portalOrigin+'/api/v1/partner-shipments/'+code,{method:'POST',headers:{'Content-Type':'application/json',Origin:origin},body:JSON.stringify({number,revision,decision,reason}),cache:'no-store',redirect:'error',signal:AbortSignal.timeout(20000)});
    return Response.json({ok:response.ok},{status:response.ok?200:response.status===409?409:response.status===404?404:503,headers:{'Cache-Control':'private,no-store','Referrer-Policy':'no-referrer'}});
  }catch{return Response.json({ok:false},{status:503,headers:{'Cache-Control':'private,no-store'}})}
}
