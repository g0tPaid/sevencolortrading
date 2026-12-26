import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { WhatsAppPrefill } from "@/components/layout/whatsapp-prefill";
import { ProofChips } from "@/components/trust/proof-chips";
import { ProofPhotoGrid } from "@/components/trust/real-proof";
import { ReviewCard } from "@/components/trust/review-card";
import { TrustCta } from "@/components/trust/trust-cta";
import { ButtonLink, Container } from "@/components/ui/primitives";
import { googleReviewsUrl } from "@/lib/content";
import { allProofPhotos } from "@/lib/proof-photos";
import { publishedReviews, reviewsIntro } from "@/lib/reviews";
import { reviewsPageJsonLd } from "@/lib/seo";
import { whatsappHref, whatsappPresets } from "@/lib/whatsapp";
import { pages } from "@/lib/route-seo";

export const metadata: Metadata = pages.reviews;

export default function ReviewsPage() {
  const notes = publishedReviews();

  return (
    <>
      <JsonLd data={reviewsPageJsonLd()} />
      <WhatsAppPrefill message={whatsappPresets.reviews} />
      <Container className="pb-10 pt-28 sm:pt-32">
        <p className="section-kicker">{reviewsIntro.eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
          {reviewsIntro.title}
        </h1>
        <p className="mt-4 max-w-2xl text-muted sm:text-lg">{reviewsIntro.description}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href={googleReviewsUrl}>Read our Google reviews</ButtonLink>
          <ButtonLink href={whatsappHref(whatsappPresets.reviews)} variant="secondary">
            Ask for a reference
          </ButtonLink>
        </div>
        <ProofChips className="mt-6 justify-start" />

        <div className="mt-10">
          <ProofPhotoGrid photos={allProofPhotos} />
        </div>

        {notes.length > 0 ? (
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {notes.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        ) : null}

        <div className="glass-card mt-8 rounded-[1.5rem] px-6 py-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <p className="max-w-xl text-sm leading-relaxed text-muted">{reviewsIntro.moreLine}</p>
          <ButtonLink href={whatsappHref(whatsappPresets.reviews)} className="mt-4 sm:mt-0">
            Ask on WhatsApp
          </ButtonLink>
        </div>
      </Container>
      <TrustCta
        title="Ready to start sourcing?"
        description="Send us a product link or photo. Our team replies within 24 hours."
        whatsappMessage={whatsappPresets.reviews}
      />
    </>
  );
}
