import type { Metadata } from "next";
import Link from "next/link";
import { WhatsAppPrefill } from "@/components/layout/whatsapp-prefill";
import { CommonQuestions } from "@/components/seo/common-questions";
import { JsonLd } from "@/components/seo/json-ld";
import {
  FactTable,
  QuoteButtons,
  SectionTitle,
  TextCards,
  TextLink,
} from "@/components/shared/buyer-sections";
import { CtaBand, PageHero } from "@/components/shared/page-shell";
import { ProofChips } from "@/components/trust/proof-chips";
import { Container } from "@/components/ui/primitives";
import { categories, services } from "@/lib/content";
import { servicesFaqs } from "@/lib/money-page-faqs";
import { sourcingFeeSentence } from "@/lib/pricing";
import { pages } from "@/lib/route-seo";
import { faqPageJsonLd } from "@/lib/seo";
import { breadcrumbGraph } from "@/lib/structured-data";
import { whatsappPresets } from "@/lib/whatsapp";

export const metadata: Metadata = pages.services;

const steps = [
  {
    title: "Tell us what you need",
    text: "Send a photo, link or specification with the quantity, target price and destination country.",
  },
  {
    title: "Compare suppliers",
    text: "We look for suitable suppliers and tell you who you would be buying from: a factory or a trading company.",
  },
  {
    title: "Approve a sample",
    text: "Check the material, size and finish before you pay for the full order.",
  },
  {
    title: "Check and ship",
    text: "We send photos or video, or book a formal inspection. Then we ship the goods or hold them in our warehouse.",
  },
];

const needs = [
  ["You have a product idea but no supplier", "Factory sourcing", "/how-it-works"],
  ["You found a supplier and want to know if it is real", "Factory verification", "/factory-verification"],
  ["Your goods are ready and you want them checked", "Inspection", "/inspection"],
  ["You want your own brand or design", "OEM and ODM", "/oem-odm"],
  ["You want to buy from 1688", "1688 sourcing agent", "/1688-sourcing"],
  ["You want to buy from Alibaba", "Alibaba sourcing agent", "/alibaba-sourcing-agent"],
  ["You need storage and order packing", "3PL warehouse", "/3pl"],
] as const;

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={faqPageJsonLd([...servicesFaqs])} />
      <JsonLd
        data={breadcrumbGraph([
          { name: "Home", path: "/" },
          { name: "China sourcing services", path: "/services" },
        ])}
      />
      <WhatsAppPrefill message={whatsappPresets.rfq} />
      <PageHero
        eyebrow="Services"
        title="China sourcing services, from supplier search to delivery"
        description="We find the supplier, check the factory, inspect the goods and ship them to you. Use the full service, or only the part you need."
      />
      <Container className="pb-16">
        <QuoteButtons
          message={whatsappPresets.rfq}
          label="Ask for a quote on WhatsApp"
          secondary={{ href: "/contact", label: "Send your request" }}
        />
        <ProofChips className="mt-6 justify-start" />
        <p className="mt-10 max-w-3xl text-base leading-relaxed text-muted" data-seo-answer>
          Sourcing Center is a sourcing company with its own team and warehouse in China, and a
          branch in the UAE. We work for the buyer. You get one contact for suppliers, quality
          checks, storage and shipping, and you can start with 1 piece where the supplier allows it.
        </p>

        <SectionTitle>Our sourcing services</SectionTitle>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {services
            .filter((s) => s.href !== "/services")
            .map((s) => (
              <Link key={s.href} href={s.href} className="glass-card glass-card-hover rounded-[1.5rem] p-7">
                <h3 className="font-display text-xl font-semibold text-ink">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{s.description}</p>
              </Link>
            ))}
        </div>

        <SectionTitle>Which service do you need?</SectionTitle>
        <FactTable
          caption="Which China sourcing service fits your situation"
          head={["Your situation", "Start here"]}
          rows={needs.map(([situation, label, href]) => [
            situation,
            <TextLink key={href} href={href}>
              {label}
            </TextLink>,
          ])}
        />

        <SectionTitle>How our sourcing service works</SectionTitle>
        <TextCards items={steps} numbered />

        <SectionTitle>What it costs</SectionTitle>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
          {sourcingFeeSentence} See <TextLink href="/pricing">our prices</TextLink>. A{" "}
          <TextLink href="/inspection">formal inspection</TextLink> is USD 110 per inspector day.
          Product, freight, duty and tax are separate, so ask for the full cost to your door. Read{" "}
          <TextLink href="/knowledge/china-sourcing-agent-cost">how sourcing fees work</TextLink>.
        </p>

        <SectionTitle>Products we source</SectionTitle>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <div key={c.slug} className="glass-card rounded-2xl px-5 py-4">
              <h3 className="font-medium text-ink">{c.title}</h3>
              <p className="mt-1 text-sm text-muted">{c.description}</p>
            </div>
          ))}
        </div>
        <CommonQuestions items={[...servicesFaqs]} heading="Sourcing service questions" />
      </Container>
      <CtaBand
        title="Tell us what you want to source"
        description="Include the quantity and destination country. A relationship manager in China replies within 24 hours."
        whatsappMessage={whatsappPresets.rfq}
      />
    </>
  );
}
