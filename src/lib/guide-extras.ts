/**
 * Extra plain-English sections for the buying guides. `knowledge/[slug]` shows
 * them under the main text. US customs facts were read on cbp.gov, cpsc.gov and
 * law.cornell.edu (19 CFR 149.2) on 28 December 2026: check them again before editing.
 */
export type GuideSection = { title: string; text?: string[]; list?: string[]; ordered?: boolean };
export type GuideExtra = {
  sections: GuideSection[];
  faqs: Array<{ q: string; a: string }>;
  related: string[];
  sources?: Array<{ label: string; href: string }>;
};

const cbpTips = { label: "CBP: importer and exporter tips", href: "https://www.cbp.gov/trade/basic-import-export/importer-exporter-tips" };
const cbpInternet = { label: "CBP: internet purchases", href: "https://www.cbp.gov/trade/basic-import-export/internet-purchases" };
const cbpEcommerce = { label: "CBP: e-commerce questions and answers", href: "https://www.cbp.gov/trade/basic-import-export/e-commerce/faqs" };
const cbpFees = { label: "CBP: user fee table", href: "https://www.cbp.gov/trade/basic-import-export/user-fee-table" };
const isfRule = { label: "19 CFR 149.2: when to file the ISF", href: "https://www.law.cornell.edu/cfr/text/19/149.2" };
const cpsc = { label: "CPSC: Children's Product Certificate", href: "https://www.cpsc.gov/Business--Manufacturing/Testing-Certification/Childrens-Product-Certificate" };
const hts = { label: "Official US tariff schedule (HTS)", href: "https://hts.usitc.gov/" };

