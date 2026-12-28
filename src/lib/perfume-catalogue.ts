/**
 * Products on the perfume page. To add one, put a square photo in public/perfume/cat and add a line here.
 * `ml` and `cm` (height, width) must come from the supplier. Leave them out when unknown: the page then
 * says "ask us for the size". `code` appears in the customer's WhatsApp message, so never reuse one.
 * `both` items suit perfume and dukhoon and are shown in each group.
 */
export type PerfumeItem = {
  code: string;
  group: "perfume" | "dukhoon" | "both";
  image: string;
  ar: string;
  en: string;
  ml?: number;
  cm?: readonly [height: number, width: number];
  /** Not a container, so no size line. */
  noSize?: boolean;
};

const cat = (code: string) => `/perfume/cat/${code.toLowerCase()}.webp`;

const tall = ([code, ar, en]: string[]): PerfumeItem => ({
  code,
  group: "perfume",
  image: cat(code),
  ar: `زجاجة شرقية مذهبة، ${ar}`,
  en: `Oriental gold-trim bottle, ${en}`,
});

const pearl = ([code, ar, en]: string[]): PerfumeItem => ({
  code,
  group: "perfume",
  image: cat(code),
  ar: `زجاجة بخاخ باللؤلؤ، ${ar}`,
  en: `Pearl-trim spray bottle, ${en}`,
});

