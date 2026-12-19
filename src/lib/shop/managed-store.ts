import "server-only";
import {DatabaseSync} from "node:sqlite";
import {mkdirSync} from "node:fs";
import path from "node:path";
import {randomUUID} from "node:crypto";
import seed from "./clean-products.json";
import {emptyManagedProduct,validateManagedProduct,publicProduct,type ManagedShopProduct} from "./managed-model";
let db:DatabaseSync|undefined;
function tx<T>(d:DatabaseSync,fn:()=>T):T{d.exec("BEGIN IMMEDIATE");try{const val=fn();d.exec("COMMIT");return val;}catch(e){d.exec("ROLLBACK");throw e;}}
function database(){
 if(db)return db;
 const file=process.env.SHOP_MANAGED_DB_PATH||path.join(process.env.DATA_DIR||"/data","shop-managed.sqlite");
 mkdirSync(path.dirname(file),{recursive:true});
 const d=new DatabaseSync(file);d.exec("PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS managed_products(id TEXT PRIMARY KEY,data TEXT NOT NULL); CREATE TABLE IF NOT EXISTS managed_meta(key TEXT PRIMARY KEY,value TEXT NOT NULL); CREATE TABLE IF NOT EXISTS managed_media(id TEXT PRIMARY KEY,mime TEXT NOT NULL,data BLOB NOT NULL);");
 try{tx(d,()=>{if(!d.prepare("SELECT value FROM managed_meta WHERE key='seed-v1'").get()){
  const insert=d.prepare("INSERT OR IGNORE INTO managed_products(id,data) VALUES(?,?)");
  seed.forEach((p,i)=>{const row:ManagedShopProduct={...emptyManagedProduct,...p,media:[{url:p.image,kind:"image"}],status:"published",position:i,revision:1,updatedAt:new Date().toISOString()};insert.run(row.id,JSON.stringify(row));});
  d.prepare("INSERT INTO managed_meta(key,value) VALUES('seed-v1',?)").run(String(seed.length));
 }});db=d;return d;}catch(e){d.close();throw e;}
}
function decode(v:unknown){return JSON.parse(String(v)) as ManagedShopProduct;}
function rows(d:DatabaseSync){return d.prepare("SELECT data FROM managed_products").all().map(x=>decode(x.data)).sort((a,b)=>a.position-b.position||a.id.localeCompare(b.id));}
export function managedProducts(){return rows(database());}
export function publishedProducts(){return managedProducts().filter(p=>p.status==="published").sort((a,b)=>Number(b.featured)-Number(a.featured)||a.position-b.position||a.id.localeCompare(b.id)).map(publicProduct);}
function existing(d:DatabaseSync,id:string){const v=d.prepare("SELECT data FROM managed_products WHERE id=?").get(id);return v?decode(v.data):null;}
function write(d:DatabaseSync,p:ManagedShopProduct){d.prepare("INSERT INTO managed_products(id,data) VALUES(?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data").run(p.id,JSON.stringify(p));return p;}
function save(d:DatabaseSync,v:Record<string,unknown>){const p=validateManagedProduct(v),old=existing(d,p.id);if((old?.revision??0)!==p.revision)throw Error("Product changed or SKU already exists. Reload and retry.");return write(d,{...p,revision:p.revision+1,updatedAt:new Date().toISOString()});}
export function saveManaged(v:Record<string,unknown>){const d=database();return tx(d,()=>save(d,v));}
export function importManaged(values:Record<string,unknown>[]){if(values.length<1||values.length>500)throw Error("Import 1–500 products at a time.");const d=database();return tx(d,()=>values.map((v,i)=>save(d,{...emptyManagedProduct,...v,status:"draft",position:10000+i,revision:0})));}
export function bulkManaged(ids:unknown,percent:unknown,status:unknown){if(!Array.isArray(ids)||!ids.length||ids.length>500)throw Error("Select 1–500 products.");if(status!==undefined&&!["draft","archived","published"].includes(String(status)))throw Error("Invalid status.");if(percent!==undefined&&(typeof percent!=="number"||!Number.isFinite(percent)||percent<=-100||percent>1000))throw Error("Enter a valid percentage.");if(status==="published")throw Error("Publish individually after review.");const d=database();return tx(d,()=>ids.map(id=>{if(!id||typeof id!=="object")throw Error("Invalid selection.");const p=existing(d,String(id.id));if(!p||p.revision!==id.revision)throw Error("Products changed. Reload and retry.");const factor=1+Number(percent??0)/100;const scale=(x:number)=>Math.round(x*factor*100)/100;const price=scale(p.price);return save(d,{...p,price,was:p.was!==null&&scale(p.was)>price?scale(p.was):null,variants:p.variants.map(v=>({...v,price:scale(v.price)})),tiers:p.tiers.map(t=>({...t,price:scale(t.price)})),status:status??p.status});}));}
export function addManagedMedia(mime:string,data:Uint8Array){const id=randomUUID();database().prepare("INSERT INTO managed_media(id,mime,data) VALUES(?,?,?)").run(id,mime,data);return "/api/shop/managed-media/"+id;}
export function getManagedMedia(id:string){if(!/^[a-f0-9-]{36}$/.test(id))return null;const d=database();const r=d.prepare("SELECT mime,data FROM managed_media WHERE id=?").get(id);if(!r)return null;return {mime:String(r.mime),data:r.data as Uint8Array,published:rows(d).some(p=>p.status==="published"&&p.media.some(m=>m.url==="/api/shop/managed-media/"+id))};}
