import type { Metadata } from "next";
import Link from "next/link";
import { ChinaVisitForm } from "@/components/v2/china-visit-form";
import { WhatsAppPrefill } from "@/components/layout/whatsapp-prefill";
import { QuoteButtons, SectionTitle, TextCards, TextLink } from "@/components/shared/buyer-sections";
import { CtaBand } from "@/components/shared/page-shell";
import { ProofChips } from "@/components/trust/proof-chips";
import { Container } from "@/components/ui/primitives";
import { company } from "@/lib/content";
import { JsonLd } from "@/components/seo/json-ld";
import { CommonQuestions } from "@/components/seo/common-questions";
import { visitFaqJsonLd } from "@/lib/seo";
import { pages } from "@/lib/route-seo";
import { breadcrumbGraph, offerNode } from "@/lib/structured-data";
import { chinaVisitDays, chinaVisitFaqs, chinaVisitHero, chinaVisitIncludes } from "@/lib/v2-content";
import { whatsappPresets } from "@/lib/whatsapp";

export const metadata: Metadata = pages.visit;

const floorChecks = [
  {
    title: "Is it really the factory?",
    text: "Compare the company name on your quotation with the business license, and ask to see the lines that make your product.",
  },
  {
    title: "Can they make your quantity?",
    text: "Look at the machines, the workers and the orders already running. Then ask for a realistic lead time.",
  },
  {
    title: "Is the quality steady?",
    text: "Look at goods in production, not only the showroom sample. Agree what counts as a defect.",
  },
  {
    title: "Are the terms clear?",
    text: "Get price, packing, payment and delivery terms in writing before you pay a deposit.",
  },
];

export default function VisitPage() {
  return (
    <>
      <JsonLd data={visitFaqJsonLd()} />
      <JsonLd data={offerNode("visit")} />
      <JsonLd
        data={breadcrumbGraph([
          { name: "Home", path: "/" },
          { name: "China factory visits", path: "/visit" },
        ])}
      />
      <WhatsAppPrefill message={whatsappPresets.factoryVisit} />
      <Container className="pb-16 pt-28 sm:pt-32">
        <p className="section-kicker">
          {company.legalName} · China desk
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
          {chinaVisitHero.title}
        </h1>
        <p className="mt-4 max-w-2xl text-muted sm:text-lg">{chinaVisitHero.description}</p>
        <QuoteButtons
          message={whatsappPresets.factoryVisit}
          label="Plan my visit on WhatsApp"
          secondary={{ href: "#cannot-travel", label: "I cannot travel" }}
        />
        <ProofChips className="mt-6 justify-start" />
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-4">
            {chinaVisitDays.map((day) => (
              <article key={day.title} className="glass-card rounded-[1.5rem] p-6">
                <h2 className="font-display text-xl font-semibold text-ink">{day.title}</h2>
                <p className="mt-2 text-sm text-muted">{day.text}</p>
              </article>
            ))}
            <ul className="glass-card rounded-[1.5rem] p-6 text-sm text-ink">
              {chinaVisitIncludes.map((item) => (
                <li key={item} className="border-b border-line py-2 last:border-0 last:pb-0 first:pt-0">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted">
              Need a lot-level check without flying?{" "}
              <Link
                href="/inspection"
                className="font-medium text-ink underline decoration-accent/40 underline-offset-4"
              >
                On-the-ground inspection
              </Link>{" "}
              from the same China desk, or compare{" "}
              <Link
                href="/compare/factory-visit-vs-remote-qc"
                className="font-medium text-ink underline decoration-accent/40 underline-offset-4"
              >
                visit vs QC
              </Link>
              . After the trip, hold stock in{" "}
              <Link href="/3pl" className="font-medium text-ink underline decoration-accent/40 underline-offset-4">
                China or Dubai 3PL
              </Link>
              .
            </p>
          </div>
          <ChinaVisitForm />
        </div>
        <SectionTitle>What to check at the factory</SectionTitle>
        <TextCards items={floorChecks} />

        <div id="cannot-travel" className="scroll-mt-28">
          <SectionTitle>Cannot travel? We can visit the factory for you</SectionTitle>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
            Our team in China can go in your place. We check the license, production lines and
            capacity, then send you photos and video. See{" "}
            <TextLink href="/factory-verification">factory verification</TextLink> for a new
            supplier, or <TextLink href="/inspection">inspection</TextLink> at USD 110 per inspector
            day for an order that is being made.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
            Found the supplier online? Start with our{" "}
            <TextLink href="/alibaba-sourcing-agent">Alibaba sourcing agent</TextLink> or{" "}
            <TextLink href="/1688-sourcing">1688 sourcing agent</TextLink> service.
          </p>
        </div>
        <CommonQuestions items={chinaVisitFaqs} heading="Common questions" />
      </Container>
      <CtaBand
        title="Prefer WhatsApp first?"
        description="Message the China desk and we will lock dates the same day."
        whatsappMessage={whatsappPresets.factoryVisit}
      />
    </>
  );
}
