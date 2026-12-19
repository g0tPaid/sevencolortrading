export type ShopStatus = "published" | "draft" | "archived";
export type ShopMedia = {url:string;kind:"image"|"video"};
export type Variant = {size:string;color:string;price:number;stock:number|null};
export type Tier = {quantity:number;price:number};
export type PublicShopProduct = {id:string;name:string;category:string;description:string;brand:string;image:string;media:ShopMedia[];price:number;was:number|null;sizes:string[];colors:string[];variants:Variant[];tiers:Tier[];stock:number|null;moq:number;weight:number|null;length:number|null;width:number|null;height:number|null;freeShipping:boolean;delivery:string;featured:boolean;tags:string[];seoTitle:string;seoDescription:string};
export type ManagedShopProduct = PublicShopProduct & {status:ShopStatus;cost:number|null;supplier:string;supplierUrl:string;position:number;revision:number;updatedAt:string};
export const emptyManagedProduct:ManagedShopProduct={id:"",name:"",category:"General",description:"",brand:"",image:"",media:[],price:0,was:null,sizes:[],colors:[],variants:[],tiers:[],stock:null,moq:1,weight:null,length:null,width:null,height:null,freeShipping:false,delivery:"",featured:false,tags:[],seoTitle:"",seoDescription:"",status:"draft",cost:null,supplier:"",supplierUrl:"",position:0,revision:0,updatedAt:""};
const str=(v:unknown,max:number)=>typeof v==="string"?v.trim().slice(0,max):"";
const list=(v:unknown,max=100)=>Array.isArray(v)?[...new Set(v.map(x=>str(x,100)).filter(Boolean))].slice(0,max):[];
const num=(v:unknown,min:number,max:number,integer=false)=>{if(typeof v!=="number"||!Number.isFinite(v)||v<min||v>max||(integer&&!Number.isInteger(v)))throw Error("Invalid numeric value.");return integer?v:Math.round(v*100)/100;};
const nullable=(v:unknown,min:number,max:number,integer=false)=>v===null||v===""||v===undefined?null:num(v,min,max,integer);
export const slug=(name:string)=>name.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,70);
const mediaUrl=(v:unknown)=>{const s=str(v,2000);if(/^\/api\/shop\/managed-media\/[a-f0-9-]{36}$/.test(s))return s;const u=new URL(s);if(u.protocol!=="https:"||u.username||u.password||u.port)throw Error("Use a secure HTTPS media URL.");return u.href;};
export function validateManagedProduct(v:Record<string,unknown>):ManagedShopProduct{
 const id=str(v.id,80),name=str(v.name,150),category=str(v.category,100);
 if(!/^[a-z0-9][a-z0-9-]{0,79}$/.test(id)||!name||!category)throw Error("Enter a valid SKU, name and category.");
 const status=v.status;if(status!=="draft"&&status!=="published"&&status!=="archived")throw Error("Invalid product status.");
 const media:ShopMedia[]=Array.isArray(v.media)?v.media.slice(0,30).map(x=>{if(!x||typeof x!=="object"||!["image","video"].includes(x.kind))throw Error("Invalid media.");return {url:mediaUrl(x.url),kind:x.kind};}):[];
 const image=media.find(x=>x.kind==="image")?.url||"";
 const price=num(v.price,0,1000000),was=nullable(v.was,0,1000000);
 if(was!==null&&was<=price)throw Error("Original price must exceed selling price.");
 const sizes=list(v.sizes),colors=list(v.colors);
 const variants:Variant[]=Array.isArray(v.variants)?v.variants.slice(0,200).map(x=>{if(!x||typeof x!=="object")throw Error("Invalid variant.");const size=str(x.size,100),color=str(x.color,100);if((!size&&!color)||(size&&!sizes.includes(size))||(color&&!colors.includes(color)))throw Error("Each variant must use a listed size or colour.");return {size,color,price:num(x.price,.01,1000000),stock:nullable(x.stock,0,1000000,true)};}):[];
 if(new Set(variants.map(x=>JSON.stringify([x.size,x.color]))).size!==variants.length)throw Error("Duplicate variant.");
 const tiers:Tier[]=Array.isArray(v.tiers)?v.tiers.slice(0,20).map(x=>({quantity:num(x.quantity,2,9999,true),price:num(x.price,.01,1000000)})).sort((a,b)=>a.quantity-b.quantity):[];
 if(new Set(tiers.map(x=>x.quantity)).size!==tiers.length)throw Error("Duplicate wholesale quantity.");
 if(status==="published"&&(!image||price<=0))throw Error("Published products need a cover image and positive selling price.");
 let supplierUrl=str(v.supplierUrl,2000);if(supplierUrl){const u=new URL(supplierUrl);if(!["http:","https:"].includes(u.protocol)||u.username||u.password)throw Error("Invalid supplier URL.");supplierUrl=u.href;}
 return {id,name,category,status,description:str(v.description,10000),brand:str(v.brand,100),image,media,price,was,sizes,colors,variants,tiers,stock:nullable(v.stock,0,1000000,true),moq:num(v.moq,1,9999,true),weight:nullable(v.weight,0,10000),length:nullable(v.length,0,10000),width:nullable(v.width,0,10000),height:nullable(v.height,0,10000),freeShipping:v.freeShipping===true,delivery:str(v.delivery,100),featured:v.featured===true,tags:list(v.tags,20),seoTitle:str(v.seoTitle,150),seoDescription:str(v.seoDescription,350),cost:nullable(v.cost,0,1000000),supplier:str(v.supplier,300),supplierUrl,position:num(v.position,0,10000000,true),revision:num(v.revision,0,10000000,true),updatedAt:str(v.updatedAt,50)};
}
export function publicProduct(p:ManagedShopProduct):PublicShopProduct{
 const {cost:_cost,supplier:_supplier,supplierUrl:_supplierUrl,position:_position,revision:_revision,updatedAt:_updatedAt,status:_status,...visible}=p;return visible;
}
export function selectedVariant(p:PublicShopProduct,size:string,color:string){return p.variants.find(v=>v.size===size&&v.color===color);}
export function quoteUnit(p:PublicShopProduct,size:string,color:string,qty:number){const variant=selectedVariant(p,size,color);const base=variant?.price??p.price;const tier=p.tiers.filter(t=>t.quantity<=qty).sort((a,b)=>b.quantity-a.quantity)[0];return Math.min(base,tier?.price??base);}
export function available(p:PublicShopProduct,size:string,color:string){return selectedVariant(p,size,color)?.stock??p.stock;}
