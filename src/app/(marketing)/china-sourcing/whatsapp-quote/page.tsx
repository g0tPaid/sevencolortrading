import type { Metadata } from "next";
import Link from "next/link";
import { WhatsAppPrefill } from "@/components/layout/whatsapp-prefill";
import { whatsappHref } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: { absolute: "1688, Pinduoduo & Alibaba Agent | Sourcing Center" },
  description: "Buy from 1688, Pinduoduo or Alibaba through our Xiamen agent team. Send a product link for a WhatsApp quote, supplier checks, QC and shipping support.",
  alternates: { canonical: "https://sourcing.center/china-sourcing/whatsapp-quote" },
};

const quoteMessage = [
  "Hi Sourcing Center, I’d like a sourcing quote.",
  "",
  "1688, Pinduoduo or Alibaba product link:",
  "Quantity:",
  "Destination country:",
].join("\n");

export default function WhatsAppQuotePage() {
  return (
    <div className="mx-auto max-w-5xl px-5 pb-24 pt-14 sm:px-8 sm:pt-20">
      <WhatsAppPrefill message={quoteMessage} />
      <section aria-labelledby="quote-heading" className="max-w-3xl">
        <h1 id="quote-heading" className="text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          Send your 1688, Pinduoduo or Alibaba link. Get a sourcing quote on WhatsApp.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed">
          Share the product link, quantity, and destination country. Our Xiamen agent team can help you check the supplier, buy the goods, and arrange shipping.
        </p>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">
          Found it on Pinduoduo (PDD)? Send us the link or a screenshot. You get a quote before you decide to order.
        </p>
        <a
          href={whatsappHref(quoteMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex min-h-12 items-center rounded-full bg-[#b51632] px-6 py-3 font-semibold text-white hover:bg-[#921029] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Get a quote on WhatsApp
        </a>
      </section>
      <section aria-labelledby="next-heading" className="mt-14 border-t border-current/15 pt-8">
        <h2 id="next-heading" className="text-2xl font-semibold tracking-tight">
          What happens after you send your link
        </h2>
        <ol className="mt-6 grid gap-7 sm:grid-cols-3">
          <li>
            <h3 className="font-semibold">Supplier and quote</h3>
            <p className="mt-2 text-sm leading-relaxed">We review the listing and confirm what we can source, check, and ship before you decide to order.</p>
          </li>
          <li>
            <h3 className="font-semibold">Warehouse and QC</h3>
            <p className="mt-2 text-sm leading-relaxed">Our Xiamen warehouse can receive goods from multiple suppliers and provide photo or video QC.</p>
          </li>
          <li>
            <h3 className="font-semibold">Consolidation and shipping</h3>
            <p className="mt-2 text-sm leading-relaxed">We confirm packing and shipping options for your destination.</p>
          </li>
        </ol>
        <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
          <Link className="underline underline-offset-4" href="/1688-sourcing">How 1688 buying works</Link>
          <Link className="underline underline-offset-4" href="/inspection">See our inspection services</Link>
        </div>
      </section>
    </div>
  );
}
