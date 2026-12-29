import { factoryItems } from "./perfume-factory";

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
  /** Jars are sold by grams. */
  g?: number;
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

const ownItems: readonly PerfumeItem[] = [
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
  // P32 to P48, P53 to P59, D01 to D07, D09 to D14 and B03 to B06 are free Unsplash photos (unsplash.com/license), except P58 (CC0): commercial use allowed.
  { code: "P32", group: "perfume", image: "/perfume/stock-oud-oil.webp", ar: "زجاجات صغيرة لدهن العود", en: "Small oud oil bottles" },
  { code: "P33", group: "perfume", image: "/perfume/stock-amber.webp", ar: "زجاجات قطّارة بنية", en: "Amber dropper bottles" },
  { code: "P34", group: "perfume", image: cat("P34"), ar: "زجاجة مربعة بغطاء أسود", en: "Square bottle, black cap" },
  { code: "P35", group: "perfume", image: cat("P35"), ar: "زجاجة بيضاوية ببخاخ ذهبي", en: "Oval bottle, gold spray" },
  { code: "P36", group: "perfume", image: cat("P36"), ar: "زجاجة عريضة شفافة ببخاخ", en: "Wide clear spray bottle" },
  { code: "P37", group: "perfume", image: cat("P37"), ar: "زجاجة عريضة حمراء ببخاخ", en: "Wide red spray bottle" },
  { code: "P38", group: "perfume", image: cat("P38"), ar: "زجاجة مربعة بزوايا دائرية", en: "Square bottle, rounded corners" },
  { code: "P39", group: "perfume", image: cat("P39"), ar: "زجاجة مستطيلة ببخاخ ذهبي", en: "Rectangular bottle, gold spray" },
  { code: "P40", group: "perfume", image: cat("P40"), ar: "زجاجة أسطوانية بغطاء أسود", en: "Round straight bottle, black cap" },
  { code: "P41", group: "perfume", image: cat("P41"), ar: "زجاجة بنفسجية بمضخة بيضاء", en: "Purple bottle, white spray bulb" },
  { code: "P42", group: "perfume", image: cat("P42"), ar: "زجاجة سوداء بملصق أبيض", en: "Black bottle, white label" },
  { code: "P43", group: "perfume", image: cat("P43"), ar: "زجاجة زيت بيضاوية بغطاء أسود", en: "Oval oil bottle, black stopper" },
  { code: "P44", group: "perfume", image: cat("P44"), ar: "زجاجة كروية مضلعة بغطاء وردي ذهبي", en: "Ribbed ball bottle, rose gold cap" },
  { code: "P45", group: "perfume", image: cat("P45"), ar: "زجاجة كريستال بسدادة زجاجية", en: "Crystal bottle, glass stopper" },
  { code: "P46", group: "perfume", image: cat("P46"), ar: "زجاجة قطّارة وزجاجة رول، بني", en: "Amber dropper and roll-on bottles" },
  { code: "P47", group: "perfume", image: cat("P47"), ar: "زجاجة قطّارة بنية طويلة", en: "Tall amber dropper bottle" },
  { code: "P48", group: "perfume", image: cat("P48"), ar: "زجاجة قطّارة سوداء مطفية", en: "Matte black dropper bottle" },
  { code: "P49", group: "perfume", image: cat("P49"), ar: "زجاجة باللؤلؤ بغطاء ومضخة وردية", en: "Pearl-trim bottle, pink cap and bulb" },
  { code: "P50", group: "perfume", image: cat("P50"), ar: "زجاجة رول بشكل تاج، ذهبي وردي", en: "Crown roll-on bottle, rose gold" },
  { code: "P51", group: "perfume", image: cat("P51"), ar: "زجاجة طويلة مضلعة، داخل ذهبي أو فضي", en: "Tall cut-glass bottle, gold or silver inside cap", ml: 30 },
  { code: "P52", group: "perfume", image: cat("P52"), ar: "زجاجات بمضخة سوداء، ثلاثة أشكال", en: "Black bulb bottles, three shapes" },
  { code: "P53", group: "perfume", image: cat("P53"), ar: "زجاجة أسطوانية بغطاء كروي", en: "Round bottle, ball cap" },
  { code: "P54", group: "perfume", image: cat("P54"), ar: "زجاجة شفافة بملصق أبيض", en: "Clear bottle, white label" },
  { code: "P55", group: "perfume", image: cat("P55"), ar: "زجاجة بمضخة بيج وملصق مزخرف", en: "Beige pump bottle, patterned label" },
  { code: "P56", group: "perfume", image: cat("P56"), ar: "زجاجة زيت بنية بغطاء أسود", en: "Amber oil bottle, black screw cap" },
  { code: "P57", group: "perfume", image: cat("P57"), ar: "زجاجات زيت بنية، شكلان", en: "Amber oil bottles, two shapes" },
  { code: "P58", group: "perfume", image: cat("P58"), ar: "زجاجة قطّارة بملصق ورقي", en: "Dropper bottle, kraft label" },
  { code: "P59", group: "perfume", image: cat("P59"), ar: "زجاجات قطّارة سوداء بطوق ذهبي وردي", en: "Black dropper bottles, rose gold collar" },
  { code: "D08", group: "dukhoon", image: "/perfume/jars.webp", ar: "علب بأغطية ذهبية منقوشة", en: "Jars with patterned gold lids" },
  { code: "D01", group: "dukhoon", image: cat("D01"), ar: "برطمان زجاج بغطاء ذهبي", en: "Glass jar with gold lid" },
  { code: "D02", group: "dukhoon", image: cat("D02"), ar: "برطمان زجاج بغطاء فضي", en: "Glass jar with silver lid" },
  { code: "D03", group: "dukhoon", image: cat("D03"), ar: "برطمان بني بغطاء خشبي", en: "Amber jar with wooden lid" },
  { code: "D06", group: "dukhoon", image: "/perfume/stock-gold-lid.webp", ar: "علب وزجاجات بأغطية ذهبية", en: "Jars and bottles with gold lids" },
  { code: "D09", group: "dukhoon", image: cat("D09"), ar: "برطمان بني بغطاء أسود", en: "Amber jar, black lid" },
  { code: "D10", group: "dukhoon", image: cat("D10"), ar: "برطمان زجاج واسع بغطاء أسود", en: "Wide glass jar, black lid" },
  { code: "D11", group: "dukhoon", image: cat("D11"), ar: "برطمان زجاج بغطاء زجاجي", en: "Glass pot with glass lid" },
  { code: "D12", group: "dukhoon", image: cat("D12"), ar: "برطمان شفاف بغطاء ذهبي", en: "Clear jar, gold screw lid" },
  { code: "D13", group: "dukhoon", image: cat("D13"), ar: "برطمان أسود بغطاء ذهبي", en: "Black jar, gold lid" },
  { code: "D14", group: "dukhoon", image: cat("D14"), ar: "علبة شفافة واسعة بغطاء أبيض", en: "Wide clear jar, white lid" },
  { code: "D07", group: "dukhoon", image: "/perfume/stock-burner.webp", ar: "مبخرة للدخون", en: "Bukhoor burner", noSize: true },
  { code: "D05", group: "dukhoon", image: cat("D05"), ar: "مبخرة معدنية بغطاء", en: "Metal incense burner with lid", noSize: true },
  { code: "B01", group: "both", image: "/proof/logo-gift-boxes.webp", ar: "علب هدايا بشعارك", en: "Gift boxes with your logo", noSize: true },
  { code: "B02", group: "both", image: "/perfume/logo-stickers.webp", ar: "ملصقات بشعارك", en: "Stickers with your logo", noSize: true },
  { code: "B03", group: "both", image: cat("B03"), ar: "علبة كرتون سادة", en: "Plain kraft box", noSize: true },
  { code: "B04", group: "both", image: cat("B04"), ar: "علب صغيرة بغطاء، عدة ألوان", en: "Small flip-top boxes, several colours", noSize: true },
  { code: "B05", group: "both", image: cat("B05"), ar: "علب هدايا بشريط، رخامي أو أسود", en: "Ribbon gift boxes, marble or black", noSize: true },
  { code: "B06", group: "both", image: cat("B06"), ar: "علبة هدايا برتقالية بشريط أحمر", en: "Orange gift box, red ribbon", noSize: true },
];

