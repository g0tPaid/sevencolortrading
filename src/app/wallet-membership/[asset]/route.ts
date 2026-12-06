import sharp from 'sharp';
import {createHash} from 'node:crypto';
import {walletWordmarkPng} from '@/lib/wallet-wordmark';

export const runtime='nodejs';
const palette={
 bronze:{base:'#75462e',light:'#a16b48',dark:'#45291d',line:'#e2bd9a'},
 silver:{base:'#c7cbd0',light:'#e1e3e5',dark:'#8e959e',line:'#535a64'},
 gold:{base:'#d1b16c',light:'#ead6a6',dark:'#9a773b',line:'#7d5927'},
 platinum:{base:'#25272b',light:'#3d4046',dark:'#18191c',line:'#aab1bc'},
};
const cache={'Content-Type':'image/png','Cache-Control':'public, max-age=86400','X-Content-Type-Options':'nosniff'};
function waveArtwork(tier:keyof typeof palette){
 const c=palette[tier];
 const paths=Array.from({length:56},(_,i)=>{
  const t=i/55;
  const x=725+174*t,y=-210+390*t;
  return '<path d="M '+(x-105)+' '+y+' C '+(525+450*t)+' '+(y+100)+' '+(1150-550*t)+' '+(190-290*t)+' '+(1035-240*t)+' '+(360+90*t)+'" fill="none" stroke="'+c.line+'" stroke-width="0.8" opacity="0.30"/>';
 }).join('');
 const curves=Array.from({length:38},(_,i)=>{
  const t=i/37;
  return '<path d="M '+(810+220*t)+' -35 C '+(460+540*t)+' 110 '+(1335-350*t)+' 155 '+(720+370*t)+' 380" fill="none" stroke="'+c.line+'" stroke-width="0.7" opacity="0.20"/>';
 }).join('');
 return '<svg xmlns="http://www.w3.org/2000/svg" width="1032" height="336" viewBox="0 0 1032 336"><defs><linearGradient id="metal" x1="0" x2="1" y1="0" y2="1"><stop stop-color="'+c.light+'"/><stop offset=".45" stop-color="'+c.base+'"/><stop offset="1" stop-color="'+c.dark+'"/></linearGradient></defs><rect width="1032" height="336" fill="url(#metal)"/><rect x="15" y="15" width="1002" height="306" rx="15" stroke="'+c.line+'" stroke-opacity=".22" fill="none"/>'+paths+curves+'<path d="M45 280H570" stroke="'+c.line+'" stroke-opacity=".35" stroke-width="1"/></svg>';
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
  const data=await sharp(Buffer.from(waveArtwork(match[1] as keyof typeof palette))).png().toBuffer();
  return new Response(new Uint8Array(data),{headers:cache});
 }catch{return new Response(null,{status:503});}
}
