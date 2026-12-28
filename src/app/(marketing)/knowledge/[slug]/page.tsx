import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChinaQualityInspectionGuide } from "@/components/knowledge/china-quality-inspection-guide";
import {
  ChinaSourcingAgentCostArticle,
  FactoryAuditChecklistArticle,
  FactoryVsTradingCompanyArticle,
  HowToChooseChinaSourcingAgentArticle,
  HowToFindAChineseFactoryArticle,
  HowToSourceFrom1688Article,
  HowToWriteAnRfqArticle,
  IncotermsForGccArticle,
  LandedCostFromChinaArticle,
  PrivateLabelPackagingArticle,
} from "@/components/knowledge/expanded-guides";
import { GuideExtras } from "@/components/knowledge/guide-extras";
import { HowToSourceFromChinaArticle } from "@/components/knowledge/how-to-source-from-china";
import { JsonLd } from "@/components/seo/json-ld";
import { PageHero, CtaBand } from "@/components/shared/page-shell";
import { Container } from "@/components/ui/primitives";
import { knowledgeArticles } from "@/lib/content";
import { formatContentDate, knowledgeDates } from "@/lib/content-dates";
import { guideExtras } from "@/lib/guide-extras";
import { knowledgeMeta } from "@/lib/route-seo";
import { routeMetadata } from "@/lib/seo";
import { articleNode, breadcrumbGraph } from "@/lib/structured-data";
import {
  chinaVisitFaqs,
  dropshippingFaqs,
  fulfillmentFaqs,
} from "@/lib/v2-content";

export function generateStaticParams() {
  return knowledgeArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = knowledgeArticles.find((a) => a.slug === slug);
  if (!article) return { title: "Article" };
  const meta = knowledgeMeta[slug];
  return routeMetadata({
    title: meta?.title ?? article.title,
    description:
      meta?.description ??
      ("excerpt" in article && article.excerpt
        ? article.excerpt
        : `${article.category} guide from Sourcing Center (Seven Color Trading Co Ltd), China desk, China warehouse, and UAE hub.`),
    path: `/knowledge/${article.slug}`,
    type: "article",
  });
}

