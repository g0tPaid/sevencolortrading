import {AgentProduct} from "@/components/shop/agent-shop";
import {parseOfferId} from "@/lib/catalog1688/model";
import {notFound} from "next/navigation";
export const metadata={title:"1688 supplier product",robots:{index:false,follow:false}};
export default async function Page({params}:{params:Promise<{id:string}>}){const {id}=await params;if(!parseOfferId(id))notFound();return <AgentProduct id={id}/>}