/** Boxes and labels come last, after every bottle and jar. */
export const perfumeItems: readonly PerfumeItem[] = [
  ...ownItems.filter((item) => item.group !== "both"),
  ...factoryItems,
  ...ownItems.filter((item) => item.group === "both"),
];

export type PerfumeGroup = "perfume" | "dukhoon";

export const itemsIn = (group: PerfumeGroup) =>
  perfumeItems.filter((item) => item.group === group || item.group === "both");

/** Size filter on the page, in ml or grams. `null` shows everything. */
export const sizeRanges = [
  { id: "10", label: "5 – 10", min: 0, max: 10 },
  { id: "30", label: "15 – 30", min: 11, max: 30 },
  { id: "60", label: "40 – 60", min: 31, max: 60 },
  { id: "100", label: "80 – 200", min: 61, max: Infinity },
] as const;
export type SizeRange = (typeof sizeRanges)[number]["id"];

export function inRange(item: PerfumeItem, id: SizeRange | null): boolean {
  if (!id) return true;
  const range = sizeRanges.find((entry) => entry.id === id)!;
  const amount = item.ml ?? item.g;
  return amount !== undefined && amount >= range.min && amount <= range.max;
}

/** "30 ml · 12.3 × 3 cm", or null when the supplier has not given a size. */
export function itemSize(item: PerfumeItem, lang: "ar" | "en"): string | null {
  const ar = lang === "ar";
  const parts = [
    item.ml ? `${item.ml} ${ar ? "مل" : "ml"}` : "",
    item.g ? `${item.g} ${ar ? "غ" : "g"}` : "",
    item.cm ? `${item.cm[0]} × ${item.cm[1]} ${ar ? "سم" : "cm"}` : "",
  ].filter(Boolean);
  return parts.length ? parts.join(" · ") : null;
}
