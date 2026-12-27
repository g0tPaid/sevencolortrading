import type { Metadata } from "next";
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
import { alibabaAgentFaqs } from "@/lib/money-page-faqs";
import { sourcingFeeSentence } from "@/lib/pricing";
import { pages } from "@/lib/route-seo";
import { faqPageJsonLd } from "@/lib/seo";
import { breadcrumbGraph } from "@/lib/structured-data";
import { whatsappPresets } from "@/lib/whatsapp";

export const metadata: Metadata = pages.alibabaSourcingAgent;

const jobs = [
  {
    title: "Check the supplier",
    text: "We check the business license against the company name on your quotation, and whether you are dealing with a factory or a trading company.",
  },
  {
    title: "Compare the price",
    text: "We can look for similar products from other suppliers, including on 1688, and tell you what is really the same.",
  },
  {
    title: "Check the goods",
    text: "Goods can come to our own China warehouse for photo or video QC before they are shipped to you.",
  },
  {
    title: "Combine and ship",
    text: "Buying from several suppliers? We receive everything in one place and arrange sea, air or express shipping.",
  },
];

const steps = [
  {
    title: "Send the Alibaba link",
    text: "Add your quantity, destination country and anything the supplier has already promised you.",
  },
  {
    title: "We check and quote",
    text: "We review the supplier and quote before you commit to the order.",
  },
  {
    title: "Samples or first order",
    text: "Start with 1 piece where the supplier allows it. Approve the quality before you buy more.",
  },
  {
    title: "QC and delivery",
    text: "You see photos or video first. Then we ship the goods, or hold them in our warehouse.",
  },
];

const situations = [
  ["You are new to importing", "Yes", "You need supplier checks, QC and shipping handled together"],
  ["You buy from several suppliers", "Yes", "One warehouse can receive and combine the goods"],
  ["You found a supplier but have not paid", "Yes", "Checking first usually costs less than fixing a bad order"],
  ["You only need a quality check", "Inspection only", "Keep your supplier and book an inspector for the order"],
  ["You trust your factory and fill containers", "Often no", "Buying directly may be cheaper for you"],
] as const;

export default function AlibabaSourcingAgentPage() {
  return (
    <>
      <JsonLd data={faqPageJsonLd([...alibabaAgentFaqs])} />
      <JsonLd
        data={breadcrumbGraph([
          { name: "Home", path: "/" },
          { name: "Alibaba sourcing agent", path: "/alibaba-sourcing-agent" },
        ])}
      />
      <WhatsAppPrefill message={whatsappPresets.alibabaAgent} />
      <PageHero
        eyebrow="Alibaba sourcing agent"
        title="Alibaba sourcing agent in China: check before you pay"
        description="Found a product on Alibaba? Send us the link. Our team in China checks the supplier, helps you buy, inspects the goods and ships them to your country."
      />
      <Container className="pb-16">
        <QuoteButtons
          message={whatsappPresets.alibabaAgent}
          label="Send an Alibaba link on WhatsApp"
          secondary={{ href: "/contact", label: "Request a quote" }}
        />
        <ProofChips className="mt-6 justify-start" />
        <p className="mt-10 max-w-3xl text-base leading-relaxed text-muted" data-seo-answer>
          An Alibaba sourcing agent works for you, not for the supplier. Alibaba shows you
          thousands of listings, but you still have to choose a supplier, check quality and arrange
          shipping. Sourcing Center does that work from China, with its own warehouse. You can start
          with 1 piece where the supplier allows it.
        </p>

        <SectionTitle>What our Alibaba agent does for you</SectionTitle>
        <TextCards items={jobs} />

        <SectionTitle>How it works</SectionTitle>
        <TextCards items={steps} numbered />

        <SectionTitle>Do you need an agent for Alibaba?</SectionTitle>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
          Not always. This is when it usually helps.
        </p>
        <FactTable
          caption="When an Alibaba sourcing agent is useful"
          head={["Your situation", "Use an agent?", "Why"]}
          rows={situations}
        />

        <SectionTitle>What it costs</SectionTitle>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
          {sourcingFeeSentence} See <TextLink href="/pricing">our prices</TextLink>. A{" "}
          <TextLink href="/inspection">formal inspection</TextLink> is USD 110 per inspector day.
          Product, freight, duty and tax are separate costs, so ask for the full cost to your door.
          Read <TextLink href="/knowledge/china-sourcing-agent-cost">how agent fees work</TextLink>.
        </p>

        <SectionTitle>Alibaba or 1688?</SectionTitle>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
          Alibaba is made for export buyers and works in English. 1688 is made for buyers inside
          China. Its prices are often lower, but you need Chinese, RMB payment and a China address.
          Our <TextLink href="/1688-sourcing">1688 sourcing agent</TextLink> service handles those
          for you. You can also read the full comparison of a{" "}
          <TextLink href="/compare/sourcing-agent-vs-alibaba">sourcing agent and Alibaba</TextLink>,
          or <TextLink href="/visit">visit the factory</TextLink> with our team.
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
          Sourcing Center is independent. We are not Alibaba and not an official Alibaba partner.
        </p>
        <CommonQuestions items={[...alibabaAgentFaqs]} heading="Alibaba agent questions" />
      </Container>
      <CtaBand
        title="Send your Alibaba link"
        description="Include the quantity and destination country. A relationship manager in China replies within 24 hours."
        whatsappMessage={whatsappPresets.alibabaAgent}
      />
    </>
  );
}
