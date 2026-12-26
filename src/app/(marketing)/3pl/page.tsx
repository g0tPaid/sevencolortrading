import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { WhatsAppPrefill } from "@/components/layout/whatsapp-prefill";
import { FactTable, SectionTitle, TextLink } from "@/components/shared/buyer-sections";
import { CtaBand, ServiceBadgeHero } from "@/components/shared/page-shell";
import { ProofChips } from "@/components/trust/proof-chips";
import { ProofPhotoGrid } from "@/components/trust/real-proof";
import { Container } from "@/components/ui/primitives";
import { company } from "@/lib/content";
import { packingPhotos } from "@/lib/proof-photos";
import { threePlFaqJsonLd, threePlPageJsonLd } from "@/lib/seo";
import { pages } from "@/lib/route-seo";
import { offerNode } from "@/lib/structured-data";
import { fulfillment, fulfillmentFaqs, fulfillmentHubs, fulfillmentSteps } from "@/lib/v2-content";
import { whatsappPresets } from "@/lib/whatsapp";

export const metadata: Metadata = pages.threePl;

const uses = [
  ["You buy from several factories", "We receive everything in one place and combine it into one shipment"],
  ["You sell online", "We pick and pack single orders from your stock"],
  ["You sell on Amazon", "We hold stock in China and send it when you need it"],
  ["You sell in the Gulf", "Stock can wait in our UAE warehouse, closer to your customers"],
] as const;

export default function ThreePlPage() {
  return (
    <>
      <JsonLd data={threePlPageJsonLd()} />
      <JsonLd data={threePlFaqJsonLd()} />
      <JsonLd data={offerNode("3pl")} />
      <WhatsAppPrefill message={whatsappPresets.threePl} />
      <Container className="pb-16 pt-28 sm:pt-32">
        <p className="section-kicker">
          Seven Color Trading Co Ltd · own warehouses · not a broker
        </p>
        <ServiceBadgeHero badge={fulfillment.eyebrow} subtitle={fulfillment.title} />
        <p className="mt-4 max-w-2xl text-muted sm:text-lg">{fulfillment.description}</p>
        <p className="mt-4 max-w-2xl text-sm text-muted">
          Legal entity {company.legalNameFull}. DUNS {company.credentials.dunsNumber}. Desks and warehouses in{" "}
          {fulfillmentHubs.map((h) => `${h.city}, ${h.country}`).join(" and ")}.
        </p>
        <ProofChips className="mt-6 justify-start" />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {fulfillmentSteps.map((step) => (
            <article key={step.title} className="glass-card rounded-[1.5rem] p-6">
              <h3 className="font-display text-xl font-semibold text-ink">3PL {step.title}</h3>
              <p className="mt-2 text-sm text-muted">{step.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {fulfillmentHubs.map((hub) => (
            <article key={hub.city} className="glass-card rounded-[1.5rem] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{hub.role}</p>
              <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                {hub.city} · {hub.country}
              </h3>
              <p className="mt-2 text-sm text-muted">{hub.text}</p>
            </article>
          ))}
        </div>

        <SectionTitle>What is a China 3PL?</SectionTitle>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted" data-seo-answer>
          A 3PL (third-party logistics) company stores your goods and ships your orders for you. With
          a China-based 3PL, your stock stays close to the factory. Problems can be found before
          export, and you can ship to more than one country from the same stock.
        </p>

        <SectionTitle>Pick and pack from China: who it helps</SectionTitle>
        <FactTable
          caption="When a China 3PL warehouse is useful"
          head={["Your situation", "What we do"]}
          rows={uses}
        />
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted">
          Still deciding? Compare a{" "}
          <TextLink href="/compare/china-3pl-vs-diy-freight">China 3PL with arranging freight yourself</TextLink>
          , or read about <TextLink href="/dropshipping">dropshipping from our warehouse</TextLink>.
        </p>

        <section className="mt-16" aria-labelledby="three-pl-photos">
          <h2 id="three-pl-photos" className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Packing and dispatch, from our own desk
          </h2>
          <div className="mt-8">
            <ProofPhotoGrid photos={packingPhotos} className="lg:grid-cols-4" />
          </div>
        </section>

        <section className="mt-16" aria-labelledby="three-pl-faq">
          <h2 id="three-pl-faq" className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Frequently asked questions about 3PL
          </h2>
          <dl className="mt-8 grid gap-4 md:grid-cols-2">
            {fulfillmentFaqs.map((item) => (
              <div key={item.q} className="glass-card rounded-[1.5rem] p-6">
                <dt className="font-display text-lg font-semibold text-ink">{item.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted" data-seo-answer>
                  {item.a}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <p className="mt-10 text-sm text-muted">
          Need sea, air, or express after the warehouse?{" "}
          <Link href="/logistics" className="font-medium text-ink underline decoration-accent/40 underline-offset-4">
            Freight lanes and customs
          </Link>
          . Lot-level QC before inbound:{" "}
          <Link href="/inspection" className="font-medium text-ink underline decoration-accent/40 underline-offset-4">
            inspection at USD 110 per inspector day
          </Link>
          . Walk the HQ warehouse in person:{" "}
          <Link href="/visit" className="font-medium text-ink underline decoration-accent/40 underline-offset-4">
            hosted factory visit in China
          </Link>
          . Private-label goods headed to Amazon:{" "}
          <Link href="/amazon-fba" className="font-medium text-ink underline decoration-accent/40 underline-offset-4">
            Amazon FBA prep
          </Link>
          .
        </p>
      </Container>
      <CtaBand
        title="Talk to the 3PL desk"
        description="Tell us the SKU, quantity, and whether stock should sit in China or the UAE. A relationship manager replies within 24 hours."
        whatsappMessage={whatsappPresets.threePl}
      />
    </>
  );
}
