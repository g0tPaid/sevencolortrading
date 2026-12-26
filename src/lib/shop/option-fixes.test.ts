import test from "node:test";
import assert from "node:assert/strict";
import {fixImportedOptions} from "./option-fixes";
import {emptyManagedProduct} from "./managed-model";
const ring={...emptyManagedProduct,id:"heart-ring",name:"Heart Ring",colors:["Black","Natural"]};
test("filler colours are removed and nothing else changes",()=>{assert.deepEqual(fixImportedOptions(ring),{...ring,colors:[]});});
test("edited and unlisted products are left alone",()=>{assert.equal(fixImportedOptions({...ring,colors:["Silver"]}),null);assert.equal(fixImportedOptions({...ring,id:"some-other-shirt"}),null);});
test("the bag's dimensions become one size",()=>{assert.deepEqual(fixImportedOptions({...emptyManagedProduct,id:"teeny-leather-bag-generic",sizes:["L23CM","H16.5CM","W8CM"]})?.sizes,["23 x 16.5 x 8 cm"]);});
