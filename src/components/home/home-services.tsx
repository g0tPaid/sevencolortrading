import Link from "next/link";
import {
  ArrowUpRight,
  Boxes,
  ClipboardCheck,
  Factory,
  Lightbulb,
  Package,
  Plane,
  ShoppingCart,
  Warehouse,
} from "lucide-react";
import { Container } from "@/components/ui/primitives";
import { inspectionPrice } from "@/lib/v2-content";

/** The ids keep old links such as /#3pl and /#visit working. */
const services = [
  { id: "1688", href: "/1688-sourcing", icon: ShoppingCart, title: "Buy from 1688 and Alibaba", text: "Send the link. We buy it, check it and ship it to you." },
  { id: "network", href: "/how-it-works", icon: Factory, title: "Find a factory", text: "We compare suppliers and check who you are paying." },
  { id: "inspection", href: "/inspection", icon: ClipboardCheck, title: "Quality inspection", text: `Photos and video before you pay the balance. ${inspectionPrice.display}.` },
  { id: "3pl", href: "/3pl", icon: Warehouse, title: "Storage and shipping (3PL)", text: "Our own warehouses in China and the UAE." },
  { id: "dropshipping", href: "/dropshipping", icon: Package, title: "Dropshipping", text: "We pack and send single orders to your customers." },
  { id: "amazon-fba", href: "/amazon-fba", icon: Boxes, title: "Amazon FBA prep", text: "Your brand, labels and cartons, ready for Amazon." },
  { id: "visit", href: "/visit", icon: Plane, title: "Visit China", text: "We plan your factory trip and come with you." },
  { id: "new-idea", href: "/oem-odm", icon: Lightbulb, title: "Make a new product", text: "We sign an NDA first, then develop and sample it." },
] as const;

const steps = [
  { title: "Send us your product", text: "A link, photo or idea is enough. Use WhatsApp or our form." },
  { title: "We find and check the supplier", text: "You get the price, minimum order and delivery time before you decide." },
  { title: "You approve the goods", text: "Check a sample first, then photos or video before anything ships." },
  { title: "We ship to you", text: "To your door, your warehouse, Amazon, or into our own warehouse." },
] as const;

export function HomeServices() {
  return (
    <section id="services" aria-labelledby="services-heading" className="section-y scroll-mt-28">
      <Container>
        <p className="section-kicker">What we do</p>
        <h2
          id="services-heading"
          className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl"
        >
          China sourcing services
        </h2>
        <ul className="mt-6 grid gap-2.5 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {services.map((item) => (
            <li key={item.id} id={item.id} className="scroll-mt-28">
              <Link
                href={item.href}
                className="glass-card glass-card-hover group flex h-full items-center gap-3.5 rounded-[1.35rem] p-4 lg:flex-col lg:items-start lg:p-5"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                  <item.icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-base font-semibold text-ink sm:text-lg">
                    {item.title}
                  </span>
                  <span className="mt-0.5 block text-sm leading-snug text-muted sm:mt-1">
                    {item.text}
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-muted transition group-hover:text-accent lg:hidden"
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/services"
          className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-ink transition hover:text-accent"
        >
          See all services
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </Link>
      </Container>
    </section>
  );
}

export function HomeSteps() {
  return (
    <section id="workflow" aria-labelledby="workflow-heading" className="section-y scroll-mt-28">
      <Container>
        <p className="section-kicker">How it works</p>
        <h2
          id="workflow-heading"
          className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl"
        >
          Four steps from China to you
        </h2>
        <ol className="mt-6 grid gap-2.5 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="glass-card flex gap-4 rounded-[1.35rem] p-4 sm:p-5 lg:flex-col">
              <span
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent font-mono text-sm font-semibold text-white"
                aria-hidden
              >
                {i + 1}
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <Link
          href="/how-it-works"
          className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-ink transition hover:text-accent"
        >
          How we check a factory
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </Link>
      </Container>
    </section>
  );
}
