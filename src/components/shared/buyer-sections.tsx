import Link from "next/link";
import { ButtonLink } from "@/components/ui/primitives";
import { whatsappHref } from "@/lib/whatsapp";

/** Shared building blocks for the 1688, Alibaba and factory-visit pages. */

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-16 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
      {children}
    </h2>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="font-medium text-ink underline decoration-accent/40 underline-offset-4">
      {children}
    </Link>
  );
}

export function QuoteButtons({
  message,
  label,
  secondary,
}: {
  message: string;
  label: string;
  secondary: { href: string; label: string };
}) {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <ButtonLink href={whatsappHref(message)}>{label}</ButtonLink>
      <ButtonLink href={secondary.href} variant="secondary">
        {secondary.label}
      </ButtonLink>
    </div>
  );
}

export type TitledText = { title: string; text: string };

export function TextCards({
  items,
  numbered = false,
}: {
  items: readonly TitledText[];
  numbered?: boolean;
}) {
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      {items.map((item, i) => (
        <article key={item.title} className="glass-card rounded-[1.5rem] p-6">
          {numbered ? (
            <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-accent">
              {String(i + 1).padStart(2, "0")}
            </p>
          ) : null}
          <h3 className="mt-2 font-display text-xl font-semibold text-ink">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
        </article>
      ))}
    </div>
  );
}

export function FactTable({
  caption,
  head,
  rows,
}: {
  caption: string;
  head: readonly string[];
  /** The first cell of each row is its plain-text label. */
  rows: ReadonlyArray<readonly [string, ...React.ReactNode[]]>;
}) {
  return (
    <div className="mt-6 overflow-x-auto" role="region" aria-label={caption} tabIndex={0}>
      <table className="w-full border-collapse text-left text-xs sm:text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-line">
            {head.map((cell) => (
              <th key={cell} scope="col" className="py-3 pr-3 sm:pr-4 font-display font-semibold text-ink">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-muted">
          {rows.map((row) => (
            <tr key={row[0]} className="border-b border-line/80 align-top">
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="py-3 pr-3 sm:pr-4 font-medium text-ink">
                    {cell}
                  </th>
                ) : (
                  <td key={i} className="py-3 pr-3 sm:pr-4 leading-relaxed">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
