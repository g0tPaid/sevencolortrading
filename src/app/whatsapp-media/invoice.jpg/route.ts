import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function GET() {
  const mark = await readFile(path.join(process.cwd(),'public','seven-color-mark-clear.svg'));
  const logo = await sharp(mark).resize(96,112,{fit:'contain',background:'transparent'}).png().toBuffer();
  const art = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
    <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#fce7ef"/></linearGradient></defs>
    <rect width="800" height="450" fill="url(#bg)"/>
    <rect x="32" y="32" width="736" height="386" rx="28" fill="#fff" stroke="#efdce4"/>
    <text x="188" y="116" font-family="sans-serif" font-weight="bold" font-size="36" fill="#84143c">sourcing.center</text>
    <text x="188" y="150" font-family="sans-serif" font-size="18" fill="#67545c">CHINA SOURCING &amp; LOGISTICS</text>
    <path d="M76 182H724" stroke="#eadbe1"/>
    <text x="76" y="244" font-family="sans-serif" font-size="36" font-weight="bold" fill="#261c20">Your invoice is ready</text>
    <text x="76" y="281" font-family="sans-serif" font-size="23" fill="#67545c">Choose your preferred payment method.</text>
    <rect x="76" y="320" width="306" height="56" rx="14" fill="#9fe870"/>
    <text x="229" y="355" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#163300">Wise</text>
    <rect x="396" y="320" width="328" height="56" rx="14" fill="#171717"/>
    <text x="560" y="355" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#fff">KEM</text>
  </svg>`);
  const jpg = await sharp(art).composite([{input:logo,left:76,top:52}]).jpeg({quality:92}).toBuffer();
  return new Response(new Uint8Array(jpg),{headers:{'Content-Type':'image/jpeg','Cache-Control':'public,max-age=86400','Content-Disposition':'inline; filename="invoice.jpg"','X-Content-Type-Options':'nosniff'}});
}
