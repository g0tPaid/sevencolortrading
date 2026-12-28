import { GROWTH_PATH, growthSeo } from "@/lib/factory-growth";
import type { Metadata } from "next";
import { perfumeCopy, perfumePaths, type PerfumeLang } from "@/lib/perfume-page";
import { absoluteUrl, routeMetadata } from "@/lib/seo";

/** The Arabic and English perfume pages point at each other, so Google shows the right language. */
export function perfumeMetadata(lang: PerfumeLang): Metadata {
  const t = perfumeCopy[lang];
  const base = routeMetadata({ title: t.metaTitle, description: t.metaDescription, path: perfumePaths[lang] });
  const image = { url: "/perfume/bottle-hero.webp", width: 1280, height: 1200, alt: t.title };
  return {
    ...base,
    alternates: {
      ...base.alternates,
      languages: {
        ar: absoluteUrl(perfumePaths.ar),
        en: absoluteUrl(perfumePaths.en),
        "x-default": absoluteUrl(perfumePaths.en),
      },
    },
    openGraph: { ...base.openGraph, images: [image], locale: lang === "ar" ? "ar_AE" : "en_US" },
    twitter: { ...base.twitter, card: "summary_large_image", images: [image.url] },
  };
}

/** Buyer-intent titles (50–60 chars) and descriptions (140–160 chars). ASCII sourcing.center only. */
export const pages = {
  home: routeMetadata({
    title: "China Sourcing Agent: Visit China, Own 3PL, 1688 Buying",
    description:
      "China sourcing agent with factories, 1688 buying into our China warehouse, Visit China, own 3PL in China and the UAE. No MOQ. Inspection USD 110/day.",
    path: "/",
  }),
  contact: routeMetadata({
    title: "Contact Sourcing Center: Get a China Sourcing Quote",
    description:
      "Send your product, quantity and country. Our team in China replies within 24 hours with the next step. WhatsApp, email or form. No minimum order from our side.",
    path: "/contact",
  }),
  oemOdm: routeMetadata({
    title: "OEM and ODM Sourcing Company in China: NDA First",
    description:
      "Make your own product in China. We match the factory, manage samples and tooling, check quality and ship. OEM or ODM, with an NDA before you share details.",
    path: "/oem-odm",
  }),
  amazonFba: routeMetadata({
    title: "Amazon FBA Private Label from China | OEM and Prep",
    description:
      "Private-label in China for Amazon FBA with sourcing.center: OEM, branding, packaging, inspection, carton marks, and freight to Amazon or our China/UAE 3PL.",
    path: "/amazon-fba",
  }),
  pricing: routeMetadata({
    title: "China Sourcing Agent Fees: 5% With 3 Months Storage",
    description:
      "Our China sourcing fee is 5% of product cost, with no minimum fee. It includes QC photos you approve before shipping and 3 months of free storage in China.",
    path: "/pricing",
  }),
  inspection: routeMetadata({
    title: "China Inspection Service: USD 110/Day, On-Site QC",
    description:
      "Inspectors in China check your goods at the factory or our warehouse: pre-shipment, during production, container loading and Amazon FBA orders. USD 110 per day.",
    path: "/inspection",
  }),
  threePl: routeMetadata({
    title: "China 3PL Warehouse: Storage, Pick and Pack, Shipping",
    description:
      "Our own 3PL warehouses in China and the UAE receive, check, store, pick, pack and ship your orders. You deal with the operator, not a broker. Ask for a quote.",
    path: "/3pl",
  }),
  dropshipping: routeMetadata({
    title: "China Warehouse Dropshipping & Fulfillment",
    description:
      "Dropship single units from own warehouses: China and the UAE. Photo/video QC for DTC and marketplace sellers. Not a dropship broker.",
    path: "/dropshipping",
  }),
  logistics: routeMetadata({
    title: "Sea, Air, and Express Freight from China via the UAE",
    description:
      "Sea, air, and express freight from China after inbound to our China warehouse or UAE hub. Customs on the same desk as sourcing and 3PL.",
    path: "/logistics",
  }),
  freightForwarding: routeMetadata({
    title: "China Freight Forwarding: Sea, Air, and Rail Lanes",
    description:
      "Freight forwarding in a China sourcing order: sea, air, and rail after inspection or the China warehouse. Book a lane to ship, or hold stock in 3PL.",
    path: "/freight-forwarding",
  }),
  visit: routeMetadata({
    title: "China Factory Visit Agent: Hosted Trips With Interpreter",
    description:
      "Visit factories in China with a local agent. We book the factories, meet you, interpret and arrange transfers. Cannot travel? We can check the factory for you.",
    path: "/visit",
  }),
  faq: routeMetadata({
    title: "China Sourcing FAQs: MOQ, QC, 3PL, and Inspection",
    description:
      "Answers on no-MOQ China sourcing, USD 110/day inspection, Amazon FBA private label, own China/UAE 3PL, dropshipping, freight, Visit China, DUNS 509419282.",
    path: "/faq",
  }),
  about: routeMetadata({
    title: "About Sourcing Center: Our Company, Licenses and Offices",
    description:
      "Sourcing Center is run by Xiamen Ajmal Seven Color Trading Co Ltd in China, with a branch in the UAE. See our licenses, addresses and DUNS 509419282.",
    path: "/about",
  }),
  services: routeMetadata({
    title: "China Sourcing Services for Importers and Online Sellers",
    description:
      "We find suppliers in China, check the factory, inspect your goods and ship from our own warehouse. Start with 1 piece where the supplier allows it. Get a quote.",
    path: "/services",
  }),
  knowledge: routeMetadata({
    title: "China Sourcing Knowledge Base: 3PL, QC, and Visits",
    description:
      "Field guides from Sourcing Center: how to source from China, inspection (PSI, DUPRO, AQL), own-warehouse 3PL, dropshipping, Visit China factory trips, RFQs.",
    path: "/knowledge",
  }),
  compare: routeMetadata({
    title: "Compare China Sourcing Agent, 3PL, and Factory Visits",
    description:
      "Sourcing agent vs Alibaba, China 3PL vs DIY freight, factory visit vs remote QC. Straight answers from the China desk.",
    path: "/compare",
  }),
  howItWorks: routeMetadata({
    title: "China Factory Sourcing: How We Find and Check a Factory",
    description:
      "See how factory sourcing in China works: send your product, compare suppliers, approve a sample, check quality, then ship. No minimum order from our side.",
    path: "/how-it-works",
  }),
  industries: routeMetadata({
    title: "China Sourcing for Retail, DTC, Fashion, and Industrial",
    description:
      "Playbooks for ecommerce, retail, hospitality, industrial, fashion, and construction buyers sourcing from China with QC and our China/UAE warehouses.",
    path: "/industries",
  }),
  factoryVerification: routeMetadata({
    title: "Factory Verification in China: Check Before You Pay",
    description:
      "Is your Chinese supplier real? We check the business license, visit the factory, and look at production lines and capacity before you send a deposit.",
    path: "/factory-verification",
  }),
  privateLabel: routeMetadata({
    title: "Private Label Manufacturing in China with Photo QC",
    description:
      "Private label programs in China: packaging artwork, labels, carton marks, and photo/video QC before mass release. OEM path under NDA when needed.",
    path: "/private-label",
  }),
  reviews: routeMetadata({
    title: "Sourcing Center Reviews: Google Reviews and Real Orders",
    description:
      "Read Sourcing Center reviews on Google, see photos of real orders packed in China, and ask us for a customer reference on WhatsApp.",
    path: "/reviews",
  }),
  caseStudies: routeMetadata({
    title: "China Sourcing Case Studies: Factory, 3PL, and Visits",
    description:
      "Example engagements: factory matching across China, own 3PL from our China warehouse and the UAE, Visit China QC trips. Conservative anonymized outcomes.",
    path: "/case-studies",
  }),
  updates: routeMetadata({
    title: "Sourcing Center Updates: Guides, Comparisons, Cases",
    description:
      "Dated notes from the Sourcing Center China desk into knowledge guides, comparison pages, and case studies on China sourcing, 3PL, and factory visits.",
    path: "/updates",
  }),
  news: routeMetadata({
    title: "China Sourcing News: Manufacturing, Tariffs, Logistics",
    description:
      "Bilingual China sourcing news for importers: factories, supply chain, tariffs, logistics, and policy. Cited briefs from the China desk. English and 中文.",
    path: "/news",
  }),
  factoriesRegister: routeMetadata({
    title: "China Factory Vendor Registration (工厂入驻) for Buyers",
    description:
      "Chinese factories apply to supply Sourcing Center buyers via Xiamen Ajmal Seven Color Trading Co Ltd. 工厂入驻: reviewed vendors, not a marketplace.",
    path: "/factories/register",
  }),
  factoryGrowth: routeMetadata({
    title: growthSeo.titleOg,
    description: growthSeo.descriptionSocial,
    path: GROWTH_PATH,
  }),
  sourcing1688: routeMetadata({
    title: "1688 Sourcing Agent: We Buy, QC and Ship for You",
    description:
      "Buy from 1688 without Chinese or an account. We check the seller, pay in RMB, do photo or video QC at our China warehouse, and ship. Get a quote first.",
    path: "/1688-sourcing",
  }),
  alibabaSourcingAgent: routeMetadata({
    title: "Alibaba Sourcing Agent in China: Check Before You Pay",
    description:
      "Send an Alibaba link. Our China team checks the supplier, helps you buy, inspects the goods at our own warehouse and ships to you. Start with 1 piece.",
    path: "/alibaba-sourcing-agent",
  }),
  sourcingForUae: routeMetadata({
    title: "China Sourcing for the UAE: Own Local Warehouse",
    description:
      "China factory desk plus operator-owned Middle East branch in the UAE. Inspect in China, stage GCC stock in the UAE. License 1493012 (awaiting renewal).",
    path: "/sourcing-for/uae",
  }),
  industriesEcommerceDtc: routeMetadata({
    title: "China Sourcing for DTC and Ecommerce Sellers",
    description:
      "No-MOQ sampling, photo/video QC, Amazon FBA private-label prep, and own-warehouse dropship from China and the UAE. One China desk, not a broker.",
    path: "/industries/ecommerce-dtc",
  }),
  productOpportunities: routeMetadata({
    title: "Trending Products & China Sourcing Opportunities",
    description:
      "Indicative products to source from China: typical unit ranges, customization, and estimated gross margin. Not guaranteed sales. WhatsApp the desk.",
    path: "/trending-products",
  }),
} as const;