export const guideExtras: Record<string, GuideExtra> = {
  "us-import-duty-from-china": {
    sections: [
      {
        title: "How US duty on Chinese goods is worked out",
        text: [
          "Duty is a percentage of the value of the goods. The percentage depends on the product's HTS code, which is its number in the US tariff schedule, and on the country where it was made. One product from China can carry several charges at once: the normal duty for its code, plus any extra tariff that applies to Chinese goods on the day it enters the US.",
          "That is why two products with the same price can cost very different amounts to import. It is also why a rate you saw in an old article may be wrong today.",
        ],
      },
      {
        title: "Find your rate in five steps",
        ordered: true,
        list: [
          "Write down what the product is made of and what it does. A cotton bag and a polyester bag have different codes.",
          "Ask the supplier for the HS code they export under. The first six digits are shared worldwide, so this is a good start, not the final answer.",
          "Search those digits in the official US tariff schedule and read the full ten-digit lines that match your product.",
          "Check the notes next to the line for extra tariffs on goods from China, and any exclusions with an end date.",
          "Ask a customs broker to confirm the code before you place a large order. The importer is responsible for getting it right, even when someone else files the papers.",
        ],
      },
      {
        title: "The small-parcel exemption is suspended",
        text: [
          "Goods worth USD 800 or less used to enter the US without duty. CBP says that exemption is now suspended for products of all countries, whether they come by post or by courier. Genuine gifts and personal items carried by travellers follow separate rules.",
          "For a small seller this means a single test order can also be charged duty. Ask who pays it, you or the courier's account, before the parcel leaves China.",
        ],
      },
      {
        title: "Other customs charges to add",
        list: [
          "Merchandise Processing Fee on formal entries: 0.3464% of the value, with a minimum of USD 34.58 and a maximum of USD 670.86.",
          "Harbor Maintenance Fee on sea freight: 0.125% of the value.",
          "Your customs broker's fee, and a customs bond for formal entries.",
        ],
        text: ["These are the figures in CBP's fee table in December 2026. CBP adjusts them, so check the table before you budget."],
      },
      {
        title: "Example of the sums",
        text: [
          "This example uses a made-up duty rate to show the method. You buy goods worth USD 5,000 and the total duty for your code is 20%. Duty is USD 1,000. The processing fee at 0.3464% would be USD 17.32, so you pay the USD 34.58 minimum. By sea, the harbor fee adds USD 6.25. Before freight and broker fees, the goods now cost USD 6,040.83.",
          "Divide that by the number of units you can sell, not the number you ordered. That is the figure to compare with your selling price.",
        ],
      },
    ],
    faqs: [
      { q: "Who pays US import duty, the buyer or the supplier?", a: "The importer of record pays it. That is normally you, unless you agreed delivered-duty-paid terms. Even then, ask to see how the duty was declared." },
      { q: "Can the supplier write a lower value on the invoice?", a: "No. The declared value must be what you really paid. A false value can lead to penalties and seized goods, and the importer is responsible." },
      { q: "Is duty charged on shipping costs?", a: "US duty is generally based on the price paid for the goods, without international freight and insurance when they are listed separately. Ask your broker how to show them on the invoice." },
    ],
    related: ["first-import-from-china-to-us", "landed-cost-from-china", "shipping-from-china-to-us"],
    sources: [hts, cbpEcommerce, cbpFees, cbpTips],
  },
  "first-import-from-china-to-us": {
    sections: [
      {
        title: "What you need, and what you don't",
        list: [
          "An import licence: not for most goods. CBP does not require one, but other US agencies may ask for a permit or certificate for some products.",
          "A customs broker: not required by law. A broker is worth paying for on a first shipment, because you stay responsible for every form.",
          "A customs bond: needed for formal entries.",
          "An importer number: usually your EIN, or your Social Security number if you trade as an individual.",
          "A commercial invoice, a packing list and the transport document from the carrier.",
        ],
      },
      {
        title: "Informal or formal entry",
        text: [
          "CBP uses a simpler informal entry for most shipments worth less than USD 2,500. Above that, goods normally need a formal entry with a bond. Some goods, including many textiles, have a much lower limit or always need a formal entry.",
          "Splitting one order into several parcels to stay under the limit is not a safe way around it. Plan for the formal entry instead and spread its cost over a slightly larger order.",
        ],
      },
      {
        title: "Your first order, step by step",
        ordered: true,
        list: [
          "Order a sample and check it against your written specification.",
          "Confirm the HTS code, the duty and any safety rules before you pay for the full order.",
          "Agree the price, the delivery term, the finish date and what happens if goods are faulty. Keep it in writing.",
          "Check the goods in China, with photos or an inspector, before you pay the balance.",
          "Give your broker the invoice and packing list before the goods leave. For sea freight the security filing comes first.",
          "Pay duty and fees, book delivery to your door or warehouse, and count the cartons when they arrive.",
        ],
      },
      {
        title: "Sea freight has an early deadline",
        text: [
          "For goods arriving by ship, the importer or its broker must send an Importer Security Filing, often called ISF or 10+2. Most of the details are due at least 24 hours before the cargo is loaded in China. Ask your supplier for the factory address, the container-stuffing address and the HTS code while the goods are still being made.",
        ],
      },
      {
        title: "Products with extra rules",
        list: [
          "Children's products: testing by a CPSC-accepted laboratory and a Children's Product Certificate from the importer.",
          "Food, cosmetics, medical items and anything that touches food: check FDA rules.",
          "Electronics with Bluetooth or WiFi: check FCC rules.",
          "Clothing: fibre content, country of origin and care labels.",
          "Anything with a logo, team or cartoon character: do not import it without written permission from the owner.",
        ],
        text: ["Since 8 July 2026, CPSC also asks importers of most regulated consumer products to file certificates electronically with the customs entry."],
      },
    ],
    faqs: [
      { q: "Do I need an LLC to import from China?", a: "CBP does not ask for a particular type of company. Individuals can import too. A company can still be sensible for tax and liability, so ask a local accountant." },
      { q: "How long does a first order take?", a: "It depends on the product. Add up sample time, production, inspection, freight and customs, then leave a margin. Ask each party for its own dates in writing." },
      { q: "Can Sourcing Center be my importer of record?", a: "You or your customs broker handle the US entry. We buy, check, pack and ship from China and prepare the invoice and packing list your broker needs." },
    ],
    related: ["us-import-duty-from-china", "small-orders-from-china", "china-quality-inspection-guide"],
    sources: [cbpTips, cbpInternet, isfRule, cpsc],
  },
  "shipping-from-china-to-us": {
    sections: [
      {
        title: "Express, air or sea: which fits your order",
        list: [
          "Express courier: samples and small, light orders. It is the fastest and simplest, with door delivery, and costs the most per kilo.",
          "Air freight: heavier orders you need soon. It is cheaper per kilo than express, but you arrange customs and the last delivery.",
          "Sea freight, shared container: bulky goods that do not fill a container. It is slower and has handling charges at both ends.",
          "Sea freight, full container: large orders. It has the lowest cost per unit and less handling, so less risk of damage.",
        ],
      },
      {
        title: "Why light products can be expensive to ship",
        text: [
          "Carriers charge for the space a carton takes as well as its weight. They work out a volumetric weight from the carton size and bill whichever is higher. A box of cushions may weigh 5 kg and be billed as 20 kg.",
          "To check your own cartons, multiply length, width and height in centimetres. Many couriers then divide by 5,000, but the number differs by carrier and service, so ask which one is used. A carton of 60 x 40 x 40 cm divided by 5,000 is 19.2 kg.",
        ],
      },
      {
        title: "Six ways to pay less",
        list: [
          "Ask for the packed carton size and weight before you order, not after production.",
          "Combine orders from several suppliers into one shipment from a warehouse in China.",
          "Remove empty space. Smaller retail boxes can cut the volumetric weight.",
          "Send the first units by air and the rest by sea, so you can start selling early.",
          "Book outside the busy weeks before Chinese New Year and before the US holiday season.",
          "Compare quotes to the same place. Door to door and port to port are not the same offer.",
        ],
      },
      {
        title: "What a full quote should include",
        text: [
          "Ask for collection in China, export papers, the main freight, fuel and other surcharges, arrival handling, customs entry, duty and delivery to your address. If one of these is missing, ask who pays it. Many surprise bills come from arrival charges that were never mentioned.",
          "Ask about insurance as well. A carrier's basic liability is usually far lower than the value of your goods.",
        ],
      },
      {
        title: "Shipping to Amazon",
        text: [
          "Amazon will not act as your importer. The shipment needs its own importer of record, duty paid before arrival, and cartons that follow Amazon's size, weight and label rules. Have the labels checked in China, where a mistake is cheap to fix.",
        ],
      },
    ],
    faqs: [
      { q: "What is the cheapest way to ship from China to the US?", a: "Per unit, a full sea container is normally cheapest. For small orders, combining goods from several suppliers into one shipment usually saves the most." },
      { q: "Can I ship 1 piece from China?", a: "Yes, by courier or small-parcel service. Shipping one piece often costs more than the product, so treat it as the price of a test." },
      { q: "What happens to my goods at US customs?", a: "The entry is checked, duty and fees are collected and most shipments are released. Some are held for an exam, which adds time and cost. Clear invoices and the right code lower that risk." },
    ],
    related: ["us-import-duty-from-china", "landed-cost-from-china", "3pl-warehouses-xiamen-dubai"],
    sources: [cbpInternet, isfRule],
  },
  "small-orders-from-china": {
    sections: [
      {
        title: "Why factories ask for a minimum",
        text: [
          "A factory sets a minimum order because changing materials, colours or a print run costs the same for 50 pieces as for 5,000. The minimum is often about one part of the job, such as the fabric roll, the printed box or the mould, and not the whole product. Find out which part it is and you can often get around it.",
        ],
      },
      {
        title: "Five ways to buy a small quantity",
        list: [
          "Choose a ready-made product in stock. Many 1688 suppliers sell from one or a few pieces.",
          "Keep the product standard and add your brand with a sticker, sleeve or insert card.",
          "Accept the factory's usual colours and materials instead of a custom mix.",
          "Order one design in one colour. Five colours can mean five minimums.",
          "Offer to pay a little more per piece for a first run, with a larger second order agreed only if it sells.",
        ],
      },
      {
        title: "Work out if a small order makes sense",
        text: [
          "Small orders cost more per piece because fixed costs are shared by fewer units. Example: 50 mugs at USD 2 each are USD 100. Add USD 90 for freight and USD 30 for duty and fees, and each mug has cost you USD 4.40. If 200 mugs need USD 400 of goods, USD 200 of freight and USD 100 of duty and fees, each costs USD 3.50. These are example figures, not a quote.",
          "The small order is still the better choice if you do not know whether the mug will sell. Losing USD 220 on a test hurts less than holding 200 mugs nobody wants.",
        ],
      },
      {
        title: "Test before you scale",
        ordered: true,
        list: [
          "Buy samples from two or three suppliers and compare them side by side.",
          "Sell a small batch at the real price, with real photos.",
          "Write down returns, complaints and questions. They become your next specification.",
          "Reorder from the same supplier with the changes in writing, and check the batch against your approved sample.",
        ],
      },
      {
        title: "Warning signs with small orders",
        list: [
          "A price far below everyone else's, with no photos of the actual goods.",
          "A request to pay a personal account that does not match the company name.",
          "A sample that came from a different supplier. Ask directly who makes it.",
          "Famous logos or characters. Small quantities do not make copies legal.",
        ],
      },
    ],
    faqs: [
      { q: "Can I order just 1 piece from China?", a: "Yes, when the supplier allows it. Sourcing Center has no minimum order and no minimum fee, though some factories set their own minimum." },
      { q: "Can I put my logo on a small order?", a: "Often, with stickers, labels, sleeves or simple printing. Printing directly on the product or making custom boxes usually needs a larger quantity." },
      { q: "Is it better to buy small orders on Alibaba or 1688?", a: "Alibaba is in English and set up for export, often with higher minimums. 1688 is in Chinese and made for buyers inside China, and many sellers accept small quantities. You need someone in China to receive the goods." },
    ],
    related: ["how-to-source-from-1688", "china-sourcing-agent-cost", "first-import-from-china-to-us"],
  },
  "how-to-write-an-rfq": {
    sections: [
      {
        title: "An RFQ you can copy",
        list: [
          "Product: canvas tote bag, 38 x 42 cm, natural cotton, 12 oz.",
          "Print: one colour, one side, 20 x 20 cm, artwork attached.",
          "Quantity: 300 now. Please also quote 1,000.",
          "Packing: 50 per carton, no plastic bag on each piece. Please give carton size and weight.",
          "Delivery: quote ex-factory and FOB. Final destination Chicago, USA.",
          "Please send: price per piece, sample cost and time, production time, and a photo of a similar bag you have made.",
        ],
        text: ["Change the details to match your product. It fits on one phone screen, and a factory can price it without asking ten questions."],
      },
      {
        title: "How to compare the answers",
        text: [
          "Put every quote in one table with the same columns: price at each quantity, material, packing, delivery term, sample cost, production time and payment terms. A lower price often hides thinner material, fewer pieces per carton or a different delivery term.",
          "Notice how each supplier answers as well. One who asks a sensible question about your artwork is usually a safer choice than one who says yes to everything in two minutes.",
        ],
      },
      {
        title: "What to do if nobody replies",
        text: [
          "Shorten the message, add a clear photo and give a real quantity. Avoid the weeks around Chinese New Year and the first week of October, when many factories are closed. If the quantity is small, ask for a stock product instead of a custom one.",
        ],
      },
    ],
    faqs: [
      { q: "What does RFQ mean?", a: "Request for quotation. It is a short message that gives a supplier everything needed to give you a price." },
      { q: "Should I tell the factory my target price?", a: "You can, if it is realistic. It helps the factory suggest a cheaper material or size. Ask what would change to reach that price, so quality does not drop without you knowing." },
      { q: "How many suppliers should I ask?", a: "Three to five good ones are enough for most products. Asking thirty gives you more messages to read, not better answers." },
    ],
    related: ["how-to-find-a-chinese-factory", "small-orders-from-china", "private-label-packaging"],
  },
  "factory-audit-checklist": {
    sections: [
      {
        title: "Checks you can do from home, before anyone visits",
        ordered: true,
        list: [
          "Ask for the business licence and compare the Chinese company name with the name on the quotation and the bank account.",
          "Look at the business scope and the registration date. A company opened last month that claims twenty years of experience needs a good explanation.",
          "Ask for a live video call from the production floor, not a prepared film.",
          "Ask for photos of an order like yours, with today's date written on a piece of paper in the picture.",
          "Ask for test reports in the company's own name and check the report number with the laboratory.",
        ],
      },
      {
        title: "What to look for on the factory floor",
        text: [
          "Walk the order from raw material to packed carton. You want to see how materials are stored and labelled, who checks the first pieces of a run, where faulty goods are kept, and whether workers have a sample or drawing in front of them.",
          "Count the machines and people that would really work on your order, then ask how many other orders share them. A busy factory can still be late with yours.",
        ],
      },
      {
        title: "How to use the result",
        text: [
          "Sort what you find into three groups. Stop: names that do not match, no production, refusal to show the floor. Fix first: missing checks, poor storage, an unclear packing method. Accept: small things that do not affect your product. Write the fixes into the order, with a date, before you pay a deposit.",
          "An audit tells you what the factory can do. It does not tell you that your batch is good. For that you still need an inspection when the goods are finished.",
        ],
      },
    ],
    faqs: [
      { q: "Is a factory audit the same as an inspection?", a: "No. An audit checks the factory before you order. An inspection checks your finished goods before they ship." },
      { q: "Can I audit a factory without travelling to China?", a: "Yes. You can send an inspector and receive photos, video and a written report. Our published rate is USD 110 per inspector day." },
      { q: "Is a trading company a reason to say no?", a: "Not if it is open about it. Ask which factory makes the goods and audit that factory." },
    ],
    related: ["factory-vs-trading-company", "china-quality-inspection-guide", "how-to-find-a-chinese-factory"],
  },
  "incoterms-for-gcc": {
    sections: [
      {
        title: "Who pays for what",
        list: [
          "EXW: the price covers the goods at the factory door. You arrange everything after that, including export papers in China.",
          "FOB: the supplier brings the goods to the Chinese port, clears export and loads the ship. You pay from there.",
          "CIF: the supplier also pays freight and insurance to your port. You still pay arrival charges, duty and delivery.",
          "DAP: the goods are brought to your address. You handle import clearance, duty and tax.",
          "DDP: the seller pays for all of it, including duty and tax.",
        ],
      },
      {
        title: "A simple way to choose",
        text: [
          "Small first order: ask for a door price and check what is included. Regular orders: FOB is usually easiest to compare, because every supplier is quoting to the same point. If you already have a freight forwarder, FOB also lets them control the shipment.",
          "Be careful with a CIF price that looks very low. Arrival charges at the destination port are not part of it and can be higher than you expect. Ask your forwarder for those charges first.",
        ],
      },
      {
        title: "Write the place next to the term",
        text: [
          "A term without a place means very little. Write \"FOB Xiamen\" or \"DAP Abu Dhabi, warehouse address\", and add \"Incoterms 2020\". Then everyone knows the exact point where cost and risk pass to you.",
          "If goods go to more than one Gulf country, decide where they will enter first and who the importer is there. Each country has its own importer registration and paperwork.",
        ],
      },
    ],
    faqs: [
      { q: "Which Incoterm is best for a beginner?", a: "A clear door-delivery quote is easiest for a small first order. For larger orders, FOB makes supplier prices easy to compare." },
      { q: "Does CIF include customs duty in the UAE?", a: "No. CIF ends at the destination port. Clearance, duty, VAT and local delivery are extra." },
      { q: "When does the risk pass to me under FOB?", a: "When the goods are loaded on the ship at the named port in China. Insure them from that point." },
    ],
    related: ["landed-cost-from-china", "3pl-warehouses-xiamen-dubai", "how-to-write-an-rfq"],
  },
  "private-label-packaging": {
    sections: [
      {
        title: "Pick the simplest branding that works",
        list: [
          "Sticker or label: lowest cost and lowest minimum. Good for a first test.",
          "Printed sleeve or belly band: looks finished and fits a standard box.",
          "Hang tag or insert card: useful for clothing and gifts, and it can carry care instructions.",
          "Fully printed box: the best look, but it needs a dieline, a proof and a larger quantity.",
          "Logo on the product itself: printing, engraving, embroidery or a mould. Ask for the minimum for each method.",
        ],
      },
      {
        title: "Approve in this order",
        ordered: true,
        list: [
          "Measure the final product, then ask the box factory for a dieline that fits it.",
          "Place your artwork on the dieline. Check spelling, barcode size and legal text.",
          "Give colours as Pantone numbers. A colour on a phone screen is not a reference.",
          "Ask for a real printed sample, not only a digital proof. Fold it, fill it and shake it.",
          "Sign and date one approved sample. Keep one, and leave one with the factory or the inspector.",
        ],
      },
      {
        title: "Mistakes that cost the most",
        text: [
          "Barcodes that do not scan because the bars are too small or printed in a light colour. A box that fits the product but not the insert. A missing country of origin. Cartons that are too heavy for the warehouse that receives them. All of these are cheap to fix before printing and expensive to fix after the goods arrive.",
          "Send one packed carton on a rough test first. Drop it from waist height on a corner, an edge and a flat side, then open it. If your product breaks in your office, it will break in a truck.",
        ],
      },
    ],
    faqs: [
      { q: "How many boxes do I need to order?", a: "It depends on the box factory and the print method. Ask for the minimum for a printed box and for a plain box with a sticker, then compare." },
      { q: "Do I need a barcode?", a: "Marketplaces and shops usually ask for one. If you sell only on your own site or by message, you can often start without it." },
      { q: "What must be on the packaging for the US?", a: "Country of origin is required for most imported goods. Other text depends on the product, for example fibre content for clothing or warnings for toys. Check the rules for your category." },
    ],
    related: ["how-to-write-an-rfq", "small-orders-from-china", "china-quality-inspection-guide"],
  },
  "how-to-find-a-chinese-factory": {
    sections: [
      {
        title: "Where to look, and what each place is good for",
        list: [
          "Alibaba: in English and used to export. Expect a mix of factories and trading companies.",
          "1688: China's own wholesale site. More choice and small quantities, but in Chinese and for delivery inside China.",
          "Trade fairs: good for touching samples and meeting several makers in one day.",
          "Factory towns: many products come from one area, such as shoes from Jinjiang and Putian or small goods from Yiwu. Searching by area finds makers that do not advertise in English.",
          "A sourcing agent: useful when you need someone to call, visit and compare in Chinese.",
        ],
      },
      {
        title: "A seven-step shortlist",
        ordered: true,
        list: [
          "Describe the product in one paragraph, with a photo and a quantity.",
          "Collect ten possible suppliers and remove those whose other products have nothing to do with yours.",
          "Send the same message to the rest and note who answers the actual questions.",
          "Check the business licence and ask who makes the goods.",
          "Order samples from the best two or three.",
          "Compare the samples without looking at the price. Then look at the price.",
          "Place a small first order and have it checked before you pay the balance.",
        ],
      },
      {
        title: "Signs of a good match",
        text: [
          "The right factory is not always the biggest one. A large factory may accept your small order and then put it behind everyone else's. Look for a maker that already produces something close to your product, in quantities near yours, for a market with similar rules.",
          "Ask what they would change about your design to make it cheaper or stronger. People who make the product every day usually have an answer.",
        ],
      },
    ],
    faqs: [
      { q: "How do I know if an Alibaba supplier is a real factory?", a: "Ask for the business licence, a live video of the production line and photos of an order like yours. A visit or an audit is the surest check." },
      { q: "Is it safe to pay a deposit?", a: "A deposit is normal, but pay it to a company account that matches the licence, with the specification in writing. Pay the balance only after the goods have been checked." },
      { q: "Can I find a factory that makes just 50 pieces?", a: "Sometimes, mostly for ready-made or simple products. For custom goods, a trader or workshop may suit you better than a large factory." },
    ],
    related: ["factory-vs-trading-company", "factory-audit-checklist", "how-to-write-an-rfq"],
  },
  "factory-vs-trading-company": {
    sections: [
      {
        title: "Which one suits your order",
        list: [
          "One product in a large quantity: a factory usually gives the better price and more control.",
          "Many products in small quantities: a trading company can be easier, because it combines several makers.",
          "A new design or a mould: work directly with the factory, so changes do not pass through a third person.",
          "No Chinese and no time: a trader or an agent can save you more than their margin costs.",
        ],
      },
      {
        title: "How to tell them apart in ten minutes",
        ordered: true,
        list: [
          "Look at the product list. Phone cases, garden tools and shoes on one page point to a trader.",
          "Read the business scope on the licence. Look for production or manufacturing (生产, 制造), not only sales (销售) or trade (贸易).",
          "Compare the registered address with a map. An office tower is not a production site.",
          "Ask a technical question, such as which machine makes the part and how many pieces it does in a day.",
          "Ask for a video call from the floor within the hour. A maker can walk there.",
        ],
      },
      {
        title: "What hidden trading costs you",
        text: [
          "The margin is only part of it. When a problem appears, a hidden trader has to ask someone else, and you lose days. Your next order may also come from a different factory, with different material, while the sample on your desk still looks right.",
          "If you like a trader, keep working with them and make it open. Ask for the factory's name in the order, and agree that it cannot change without your approval.",
        ],
      },
    ],
    faqs: [
      { q: "Is a trading company always more expensive?", a: "No. Traders buy in volume and may get a better price than a small buyer would. Compare the full cost to your door, not only the unit price." },
      { q: "Can a factory export without its own export licence?", a: "Some factories use a trading company or agent to export. That is common. Make sure the names on the invoice and the payment account are explained in writing." },
      { q: "Who is responsible if the goods are faulty?", a: "The company you signed with and paid. That is why its legal name matters more than the name on its website." },
    ],
    related: ["factory-audit-checklist", "how-to-find-a-chinese-factory", "how-to-choose-china-sourcing-agent"],
  },
  "landed-cost-from-china": {
    sections: [
      {
        title: "A worked example",
        text: ["The figures below are examples that show the method. They are not a quote or a duty rate."],
        list: [
          "Goods: 500 pieces at USD 3.00 = USD 1,500",
          "Collection and export papers in China: USD 90",
          "One inspector day: USD 110",
          "Freight to your door: USD 480",
          "Duty at an example 15% of the goods: USD 225",
          "Customs entry and fees: USD 160",
          "Total: USD 2,565, or USD 5.13 for each piece ordered",
          "If 15 pieces cannot be sold: USD 5.29 for each piece you can sell",
        ],
      },
      {
        title: "What the example shows",
        text: [
          "The factory price was USD 3.00, but the real cost was over USD 5. A selling price based on three times the factory price would leave much less profit than it seems.",
          "It also shows where to save. Cutting ten cents from the unit price saves USD 50. Making the carton smaller, so freight drops by a quarter, saves USD 120.",
        ],
      },
      {
        title: "Costs people forget",
        list: [
          "Samples and the courier that brought them.",
          "Bank or transfer fees and the exchange rate you really received.",
          "Storage while you wait for the rest of an order.",
          "Marketplace fees, returns and replacement units.",
          "A second inspection when the first one fails.",
        ],
      },
    ],
    faqs: [
      { q: "What is a landed cost?", a: "Everything you spend to get one sellable unit to your door: product, inland transport, checks, freight, duty, tax and fees." },
      { q: "Should I include advertising?", a: "Not in the landed cost. Keep it as a separate line, so you can see whether a product problem or a marketing problem is eating the profit." },
      { q: "How do I find the duty for the US?", a: "Find the HTS code in the official US tariff schedule and check for extra tariffs on goods from China. Our US duty guide explains it step by step." },
    ],
    related: ["us-import-duty-from-china", "shipping-from-china-to-us", "china-sourcing-agent-cost"],
  },
  "how-to-source-from-1688": {
    sections: [
      {
        title: "How to read a 1688 listing",
        list: [
          "The price is often a range. The lowest number needs a larger quantity.",
          "起批 means the smallest order the seller accepts. 1件起批 means from one piece.",
          "现货 means in stock. 定制 means made to order, so expect a longer wait and a minimum.",
          "包邮 means delivery inside China is included. It never covers delivery to your country.",
          "Reviews with buyer photos tell you more than the studio pictures.",
        ],
      },
      {
        title: "Check these before you order",
        ordered: true,
        list: [
          "Use your phone's translate function on the size and material table, not only on the title.",
          "Search the main picture. If twenty sellers use the same photo, ask yours for a new one of the real goods.",
          "Ask for the weight and packed size of one unit, so freight can be worked out.",
          "Ask which plug, voltage, language or size system the product uses. Many items are made for the Chinese market.",
          "Leave out copies of brands and characters. They can be stopped by customs in your country.",
        ],
      },
      {
        title: "Returns are only easy inside China",
        text: [
          "Sellers can usually exchange a wrong or faulty item while it is still in China and the time limit has not passed. After export, sending it back costs more than most products are worth. That is the main reason to have goods opened, counted and photographed at a warehouse in China before they are shipped to you.",
        ],
      },
    ],
    faqs: [
      { q: "Is there an English version of 1688?", a: "The site is made for buyers in China and is mainly in Chinese. Browser translation helps with reading, but talking to sellers and paying are still built for local buyers." },
      { q: "Can I combine goods from several 1688 sellers?", a: "Yes. They can be sent to one warehouse in China, checked and packed together, which usually costs less than several separate parcels." },
    ],
    related: ["small-orders-from-china", "how-to-choose-china-sourcing-agent", "shipping-from-china-to-us"],
  },
  "3pl-warehouses-xiamen-dubai": {
    sections: [
      {
        title: "When storing goods in China saves money",
        list: [
          "You buy from several suppliers and want one shipment instead of five.",
          "You want to order a better-priced quantity but sell it slowly.",
          "You need goods checked before they leave the country, while a supplier can still replace them.",
          "You send small orders to customers in several countries.",
        ],
      },
      {
        title: "When it does not",
        text: [
          "If all your customers are in one country and expect delivery in two days, stock close to them will serve them better. Many sellers use both: the main stock in China, and a few weeks of the best sellers in the country where they sell.",
        ],
      },
      {
        title: "What to ask any warehouse",
        list: [
          "Who owns the goods on paper while they are stored, and are they insured?",
          "How are goods counted on arrival, and will I get photos?",
          "What is charged for receiving, storing, picking, packing and disposal?",
          "How long does it take from my order to the courier's first scan?",
          "What happens to stock that stops selling?",
        ],
      },
    ],
    faqs: [
      { q: "How long is storage free at Sourcing Center?", a: "The first 3 months are free in our China warehouse. After that, if the product is selling, you pay USD 39 once for that product and its storage stays free." },
    ],
    related: ["china-3pl-vs-broker-vs-fba", "dropshipping-from-china-own-warehouse", "shipping-from-china-to-us"],
  },
  "dropshipping-from-china-own-warehouse": {
    sections: [
      {
        title: "How an order moves",
        ordered: true,
        list: [
          "You choose the product and approve a sample.",
          "A small stock is bought and checked at the warehouse in China.",
          "Your customer pays you, and you send us the order details.",
          "The item is picked, packed and sent, and you receive a tracking number.",
          "You watch the stock level and reorder before it runs out.",
        ],
      },
      {
        title: "Why small stock beats no stock",
        text: [
          "With classic dropshipping, a supplier you have never met sends a product you have never seen. If the colour changes or the item sells out, your customer finds out before you do. Holding even 20 or 50 checked pieces removes that risk and shortens the time before each parcel leaves.",
          "It also lets you add your own card, sticker or bag, which is hard when each order leaves from a different supplier.",
        ],
      },
      {
        title: "Before you sell to the US",
        text: [
          "The US no longer lets parcels worth USD 800 or less in without duty. Add duty and the courier's clearance fee to your price, or say clearly at checkout who pays. An unexpected bill at the door is one of the fastest ways to get a refund request.",
        ],
      },
    ],
    faqs: [
      { q: "Is dropshipping from China still worth it for US customers?", a: "It can be, for products with enough margin to cover duty and delivery. Work out the full cost of one order first, then set the price." },
    ],
    related: ["small-orders-from-china", "us-import-duty-from-china", "3pl-warehouses-xiamen-dubai"],
    sources: [cbpEcommerce],
  },
};

