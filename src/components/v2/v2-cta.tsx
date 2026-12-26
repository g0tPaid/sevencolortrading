"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Lightbulb, Search, ShieldCheck } from "lucide-react";
import { ProofChips } from "@/components/trust/proof-chips";
import { Container } from "@/components/ui/primitives";
import { whatsappHref, whatsappPresets } from "@/lib/whatsapp";

export function V2Cta() {
  return (
    <section className="pb-16 pt-4 sm:pb-24 sm:pt-6">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-dark relative overflow-hidden rounded-[2rem] px-5 py-10 text-paper sm:px-12 sm:py-16"
        >
          <div className="relative text-center">
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-5xl">
              Tell us what you need from China
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-paper/70 sm:text-lg">
              Our team in China replies within 24 hours.
            </p>
            <div className="mx-auto mt-8 grid max-w-2xl gap-3 sm:grid-cols-2 sm:gap-4">
              <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.985 }}>
                <Link
                  href="/contact"
                  className="hero-cta-primary group flex h-full flex-col rounded-[1.35rem] px-5 py-5 text-left sm:px-6 sm:py-6"
                >
                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/75">
                    <Search className="h-3.5 w-3.5" aria-hidden />
                    Existing product
                  </span>
                  <span className="mt-2 inline-flex items-center gap-2 font-display text-xl font-semibold text-white">
                    Start sourcing
                    <ArrowUpRight className="h-5 w-5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                  <span className="mt-2 text-sm text-white/80">
                    Send a link or photo of something that is already made.
                  </span>
                </Link>
              </motion.div>
              <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.985 }}>
                <Link
                  href="/oem-odm#new-idea"
                  className="group flex h-full flex-col rounded-[1.35rem] border border-white/15 bg-white px-5 py-5 text-left text-ink sm:px-6 sm:py-6"
                >
                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
                    Brand-new invention
                  </span>
                  <span className="mt-2 inline-flex items-center gap-2 font-display text-xl font-semibold">
                    <Lightbulb className="h-5 w-5 text-accent" aria-hidden />
                    I have a new product idea
                  </span>
                  <span className="mt-2 text-sm text-muted">
                    We sign an NDA first, then develop, sample and make it.
                  </span>
                </Link>
              </motion.div>
            </div>
            <a
              href={whatsappHref(whatsappPresets.home)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-paper transition hover:bg-white/15"
            >
              Chat with us on WhatsApp
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <ProofChips tone="dark" className="mt-8" />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
