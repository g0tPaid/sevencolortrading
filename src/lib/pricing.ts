/**
 * Every public sourcing price and storage limit lives here.
 * Pages, FAQs and guides read these values, so change a number once.
 */
export const sourcingFee = {
  percent: 5,
} as const;

export const storage = {
  freeMonths: 3,
  winnerFeeUsd: 39,
} as const;

export const INSPECTION_USD_PER_DAY = 110;

export function sourcingFeeFor(productValueUsd: number) {
  return (productValueUsd * sourcingFee.percent) / 100;
}

/** One sentence for guides and FAQs. */
export const sourcingFeeSentence = `Our sourcing fee is ${sourcingFee.percent}% of the product value, with no minimum fee.`;

export const separateCostsSentence =
  "Product, shipping, duty and tax are separate, and we quote them before you pay.";

export const pricingFaqs = [
  {
    q: `What is the ${sourcingFee.percent}% charged on?`,
    a: `On the value of the products you buy through us. It is not charged on shipping, duty or tax, and there is no minimum fee.`,
  },
  {
    q: "Can I still start with 1 piece?",
    a: "Yes, when the supplier allows it. We have no minimum order and no minimum fee. Some factories set their own minimum.",
  },
  {
    q: "What happens after the free storage ends?",
    a: `If the product is selling, you pay USD ${storage.winnerFeeUsd} once for that product and its storage stays free. If it is not selling, we agree the next step with you first.`,
  },
  {
    q: "What if I find a problem in the QC photos?",
    a: "Press Report an issue on your private page and describe it. The order stays on hold while we talk to the supplier and agree the next step with you.",
  },
  {
    q: "Is the photo check the same as a formal inspection?",
    a: `No. The photo check is part of our service. A formal inspection puts an inspector at the factory or warehouse for USD ${INSPECTION_USD_PER_DAY} per day, and suits larger orders.`,
  },
] as const;
