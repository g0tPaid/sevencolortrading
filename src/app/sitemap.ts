import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/case-studies";
import { comparePages } from "@/lib/compare";
import { knowledgeArticles } from "@/lib/content";
import { caseStudyDates, compareDates, knowledgeDates } from "@/lib/content-dates";
import { NEWS_PATH, newsPostPath } from "@/lib/news";
import { listNews } from "@/lib/news-store";
import {
  PRODUCT_OPPORTUNITIES_PATH,
  listProductOpportunities,
  productOpportunityPath,
} from "@/lib/product-opportunities";
import { siteUrl } from "@/lib/seo";
import { managedProducts } from "@/lib/shop/managed-store";
import { searchable } from "@/lib/shop/product-seo";
import { productUrl } from "@/lib/shop/storefront";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const routes: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }> = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/visit", priority: 0.92, changeFrequency: "weekly" },
  { path: "/3pl", priority: 0.95, changeFrequency: "weekly" },
  { path: "/dropshipping", priority: 0.93, changeFrequency: "weekly" },
  { path: "/logistics", priority: 0.9, changeFrequency: "weekly" },
  { path: "/freight-forwarding", priority: 0.9, changeFrequency: "weekly" },
  { path: "/track", priority: 0.55, changeFrequency: "weekly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/services", priority: 0.8, changeFrequency: "monthly" },
  { path: "/pricing", priority: 0.9, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/book", priority: 0.9, changeFrequency: "weekly" },
  { path: "/shop", priority: 0.9, changeFrequency: "weekly" },
  { path: "/shop/policies/shipping", priority: 0.5, changeFrequency: "monthly" },
  { path: "/shop/policies/returns", priority: 0.5, changeFrequency: "monthly" },
  { path: "/shop/policies/payment", priority: 0.5, changeFrequency: "monthly" },
  { path: "/shop/policies/privacy", priority: 0.5, changeFrequency: "monthly" },
  { path: "/shop/policies/terms", priority: 0.5, changeFrequency: "monthly" },
  { path: "/tshirts", priority: 0.88, changeFrequency: "weekly" },
  { path: "/industries", priority: 0.6, changeFrequency: "monthly" },
  { path: "/how-it-works", priority: 0.6, changeFrequency: "monthly" },
  { path: "/factory-verification", priority: 0.86, changeFrequency: "weekly" },
  { path: "/1688-sourcing", priority: 0.9, changeFrequency: "weekly" },
  { path: "/alibaba-sourcing-agent", priority: 0.9, changeFrequency: "weekly" },
  { path: "/1688", priority: 0.9, changeFrequency: "weekly" },
  { path: "/sourcing-for/uae", priority: 0.82, changeFrequency: "monthly" },
  { path: "/ar/perfume", priority: 0.85, changeFrequency: "monthly" },
  { path: "/perfume", priority: 0.8, changeFrequency: "monthly" },
  { path: "/industries/ecommerce-dtc", priority: 0.7, changeFrequency: "monthly" },
  { path: "/factories/register", priority: 0.65, changeFrequency: "monthly" },
  { path: "/factory-growth", priority: 0.7, changeFrequency: "monthly" },
  { path: "/inspection", priority: 0.92, changeFrequency: "weekly" },
  { path: "/amazon-fba", priority: 0.92, changeFrequency: "weekly" },
  { path: "/private-label", priority: 0.6, changeFrequency: "monthly" },
  { path: "/oem-odm", priority: 0.6, changeFrequency: "monthly" },
  { path: "/case-studies", priority: 0.7, changeFrequency: "monthly" },
  { path: "/reviews", priority: 0.7, changeFrequency: "weekly" },
  { path: "/faq", priority: 0.9, changeFrequency: "weekly" },
  { path: "/knowledge", priority: 0.7, changeFrequency: "weekly" },
  { path: "/compare", priority: 0.72, changeFrequency: "weekly" },
  { path: "/updates", priority: 0.45, changeFrequency: "weekly" },
  { path: NEWS_PATH, priority: 0.78, changeFrequency: "daily" },
  { path: PRODUCT_OPPORTUNITIES_PATH, priority: 0.86, changeFrequency: "weekly" },
];

function latest(dates: string[]): Date | undefined {
  const times = dates.map((date) => new Date(date).getTime()).filter(Number.isFinite);
  return times.length ? new Date(Math.max(...times)) : undefined;
}

function shopProducts(): MetadataRoute.Sitemap {
  try {
    return managedProducts()
      .filter((product) => product.status === "published" && searchable(product))
      .map((product) => ({
        url: productUrl(product.id),
        lastModified: latest([product.updatedAt]),
        changeFrequency: "weekly" as const,
        priority: 0.7,
      }));
  } catch {
    // The rest of the sitemap must still work if the shop database is unavailable.
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await listNews();
  const products = listProductOpportunities();
  // Only the two list pages have a date we can know. The rest leave it out
  // rather than claim they changed just now.
  const listDates: Record<string, Date | undefined> = {
    [NEWS_PATH]: latest(posts.map((post) => post.updatedAt ?? post.date)),
    [PRODUCT_OPPORTUNITIES_PATH]: latest(products.map((product) => product.updatedAt)),
  };
  const staticRoutes = routes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified: listDates[route.path],
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const citeable = new Set([
    "how-to-source-from-china",
    "china-quality-inspection-guide",
    "how-to-source-from-1688",
    "china-sourcing-agent-cost",
    "how-to-choose-china-sourcing-agent",
    "factory-vs-trading-company",
    "landed-cost-from-china",
    "3pl-warehouses-xiamen-dubai",
    "china-sourcing-company-xiamen-dubai-3pl",
    "dropshipping-from-china-own-warehouse",
    "factory-visit-xiamen-hosted-sourcing-trip",
    "china-3pl-vs-broker-vs-fba",
  ]);

  const articles = knowledgeArticles.map((article) => ({
    url: `${siteUrl}/knowledge/${article.slug}`,
    lastModified: knowledgeDates(article.slug)?.modified,
    changeFrequency: "monthly" as const,
    priority: citeable.has(article.slug) ? 0.85 : 0.55,
  }));

  const studies = caseStudies.map((study) => ({
    url: `${siteUrl}/case-studies/${study.slug}`,
    lastModified: caseStudyDates(study.slug)?.modified,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  const compares = comparePages.map((page) => ({
    url: `${siteUrl}/compare/${page.slug}`,
    lastModified: compareDates(page.slug)?.modified,
    changeFrequency: "monthly" as const,
    priority: page.slug === "sourcing-agent-vs-alibaba" ? 0.85 : 0.74,
  }));

  const news = posts.map((post) => ({
    url: `${siteUrl}${newsPostPath(post.slug)}`,
    lastModified: new Date(post.updatedAt ?? post.date),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const opportunities = products.map((product) => ({
    url: `${siteUrl}${productOpportunityPath(product.slug)}`,
    lastModified: new Date(product.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.68,
  }));

  return [...staticRoutes, ...articles, ...studies, ...compares, ...news, ...opportunities, ...shopProducts()];
}

