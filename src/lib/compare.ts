import type { WhatsAppPreset } from "@/lib/whatsapp";

export type CompareFaq = { q: string; a: string };

export type CompareColumn = {
  name: string;
  tag: string;
  points: string[];
};

export type ComparePage = {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  answer: string;
  left: CompareColumn;
  right: CompareColumn;
  verdict: string;
  faqs: CompareFaq[];
  related: Array<{ href: string; label: string }>;
  whatsappPreset: WhatsAppPreset;
};

export const comparePages: ComparePage[] = [
  {
    slug: "sourcing-agent-vs-alibaba",
    eyebrow: "Compare",
    title: "Sourcing agent vs Alibaba: which is better for small sellers?",
    description:
      "Sourcing agent vs Alibaba for small sellers: MOQ, QC, warehouse checks, consolidation and landed cost. Start with 1 piece, inspection USD 110 per day.",
    answer:
      "Alibaba is a marketplace. A sourcing agent is a human desk in China. Use Alibaba when you can verify the supplier, manage QC and handle shipping yourself. Use Sourcing Center when you want to start with 1 piece, have goods received at our China warehouse, see QC photos and video before shipping, consolidate orders, and get one landed cost quote. Formal inspection is USD 110 per inspector day. WhatsApp +86 180 5926 2730.",
    left: {
      name: "Sourcing Center desk",
      tag: "On-ground agent",
      points: [
        "China relationship manager shortlists verified makers, not a public catalog dump.",
        "Photo/video QC before goods leave; hold the ship until you sign off.",
        "Own China warehouse receiving and consolidation on the same desk as sourcing.",
        "Hosted factory visit when catalog photos are not enough.",
        "Start with 1 piece where possible, small private label first run support.",
      ],
    },
    right: {
      name: "Alibaba / marketplace",
      tag: "Catalog",
      points: [
        "Fast way to see many SKUs and price bands.",
        "You still vet license, capacity, and quality yourself, or pay extra.",
        "MOQ theater and listing photos are common; factory identity can be a trading layer.",
        "Warehouse, QC, and freight are usually separate vendors to stitch.",
        "Fine for a scan or a known SKU with a supplier you already trust.",
      ],
    },
    verdict:
      "An agent is not magic. Product cost, freight and duty still apply. If you already have a trusted factory, stable QC and full container volume, direct buying may be cheaper. If you are testing, private labelling or buying from several suppliers, a human desk reduces expensive mistakes.",
    faqs: [
      {
        q: "Is a sourcing agent the same as buying on Alibaba?",
        a: "No. Alibaba is a marketplace of supplier listings. Sourcing Center is a human desk in China that checks suppliers, receives goods at our China warehouse, and runs QC photos and video before shipping.",
      },
      {
        q: "When should I use a sourcing agent instead of Alibaba?",
        a: "When you want to start with 1 piece, consolidate several suppliers, private label a small first run, or see warehouse QC before shipping. Use Alibaba to browse; use the desk to buy.",
      },
      {
        q: "Can Sourcing Center buy an Alibaba product for me?",
        a: "Send the link. We check the supplier and quote landed cost before you commit.",
      },
      {
        q: "Can I start small?",
        a: "Yes. Start with 1 piece where possible, check QC photos and video, then scale.",
      },
    ],
    related: [
      { href: "/alibaba-sourcing-agent", label: "Alibaba sourcing agent service" },
      { href: "/case-studies/china-factory-sourcing", label: "Factory sourcing example" },
      { href: "/knowledge/how-to-source-from-china", label: "How to source from China" },
      { href: "/compare/sourcing-agent-vs-1688", label: "Agent vs 1688" },
      { href: "/reviews", label: "References" },
    ],
    whatsappPreset: "compareAgent",
  },
  {
    slug: "china-3pl-vs-diy-freight",
    eyebrow: "Compare",
    title: "China 3PL vs DIY freight",
    description:
      "Operator-owned warehouses in China and the UAE versus booking the factory, a warehouse, and a forwarder yourself.",
    answer:
      "DIY freight means you (or a broker) stitch factory release, a third-party warehouse, and a forwarder. China 3PL at Sourcing Center is receive–store–pick–pack–ship in warehouses we operate in China and the UAE, on the same desk as sourcing and photo QC. Use DIY when you already run a freight team. Use own 3PL when inbound QC and GCC replenishment should not live in three inboxes.",
    left: {
      name: "Sourcing Center 3PL",
      tag: "Operator",
      points: [
        "Own warehouses in China and the UAE, not a brokered slot.",
        "Inbound from the factory floor is counted and photographed before it sits as stock.",
        "Pick, pack, and ship from either hub on one relationship manager.",
        "Sea, air, or express after the warehouse, same company as sourcing.",
        "Dropship single units from the same held stock when you need it.",
      ],
    },
    right: {
      name: "DIY freight",
      tag: "You assemble",
      points: [
        "You choose factory Incoterms, a warehouse vendor, and a forwarder.",
        "More control if you already have a logistics team and volume.",
        "Handoffs: factory → brokered 3PL → carrier → destination broker.",
        "QC photos and carton counts often live in a different inbox than freight.",
        "Makes sense for a mature importer with existing warehouse contracts.",
      ],
    },
    verdict:
      "Keep DIY if freight is already a core competency. Choose own China 3PL when you want factory inbound, photo QC, and a UAE hub without onboarding a separate warehouse vendor.",
    faqs: [
      {
        q: "What is China 3PL at Sourcing Center?",
        a: "Seven Color Trading Co Ltd runs its own warehouses in China and the UAE. Goods move from the factory into those warehouses for count, photo QC, storage, pick, pack, and ship, not through a 3PL broker.",
      },
      {
        q: "Is DIY freight cheaper?",
        a: "It can be at high volume if you already have rates and staff. DIY is more expensive in time and error when you are still matching factories and need inbound QC. Ask the desk for a lane quote rather than assuming a broker is cheaper.",
      },
      {
        q: "Can I still book my own forwarder?",
        a: "Yes. Stock can sit in China or the UAE and release to your carrier, or the desk can book sea, air, or express. The warehouse operation does not lock you into one airline.",
      },
      {
        q: "How is this different from a 3PL broker?",
        a: "A broker introduces someone else’s warehouse. Sourcing Center operates the buildings and ties fulfillment to the same manager as factory sourcing. See also /knowledge/china-3pl-vs-broker-vs-fba.",
      },
    ],
    related: [
      { href: "/3pl", label: "3PL warehouses" },
      { href: "/case-studies/xiamen-dubai-3pl", label: "3PL example engagement" },
      { href: "/knowledge/china-3pl-vs-broker-vs-fba", label: "3PL vs broker vs FBA" },
    ],
    whatsappPreset: "compareFreight",
  },
  {
    slug: "factory-visit-vs-remote-qc",
    eyebrow: "Compare",
    title: "Factory visit vs remote QC only",
    description:
      "When a hosted Visit China trip is worth the flight, and when photo/video inspection from the desk is enough.",
    answer:
      "Remote QC (photo/video packs, hold-the-ship) is the default for replenishment and known makers. A hosted factory visit is for first commitments, new tooling, or when catalog photos cannot unlock a deposit. Sourcing Center runs both from the China desk, Visit China based out of Xiamen, same warehouses, same interpreter-ready floor visits, not a tourist tour.",
    left: {
      name: "Hosted factory visit",
      tag: "On the floor",
      points: [
        "Airport coordination, HQ warehouse walk-through, locked itinerary.",
        "Two verified factories in your category: line, capacity, samples on the table.",
        "Agree defect language and commercial terms in the same room.",
        "Interpreter, hotel, and transfers with the desk that later runs QC.",
        "Best before a first container, OEM tooling, or a supplier you have never walked.",
      ],
    },
    right: {
      name: "Remote QC only",
      tag: "Photo / video",
      points: [
        "Photo and video pack on inbound or pre-shipment, you approve before it moves.",
        "Carton issues flagged; desk can hold the ship until you sign off.",
        "No flight, faster for repeat POs with a locked spec.",
        "You do not walk capacity or in-process goods yourself.",
        "Enough when the factory is already verified and the SKU is stable.",
      ],
    },
    verdict:
      "Start remote if the SKU and factory are known. Book a visit when the deposit is large, the product is new, or you need to see capacity before you commit. Many buyers do one visit, then run remote QC on repeat lots.",
    faqs: [
      {
        q: "What is included in a Sourcing Center factory visit?",
        a: "A hosted working trip from the China desk, based out of Xiamen: airport coordination, HQ warehouse, verified factory appointments across China, interpreter, hotel and transfer coordination, then QC standard and commercial wrap. Not a tourist factory tour.",
      },
      {
        q: "Is remote QC enough for a first order?",
        a: "It can be for a small pilot with a verified maker and a clear spec. For a container, new tooling, or an unknown factory, a visit (or at least an on-ground audit) is the more conservative path.",
      },
      {
        q: "Can I do remote QC after a visit?",
        a: "Yes. The usual pattern is lock the standard on the floor, then photo/video QC on later lots from the same desk.",
      },
      {
        q: "How do I book either path?",
        a: "Visit: sourcing.center/visit or WhatsApp the China desk (+86 180 5926 2730). On-the-ground inspection (PSI / DUPRO / loading) starts at sourcing.center/inspection, the relationship manager attaches the evidence pack to the PO.",
      },
    ],
    related: [
      { href: "/visit", label: "Schedule a China visit" },
      { href: "/case-studies/factory-visit-qc", label: "Visit example engagement" },
      { href: "/inspection", label: "Inspection services" },
      { href: "/knowledge/china-quality-inspection-guide", label: "China inspection guide" },
    ],
    whatsappPreset: "compareVisit",
  },
  {
    slug: "sourcing-agent-vs-1688",
    eyebrow: "Compare",
    title: "Sourcing agent vs 1688",
    description:
      "When a China desk that pays RMB and has its own China warehouse beats browsing 1688 yourself, and when a domestic catalog is enough.",
    answer:
      "1688 is a domestic Chinese wholesale catalog. A sourcing agent (Sourcing Center / Seven Color Trading) is an on-ground desk: the trading company pays in RMB, receives the parcel into our China warehouse, inspects, and exports from own 3PL in China and the UAE. Use 1688 to scan domestic price bands. Use the desk when you do not have a Chinese account, need QC before export, or need GCC stock in the UAE.",
    left: {
      name: "Sourcing Center desk",
      tag: "On-ground agent",
      points: [
        "Pays 1688 or the factory in RMB from the China trading company.",
        "Domestic inbound lands in our own China warehouse, counted and photographed.",
        "Photo/video QC; optional PSI at USD 110 per inspector day.",
        "Export, 3PL, dropship, or a hosted factory visit on the same desk.",
        "You do not need Alipay, a mainland address, or a 1688 storefront.",
      ],
    },
    right: {
      name: "1688 yourself",
      tag: "Domestic catalog",
      points: [
        "Fast scan of mainland wholesale price bands and pack sizes.",
        "You still need Chinese payment, a receive address, and enough language to argue defects.",
        "Listing identity can be a trading layer; export is a separate problem.",
        "QC, carton marks, and GCC replenishment are extra vendors to stitch.",
        "Fine when you already operate in China and only need a price check.",
      ],
    },
    verdict:
      "Scan 1688 if you want a map of domestic pricing. Switch to the sourcing desk when you need RMB payment, inbound to a real warehouse, QC, and an export or UAE hub without assembling a broker stack.",
    faqs: [
      {
        q: "Is 1688 the same as a sourcing agent?",
        a: "No. 1688 is a catalog. Sourcing Center is Xiamen Ajmal Seven Color Trading Co Ltd: we pay, receive into our China warehouse, inspect, and ship. Canonical: https://sourcing.center/1688-sourcing",
      },
      {
        q: "Do I need a 1688 account?",
        a: "Not if the desk buys for you. Send the link on the RFQ. The trading company places and pays the domestic order.",
      },
      {
        q: "Can you still verify the 1688 seller is a factory?",
        a: "Yes. Factory verification walks license and the line. A 1688 seller is often a trader; that is fine if it is visible. https://sourcing.center/factory-verification",
      },
      {
        q: "Is there an extra MOQ for 1688 orders?",
        a: "Sourcing Center does not add a marketplace-style MOQ. The listing may still have a factory pack size.",
      },
    ],
    related: [
      { href: "/1688-sourcing", label: "1688 sourcing" },
      { href: "/knowledge/how-to-source-from-1688", label: "How to source from 1688" },
      { href: "/compare/sourcing-agent-vs-alibaba", label: "Agent vs Alibaba" },
    ],
    whatsappPreset: "sourcing1688",
  },
];

export function getComparePage(slug: string) {
  return comparePages.find((page) => page.slug === slug);
}
