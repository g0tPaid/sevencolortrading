import { sourcingFee, storage } from "@/lib/pricing";

/** Words for the perfume packaging page, in Arabic (for women selling in the UAE) and English. */

export type PerfumeLang = "ar" | "en";

export const perfumePaths: Record<PerfumeLang, string> = { ar: "/ar/perfume", en: "/perfume" };

/** `en` is also added to Arabic WhatsApp messages so our whole team can read the order. */
export const perfumeItems = [
  { id: "spray", image: "/perfume/bottle-spray.webp", ar: "زجاجات بخاخ فاخرة", en: "Fancy spray bottles" },
  { id: "mini", image: "/perfume/bottle-mini.webp", ar: "زجاجات بخاخ صغيرة", en: "Mini spray bottles" },
  { id: "travel", image: "/perfume/bottle-travel.webp", ar: "زجاجات للحقيبة", en: "Handbag bottles" },
  { id: "dropper", image: "/perfume/bottle-dropper.webp", ar: "زجاجات زيوت وقطّارات", en: "Oil and dropper bottles" },
  { id: "pump", image: "/perfume/bottle-pump.webp", ar: "زجاجات بمضخة", en: "Pump bottles" },
  { id: "jars", image: "/perfume/jars.webp", ar: "علب للمخمرية والكريم", en: "Jars for hair perfume and cream" },
  { id: "box", image: "/proof/logo-gift-boxes.webp", ar: "علب هدايا", en: "Gift boxes" },
  { id: "labels", image: "/perfume/logo-stickers.webp", ar: "ملصقات بالشعار", en: "Logo stickers" },
] as const;

export const quantities = ["50", "100", "300", "500", "1000+"] as const;

/** Lowest price per piece, in dirhams, also shown on the Instagram ad. Change both together. */
export const perfumeFromAed = 1;

export const perfumeCities = [
  { id: "abu-dhabi", ar: "أبوظبي", en: "Abu Dhabi" },
  { id: "al-ain", ar: "العين", en: "Al Ain" },
  { id: "other", ar: "مدينة أخرى", en: "Another city" },
] as const;

/** Opens WhatsApp with this text; SoloFlow answers it with the page link. Keep the wording the same there. */
export const perfumeHello = "السلام عليكم، أريد زجاجات عطور";

const fee = sourcingFee.percent;
const months = storage.freeMonths;

