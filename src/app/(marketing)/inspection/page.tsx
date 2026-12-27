import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { WhatsAppPrefill } from "@/components/layout/whatsapp-prefill";
import { FactTable, SectionTitle, TextLink } from "@/components/shared/buyer-sections";
import { CtaBand, ServiceBadgeHero } from "@/components/shared/page-shell";
import { QcApprovalSection } from "@/components/trust/qc-approval";
import { ProofChips } from "@/components/trust/proof-chips";
import { Container } from "@/components/ui/primitives";
import { company } from "@/lib/content";
import { inspectionFaqJsonLd, inspectionPageJsonLd } from "@/lib/seo";
import { pages } from "@/lib/route-seo";
import { offerNode } from "@/lib/structured-data";
import {
  inspection,
  inspectionFaqs,
  inspectionPrice,
  inspectionServices,
  inspectionSteps,
  inspectionWhen,
} from "@/lib/v2-content";
import { whatsappPresets } from "@/lib/whatsapp";

export const metadata: Metadata = pages.inspection;

const choices = [
  ["You have not paid a deposit yet", "Factory audit", "License, production lines and capacity"],
  ["Production has started", "During production (DUPRO)", "Workmanship and sizes while they can still be corrected"],
  ["The goods are finished", "Pre-shipment inspection (PSI)", "Finished goods against your specification"],
  ["A container is being loaded", "Loading (container stuffing) inspection", "Carton count, stuffing, seal and photos"],
  ["The goods go to Amazon", "PSI plus carton marks", "Product, packaging and FBA carton labels"],
] as const;

export default function InspectionPage() {
  return (
    <>
      <JsonLd data={inspectionPageJsonLd()} />
      <JsonLd data={inspectionFaqJsonLd()} />
      <JsonLd data={offerNode("inspection")} />
      <WhatsAppPrefill message={whatsappPresets.inspection} />
      <Container className="pb-16 pt-28 sm:pt-32">
        <p className="section-kicker">
          {company.legalName} · China desk · on the ground
        </p>
        <ServiceBadgeHero badge={inspection.eyebrow} subtitle={inspection.title} />
        <p className="mt-4 max-w-2xl text-ink-soft sm:text-lg" data-seo-answer>
          {inspection.description} AQL sampling is used when you specify a plan in the brief; this
          page does not invent a default AQL. Photo/video is the report; the inspector is on the
          factory floor or at the China warehouse.
        </p>
        <aside className="glass-panel mt-8 max-w-xl rounded-[1.75rem] px-6 py-6 text-ink sm:px-8 sm:py-7">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Price</p>
          <p className="mt-2 font-display text-5xl font-semibold tracking-tight text-ink sm:text-6xl">
            {inspectionPrice.amount}
            <span className="ml-2 font-display text-2xl font-semibold text-ink-soft sm:text-3xl">
              {inspectionPrice.period}
            </span>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{inspectionPrice.note}</p>
        </aside>
        <p className="mt-6 max-w-2xl text-sm text-ink-soft">
          Legal entity {company.legalNameFull}. Inspectors work from the China desk, complementary
          to hosted factory visits, sourcing, and own-warehouse 3PL. We do not claim a third-party
          inspection accreditation on this page.
        </p>
        <ProofChips className="mt-6 justify-start" />

        <section className="mt-12" aria-labelledby="inspection-services">
          <h2
            id="inspection-services"
            className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
          >
            What we inspect
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {inspectionServices.map((item) => (
              <article key={item.title} className="glass-card rounded-[1.5rem] p-6">
                <h3 className="font-display text-xl font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <QcApprovalSection
          className="mt-20"
          action={{ href: "/pricing", label: "See our prices" }}
        />

        <SectionTitle>Which inspection do you need?</SectionTitle>
        <FactTable
          caption="Which China inspection to book at each stage of an order"
          head={["Your situation", "Book this", "What we check"]}
          rows={choices}
        />

        <SectionTitle>Container stuffing inspection in China</SectionTitle>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-soft">
          Our inspector watches the loading at the factory or our warehouse, counts the cartons,
          and records the stuffing and the seal in photos. This shows that the goods you approved
          are the goods that left.
        </p>

        <SectionTitle>Amazon FBA inspection in China</SectionTitle>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-soft">
          Problems are easier to correct before the goods leave China. We check the product, the
          packaging and the carton marks, then the goods can ship to Amazon or wait in our warehouse.
          See <TextLink href="/amazon-fba">Amazon FBA preparation</TextLink>. We are not an Amazon
          partner.
        </p>

        <section className="mt-16" aria-labelledby="inspection-when">
          <h2
            id="inspection-when"
            className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
          >
            When to use inspection
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {inspectionWhen.map((item) => (
              <article key={item.title} className="glass-card rounded-[1.5rem] p-6">
                <h3 className="font-display text-xl font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16" aria-labelledby="inspection-process">
          <h2
            id="inspection-process"
            className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
          >
            How an inspection runs
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {inspectionSteps.map((step, i) => (
              <article key={step.title} className="glass-card rounded-[1.5rem] p-6">
                <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-accent">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16" aria-labelledby="inspection-faq">
          <h2
            id="inspection-faq"
            className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
          >
            Frequently asked questions about inspection
          </h2>
          <dl className="mt-8 grid gap-4 md:grid-cols-2">
            {inspectionFaqs.map((item) => (
              <div key={item.q} className="glass-card rounded-[1.5rem] p-6">
                <dt className="font-display text-lg font-semibold text-ink">{item.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink-soft" data-seo-answer>
                  {item.a}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <p className="mt-10 text-sm text-ink-soft">
          Deciding between flying in and a lot-level check?{" "}
          <Link
            href="/compare/factory-visit-vs-remote-qc"
            className="font-medium text-ink underline decoration-accent/40 underline-offset-4"
          >
            Factory visit vs remote QC
          </Link>
          . Hosted trip:{" "}
          <Link href="/visit" className="font-medium text-ink underline decoration-accent/40 underline-offset-4">
            Visit China
          </Link>
          . Hold stock after QC:{" "}
          <Link href="/3pl" className="font-medium text-ink underline decoration-accent/40 underline-offset-4">
            Own 3PL warehouses
          </Link>
          . Private-label inbound to Amazon:{" "}
          <Link href="/amazon-fba" className="font-medium text-ink underline decoration-accent/40 underline-offset-4">
            Amazon FBA prep
          </Link>
          . Audit checklist:{" "}
          <Link
            href="/knowledge/factory-audit-checklist"
            className="font-medium text-ink underline decoration-accent/40 underline-offset-4"
          >
            factory audit notes
          </Link>
          . Full inspection field guide:{" "}
          <Link
            href="/knowledge/china-quality-inspection-guide"
            className="font-medium text-ink underline decoration-accent/40 underline-offset-4"
          >
            China quality inspection guide
          </Link>
          . Buying from a domestic listing first?{" "}
          <Link href="/1688-sourcing" className="font-medium text-ink underline decoration-accent/40 underline-offset-4">
            1688 sourcing
          </Link>
          . License and capacity before the PO:{" "}
          <Link
            href="/factory-verification"
            className="font-medium text-ink underline decoration-accent/40 underline-offset-4"
          >
            factory verification
          </Link>
          .
        </p>
      </Container>
      <CtaBand
        title="Talk to the inspection desk"
        description="USD 110 / day per inspector. Send the SKU, quantity, factory or warehouse location, and spec. A relationship manager in China replies within 24 hours."
        whatsappMessage={whatsappPresets.inspection}
      />
    </>
  );
}
