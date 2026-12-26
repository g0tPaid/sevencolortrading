"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {CartLink} from "./cart";
import {isProductPath} from "@/lib/shop/storefront";
export function ShopShell({children}:{children:React.ReactNode}){
 const pathname=usePathname();const home=pathname==="/shop";
 return <div className={"mx-auto min-h-[70vh] max-w-6xl px-3 pb-24 pt-24 sm:px-6 sm:pt-32 md:pb-16 "+(home?"":"pt-28")}>
   <div className={"mb-4 flex flex-wrap items-center justify-between gap-2 "+(home?"hidden md:flex":"")}>
     <Link href="/shop" className="text-sm font-semibold uppercase tracking-[.15em] text-accent">Sourcing Center / Shop</Link><div className="flex flex-wrap items-center gap-2">
       <Link href="/shop/account" className="rounded-full border border-line px-4 py-2 text-xs font-semibold text-accent">My account</Link>
       <Link href="/shop/sourcing-cart" className="rounded-full border border-line px-4 py-2 text-xs font-semibold">Sourcing cart</Link>
       <Link href="/shop/shipping-calculator" className="rounded-full border border-line px-4 py-2 text-xs font-semibold">Shipping calculator</Link>{isProductPath(pathname)?<Link href="/shop#cart" className="rounded-full border border-line bg-paper-elevated px-4 py-2 text-sm font-semibold">Cart</Link>:<CartLink/>}
     </div>
   </div>
   {children}
   <div className="mt-10 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-6 text-sm text-muted">{[["shipping","Shipping"],["returns","Returns & refunds"],["payment","Payment"],["privacy","Privacy"],["terms","Terms"]].map(([slug,title])=><Link key={slug} href={"/shop/policies/"+slug} className="hover:underline">{title}</Link>)}<Link href="/shop/sourcing-cart">Sourcing cart</Link><Link href="/shop/shipping-calculator">Shipping calculator</Link><Link href="/contact">Contact us</Link></div>
 </div>;
}