export const perfumeCopy = {
  ar: {
    metaTitle: "زجاجات عطور وعلب بشعارك من الصين إلى الإمارات",
    metaDescription:
      "زجاجات عطور فارغة وعلب هدايا وملصقات بشعارك لمشروعك على إنستغرام. أرسلي صورة عبر واتساب، ونجد لك المنتج ونعطيك السعر ونشحنه إلى الإمارات.",
    otherLang: "English",
    title: "زجاجات عطور وعلب بشعارك",
    lead: "لصاحبات مشاريع العطور في أبوظبي والعين وكل الإمارات. اختاري ما تحتاجين، ونجده لك في الصين ونشحنه إليك.",
    price: ["ابتداءً من", "درهم", "للقطعة"],
    priceNote: "السعر حسب المنتج والكمية. الشحن غير مشمول.",
    start: "اختاري منتجاتك",
    whatsapp: "أرسلي صورة عبر واتساب",
    bottleAlt: "زجاجة عطر بخاخ شفافة بنقشة ألماس ومضخة وردية",
    pickTitle: "ماذا تحتاجين؟",
    pickLead: "اضغطي على كل ما يناسب مشروعك.",
    pickNote: "هذه صورنا الخاصة. تريدين شكلًا أو لونًا آخر؟ أرسلي صورته ونبحث عنه.",
    quantity: "كم قطعة من كل منتج؟",
    unsure: "لا أعرف بعد",
    city: "أين نرسل الطلب؟",
    barSend: "أرسلي الطلب",
    logo: "أريد شعاري عليها",
    send: "أرسلي الطلب عبر واتساب",
    sendHint: "تفتح رسالة جاهزة. يمكنك إضافة الصور قبل الإرسال.",
    chosen: "منتجات مختارة:",
    stepsTitle: "كيف نعمل معك",
    steps: [
      ["أرسلي صورة", "من إنستغرام أو أي متجر. لا تحتاجين إلى معرفة اسم المنتج."],
      ["استلمي السعر", `رسومنا ${fee}% من قيمة المنتجات، بلا حد أدنى للرسوم. ترين التكلفة كاملة قبل الدفع.`],
      ["شاهدي الصور", "نصوّر بضاعتك بعد وصولها إلى مستودعنا في الصين. لا نشحنها قبل موافقتك."],
      ["استلمي طلبك", "نشحنه إلى الإمارات، دفعة واحدة أو على دفعات."],
    ],
    proofTitle: "صور حقيقية من عملنا",
    proof: ["زجاجة بنقشة ألماس", "علب هدايا بملصق الشعار", "تغليف مع ملصقات شكر", "وزن الكرتون قبل الشحن"],
    storageTitle: `أول ${months} أشهر من التخزين مجانية`,
    storageText: "اطلبي الكمية التي تناسبك، واتركي الباقي في مستودعنا في الصين حتى تحتاجيه.",
    faqTitle: "أسئلة تهمك",
    faqs: [
      { q: "هل كل المنتجات بدرهم واحد؟", a: "لا. درهم واحد هو أقل سعر للقطعة. يختلف السعر حسب المنتج والكمية والطباعة، والشحن غير مشمول. نرسل لك السعر الكامل قبل أن تدفعي." },
      { q: "ما أقل كمية يمكنني طلبها؟", a: "يختلف الحد الأدنى حسب المنتج والمصنع. الطباعة بشعارك تحتاج عادةً إلى كمية أكبر من المنتج الجاهز. نخبرك بالكمية قبل أن تدفعي." },
      { q: "هل يمكن طباعة شعاري على الزجاجة والعلبة؟", a: "نعم، في كثير من المنتجات. أرسلي ملف الشعار أو صورة واضحة له، ونخبرك بطرق الطباعة المتاحة وسعرها." },
      { q: "هل الزجاجات تأتي معبأة بالعطر؟", a: "لا. نوفر الزجاجات فارغة مع مواد التغليف، وأنتِ تعبئينها بعطرك." },
      { q: "ماذا لو وصلت زجاجة مكسورة؟", a: "صوّريها وأرسلي الصور إلينا عبر واتساب. نتفق معك على طريقة التغليف وحل الكسر قبل أن تدفعي." },
      { q: "كم يستغرق الشحن إلى الإمارات؟", a: "يعتمد على الوزن وطريقة الشحن. نرسل لك المدة والسعر لكل خيار قبل أن تدفعي." },
      { q: "هل توفرون زجاجات تشبه الماركات المشهورة؟", a: "لا نصنع نسخًا من الماركات ولا نطبع شعاراتها. نساعدك على تصميم يحمل اسم مشروعك." },
    ],
    endTitle: "رأيتِ زجاجة أعجبتك؟",
    endText: "أرسلي صورتها الآن، حتى لو كانت لقطة شاشة.",
    branch: "المكتب الرئيسي والمستودع في الصين، ولنا فرع في الإمارات.",
    links: { pricing: "أسعارنا", privacy: "سياسة الخصوصية", home: "الموقع الرئيسي" },
    linksNote: "بالإنجليزية",
  },
  en: {
    metaTitle: "Perfume Bottles and Boxes With Your Logo for the UAE",
    metaDescription:
      "Empty perfume bottles, gift boxes and stickers with your logo, for Instagram sellers in the UAE. Send a photo on WhatsApp. We find it in China and ship it.",
    otherLang: "العربية",
    title: "Perfume bottles and boxes with your logo",
    lead: "For women with a perfume business in Abu Dhabi, Al Ain and across the UAE. Choose what you need. We find it in China and ship it to you.",
    price: ["From", "dirham", "per piece"],
    priceNote: "Price depends on the product and quantity. Shipping is not included.",
    start: "Choose your items",
    whatsapp: "Send a photo on WhatsApp",
    bottleAlt: "Clear diamond-cut spray perfume bottle with a pink bulb",
    pickTitle: "What do you need?",
    pickLead: "Tap everything that suits your business.",
    pickNote: "These are our own photos. Want another shape or colour? Send a photo and we will look for it.",
    quantity: "How many of each?",
    unsure: "Not sure yet",
    city: "Where should we send it?",
    barSend: "Send order",
    logo: "I want my logo on them",
    send: "Send order on WhatsApp",
    sendHint: "This opens a ready message. You can add photos before sending.",
    chosen: "Items chosen:",
    stepsTitle: "How we work with you",
    steps: [
      ["Send a photo", "From Instagram or any shop. You don't need to know the product name."],
      ["Get your price", `Our fee is ${fee}% of the product cost, with no minimum fee. You see the full cost before you pay.`],
      ["Check the photos", "We photograph your goods at our China warehouse. Nothing ships until you approve."],
      ["Receive your order", "We ship to the UAE, all at once or a little at a time."],
    ],
    proofTitle: "Real photos of our work",
    proof: ["Diamond-cut bottle", "Gift boxes with logo stickers", "Packing with thank-you stickers", "Carton weighed before shipping"],
    storageTitle: `First ${months} months of storage free`,
    storageText: "Order the amount that suits you and keep the rest in our China warehouse until you need it.",
    faqTitle: "Your questions",
    faqs: [
      { q: "Does everything cost 1 dirham?", a: "No. One dirham is the lowest price per piece. The price depends on the product, quantity and printing, and shipping is not included. We send you the full price before you pay." },
      { q: "What is the smallest amount I can order?", a: "It depends on the product and the factory. Printing your logo usually needs a larger amount than a ready-made product. We tell you the amount before you pay." },
      { q: "Can you print my logo on the bottle and box?", a: "Yes, on many products. Send your logo file or a clear picture of it. We tell you which printing methods are possible and what they cost." },
      { q: "Do the bottles come filled with perfume?", a: "No. We supply empty bottles and packaging. You fill them with your own perfume." },
      { q: "What if a bottle arrives broken?", a: "Take photos and send them to us on WhatsApp. We agree the packing and how breakage is handled with you before you pay." },
      { q: "How long does shipping to the UAE take?", a: "It depends on the weight and the shipping method. We send you the time and price for each option before you pay." },
      { q: "Do you have bottles that look like famous brands?", a: "We don't copy brands or print their logos. We help you make a design with your own business name." },
    ],
    endTitle: "Seen a bottle you love?",
    endText: "Send the photo now. A screenshot is fine.",
    branch: "Head office and warehouse in China, with a branch in the UAE.",
    links: { pricing: "Our prices", privacy: "Privacy policy", home: "Main website" },
    linksNote: "",
  },
} as const;

