import test from "node:test";
import assert from "node:assert/strict";
import {parseCheckoutLines,resolveLine,checkoutUrl} from "./shopify-checkout.ts";
const p={id:"cat-knit-cardigan",name:"Cardigan",sizes:["M","L"],colors:["Red"],variants:[],stock:null,moq:1,tiers:[]};
const l={id:p.id,size:"M",color:"Red",qty:2};
const online={id:"123",handle:p.id,variants:[{id:"456",sku:p.id,available:true,options:[{name:"Color",value:"Red"},{name:"Size",value:"M"}]}]};
test("strict exact variant selection and branded cart permalink",()=>{assert.deepEqual(resolveLine(p,l,online,"123"),{id:"456",qty:2});assert.match(checkoutUrl([resolveLine(p,l,online)]),/^https:\/\/store\.sourcing\.center\/cart\/456:2\?/);});
test("never substitutes default variant, missing option, wrong SKU or changed product ID",()=>{
 assert.throws(()=>resolveLine(p,{...l,size:""},online));assert.throws(()=>resolveLine(p,{...l,size:"L"},online));assert.throws(()=>resolveLine(p,l,online,"999"));
 assert.throws(()=>resolveLine(p,l,{...online,variants:[{...online.variants[0],sku:"other"}]}));
 assert.throws(()=>resolveLine(p,l,{...online,variants:[{...online.variants[0],options:[{name:"Title",value:"Default Title"}]}]}));
});
test("accepts a product code with the option added, but not another product",()=>{
 const withSku=sku=>({...online,variants:[{...online.variants[0],sku}]});
 assert.deepEqual(resolveLine(p,l,withSku(p.id+"-red-m")),{id:"456",qty:2});
 assert.throws(()=>resolveLine(p,l,withSku(p.id+"s")));assert.throws(()=>resolveLine(p,l,withSku("")));
 assert.throws(()=>resolveLine(p,{...l,size:"L"},withSku(p.id+"-red-l")));
});
test("stock, MOQ, wholesale and availability are respected",()=>{assert.throws(()=>resolveLine({...p,stock:1},l,online));assert.throws(()=>resolveLine({...p,moq:3},l,online));assert.throws(()=>resolveLine({...p,tiers:[{quantity:2,price:10}]},l,online));assert.throws(()=>resolveLine(p,l,{...online,variants:[{...online.variants[0],available:false}]}));});
test("invalid cart and duplicate total limits",()=>{assert.throws(()=>parseCheckoutLines([{...l,id:"../x"}]));assert.throws(()=>parseCheckoutLines([{...l,qty:0}]));assert.throws(()=>checkoutUrl([{id:"456",qty:60},{id:"456",qty:50}]));assert.match(checkoutUrl([{id:"456",qty:2},{id:"456",qty:3}]),/456:5/);});
