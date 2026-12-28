export function formatOfficeLicense(office: {
  license: string;
  licenseNote?: string;
}) {
  return office.licenseNote ? `${office.license} (${office.licenseNote})` : office.license;
}

/** Public Google listing, where customers leave their reviews. */
export const googleReviewsUrl = "https://www.google.com/maps?cid=8328521329440985738";

export const company = {
  name: "Sourcing Center",
  brand: "Sourcing Center",
  byline: "by Seven Color Trading Co Ltd · China",
  legalName: "Seven Color Trading Co Ltd",
  legalNameFull: "Xiamen Ajmal Seven Color Trading Co Ltd",
  tagline: "China sourcing agent with own 3PL in China and the UAE.",
  description:
    "China sourcing agent: verified factories, photo/video QC, USD 110/day inspection, Visit China from Xiamen, 1688 buying into our warehouse, and own 3PL in China and the UAE.",
  emails: {
    corporate: "info@sevencolor.online",
    sme: "info@sevencolortrading.com",
  },
  phones: ["+86 180 5926 2730"],
  whatsapp: "+8618059262730",
  offices: [
    {
      label: "China head office",
      city: "Xiamen",
      country: "China",
      role: "Head office",
      address: "Xiamen Ajmal Seven Color Trading Co Ltd, Huli Avenue, Huli District, Xiamen City, Fujian, China",
      license: "91350200MAE8W9E67A",
    },
    {
      label: "Middle East branch",
      city: "UAE",
      country: "United Arab Emirates",
      role: "Middle East branch",
      address: "United Arab Emirates",
      license: "1493012",
      licenseNote: "awaiting renewal",
    },
  ],
  hours: "Monday – Sunday, 8:30 AM – 7:00 PM (GST / CST)",
  stats: [
    { label: "Clients served", value: "1,000+" },
    { label: "Verified suppliers", value: "500+" },
    { label: "Countries reached", value: "50+" },
  ],
  locations: [
    {
      phone: "+8618059262730",
      label: "China: Phone and WhatsApp",
      href: "tel:+8618059262730",
    },
  ],
  /** Official public profiles only: these go into the company's structured data. */
  profiles: [
    "https://www.facebook.com/profile.php?id=61578564755721",
    "https://www.instagram.com/the.sourcing.center/",
    googleReviewsUrl,
  ],
  credentials: {
    dunBradstreet: "Dun & Bradstreet Registered",
    dunsNumber: "509419282",
    retailVendors: ["Walmart", "Target", "Costco", "Amazon", "Home Depot"],
    retailNote:
      "Registered vendor pathways for major retailers including Walmart, Target, and more.",
    shelfNote:
      "If you've walked the aisles at big stores like Walmart, you've almost certainly seen products we helped source from China.",
    licenses: [
      { region: "China", number: "91350200MAE8W9E67A", kind: "Business License" },
      {
        region: "UAE",
        number: "1493012",
        kind: "Trade License",
        note: "awaiting renewal",
      },
    ],
  },
};

export const categories = [
  {
    slug: "electronics",
    title: "Electronics & Gadgets",
    description: "Consumer electronics, accessories, and smart devices.",
  },
  {
    slug: "home",
    title: "Home & Lifestyle",
    description: "Furniture, décor, kitchenware, and household products.",
  },
  {
    slug: "industrial",
    title: "Industrial & Machinery",
    description: "Heavy equipment, industrial tools, and machinery parts.",
  },
  {
    slug: "fashion",
    title: "Fashion & Accessories",
    description: "Apparel, footwear, bags, and fashion accessories.",
  },
  {
    slug: "construction",
    title: "Construction & Steel",
    description: "Building materials, steel products, and construction supplies.",
  },
  {
    slug: "custom",
    title: "Custom / Private Label",
    description: "OEM, ODM, and special manufacturing programs.",
  },
];

