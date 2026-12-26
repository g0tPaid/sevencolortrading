import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { NewsIndexView } from "@/components/news/news-index-view";
import { JsonLd } from "@/components/seo/json-ld";
import { NEWS_PATH, newsIndexJsonLd, newsListPage, newsListPath } from "@/lib/news";
import { listNews } from "@/lib/news-store";
import { routeMetadata } from "@/lib/seo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ page: string }> };

/** Only plain numbers: "02" and "2.0" are not extra addresses for page 2. */
function parsePage(value: string): number {
  return /^[1-9]\d{0,3}$/.test(value) ? Number(value) : 0;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = parsePage((await params).page);
  if (!page) return {};
  return routeMetadata({
    title: `China Sourcing News, Page ${page} | Sourcing Center`,
    description: `Older China sourcing news for importers, page ${page}: factories, supply chain, tariffs, shipping and policy.`,
    path: newsListPath(page),
  });
}

export default async function NewsListPage({ params }: Props) {
  const page = parsePage((await params).page);
  if (page === 1) permanentRedirect(NEWS_PATH);
  const list = newsListPage(await listNews(), page);
  if (!list) notFound();
  return (
    <>
      <JsonLd data={newsIndexJsonLd(list)} />
      <NewsIndexView list={list} />
    </>
  );
}
