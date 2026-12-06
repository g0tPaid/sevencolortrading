import {test} from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {GET} from './route';
test('serves uploaded brand logo and four 1032x336 matte PNG banners',async()=>{
 for(const asset of ['wordmark.png','bronze.png','silver.png','gold.png','platinum.png']){
  const res=await GET(new Request('https://sourcing.center/wallet-membership/'+asset),{params:Promise.resolve({asset})});
  assert.equal(res.status,200,asset);
  assert.equal(res.headers.get('content-type'),'image/png');
  const meta=await sharp(Buffer.from(await res.arrayBuffer())).metadata();
  assert.equal(meta.width,asset==='wordmark.png'?1280:1032);
  assert.equal(meta.height,asset==='wordmark.png'?400:336);
 }
 assert.equal((await GET(new Request('https://sourcing.center/wallet-membership/bad.png'),{params:Promise.resolve({asset:'bad.png'})})).status,404);
});
