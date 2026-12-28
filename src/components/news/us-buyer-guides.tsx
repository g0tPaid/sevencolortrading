"use client";

import Link from "next/link";
import { usBuyerGuides } from "@/lib/guide-extras";
import { useNewsUi } from "./locale-context";

/** Sends news readers to the questions US buyers ask before they order. */
export function UsBuyerGuides() {
  const { lang } = useNewsUi();
  return (
    <section className="mt-10 rounded-[1.5rem] border border-line p-6" aria-labelledby="us-buyer-guides">
      <h2 id="us-buyer-guides" className="font-display text-xl font-semibold text-ink sm:text-2xl">
        {lang === "zh" ? "美国买家常问的问题" : "Buying from China for the US? Start here"}
      </h2>
      <ul className="mt-4 grid gap-x-8 gap-y-3 md:grid-cols-2">
        {usBuyerGuides.map((guide) => (
          <li key={guide.slug}>
            <Link href={`/knowledge/${guide.slug}`} className="text-accent underline-offset-4 hover:underline">
              {guide[lang]}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
