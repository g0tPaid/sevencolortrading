import sharp from 'sharp';
import {createHash} from 'node:crypto';
import {walletWordmarkPng} from '@/lib/wallet-wordmark';

export const runtime='nodejs';
// The four colorways and 7 outlines are adapted from the supplied reference cards.
// Wallet renders member details itself; never put a member ID, barcode or reward claim in shared artwork.
const palette={
 bronze:{top:'#F7E0C8',bottom:'#EBC9A1',pattern:'#AE6A31',bright:'#FFD99A',shade:'#9A561D'},
 silver:{top:'#F2F4F6',bottom:'#DDE0E7',pattern:'#808996',bright:'#FFFFFF',shade:'#979FAB'},
 gold:{top:'#FAE8A1',bottom:'#F2CD63',pattern:'#B88A21',bright:'#FFFCAA',shade:'#C68E0D'},
 platinum:{top:'#2F3038',bottom:'#1E1E25',pattern:'#A8AFBB',bright:'#FFFFFF',shade:'#A1A9B5'},
};
const cache={'Content-Type':'image/png','Cache-Control':'public, max-age=3600, stale-while-revalidate=86400','X-Content-Type-Options':'nosniff'};
const mark='M74 0H364L156 395L184 446L392 52L419 100L181 543L102 397L286 47H105L78 94H207L181 141H0Z';
const watermark='M17 24L72 8L51 91L62 103L83 15L91 22L69 121L40 97L58 27L29 35L27 44L46 38L43 51L10 61Z';
function tierArtwork(tier:keyof typeof palette){
 const c=palette[tier];
 // 1032 × 812 is Google's recommended generic-pass hero image size.
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1032" height="812" viewBox="0 0 1032 812">
 <defs>
 <linearGradient id="bg" x1="0" x2="0" y1="0" y2="1"><stop stop-color="${c.top}"/><stop offset="1" stop-color="${c.bottom}"/></linearGradient>
 <linearGradient id="metal" x1="0" x2="0" y1="0" y2="1"><stop stop-color="${c.bright}"/><stop offset="1" stop-color="${c.shade}"/></linearGradient>
 <pattern id="pattern" width="240" height="230" patternUnits="userSpaceOnUse"><g fill="${c.pattern}" opacity=".12">
 <path d="${watermark}" transform="translate(5 -12) scale(.95)"/><path d="${watermark}" transform="translate(125 -12) scale(.95)"/>
 <path d="${watermark}" transform="translate(-55 103) scale(.95)"/><path d="${watermark}" transform="translate(65 103) scale(.95)"/><path d="${watermark}" transform="translate(185 103) scale(.95)"/>
 </g></pattern>
 </defs><rect width="1032" height="812" fill="url(#bg)"/><rect width="1032" height="812" fill="url(#pattern)"/>
 <path d="${mark}" transform="translate(285 107) scale(1.1)" fill="url(#metal)"/></svg>`;
}
export async function GET(_request:Request,{params}:{params:Promise<{asset:string}>}){
 const {asset}=await params;
 try{
  if(asset==='wordmark.png'){
   const logo=Buffer.from(walletWordmarkPng,'base64');
   if(createHash('sha256').update(logo).digest('hex')!=='52c23b3186b2de50720e24a60ac6bce7fa48e083ab1ba832bcdf8d74504d3af9')return new Response(null,{status:500});
   const data=await sharp(logo).resize({width:1200,height:320,fit:'contain',background:'#ffffff'}).extend({top:40,bottom:40,left:40,right:40,background:'#ffffff'}).png().toBuffer();
   return new Response(new Uint8Array(data),{headers:cache});
  }
  const match=/^(bronze|silver|gold|platinum)\.png$/.exec(asset);
  if(!match)return new Response(null,{status:404});
  const data=await sharp(Buffer.from(tierArtwork(match[1] as keyof typeof palette))).png().toBuffer();
  return new Response(new Uint8Array(data),{headers:cache});
 }catch{return new Response(null,{status:503});}
}
