import type { PublicShopProduct } from "./managed-model";
import { shopMoney } from "./storefront";

export type ProductQuestion = { q: string; a: string };

const clothing = /shirt|shorts|jacket|pants|sweater|hoodie|cardigan|top|coat|jersey|dress|trouser|sweatpants/i;
const jewellery = /ring|necklace|pendant|earring|bracelet/i;
const bag = /bag|backpack|satchel|luggage|suitcase|tote/i;
const list = (items: string[]) => (items.length < 2 ? items.join("") : items.slice(0, -1).join(", ") + " and " + items.at(-1));

/** One line on what to check, by product type. No claim about the item itself. */
function sizeAdvice(title: string, p: PublicShopProduct) {
  const text = title + " " + p.category;
  if (clothing.test(text)) return "Sizes from Chinese makers often run smaller than US sizes. Ask us for the garment measurements in centimetres and compare them with something you already wear.";
  if (jewellery.test(title)) return "Ask us for the measurements and the metal used before you order, especially if you have a skin allergy.";
  if (bag.test(text)) return "Ask us for the inside measurements if you need it to hold a laptop or fit an airline limit.";
  return "Ask us for the exact measurements if it has to fit a certain space.";
}

/** Questions built only from this product's own price, options and rules. */
export function productQuestions(title: string, p: PublicShopProduct): ProductQuestion[] {
  const questions: ProductQuestion[] = [];
  const options = [
    p.sizes.length ? `sizes ${list(p.sizes)}` : "",
    p.colors.length ? `colours ${list(p.colors)}` : "",
  ].filter(Boolean);
  questions.push({
    q: "Which options can I choose?",
    a: (options.length ? `This item is listed in ${options.join(", and in ")}. ` : "No sizes or colours are listed for this item. ") + sizeAdvice(title, p),
  });
  const tier = p.tiers.at(-1);
  questions.push({
    q: "Can I buy it in bulk or resell it?",
    a: tier
      ? `Yes. The listed price is ${shopMoney(p.price)} a piece, and it drops to ${shopMoney(tier.price)} each from ${tier.quantity} pieces. For a larger quantity, send us the number on WhatsApp and we will quote it.`
      : `Yes. The listed price is ${shopMoney(p.price)} a piece, from ${p.moq} ${p.moq === 1 ? "piece" : "pieces"}. For a larger quantity, send us the number on WhatsApp and we will ask the supplier for a better price.`,
  });
  questions.push({
    q: "Can you find something similar?",
    a: "Yes. Send us this page with the change you want, such as another colour, material or size. We look for it in China and give you a price before you decide.",
  });
  return questions;
}