export const knowledgeMeta: Record<string, { title: string; description: string }> = {
  "how-to-source-from-china": {
    title: "How to Source from China: Factory to Delivery Guide",
    description:
      "Define the product, find factories, sample, negotiate, inspect, ship, and receive. Marketplace vs desk. No MOQ. Own 3PL from our China warehouse and the UAE.",
  },
  "china-quality-inspection-guide": {
    title: "How QC Inspection in China Works: PSI, DUPRO, AQL and Cost",
    description:
      "QC inspection in China explained: factory audit, DUPRO, pre-shipment inspection, loading supervision, photo and video reports. Inspection USD 110 per inspector day.",
  },
  "3pl-warehouses-xiamen-dubai": {
    title: "3PL Warehouses in China and the UAE for China Importers",
    description:
      "Own 3PL from China and the UAE. Receive, store, pick, pack, and ship on the same desk as factory sourcing. Not a 3PL broker.",
  },
  "china-sourcing-company-xiamen-dubai-3pl": {
    title: "China Sourcing Company with Own 3PL in China and UAE",
    description:
      "Sourcing Center by Xiamen Ajmal Seven Color Trading Co Ltd. DUNS 509419282. China hub and UAE warehouse. Sourcing plus 3PL desk.",
  },
  "dropshipping-from-china-own-warehouse": {
    title: "Dropshipping from China: Own Warehouse vs a Broker",
    description:
      "Dropship from stock in Sourcing Center warehouses (China and the UAE) after China sourcing and photo/video QC. Not a dropship broker marketplace.",
  },
  "factory-visit-xiamen-hosted-sourcing-trip": {
    title: "Visit China Factories: Hosted Trip from Xiamen Hub",
    description:
      "Visit China factory trips from our Xiamen hub: airport pickup, verified factories across China, warehouse, interpreter, and QC wrap. Not a tourist tour.",
  },
  "china-3pl-vs-broker-vs-fba": {
    title: "China 3PL vs Broker vs FBA: Which Fits an Importer?",
    description:
      "Compare operator-owned China 3PL (China warehouse + UAE) with 3PL brokers and Amazon FBA. Sourcing Center runs warehouses on the same desk as sourcing.",
  },
  "us-import-duty-from-china": {
    title: "US Import Duty From China: How to Check Your Rate",
    description:
      "Find the US duty on goods from China in five steps: HTS code, extra tariffs, customs fees and a worked example. The USD 800 exemption is suspended.",
  },
  "first-import-from-china-to-us": {
    title: "Importing From China to the US: First Order Checklist",
    description:
      "Do you need a licence, broker or bond to import from China? A plain checklist for a first US order: papers, entry type, sea filing and product rules.",
  },
  "shipping-from-china-to-us": {
    title: "Shipping From China to the US: Express, Air or Sea",
    description:
      "Compare express, air and sea freight from China to the US. How volumetric weight works, what a full quote includes and six ways small sellers pay less.",
  },
  "small-orders-from-china": {
    title: "Buy Small Quantities From China: Low MOQ Guide",
    description:
      "How to order small quantities from China: why factories set minimums, five ways around them, a cost example and how to test a product before you scale.",
  },
  "how-to-write-an-rfq": {
    title: "How to Write RFQs That Chinese Factories Will Answer",
    description:
      "RFQ fields factories respond to: specs, quantity, target price, photos, Incoterms. No-MOQ sampling from 1 unit via the Sourcing Center China desk.",
  },
  "factory-audit-checklist": {
    title: "China Factory Audit Checklist for First-Time Importers",
    description:
      "License, lines, capacity, quality system, and payment safeguards before you deposit. Pair with on-the-ground inspection at USD 110 per inspector day.",
  },
  "incoterms-for-gcc": {
    title: "Incoterms That Matter for China → GCC Shipping Lanes",
    description:
      "Incoterms for China to GCC freight when stock can sit in China or the UAE. Sea, air, and express from the same desk as Sourcing Center 3PL.",
  },
  "how-to-choose-china-sourcing-agent": {
    title: "Best Sourcing Agent in China for Small Orders: How to Choose",
    description:
      "Choose a China sourcing agent for small orders by MOQ, QC, warehouse, fees and proof. Start with 1 piece, QC photo and video, inspection USD 110 per day.",
  },
  "how-to-source-from-1688": {
    title: "How to Buy From 1688 Without Chinese, Alipay or a China Address",
    description:
      "Buy from 1688 without Chinese: send link or photo, Sourcing Center pays in RMB, receives at our China warehouse, QC photos and video, then ships. Start with 1 piece.",
  },
  "china-sourcing-agent-cost": {
    title: "How Much Does a China Sourcing Agent Cost? Fees Explained",
    description:
      "China sourcing agent cost explained: product, service fee (ours is 5%, no minimum fee), inspection at USD 110 per day, freight, duty and landed cost.",
  },
  "how-to-find-a-chinese-factory": {
    title: "How to Find a Chinese Factory You Can Actually Buy From",
    description:
      "Listings are a scan. License, factory vs trader, samples from 1 unit, and verification from the China desk of Sourcing Center.",
  },
  "factory-vs-trading-company": {
    title: "Factory vs Trading Company in China: What to Verify",
    description:
      "A trader is not automatically a red flag. A hidden trader is. License, line walk, and who issues the invoice. Field note from Sourcing Center.",
  },
  "landed-cost-from-china": {
    title: "Landed Cost from China: Checklist, Not a Duty Table",
    description:
      "Stack EXW, inland, USD 110/day inspection, freight, and your destination fees. Sourcing Center does not publish HS-code duty tables.",
  },
  "private-label-packaging": {
    title: "Private Label Packaging: Approve Before Production",
    description:
      "Artwork, labels, inserts, and carton marks to lock before a private-label run in China. Photo/video QC and optional PSI at USD 110 per inspector day.",
  },
};