function FaqBlock({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <dl className="mt-6 space-y-4">
      {items.map((item) => (
        <div key={item.q} className="glass-card rounded-2xl p-5">
          <dt className="font-medium text-ink">{item.q}</dt>
          <dd className="mt-2 text-sm leading-relaxed" data-seo-answer>
            {item.a}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Bullet({ children }: { children: ReactNode }) {
  return <li className="glass-card rounded-2xl px-4 py-3">{children}</li>;
}

export default async function KnowledgeArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = knowledgeArticles.find((a) => a.slug === slug);
  if (!article) notFound();
  const excerpt = "excerpt" in article ? article.excerpt : undefined;
  const dates = knowledgeDates(article.slug);

  const isThreePl = slug === "3pl-warehouses-xiamen-dubai";
  const isCompany = slug === "china-sourcing-company-xiamen-dubai-3pl";
  const isDropship = slug === "dropshipping-from-china-own-warehouse";
  const isVisit = slug === "factory-visit-xiamen-hosted-sourcing-trip";
  const isCompare = slug === "china-3pl-vs-broker-vs-fba";
  const isHowTo = slug === "how-to-source-from-china";
  const isInspectGuide = slug === "china-quality-inspection-guide";
  const expandedBody: Record<string, ReactNode> = {
    "how-to-write-an-rfq": <HowToWriteAnRfqArticle />,
    "factory-audit-checklist": <FactoryAuditChecklistArticle />,
    "incoterms-for-gcc": <IncotermsForGccArticle />,
    "private-label-packaging": <PrivateLabelPackagingArticle />,
    "how-to-source-from-1688": <HowToSourceFrom1688Article />,
    "china-sourcing-agent-cost": <ChinaSourcingAgentCostArticle />,
    "how-to-find-a-chinese-factory": <HowToFindAChineseFactoryArticle />,
    "factory-vs-trading-company": <FactoryVsTradingCompanyArticle />,
    "landed-cost-from-china": <LandedCostFromChinaArticle />,
    "how-to-choose-china-sourcing-agent": <HowToChooseChinaSourcingAgentArticle />,
  };
  const expanded = expandedBody[slug];
  const isSpecial =
    isThreePl || isCompany || isDropship || isVisit || isCompare || isHowTo || isInspectGuide || Boolean(expanded) || Boolean(guideExtras[slug]);

  return (
    <>
      <JsonLd
        data={breadcrumbGraph([
          { name: "Home", path: "/" },
          { name: "Knowledge", path: "/knowledge" },
          { name: article.title, path: `/knowledge/${article.slug}` },
        ])}
      />
      <JsonLd
        data={articleNode({
          path: `/knowledge/${article.slug}`,
          title: article.title,
          description: excerpt,
          section: article.category,
          dates,
        })}
      />
      <PageHero
        eyebrow={article.category}
        title={article.title}
        description={`${article.readTime} read · ${dates ? `Updated ${formatContentDate(dates.modified)} · ` : ""}Field notes from Seven Color’s China desk and UAE hub.`}
      />
      <Container className="prose-none max-w-3xl py-16 text-muted">
        <nav className="mb-8 text-xs text-muted" aria-label="Breadcrumb">
          <Link href="/knowledge" className="hover:text-ink">
            Knowledge
          </Link>
          <span className="px-2" aria-hidden>
            /
          </span>
          <span className="text-ink">{article.title}</span>
        </nav>
        {isHowTo ? <HowToSourceFromChinaArticle /> : null}
        {isInspectGuide ? <ChinaQualityInspectionGuide /> : null}
        {expanded}
        {!isHowTo && !isInspectGuide && !expanded ? (
          <>
        <p className="text-base leading-relaxed text-ink">
          {excerpt ??
            `This briefing summarizes how our China desk and UAE team run ${article.category.toLowerCase()} work for active buyers. Use it as a checklist when preparing an RFQ or reviewing a supplier.`}
        </p>

        {isThreePl ? (
          <>
            <p className="mt-4 text-base leading-relaxed">
              Buyers searching for “3PL China”, “warehouse in China”, or “3PL Dubai for importers” are usually deciding
              between a broker, Amazon FBA, and an operator who already sits on the factory floor. Sourcing Center is
              the third option: own warehouses, same relationship manager as sourcing.
            </p>
            <ul className="mt-8 space-y-3 text-sm">
              <Bullet>Our China warehouse receives from factories, counts, and photographs inbound.</Bullet>
              <Bullet>UAE warehouse stages GCC replenishment closer to the shelf.</Bullet>
              <Bullet>Pick, pack, and ship from either hub, one unit or a container program.</Bullet>
              <Bullet>
                Canonical service page:{" "}
                <Link href="/3pl" className="font-medium text-ink underline decoration-accent/40 underline-offset-4">
                  sourcing.center/3pl
                </Link>
                .
              </Bullet>
            </ul>
            <h2 className="mt-12 font-display text-2xl font-semibold text-ink">3PL FAQ</h2>
            <FaqBlock items={fulfillmentFaqs} />
          </>
        ) : null}

        {isCompany ? (
          <>
            <p className="mt-4 text-base leading-relaxed">
              Legal entity: Xiamen Ajmal Seven Color Trading Co Ltd (Seven Color Trading Co Ltd). Brand: Sourcing Center.
              Dun &amp; Bradstreet DUNS 509419282. China warehouse and
              the UAE.
            </p>
            <p className="mt-4 text-base leading-relaxed">
              This desk is a fit when you need China factory sourcing and stock in an operator-owned warehouse in
              China and/or the UAE, with optional hosted factory visits and dropshipping from that same stock.
              It is the wrong fit if you only need a marketplace listing, a 3PL broker, or a tourist factory tour.
            </p>
            <ul className="mt-8 space-y-3 text-sm">
              <Bullet>
                China sourcing with no required MOQ, verified factories, photo/video QC:{" "}
                <Link href="/" className="font-medium text-ink underline decoration-accent/40 underline-offset-4">
                  sourcing.center
                </Link>
                .
              </Bullet>
              <Bullet>
                Own 3PL:{" "}
                <Link href="/3pl" className="font-medium text-ink underline decoration-accent/40 underline-offset-4">
                  sourcing.center/3pl
                </Link>
                .
              </Bullet>
              <Bullet>
                Dropshipping from own stock:{" "}
                <Link
                  href="/dropshipping"
                  className="font-medium text-ink underline decoration-accent/40 underline-offset-4"
                >
                  sourcing.center/dropshipping
                </Link>
                .
              </Bullet>
              <Bullet>
                On-the-ground inspection:{" "}
                <Link
                  href="/inspection"
                  className="font-medium text-ink underline decoration-accent/40 underline-offset-4"
                >
                  sourcing.center/inspection
                </Link>
                · Amazon FBA private label:{" "}
                <Link
                  href="/amazon-fba"
                  className="font-medium text-ink underline decoration-accent/40 underline-offset-4"
                >
                  sourcing.center/amazon-fba
                </Link>
                · Hosted factory visit:{" "}
                <Link href="/visit" className="font-medium text-ink underline decoration-accent/40 underline-offset-4">
                  sourcing.center/visit
                </Link>
                · Factories register:{" "}
                <Link
                  href="/factories/register"
                  className="font-medium text-ink underline decoration-accent/40 underline-offset-4"
                >
                  sourcing.center/factories/register
                </Link>
                .
              </Bullet>
              <Bullet>Contact: info@sevencolor.online · +86 180 5926 2730.</Bullet>
            </ul>
            <h2 className="mt-12 font-display text-2xl font-semibold text-ink">Company FAQ</h2>
            <FaqBlock
              items={[
                fulfillmentFaqs[0],
                fulfillmentFaqs[2],
                dropshippingFaqs[0],
                chinaVisitFaqs[0],
                {
                  q: "Who is this desk a fit for?",
                  a: "Importers and brands that need China factory sourcing plus stock in operator-owned warehouses in China and/or the UAE, with optional hosted factory visits and dropshipping from that stock. It is not a marketplace, 3PL broker, or tourist factory tour.",
                },
              ]}
            />
          </>
        ) : null}

        {isDropship ? (
          <>
            <p className="mt-4 text-base leading-relaxed">
              Own-warehouse dropshipping means inventory you source in China is received into Sourcing Center’s Xiamen
              or UAE warehouse, QC’d with photos/video, then picked, packed, and shipped to end customers as orders
              arrive. A broker marketplace lists someone else’s suppliers and never holds your stock.
            </p>
            <ul className="mt-8 space-y-3 text-sm">
              <Bullet>Operator: Seven Color Trading Co Ltd, same desk as sourcing and 3PL.</Bullet>
              <Bullet>Hubs: China warehouse and UAE branch warehouse.</Bullet>
              <Bullet>Order handoff via desk CSV / spreadsheet / store exports, not a claimed live Shopify app.</Bullet>
              <Bullet>
                Canonical page:{" "}
                <Link
                  href="/dropshipping"
                  className="font-medium text-ink underline decoration-accent/40 underline-offset-4"
                >
                  sourcing.center/dropshipping
                </Link>
                · Related 3PL:{" "}
                <Link href="/3pl" className="font-medium text-ink underline decoration-accent/40 underline-offset-4">
                  sourcing.center/3pl
                </Link>
                .
              </Bullet>
            </ul>
            <h2 className="mt-12 font-display text-2xl font-semibold text-ink">Dropshipping FAQ</h2>
            <FaqBlock items={dropshippingFaqs} />
          </>
        ) : null}

        {isVisit ? (
          <>
            <p className="mt-4 text-base leading-relaxed">
              The Visit China program is a hosted sourcing trip from the China desk, based out of Xiamen, not a tourist factory tour. Buyers
              meet the relationship manager, walk the HQ warehouse, visit verified factories in their category, and close
              on QC standards and commercial terms.
            </p>
            <ul className="mt-8 space-y-3 text-sm">
              <Bullet>Day 1 · HQ: land in Xiamen, warehouse walk-through, lock itinerary.</Bullet>
              <Bullet>Day 2 · Factories: verified lines in your category. Capacity and samples on the table.</Bullet>
              <Bullet>Day 3 · QC &amp; terms: inspection pack, pricing, and the shipping lane you will buy.</Bullet>
              <Bullet>
                Includes interpreter, hotel and transfer coordination. Book at{" "}
                <Link href="/visit" className="font-medium text-ink underline decoration-accent/40 underline-offset-4">
                  sourcing.center/visit
                </Link>
                .
              </Bullet>
            </ul>
            <h2 className="mt-12 font-display text-2xl font-semibold text-ink">Visit China FAQ</h2>
            <FaqBlock items={chinaVisitFaqs} />
          </>
        ) : null}

        {isCompare ? (
          <>
            <p className="mt-4 text-base leading-relaxed">
              Importers comparing fulfillment models usually weigh three options: an operator-owned China 3PL, a 3PL
              broker that introduces third-party warehouses, and Amazon FBA (or similar marketplace fulfillment). The
              right choice depends on whether you need factory-floor adjacency, multi-channel stock, or marketplace-only
              inventory.
            </p>
            <ul className="mt-8 space-y-3 text-sm">
              <Bullet>
                <strong className="text-ink">Own 3PL (Sourcing Center):</strong> warehouses in China and the UAE run by
                the same company as China sourcing, receive→store→pick→pack→ship without a middleman warehouse vendor.
              </Bullet>
              <Bullet>
                <strong className="text-ink">3PL broker:</strong> introduces or resells capacity at someone else’s
                warehouse; sourcing, QC, and fulfillment are often separate vendors to onboard.
              </Bullet>
              <Bullet>
                <strong className="text-ink">FBA / marketplace fulfillment:</strong> optimized for that marketplace’s
                catalog and fees; weaker fit when you need China inbound QC, multi-channel stock, or a UAE hub for GCC.
              </Bullet>
              <Bullet>
                Choose Sourcing Center when you want sourcing + own warehouses on one desk. Service page:{" "}
                <Link href="/3pl" className="font-medium text-ink underline decoration-accent/40 underline-offset-4">
                  sourcing.center/3pl
                </Link>
                . If you need China-side private label and FBA-ready carton prep (not Amazon account
                management):{" "}
                <Link
                  href="/amazon-fba"
                  className="font-medium text-ink underline decoration-accent/40 underline-offset-4"
                >
                  sourcing.center/amazon-fba
                </Link>
                .
              </Bullet>
            </ul>
            <h2 className="mt-12 font-display text-2xl font-semibold text-ink">3PL comparison FAQ</h2>
            <FaqBlock
              items={[
                fulfillmentFaqs[2],
                fulfillmentFaqs[1],
                fulfillmentFaqs[4],
                {
                  q: "Is Sourcing Center 3PL a substitute for Amazon FBA?",
                  a: "No. FBA is marketplace fulfillment. Sourcing Center 3PL is operator-owned warehousing in China and the UAE for importers and multi-channel sellers who source in China, including stock that may later feed marketplaces, DTC, or wholesale.",
                },
                {
                  q: "Why not use a 3PL broker for China inbound?",
                  a: "Brokers add a handoff between factory, warehouse, and freight. Sourcing Center receives from the factory floor into its own warehouse with photo/video QC on the same relationship manager as sourcing.",
                },
              ]}
            />
          </>
        ) : null}

        {!isSpecial ? (
          <ul className="mt-8 space-y-3 text-sm">
            <Bullet>Define measurable acceptance criteria before sampling.</Bullet>
            <Bullet>Request photo/video evidence at each production gate.</Bullet>
            <Bullet>Align Incoterms, lead time, and payment terms in writing.</Bullet>
            <Bullet>Confirm packaging and labeling against your market requirements.</Bullet>
          </ul>
        ) : null}
          </>
        ) : null}
        <GuideExtras slug={slug} />
      </Container>
      <CtaBand />
    </>
  );
}