/** The WhatsApp message built from what the visitor tapped. */
export function perfumeMessage(
  lang: PerfumeLang,
  choice: { items: readonly string[]; quantity: string | null; logo: boolean; city?: string | null } = {
    items: [],
    quantity: null,
    logo: false,
  },
): string {
  const chosen = perfumeItems.filter((item) => choice.items.includes(item.id));
  const ar = lang === "ar";
  const lines = [
    ar ? "السلام عليكم، وصلت إليكم من صفحة العطور في sourcing.center" : "Hi, I came from the perfume page on sourcing.center.",
  ];
  if (chosen.length) {
    lines.push(ar ? "أريد:" : "I need:");
    for (const item of chosen) lines.push(ar ? `- ${item.ar} (${item.en})` : `- ${item.en}`);
  } else {
    lines.push(ar ? "سأرسل لكم صورة لما أبحث عنه (perfume packaging)." : "I'll send a photo of what I'm looking for.");
  }
  if (choice.quantity) lines.push(ar ? `الكمية من كل منتج: ${choice.quantity}` : `Quantity of each: ${choice.quantity}`);
  if (choice.logo) lines.push(ar ? "أريد شعاري عليها (with my logo)" : "I want my logo on them.");
  const city = perfumeCities.find((place) => place.id === choice.city);
  if (city) lines.push(ar ? `المدينة: ${city.ar} (${city.en})` : `City: ${city.en}`);
  return lines.join("\n");
}