export const compareMeta: Record<string, { title: string; description: string }> = {
  "sourcing-agent-vs-alibaba": {
    title: "Sourcing Agent vs Alibaba: Cost, QC, MOQ and Risk Compared",
    description:
      "Sourcing agent vs Alibaba for small sellers: MOQ, QC, warehouse checks, consolidation and landed cost. Start with 1 piece, inspection USD 110 per day.",
  },
  "china-3pl-vs-diy-freight": {
    title: "China 3PL vs DIY Freight: Warehouse or You Stitch It",
    description:
      "Own 3PL from our China warehouse and the UAE vs booking factory, warehouse, and forwarder yourself. Operator: Xiamen Ajmal Seven Color Trading Co Ltd.",
  },
  "factory-visit-vs-remote-qc": {
    title: "Visit China vs Remote QC: When to Walk the Factory Floor",
    description:
      "Hosted Visit China trip from Xiamen versus inspection at USD 110/day. Same China desk for both. Photo/video is the report, not a remote-only check.",
  },
  "sourcing-agent-vs-1688": {
    title: "Sourcing Agent vs 1688: When a China Desk Buys for You",
    description:
      "1688 is a domestic catalog. Sourcing Center pays in RMB, receives into our China warehouse, inspects, and exports from own 3PL in China and the UAE.",
  },
};