/** Guides without extra sections still point readers to the next useful page. */
const relatedOnly: Record<string, string[]> = {
  "how-to-source-from-china": ["first-import-from-china-to-us", "how-to-find-a-chinese-factory", "small-orders-from-china"],
  "china-quality-inspection-guide": ["factory-audit-checklist", "private-label-packaging", "landed-cost-from-china"],
  "china-sourcing-company-xiamen-dubai-3pl": ["how-to-choose-china-sourcing-agent", "china-sourcing-agent-cost", "3pl-warehouses-xiamen-dubai"],
  "factory-visit-xiamen-hosted-sourcing-trip": ["factory-audit-checklist", "how-to-find-a-chinese-factory", "factory-vs-trading-company"],
  "china-3pl-vs-broker-vs-fba": ["3pl-warehouses-xiamen-dubai", "dropshipping-from-china-own-warehouse", "shipping-from-china-to-us"],
  "china-sourcing-agent-cost": ["landed-cost-from-china", "how-to-choose-china-sourcing-agent", "small-orders-from-china"],
  "how-to-choose-china-sourcing-agent": ["china-sourcing-agent-cost", "factory-vs-trading-company", "small-orders-from-china"],
};

export const relatedGuides = (slug: string): string[] => guideExtras[slug]?.related ?? relatedOnly[slug] ?? [];

/** Questions US buyers ask most, linked from the news pages. */
export const usBuyerGuides = [
  { slug: "us-import-duty-from-china", en: "How much duty will I pay on goods from China?", zh: "从中国进口到美国要交多少关税？" },
  { slug: "first-import-from-china-to-us", en: "What do I need to import from China to the US?", zh: "从中国进口到美国需要准备什么？" },
  { slug: "shipping-from-china-to-us", en: "What is the cheapest way to ship from China to the US?", zh: "从中国发货到美国怎样最省钱？" },
  { slug: "small-orders-from-china", en: "Can I buy a small quantity from China?", zh: "可以从中国小批量采购吗？" },
  { slug: "landed-cost-from-china", en: "How do I work out the real cost per unit?", zh: "如何计算每件商品的真实到岸成本？" },
  { slug: "how-to-find-a-chinese-factory", en: "How do I find a factory I can trust?", zh: "如何找到可靠的中国工厂？" },
] as const;
