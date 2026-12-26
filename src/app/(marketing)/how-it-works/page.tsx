import type { Metadata } from "next";
import { SourcingTimeline } from "@/components/home/sourcing-timeline";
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
import { Container } from "@/components/ui/primitives";
import { factorySourcingFaqs } from "@/lib/money-page-faqs";
import { pages } from "@/lib/route-seo";
import { faqPageJsonLd } from "@/lib/seo";
import { breadcrumbGraph } from "@/lib/structured-data";
import { whatsappPresets } from "@/lib/whatsapp";

export const metadata: Metadata = pages.howItWorks;

const brief = [
  { title: "The product", text: "A photo, link, drawing or sample. Add the material, size and color if you know them." },
  { title: "The quantity", text: "Your first order and what you may order later. This decides which factories fit." },
  { title: "The target price", text: "A realistic range helps us choose the right quality and avoid wasted quotations." },
  { title: "The destination", text: "Your country, and any certificate, label or packaging the product needs there." },
];

const sources = [
  ["Factory", "Your own design, repeat orders and larger quantities", "Minimum order and who owns the tooling"],
  ["Trading company", "Small or mixed orders", "Which factory makes the goods, and the price difference"],
  ["1688 seller", "Ready-made products at China market prices", "Chinese only, RMB payment and a China address"],
  ["Alibaba supplier", "Export-ready products with English contact", "Whether it is a factory or a trading company"],
] as const;

export default function HowItWorksPage() {
  return (
    <>
      <JsonLd data={faqPageJsonLd([...factorySourcingFaqs])} />
      <JsonLd
        data={breadcrumbGraph([
          { name: "Home", path: "/" },
          { name: "China factory sourcing", path: "/how-it-works" },
        ])}
      />
      <PageHero
        eyebrow="How it works"
        title="China factory sourcing: how we find and check your factory"
        description="Send your product once. Our team in China finds suitable suppliers, checks who they are, follows your sample and order, and ships the goods."
      />
      <Container className="pb-16">
        <QuoteButtons
          message={whatsappPresets.rfq}
          label="Send your product on WhatsApp"
          secondary={{ href: "/contact", label: "Request a quote" }}
        />
        <p className="mb-10 mt-10 max-w-3xl text-base leading-relaxed text-muted" data-seo-answer>
          Factory sourcing in China means finding a supplier that can really make your product,
          checking it before you pay, and controlling quality until the goods ship. We add no
          minimum order of our own. The four steps below show who does what.
        </p>
        <SourcingTimeline />

        <SectionTitle>What to send us</SectionTitle>
        <TextCards items={brief} />
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted">
          Writing to factories yourself? Use our guide on{" "}
          <TextLink href="/knowledge/how-to-write-an-rfq">how to write an RFQ</TextLink>.
        </p>

        <SectionTitle>Where we find suppliers</SectionTitle>
        <FactTable
          caption="Types of supplier in China and what to check"
          head={["Supplier", "Good for", "What to check"]}
          rows={sources}
        />

        <SectionTitle>How we check a factory</SectionTitle>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
          We compare the business license with the company on your quotation, then look at production
          lines, capacity and quality control. See{" "}
          <TextLink href="/factory-verification">factory verification in China</TextLink>. When the
          goods are ready, book an <TextLink href="/inspection">inspection</TextLink> at USD 110 per
          inspector day. You can also <TextLink href="/visit">visit the factory</TextLink> with us.
        </p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
          New to importing? Start with{" "}
          <TextLink href="/knowledge/how-to-source-from-china">how to source from China</TextLink>, or
          see all our <TextLink href="/services">China sourcing services</TextLink>.
        </p>
        <CommonQuestions items={[...factorySourcingFaqs]} heading="Factory sourcing questions" />
      </Container>
      <CtaBand title="Send your product details" />
    </>
  );
}
