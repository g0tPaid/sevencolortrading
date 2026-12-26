import Image from "next/image";
import { ReviewCard } from "@/components/trust/review-card";
import { ButtonLink, Container } from "@/components/ui/primitives";
import { googleReviewsUrl } from "@/lib/content";
import { homeProofPhotos, proofIntro, type ProofPhoto } from "@/lib/proof-photos";
import { publishedReviews, type Review } from "@/lib/reviews";
import { cn } from "@/lib/utils";
import { whatsappHref } from "@/lib/whatsapp";

export function ProofPhotoGrid({
  photos,
  className = "sm:grid-cols-3",
}: {
  photos: ProofPhoto[];
  className?: string;
}) {
  return (
    <ul className={cn("grid grid-cols-2 gap-3 sm:gap-4", className)}>
      {photos.map((photo) => (
        <li key={photo.src}>
          <figure>
            <div className="relative aspect-square overflow-hidden rounded-[1.25rem] border border-line">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 24rem, 50vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-sm text-muted">{photo.caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

/** Homepage proof block. Reviews appear only once approved ones exist. */
export function RealProof({
  photos = homeProofPhotos,
  reviews = publishedReviews(),
}: {
  photos?: ProofPhoto[];
  reviews?: Review[];
}) {
  return (
    <section id="proof" aria-labelledby="proof-heading" className="section-y scroll-mt-28">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-[2fr_3fr] lg:gap-12">
          <div>
            <p className="section-kicker">{proofIntro.eyebrow}</p>
            <h2
              id="proof-heading"
              className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl"
            >
              {proofIntro.title}
            </h2>
            <p className="mt-4 text-muted sm:text-lg">{proofIntro.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={googleReviewsUrl}>Read our Google reviews</ButtonLink>
              <ButtonLink href={whatsappHref(proofIntro.whatsappMessage)} variant="secondary">
                Ask for more photos
              </ButtonLink>
            </div>
          </div>
          <ProofPhotoGrid photos={photos} />
        </div>

        {reviews.length > 0 ? (
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {reviews.slice(0, 3).map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
