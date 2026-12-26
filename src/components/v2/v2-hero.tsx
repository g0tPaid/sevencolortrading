"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Lightbulb, Search, ShieldCheck } from "lucide-react";
import { SourcingLogo } from "@/components/brand/sourcing-logo";
import { ProofChips } from "@/components/trust/proof-chips";
import { Container } from "@/components/ui/primitives";
import { company } from "@/lib/content";
import { companyHighlights } from "@/lib/v2-content";

function AnimatedHeadlineWord({
  children,
  delay = 0,
}: {
  children: string;
  delay?: number;
}) {
  return (
    <span
      className="headline-shimmer inline-block"
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </span>
  );
}

export function V2Hero() {
  return (
    <section className="relative overflow-hidden pb-10 pt-24 sm:pb-14 sm:pt-28">
      <div className="absolute inset-0 mission-grid" aria-hidden />
      <div
        className="pointer-events-none absolute left-1/2 top-20 h-[22rem] w-[22rem] -translate-x-1/2 rounded-full opacity-80 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(214,0,0,0.1), transparent 68%)",
        }}
        aria-hidden
      />

      <Container className="relative max-w-5xl text-center">
        <motion.p
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="section-kicker"
        >
          Welcome to
        </motion.p>

        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.06, duration: 0.55 }}
          className="mt-3 flex justify-center sm:mt-4"
        >
          <SourcingLogo size="hero" showByline className="items-center" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-chip mx-auto mt-4 inline-flex items-center justify-center gap-2.5 rounded-full px-3.5 py-2 sm:mt-5"
        >
          <Image
            src="/dun-bradstreet.png"
            alt="Dun & Bradstreet"
            width={48}
            height={40}
            className="h-7 w-auto object-contain sm:h-8"
          />
          <div className="text-left">
            <p className="text-[11px] font-medium text-ink sm:text-xs">
              {company.credentials.dunBradstreet}
            </p>
            <p className="font-mono text-[10px] text-muted sm:text-[11px]">
              DUNS {company.credentials.dunsNumber}
            </p>
          </div>
        </motion.div>

        <motion.h1
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14, duration: 0.55 }}
          className="font-headline mx-auto mt-6 max-w-5xl text-[2.05rem] font-semibold leading-[1.08] text-ink sm:mt-8 sm:text-5xl md:text-6xl lg:text-[4.1rem]"
        >
          One <AnimatedHeadlineWord>China</AnimatedHeadlineWord>
          {" "}
          sourcing agent:
          <span className="mt-2 block text-[50%] font-semibold leading-[1.2]">
            factories, own 3PL, Visit China
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14, duration: 0.5 }}
          className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:mt-5 sm:text-lg"
        >
          {company.description}
        </motion.p>

        <motion.div
          id="rfq"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22 }}
          className="mx-auto mt-6 grid max-w-2xl scroll-mt-28 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4"
        >
          <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.985 }}>
            <Link
              href="/contact"
              className="hero-cta-primary group relative flex h-full flex-col overflow-hidden rounded-[1.35rem] px-5 py-5 text-left sm:px-6 sm:py-6"
            >
              <span
                className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(circle at 20% 0%, rgba(255,255,255,0.22), transparent 55%)",
                }}
                aria-hidden
              />
              <span className="relative inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/75">
                <Search className="h-3.5 w-3.5" aria-hidden />
                Existing product
              </span>
              <span className="relative mt-2 inline-flex items-center gap-2 font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                Start sourcing
                <ArrowUpRight className="h-5 w-5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
              <span className="relative mt-2 text-sm leading-snug text-white/80">
                Send a link or photo. We reply with price, minimum order and delivery time.
              </span>
            </Link>
          </motion.div>

          <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.985 }}>
            <Link
              href="/oem-odm#new-idea"
              className="hero-cta-idea group relative flex h-full flex-col overflow-hidden rounded-[1.35rem] px-5 py-5 text-left sm:px-6 sm:py-6"
            >
              <span className="relative inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
                Brand-new invention
              </span>
              <span className="relative mt-2 inline-flex items-center gap-2 font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                <Lightbulb className="h-5 w-5 text-accent" aria-hidden />
                I have a new product idea
              </span>
              <span className="relative mt-2 text-sm leading-snug text-muted">
                We sign an NDA first, then develop, sample and make it.
              </span>
            </Link>
          </motion.div>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18 }}
          className="mx-auto mt-5 grid max-w-4xl grid-cols-3 gap-2 sm:mt-8 sm:gap-4"
        >
          {companyHighlights.map((item) => (
            <li
              key={item.label}
              className="glass-card rounded-[1.1rem] px-2 py-3 text-center sm:rounded-[1.5rem] sm:px-6 sm:py-6"
            >
              <p className="font-highlight text-[0.95rem] leading-[1.15] text-accent sm:text-[1.95rem] sm:leading-[1.05] md:text-[2.1rem]">
                {item.label}
              </p>
              <p className="mt-1 text-xs font-medium leading-snug text-ink sm:mt-2 sm:text-[15px]">{item.detail}</p>
            </li>
          ))}
        </motion.ul>

        <ProofChips className="mt-5" />
      </Container>
    </section>
  );
}
