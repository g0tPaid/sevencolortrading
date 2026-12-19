import type { Metadata } from "next";
import { TshirtsExperience } from "@/components/tshirts/tshirts-experience";
import { PageHero } from "@/components/shared/page-shell";
import { Container } from "@/components/ui/primitives";
import { routeMetadata } from "@/lib/seo";

export const metadata: Metadata = routeMetadata({
  title: "Custom T-Shirts From China | Sourcing Center",
  description:
    "Custom black and white cotton t-shirts from China, Print on Demand (POD) or bulk, heart logo and big back print. Sample first, QC photos and video before shipping, quote on WhatsApp.",
  path: "/tshirts",
});

const steps = [
  {
    title: "Send your logo",
    text: "Message us on WhatsApp with your logo, colours, sizes and quantity. We check print size and placement before anything is made.",
  },
  {
    title: "Sample first",
    text: "Start small with a sample tee. You approve the fabric, fit and print from QC photos and video from our China warehouse.",
  },
  {
    title: "Print, QC, ship",
    text: "We get the batch printed, check count, sizes and print quality, then consolidate with your other products or ship direct to your country.",
  },
];

const faqs = [
  {
    q: "How much do custom t-shirts from China cost?",
    a: "We quote by quantity, print placements, sizes and shipping destination, so there is no fixed price on this page. Build your tee above and send it on WhatsApp for a written quote.",
  },
  {
    q: "Can I start with a small order?",
    a: "Yes. Start with a sample first, approve it from QC photos and video, then order a small first batch before scaling up.",
  },
  {
    q: "Do you offer Print on Demand (POD)?",
    a: "Yes. With POD we print your tee when your customer orders, so you do not hold stock. Start with a sample first, approve fabric and print from QC photos and video, then sell. Bulk orders are also available.",
  },
  {
    q: "Where can my logo be printed?",
    a: "Small logo on the heart side and a big print with your website on the back. Choose one placement or both.",
  },
  {
    q: "Can t-shirts ship with my other products?",
    a: "Yes. Tees can be consolidated at our China warehouse with your other orders and shipped together, or sent direct on their own.",
  },
];

export default function TshirtsPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <PageHero
        eyebrow="Custom t-shirts"
        title="Your logo. On a tee. Print on Demand from China."
        description="Black or white cotton tees, Print on Demand (POD) or bulk, heart logo and big back print. Sample first, QC before shipping, quote by quantity and print."
      />
      <Container className="pb-16">
        <TshirtsExperience />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="glass-card rounded-[1.5rem] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Step {i + 1}</p>
              <h2 className="mt-2 font-display text-xl font-semibold text-ink">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </div>
          ))}
        </div>
        <section className="mt-12" aria-label="Custom t-shirts questions">
          <h2 className="font-display text-3xl font-semibold text-ink">Questions, answered straight</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {faqs.map((f) => (
              <div key={f.q} className="glass-card rounded-[1.5rem] p-6">
                <h3 className="font-display text-lg font-semibold text-ink">{f.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.a}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm leading-relaxed text-muted">
            Prefer to talk first?{" "}
            <a className="font-medium text-ink underline" href="/book">Book a consultation</a>{" "}
            or WhatsApp +86 180 5926 2730.
          </p>
        </section>
      </Container>
    </>
  );
}
