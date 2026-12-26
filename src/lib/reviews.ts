/**
 * Public reviews for /reviews.
 *
 * Only `approved: true` quotes ship on the page (and in the JS bundle via the
 * published list). Do not invent Reddit usernames, permalinks, or star ratings.
 * When a real attributed quote is approved, add it here with `approved: true`
 * and optionally `permalink` + `sourceLabel`.
 */

export type ReviewSource = "Client" | "Google" | "Trustpilot" | "WhatsApp" | "Reddit" | "LinkedIn" | "Email";

export type Review = {
  id: string;
  quote: string;
  firstName: string;
  role: string;
  market: string;
  date?: string;
  sourceLabel: ReviewSource;
  /** Official permalink only. Leave unset until a live URL is approved. */
  permalink?: string;
  /** Flip true only for a quote the desk has approved to publish. */
  approved: boolean;
};

export const reviewsIntro = {
  eyebrow: "References",
  title: "Real orders from our desk in China",
  description:
    "See photos of our work and check our licenses on the about page. We only publish reviews from real customers, with their permission.",
  moreLine:
    "Want to talk to a customer? Tell us your market and product. We will share an approved reference when we have one that matches.",
} as const;

/** Only approved rows are rendered. Keep this empty rather than shipping placeholders. */
export const reviews: Review[] = [];

export function publishedReviews(): Review[] {
  return reviews.filter((review) => review.approved);
}
