import type { Metadata } from "next";
import { NewsIndexView } from "@/components/news/news-index-view";
import { JsonLd } from "@/components/seo/json-ld";
import { newsIndexJsonLd, newsListPage } from "@/lib/news";
import { listNews } from "@/lib/news-store";
import { pages } from "@/lib/route-seo";
import { notFound } from "next/navigation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  ...pages.news,
  openGraph: {
    ...pages.news.openGraph,
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  other: {
    "og:locale:alternate": "zh_CN",
  },
};

export default async function NewsIndexPage() {
  const list = newsListPage(await listNews(), 1);
  if (!list) notFound();
  return (
    <>
      <JsonLd data={newsIndexJsonLd(list)} />
      <NewsIndexView list={list} />
    </>
  );
}
