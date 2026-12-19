import type { Metadata } from "next";
import { BookingForm } from "@/components/booking/booking-form";
import { PageHero } from "@/components/shared/page-shell";
import { Container } from "@/components/ui/primitives";
import { routeMetadata } from "@/lib/seo";

export const metadata: Metadata = routeMetadata({
  title: "Book a China Sourcing Consultation | Sourcing Center",
  description:
    "Book a Sourcing Center consultation for sourcing, QC inspection, private label, dropshipping or a shipping/DDP quote. Pick a China-time slot and confirm on WhatsApp.",
  path: "/book",
});

const steps = [
  {
    title: "Choose service and time",
    text: "Sourcing, QC inspection, private label, dropshipping setup, or a shipping/DDP quote. Times are Asia/Shanghai (China time).",
  },
  {
    title: "Send on WhatsApp",
    text: "The form opens WhatsApp to +86 180 5926 2730 with your booking summary ready. No payment, no account.",
  },
  {
    title: "We confirm by reply",
    text: "Your booking is confirmed only when we reply on WhatsApp. If the slot is taken, we offer the nearest alternative.",
  },
];

export default function BookPage() {
  return (
    <>
      <PageHero
        eyebrow="Book"
        title="Book a sourcing consultation"
        description="Talk to our China desk about your product or order. Start with 1 piece, QC photos and video before shipping, and one clear next step."
      />
      <Container className="grid gap-10 pb-16 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-4">
          {steps.map((s, i) => (
            <div key={s.title} className="glass-card rounded-[1.5rem] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                Step {i + 1}
              </p>
              <h2 className="mt-2 font-display text-xl font-semibold text-ink">
                {s.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </div>
          ))}
          <p className="text-sm leading-relaxed text-muted">
            Prefer to message directly? WhatsApp +86 180 5926 2730 or visit{" "}
            <a className="font-medium text-ink underline" href="/contact">
              our contact page
            </a>
            .
          </p>
        </div>
        <BookingForm />
      </Container>
    </>
  );
}
