import sharp from 'sharp';
import { stageArtData } from '@/lib/whatsapp-stage-art';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const stages = { 'warehouse.jpg': { column: 2, markX: .16, markY: .45, markWidth: .10 }, 'qc.jpg': { column: 3, markX: .33, markY: .75, markWidth: .11 } } as const;
const mark = Buffer.from("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 96 112\" role=\"img\" aria-label=\"Seven Color\">\n  <path fill=\"#E11D48\" d=\"M8 10h72l-4 11H36L18 98H4L24 21h40l2-11H8z\"/>\n  <path fill=\"#E11D48\" d=\"M66 21L44 98h13L79 21z\"/>\n  <path fill=\"#E11D48\" d=\"M18 98l9-7 7 9-9 7z\"/>\n</svg>\n");
export async function GET(_request: Request, context: { params: Promise<{stage:string}> }) {
  const {stage} = await context.params;
  if (!Object.prototype.hasOwnProperty.call(stages, stage)) return new Response(null,{status:404});
  const config = stages[stage as keyof typeof stages];
  const source = Buffer.from(stageArtData.split(',')[1], 'base64');
  const metadata = await sharp(source).metadata();
  if (!metadata.width || !metadata.height || metadata.width % 4 || metadata.height % 2) return new Response(null,{status:503});
  const cellWidth = metadata.width / 4, cellHeight = metadata.height / 2;
  const size = 448;
  const tile = await sharp(source).extract({left:config.column*cellWidth,top:0,width:cellWidth,height:cellHeight}).resize(size,size,{fit:'contain',background:'white'}).flatten({background:'white'}).png().toBuffer();
  const logo = await sharp(mark).resize(Math.round(size*config.markWidth)).png().toBuffer();
  const branded = await sharp(tile).composite([{input:logo,left:Math.round(size*config.markX),top:Math.round(size*config.markY),blend:'multiply'}]).png().toBuffer();
  const jpg = await sharp({create:{width:800,height:450,channels:3,background:'white'}}).composite([{input:branded,left:176,top:1}]).jpeg({quality:92}).toBuffer();
  return new Response(new Uint8Array(jpg),{headers:{'Content-Type':'image/jpeg','Cache-Control':'public,max-age=86400','Content-Disposition':'inline; filename="'+stage+'"','X-Content-Type-Options':'nosniff'}});
}
