import {test} from 'node:test';
import assert from 'node:assert/strict';
import {GET,POST} from './route';
const code='a'.repeat(22),url='https://sourcing.center/c/'+code+'/wallet',params=Promise.resolve({code});
test('Wallet portal is disabled until explicit approval configuration',async t=>{
 const original=process.env.GOOGLE_WALLET_PORTAL_ENABLED;
 delete process.env.GOOGLE_WALLET_PORTAL_ENABLED;
 t.after(()=>{if(original===undefined)delete process.env.GOOGLE_WALLET_PORTAL_ENABLED;else process.env.GOOGLE_WALLET_PORTAL_ENABLED=original;});
 const mock=t.mock.method(globalThis,'fetch',async()=>{throw Error('Unexpected upstream call')});
 assert.equal((await GET(new Request(url),{params})).status,404);
 assert.equal((await POST(new Request(url,{method:'POST'}),{params})).status,404);
 assert.equal(mock.mock.callCount(),0);
});
test('only same-origin form actions and verified Google save URLs are allowed',async t=>{
 const original=process.env.GOOGLE_WALLET_PORTAL_ENABLED;
 process.env.GOOGLE_WALLET_PORTAL_ENABLED='true';
 t.after(()=>{if(original===undefined)delete process.env.GOOGLE_WALLET_PORTAL_ENABLED;else process.env.GOOGLE_WALLET_PORTAL_ENABLED=original;});
 let result={url:'https://pay.google.com/gp/v/save/a.b.c',test:false};
 const mock=t.mock.method(globalThis,'fetch',async()=>new Response(JSON.stringify(result)));
 const post=(origin:string)=>POST(new Request(url,{method:'POST',headers:{origin,'content-type':'application/x-www-form-urlencoded'},body:'operation=save'}),{params});
 assert.equal((await post('https://evil.example')).status,403);
 assert.equal(mock.mock.callCount(),0);
 const res=await post('https://sourcing.center');
 assert.equal(res.status,303);
 assert.equal(res.headers.get('location'),result.url);
 assert.equal(res.headers.get('referrer-policy'),'no-referrer');
 result={url:'https://evil.example/steal',test:false};
 assert.equal((await post('https://sourcing.center')).status,503);
});