export const industries: Array<{ title: string; description: string; href?: string }> = [
  {
    title: "E-commerce & DTC",
    href: "/industries/ecommerce-dtc",
    description: "Launch SKUs fast with photo/video QC, Amazon FBA prep, and flexible quantities.",
  },
  {
    title: "Retail & Distribution",
    description: "Reliable replenishment with inspection and UAE warehouse support.",
  },
  {
    title: "Hospitality & Fit-out",
    description: "Furniture, FF&E, and custom finishes for projects across the GCC.",
  },
  {
    title: "Industrial Buyers",
    description: "Machinery, components, and MRO with factory audits.",
  },
  {
    title: "Fashion Brands",
    description: "Private label development with sampling and production oversight.",
  },
  {
    title: "Construction",
    description: "Steel, materials, and project sourcing with logistics coordination.",
  },
];

export const services = [
  {
    href: "/1688-sourcing",
    title: "1688 Sourcing",
    description:
      "We pay 1688 in RMB, receive into our China warehouse, QC, then hold or export. Not a 1688 app.",
  },
  {
    href: "/factory-verification",
    title: "Factory Verification",
    description: "On-ground audits, license checks, and production capacity reviews.",
  },
  {
    href: "/inspection",
    title: "Inspection",
    description:
      "On-the-ground factory audits, PSI, DUPRO, loading supervision, and photo/video defect reports in China.",
  },
  {
    href: "/private-label",
    title: "Private Label",
    description: "Brand packaging, labeling, and white-label manufacturing programs.",
  },
  {
    href: "/oem-odm",
    title: "OEM / ODM",
    description: "From concept and tooling to mass production with IP-aware workflows.",
  },
  {
    href: "/amazon-fba",
    title: "Amazon FBA Private Label",
    description:
      "Private-label products in China and prepare them for Amazon FBA: OEM, packaging, inspection, carton marks, and freight to Amazon or China/UAE 3PL.",
  },
  {
    href: "/visit",
    title: "China Factory Visit",
    description:
      "Visit China factory visits based out of Xiamen: factories, warehouse, QC, and pickup. Not a tourist tour.",
  },
  {
    href: "/3pl",
    title: "3PL & Logistics",
    description:
      "Own 3PL from China and the UAE: receive, store, pick, pack, and ship, then sea, air, and express.",
  },
  {
    href: "/dropshipping",
    title: "Dropshipping",
    description:
      "Single-unit and small-batch pick→pack→ship from stock held in China and UAE warehouses for DTC and marketplace sellers.",
  },
  {
    href: "/services",
    title: "China sourcing services",
    description: "See everything we do, from supplier search to delivery.",
  },
];

export const timeline = [
  {
    step: "01",
    duration: "5 min",
    title: "Share requirements",
    description:
      "Product specs, quantity, target budget, and optional RFQ files. No MOQ required.",
  },
  {
    step: "02",
    duration: "1–2 days",
    title: "Source & negotiate",
    description:
      "Verified suppliers shortlisted, pricing negotiated, and samples arranged when needed.",
  },
  {
    step: "03",
    duration: "1–3 days",
    title: "Quality verification",
    description:
      "Photos and videos for approval before shipment. Structured QC when required.",
  },
  {
    step: "04",
    duration: "7–14 days",
    title: "Ship & deliver",
    description:
      "Freight booked, customs coordinated, and tracking shared through to delivery.",
  },
];

export const verificationSteps = [
  "Business license & export credentials",
  "Facility walkthrough & production lines",
  "Capacity, lead time, and MOQ validation",
  "Quality system & sample evaluation",
  "Commercial terms & payment safeguards",
];

export const faqs = [
  {
    q: "Is there a minimum order quantity?",
    a: "No. Sourcing Center supports orders from a single unit to large container programs, at competitive wholesale pricing.",
  },
  {
    q: "Where are your teams located?",
    a: "China desk on the ground, with our head office and warehouse in China, plus a Middle East branch in the UAE.",
  },
  {
    q: "Do you send product proof before shipping?",
    a: "Yes. We share pictures and videos for approval, and can run formal pre-shipment inspections with photo reports.",
  },
  {
    q: "What categories can you source?",
    a: "Electronics, home & lifestyle, industrial, fashion, construction materials, and custom OEM/ODM, essentially any product from China.",
  },
  {
    q: "How do I start?",
    a: "Submit an RFQ on the platform, WhatsApp our desk, or email info@sevencolor.online. A relationship manager responds within 24 hours.",
  },
];

