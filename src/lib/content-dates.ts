/**
 * Real publish and last-edit dates, taken from the site's git history.
 * Change `modified` only when the text of that page really changes: these dates
 * feed the sitemap, the Article structured data and the date shown on guides.
 */
export type ContentDates = { published: string; modified: string };

const knowledge: Record<string, ContentDates> = {
  "us-import-duty-from-china": { published: "2026-12-28", modified: "2026-12-28" },
  "first-import-from-china-to-us": { published: "2026-12-28", modified: "2026-12-28" },
  "shipping-from-china-to-us": { published: "2026-12-28", modified: "2026-12-28" },
  "small-orders-from-china": { published: "2026-12-28", modified: "2026-12-28" },
  "how-to-source-from-china": { published: "2026-09-14", modified: "2026-12-26" },
  "china-quality-inspection-guide": { published: "2026-09-14", modified: "2026-12-26" },
  "3pl-warehouses-xiamen-dubai": { published: "2026-09-11", modified: "2026-12-28" },
  "china-sourcing-company-xiamen-dubai-3pl": { published: "2026-09-11", modified: "2026-12-26" },
  "dropshipping-from-china-own-warehouse": { published: "2026-09-11", modified: "2026-12-28" },
  "factory-visit-xiamen-hosted-sourcing-trip": { published: "2026-09-11", modified: "2026-12-26" },
  "china-3pl-vs-broker-vs-fba": { published: "2026-09-11", modified: "2026-12-26" },
  "how-to-write-an-rfq": { published: "2026-07-23", modified: "2026-12-28" },
  "factory-audit-checklist": { published: "2026-07-23", modified: "2026-12-28" },
  "incoterms-for-gcc": { published: "2026-07-23", modified: "2026-12-28" },
  "private-label-packaging": { published: "2026-07-23", modified: "2026-12-28" },
  "how-to-source-from-1688": { published: "2026-09-15", modified: "2026-12-28" },
  "china-sourcing-agent-cost": { published: "2026-09-15", modified: "2026-12-27" },
  "how-to-find-a-chinese-factory": { published: "2026-09-15", modified: "2026-12-28" },
  "factory-vs-trading-company": { published: "2026-09-15", modified: "2026-12-28" },
  "landed-cost-from-china": { published: "2026-09-15", modified: "2026-12-28" },
  "how-to-choose-china-sourcing-agent": { published: "2026-09-15", modified: "2026-12-26" },
};

const caseStudies: Record<string, ContentDates> = {
  "china-factory-sourcing": { published: "2026-09-12", modified: "2026-09-15" },
  "xiamen-dubai-3pl": { published: "2026-09-12", modified: "2026-12-26" },
  "factory-visit-qc": { published: "2026-09-12", modified: "2026-09-15" },
};

const compare: Record<string, ContentDates> = {
  "sourcing-agent-vs-alibaba": { published: "2026-09-12", modified: "2026-12-26" },
  "china-3pl-vs-diy-freight": { published: "2026-09-12", modified: "2026-12-26" },
  "factory-visit-vs-remote-qc": { published: "2026-09-12", modified: "2026-09-15" },
  "sourcing-agent-vs-1688": { published: "2026-09-15", modified: "2026-12-26" },
};

/** Undefined for a page nobody has dated yet: callers then leave the date out. */
export const knowledgeDates = (slug: string): ContentDates | undefined => knowledge[slug];
export const caseStudyDates = (slug: string): ContentDates | undefined => caseStudies[slug];
export const compareDates = (slug: string): ContentDates | undefined => compare[slug];

export const formatContentDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
