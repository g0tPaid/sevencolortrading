import type { Metadata } from "next";
import { CommonQuestions } from "@/components/seo/common-questions";
import { JsonLd } from "@/components/seo/json-ld";
import { WhatsAppPrefill } from "@/components/layout/whatsapp-prefill";
import { FactTable, QuoteButtons, SectionTitle, TextLink } from "@/components/shared/buyer-sections";
import { CtaBand } from "@/components/shared/page-shell";
import { QcApprovalSection } from "@/components/trust/qc-approval";
import { Container } from "@/components/ui/primitives";
import {
  INSPECTION_USD_PER_DAY,
  pricingFaqs,
  sourcingFee,
  sourcingFeeFor,
  storage,
} from "@/lib/pricing";
import { pages } from "@/lib/route-seo";
import { faqPageJsonLd } from "@/lib/seo";
import { breadcrumbGraph } from "@/lib/structured-data";
import { whatsappPresets } from "@/lib/whatsapp";

export const metadata: Metadata = pages.pricing;

const usd = (value: number) => `USD ${value.toLocaleString("en-US")}`;

const examples = [100, 1000, 5000].map(
  (value) => [usd(value), usd(sourcingFeeFor(value))] as const,
);

const included = [
  ["Finding or checking the supplier", "Included"],
  ["Asking for prices and placing the order", "Included"],
  ["Receiving your goods at our China warehouse", "Included"],
  ["QC photos and your approval before shipping", "Included"],
  [`Storage in our China warehouse for ${storage.freeMonths} months`, "Included"],
  ["Formal inspection by an inspector (optional)", `${usd(INSPECTION_USD_PER_DAY)} per inspector day`],
  ["Products, samples and custom packaging", "Quoted for your order"],
  ["Shipping and single-order packing", "Quoted by size, weight and country"],
  ["Import duty and tax", "Set by your country"],
] as const;

export default function PricingPage() {
  return (
    <>
      <JsonLd data={faqPageJsonLd([...pricingFaqs])} />
      <JsonLd
        data={breadcrumbGraph([
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
        ])}
      />
      <WhatsAppPrefill message={whatsappPresets.pricing} />
      <Container className="pb-16 pt-28 sm:pt-32">
        <div className="grid items-start gap-10 lg:grid-cols-[3fr_2fr] lg:gap-12">
          <div>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
              China sourcing for {sourcingFee.percent}% of your product cost
            </h1>
            <p className="mt-5 max-w-xl text-muted sm:text-lg" data-seo-answer>
              There is no minimum fee. The {sourcingFee.percent}% covers finding the
              supplier, placing your order, the photo check and {storage.freeMonths} months of
              storage in China.
            </p>
            <QuoteButtons
              message={whatsappPresets.pricing}
              label="Get a price on WhatsApp"
              secondary={{ href: "/contact", label: "Request a quote" }}
            />
          </div>
          <div className="glass-panel rounded-[1.75rem] px-6 py-6 sm:px-8">
            <h2 className="font-display text-xl font-semibold text-ink">What you would pay us</h2>
            <FactTable
              caption="Examples of our sourcing fee"
              head={["Your products cost", "Our fee"]}
              rows={examples}
            />
          </div>
        </div>

        <SectionTitle>What the fee covers</SectionTitle>
        <FactTable
          caption="What is included in the sourcing fee and what is separate"
          head={["Item", "Price"]}
          rows={included}
        />
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
          You see the full cost before you pay. These prices are for sourcing orders. Items in our{" "}
          <TextLink href="/shop">shop</TextLink> already show their own price.
        </p>

        <QcApprovalSection className="mt-20" />

        <section aria-labelledby="storage-heading" className="mt-20">
          <h2
            id="storage-heading"
            className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl"
          >
            First {storage.freeMonths} months of storage free
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="glass-card rounded-[1.5rem] p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-ink">Testing a product</h3>
              <p className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink">
                Free for {storage.freeMonths} months
              </p>
              <p className="mt-3 leading-relaxed text-muted">
                Keep your stock in our China warehouse from the day it arrives. Send it all at once
                or a little at a time.
              </p>
            </div>
            <div className="glass-card rounded-[1.5rem] p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-ink">Found a winning product</h3>
              <p className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink">
                {usd(storage.winnerFeeUsd)} once
              </p>
              <p className="mt-3 leading-relaxed text-muted">
                Pay one setup fee and storage for that product stays free. No monthly storage bill.
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
            Need storage in the UAE? Ask us for a{" "}
            <TextLink href="/3pl">warehouse quote</TextLink>.
          </p>
        </section>

        <CommonQuestions items={pricingFaqs} heading="Questions about our prices" />
      </Container>
      <CtaBand
        title="Get the full cost for your product"
        description="Send a link or photo, the quantity and your country. We reply within 24 hours."
        whatsappMessage={whatsappPresets.pricing}
      />
    </>
  );
}