export const perfumeItems: readonly PerfumeItem[] = [
  ...[
    ["P01", "وردي", "pink"],
    ["P02", "أسود", "black"],
    ["P03", "أحمر", "red"],
    ["P04", "أصفر", "yellow"],
    ["P05", "أخضر", "green"],
    ["P06", "أزرق", "blue"],
    ["P07", "أزرق فاتح", "light blue"],
    ["P08", "كل الألوان", "all colours"],
  ].map(tall),
  { code: "P09", group: "perfume", image: cat("P09"), ar: "زجاجة رول بشكل تاج", en: "Crown roll-on bottle, gold" },
  { code: "P10", group: "perfume", image: cat("P10"), ar: "زجاجة مربعة مذهبة، بخاخ أو رول", en: "Gold square bottle, spray or roll-on" },
  { code: "P11", group: "perfume", image: cat("P11"), ar: "زجاجة بخاخ مربعة مذهبة", en: "Gold square spray bottle" },
  ...[
    ["P12", "أبيض", "white"],
    ["P13", "وردي", "pink"],
    ["P14", "أسود", "black"],
    ["P15", "ذهبي", "gold"],
  ].map(pearl),
  { code: "P16", group: "perfume", image: cat("P16"), ar: "زجاجة مستطيلة بمضخة", en: "Rectangular bottle with spray bulb", ml: 100 },
  { code: "P17", group: "perfume", image: cat("P17"), ar: "زجاجة أسطوانية بمضخة", en: "Round low bottle with spray bulb", ml: 100 },
  { code: "P18", group: "perfume", image: cat("P18"), ar: "زجاجة كروية مضلعة بمضخة", en: "Ribbed ball bottle with spray bulb", ml: 30 },
  { code: "P19", group: "perfume", image: cat("P19"), ar: "مضخة بخاخ منفصلة", en: "Spray bulb only", noSize: true },
  { code: "P20", group: "perfume", image: cat("P20"), ar: "زجاجات مربعة منقوشة، كل الألوان", en: "Patterned square bottles, all colours", ml: 15 },
  { code: "P21", group: "perfume", image: cat("P21"), ar: "زجاجة مربعة منقوشة، فضي", en: "Patterned square bottle, silver", ml: 15 },
  { code: "P22", group: "perfume", image: cat("P22"), ar: "زجاجة مربعة منقوشة، ذهبي", en: "Patterned square bottle, gold", ml: 15 },
  { code: "P24", group: "perfume", image: cat("P24"), ar: "زجاجة طويلة مضلعة بغطاء شفاف", en: "Tall cut-glass bottle, clear cap", ml: 30, cm: [12.3, 3] },
  { code: "P25", group: "perfume", image: cat("P25"), ar: "زجاجة بخاخ محببة، أربعة ألوان", en: "Textured spray bottle, four cap colours", ml: 30 },
  { code: "P26", group: "perfume", image: cat("P26"), ar: "زجاجة بخاخ محببة، ذهبي أو فضي", en: "Textured spray bottle, gold or silver cap", ml: 30 },
  { code: "P27", group: "perfume", image: "/perfume/bottle-spray.webp", ar: "زجاجة بنقشة ألماس ومضخة وردية", en: "Diamond-cut bottle with pink bulb" },
  { code: "P28", group: "perfume", image: "/perfume/bottle-mini.webp", ar: "زجاجة بخاخ كروية صغيرة", en: "Small ball spray bottle" },
  { code: "P29", group: "perfume", image: "/perfume/bottle-travel.webp", ar: "زجاجات للحقيبة", en: "Handbag spray bottles" },
  { code: "P30", group: "perfume", image: "/perfume/bottle-dropper.webp", ar: "زجاجات زيوت وقطّارات", en: "Oil and dropper bottles" },
  { code: "P31", group: "perfume", image: "/perfume/bottle-pump.webp", ar: "زجاجة بمضخة", en: "Pump bottle" },
  // P32, P33 and D01 to D07 are free Unsplash photos (unsplash.com/license): commercial use allowed.
  { code: "P32", group: "perfume", image: "/perfume/stock-oud-oil.webp", ar: "زجاجات صغيرة لدهن العود", en: "Small oud oil bottles" },
  { code: "P33", group: "perfume", image: "/perfume/stock-amber.webp", ar: "زجاجات قطّارة بنية", en: "Amber dropper bottles" },
  { code: "D08", group: "dukhoon", image: "/perfume/jars.webp", ar: "علب بأغطية ذهبية منقوشة", en: "Jars with patterned gold lids" },
  { code: "D01", group: "dukhoon", image: cat("D01"), ar: "برطمان زجاج بغطاء ذهبي", en: "Glass jar with gold lid" },
  { code: "D02", group: "dukhoon", image: cat("D02"), ar: "برطمان زجاج بغطاء فضي", en: "Glass jar with silver lid" },
  { code: "D03", group: "dukhoon", image: cat("D03"), ar: "برطمان بني بغطاء خشبي", en: "Amber jar with wooden lid" },
  { code: "D06", group: "dukhoon", image: "/perfume/stock-gold-lid.webp", ar: "علب وزجاجات بأغطية ذهبية", en: "Jars and bottles with gold lids" },
  { code: "D07", group: "dukhoon", image: "/perfume/stock-burner.webp", ar: "مبخرة للدخون", en: "Bukhoor burner", noSize: true },
  { code: "D05", group: "dukhoon", image: cat("D05"), ar: "مبخرة معدنية بغطاء", en: "Metal incense burner with lid", noSize: true },
  { code: "B01", group: "both", image: "/proof/logo-gift-boxes.webp", ar: "علب هدايا بشعارك", en: "Gift boxes with your logo", noSize: true },
  { code: "B02", group: "both", image: "/perfume/logo-stickers.webp", ar: "ملصقات بشعارك", en: "Stickers with your logo", noSize: true },
];

export type PerfumeGroup = "perfume" | "dukhoon";

export const itemsIn = (group: PerfumeGroup) =>
  perfumeItems.filter((item) => item.group === group || item.group === "both");

/** "30 ml · 12.3 × 3 cm", or null when the supplier has not given a size. */
export function itemSize(item: PerfumeItem, lang: "ar" | "en"): string | null {
  const ar = lang === "ar";
  const parts = [
    item.ml ? `${item.ml} ${ar ? "مل" : "ml"}` : "",
    item.cm ? `${item.cm[0]} × ${item.cm[1]} ${ar ? "سم" : "cm"}` : "",
  ].filter(Boolean);
  return parts.length ? parts.join(" · ") : null;
}
