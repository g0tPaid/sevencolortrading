import Link from "next/link";
import {ManagedCatalogAdmin} from "@/components/shop/managed-admin";
export default function Page(){return <><div className="mb-4 flex justify-end"><Link href="/dashboard/shop/channels" className="inline-flex min-h-10 items-center rounded-xl border border-line bg-paper-elevated px-4 text-sm font-semibold">Sales channels · Shopify</Link></div><ManagedCatalogAdmin/></>;}
