import { CommonQuestions } from "@/components/seo/common-questions";
import { JsonLd } from "@/components/seo/json-ld";
import { WhatsAppPrefill } from "@/components/layout/whatsapp-prefill";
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
import { sourcingFee } from "@/lib/pricing";
import { sourcing1688Faqs } from "@/lib/money-page-faqs";
import { faqPageJsonLd } from "@/lib/seo";
import { breadcrumbGraph } from "@/lib/structured-data";
import { whatsappPresets } from "@/lib/whatsapp";

const steps = [
  {
    title: "Send the 1688 link",
    text: "Paste the link, a photo or a product name on WhatsApp, with your quantity and country. You do not need Chinese or a 1688 account.",
  },
  {
    title: "Get a quote first",
    text: "We review the listing and the seller, then quote before you decide to order. If the seller has a minimum pack size, we tell you.",
  },
  {
    title: "We buy in RMB",
    text: "Our China company places the order and pays the seller in RMB. The goods come to our own China warehouse, not a brokered one.",
  },
  {
    title: "QC, then shipping",
    text: "We count and photograph the goods and send you photo or video QC. Then we combine your orders and ship, or hold the stock for you.",
  },
];

const qcChecks = [
  {
    title: "Quantity",
    text: "We count what arrives against what was ordered.",
  },
  {
    title: "Right product",
    text: "We compare color, size and version with the listing and your order notes.",
  },
  {
    title: "Visible defects",
    text: "Marks, damage and poor finishing show up in the photos or video we send you.",
  },
  {
    title: "Packing",
    text: "We look at the packing before the goods leave for another country.",
  },
];

const options = [
  ["Language", "Chinese", "English on WhatsApp"],
  ["Payment", "RMB, usually through a Chinese payment app", "We pay the seller in RMB for you"],
  ["Delivery address", "An address in China", "Our own China warehouse"],
  ["Quality check", "You arrange it", "Photo or video QC before export"],
  ["Several sellers", "Separate parcels", "Combined into one shipment"],
  ["Shipping abroad", "You find a forwarder", "Sea, air or express from the same team"],
] as const;

const costs = [
  ["Product", "The seller's price in RMB, plus any packaging you add"],
  ["Our service", `${sourcingFee.percent}% of the product value, no minimum fee`],
  ["Formal inspection (optional)", "USD 110 per inspector day"],
  ["Shipping", "Depends on packed size, weight, method and country"],
  ["Duty and tax", "Set by your country"],
] as const;

export function Sourcing1688Page() {
  return (
    <>
      <JsonLd data={faqPageJsonLd([...sourcing1688Faqs])} />
      <JsonLd
        data={breadcrumbGraph([
          { name: "Home", path: "/" },
          { name: "1688 sourcing agent", path: "/1688-sourcing" },
        ])}
      />
      <WhatsAppPrefill message={whatsappPresets.sourcing1688} />
      <PageHero
        eyebrow="1688 sourcing agent"
        title="1688 sourcing agent: we buy, check and ship for you"
        description="Send a 1688 link. Our team in China checks the seller, pays in RMB, does QC at our own warehouse and ships to your country. No Chinese or 1688 account needed."
      />
      <Container className="pb-16">
        <QuoteButtons
          message={whatsappPresets.sourcing1688}
          label="Send a 1688 link on WhatsApp"
          secondary={{ href: "/contact", label: "Request a quote" }}
        />
        <ProofChips className="mt-6 justify-start" />
        <p className="mt-10 max-w-3xl text-base leading-relaxed text-muted" data-seo-answer>
          1688 is a Chinese wholesale site made for buyers inside China. A 1688 sourcing agent buys
          for you from inside China. Sourcing Center is run by Xiamen Ajmal Seven Color Trading Co
          Ltd (DUNS 509419282). We pay the seller, receive the goods at our China warehouse, check
          them, and then export. You can start with 1 piece when the seller allows it.
        </p>

        <SectionTitle>How buying from 1688 works</SectionTitle>
        <TextCards items={steps} numbered />

        <SectionTitle>1688 QC: what we check before shipping</SectionTitle>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
          The best time to find a problem is while the goods are still in China, because the seller
          can still correct it. You see the photos or video before the goods leave.
        </p>
        <TextCards items={qcChecks} />
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
          For a larger order, you can add a{" "}
          <TextLink href="/inspection">formal inspection</TextLink> at USD 110 per inspector day.
          Photo QC does not replace laboratory or safety testing, so tell us if your country
          requires a certificate.
        </p>

        <SectionTitle>Buying from 1688 yourself or through an agent</SectionTitle>
        <FactTable
          caption="Buying from 1688 yourself compared with using Sourcing Center"
          head={["", "On your own", "With Sourcing Center"]}
          rows={options}
        />

        <SectionTitle>What a 1688 agent costs</SectionTitle>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
          A low 1688 price is only one part of the total. Ask any agent for the full cost to your
          door before you pay.
        </p>
        <FactTable
          caption="What makes up the cost of a 1688 order"
          head={["Cost", "How it is set"]}
          rows={costs}
        />
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
          See <TextLink href="/pricing">our prices</TextLink> and{" "}
          <TextLink href="/knowledge/china-sourcing-agent-cost">
            how China sourcing agent fees work
          </TextLink>
          .
        </p>

        <SectionTitle>Also buying from Alibaba or Pinduoduo?</SectionTitle>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
          Send those links too. We can receive goods from several sellers and combine them. Read more
          about our <TextLink href="/alibaba-sourcing-agent">Alibaba sourcing agent</TextLink>{" "}
          service, compare a{" "}
          <TextLink href="/compare/sourcing-agent-vs-1688">sourcing agent and 1688</TextLink>, or
          follow the guide on{" "}
          <TextLink href="/knowledge/how-to-source-from-1688">how to buy from 1688</TextLink>. For a
          new factory, start with{" "}
          <TextLink href="/factory-verification">factory verification</TextLink>.
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
          Sourcing Center is independent. We are not 1688 and not an official 1688 partner.
        </p>
        <CommonQuestions items={[...sourcing1688Faqs]} heading="1688 agent questions" />
      </Container>
      <CtaBand
        title="Send your 1688 link"
        description="Include the quantity and destination country. A relationship manager in China replies within 24 hours."
        whatsappMessage={whatsappPresets.sourcing1688}
      />
    </>
  );
}