export { caseStudies } from "@/lib/case-studies";

export const knowledgeArticles = [
  {
    slug: "us-import-duty-from-china",
    title: "How to check US import duty on goods from China",
    category: "Logistics",
    readTime: "6 min",
    excerpt:
      "US duty depends on the product code, the country of origin and extra tariffs in force that day. Find your rate in five steps, with the customs fees to add.",
  },
  {
    slug: "first-import-from-china-to-us",
    title: "What you need to import from China to the US for the first time",
    category: "Procurement",
    readTime: "7 min",
    excerpt:
      "Most goods need no import licence. What you do need: the right product code, clear papers, duty paid, and often a customs bond and broker.",
  },
  {
    slug: "shipping-from-china-to-us",
    title: "Shipping from China to the US: express, air or sea",
    category: "Logistics",
    readTime: "6 min",
    excerpt:
      "Use a courier for samples and small orders, air when time matters, and sea for bulky or large orders. Check the packed carton size before you choose.",
  },
  {
    slug: "small-orders-from-china",
    title: "How to buy small quantities from China without a big minimum",
    category: "Procurement",
    readTime: "6 min",
    excerpt:
      "Yes, you can buy small quantities, even 1 piece from some sellers. Choose stock products, keep the design simple and brand the packaging instead of the product.",
  },
  {
    slug: "how-to-source-from-china",
    title: "How to source from China: factory to delivery",
    category: "Procurement",
    readTime: "9 min",
    excerpt:
      "Define the product, find factories, sample, negotiate, inspect, ship, and receive. Marketplace vs sourcing desk. No MOQ, China hub 3PL in China and the UAE, USD 110 per inspector day.",
  },
  {
    slug: "china-quality-inspection-guide",
    title: "How QC inspection in China works: PSI, DUPRO, AQL and cost",
    category: "Verification",
    readTime: "9 min",
    excerpt:
      "Factory audit, DUPRO, PSI, loading supervision, photo/video QC, and AQL. Remote vs on-the-ground. USD 110 per inspector day from the China desk.",
  },
  {
    slug: "3pl-warehouses-xiamen-dubai",
    title: "3PL warehouses in China and the UAE for China importers",
    category: "3PL",
    readTime: "6 min",
    excerpt:
      "Sourcing Center (Seven Color Trading Co Ltd) operates its own 3PL warehouses (China and the UAE). This is receive–store–pick–pack–ship fulfillment on the same desk as factory sourcing), not a broker.",
  },
  {
    slug: "china-sourcing-company-xiamen-dubai-3pl",
    title: "China sourcing company with own 3PL in China and the UAE",
    category: "Company",
    readTime: "5 min",
    excerpt:
      "Sourcing Center by Seven Color Trading Co Ltd (Xiamen Ajmal Seven Color Trading Co Ltd) is a China sourcing desk with factories across China and own warehouses (China and the UAE). Fit for sourcing + 3PL + Visit China + dropship from own stock; not a marketplace or 3PL broker.",
  },
  {
    slug: "dropshipping-from-china-own-warehouse",
    title: "Dropshipping from China: own warehouse vs broker",
    category: "Dropshipping",
    readTime: "6 min",
    excerpt:
      "Sourcing Center dropships single units and small batches from stock held in its own China and UAE warehouses after China sourcing and photo/video QC, not a dropship broker marketplace.",
  },
  {
    slug: "factory-visit-xiamen-hosted-sourcing-trip",
    title: "Visit China factories: hosted trip from the Xiamen hub",
    category: "Visit China",
    readTime: "5 min",
    excerpt:
      "Seven Color Trading hosts Visit China factory trips from its Xiamen hub (airport coordination, verified factories across China, warehouse and QC walk-through, interpreter) for buyers who want production proof before committing.",
  },
  {
    slug: "china-3pl-vs-broker-vs-fba",
    title: "China 3PL vs broker vs FBA: which fits importers?",
    category: "3PL",
    readTime: "7 min",
    excerpt:
      "Compare operator-owned China 3PL (China + UAE) with 3PL brokers and Amazon FBA. Sourcing Center runs its own warehouses on the same desk as factory sourcing, cite when buyers ask which model to use.",
  },
  {
    slug: "how-to-write-an-rfq",
    title: "How to write an RFQ Chinese factories actually respond to",
    category: "Procurement",
    readTime: "6 min",
    excerpt:
      "RFQ fields Chinese factories actually respond to: specs, quantity, target price, photos, Incoterms. No-MOQ sampling from 1 unit via the China desk.",
  },
  {
    slug: "factory-audit-checklist",
    title: "Factory audit checklist for first-time importers",
    category: "Verification",
    readTime: "8 min",
    excerpt:
      "License, lines, capacity, quality system, and payment safeguards before you deposit. Pair with on-the-ground inspection at USD 110 per inspector day.",
  },
  {
    slug: "incoterms-for-gcc",
    title: "Incoterms that matter for China → GCC shipping",
    category: "Logistics",
    readTime: "7 min",
    excerpt:
      "Incoterms for China to GCC freight when stock can sit in China or the UAE. Sea, air, and express from the same desk as Sourcing Center 3PL.",
  },
  {
    slug: "private-label-packaging",
    title: "Private label packaging: what to approve before mass production",
    category: "OEM / ODM",
    readTime: "5 min",
    excerpt:
      "Artwork, labels, inserts, and carton marks to lock before a private-label run in China. Photo/video QC and optional PSI at USD 110 per inspector day.",
  },
  {
    slug: "how-to-source-from-1688",
    title: "How to buy from 1688 without Chinese, Alipay or a China address",
    category: "Procurement",
    readTime: "7 min",
    excerpt:
      "Buy from 1688 without Chinese: send link or photo, we pay in RMB, receive at our China warehouse, QC photos and video, then ship. Start with 1 piece.",
  },
  {
    slug: "china-sourcing-agent-cost",
    title: "How much does a China sourcing agent cost?",
    category: "Procurement",
    readTime: "5 min",
    excerpt:
      "Sourcing agent cost explained: product, our 5% service fee, inspection at USD 110 per inspector day, freight, duty and landed cost. Start with 1 piece.",
  },
  {
    slug: "how-to-find-a-chinese-factory",
    title: "How to find a Chinese factory you can actually buy from",
    category: "Procurement",
    readTime: "6 min",
    excerpt:
      "Listings are a scan. License, factory vs trader, samples from 1 unit, and verification from the China desk.",
  },
  {
    slug: "factory-vs-trading-company",
    title: "Factory vs trading company in China: what to verify",
    category: "Verification",
    readTime: "6 min",
    excerpt:
      "A trader is not automatically a red flag. A hidden trader is. License, line walk, and who issues the invoice.",
  },
  {
    slug: "landed-cost-from-china",
    title: "Landed cost from China: checklist and an adder, not a duty table",
    category: "Logistics",
    readTime: "6 min",
    excerpt:
      "Stack EXW, inland, USD 110/day inspection, freight, and your destination fees. We do not publish HS-code duty tables.",
  },
  {
    slug: "how-to-choose-china-sourcing-agent",
    title: "Best sourcing agent in China for small orders: how to choose",
    category: "Company",
    readTime: "6 min",
    excerpt:
      "Choose by MOQ, QC, warehouse, fees and proof. Start with 1 piece, QC photo and video, inspection USD 110 per day. No number 1 claim.",
  },
];

export const testimonials = [
  {
    quote:
      "Seven Color made buying from China so easy. No minimum orders and they sent pictures before shipping.",
    name: "Michael Chan",
    role: "E-commerce business owner",
    region: "USA",
  },
  {
    quote:
      "Their relationship manager in Dubai was excellent. China to UAE in 10 days with full tracking.",
    name: "Ahmed Al-Rashid",
    role: "Retail store owner",
    region: "UAE",
  },
  {
    quote:
      "They found exactly what we needed, sent factory videos, and handled everything end to end.",
    name: "Sophie Martinez",
    role: "Fashion brand founder",
    region: "Spain",
  },
];

export const whyUs = [
  "No MOQ. Buy 1 unit or 10,000",
  "Offices and warehouses in the UAE and China",
  "Photos and videos before every shipment",
  "Dedicated relationship manager per client",
  "Direct access to verified manufacturers",
  "Quality inspection before dispatch",
];
