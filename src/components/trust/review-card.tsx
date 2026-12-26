import { ArrowUpRight } from "lucide-react";
import type { Review } from "@/lib/reviews";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="glass-card flex flex-col rounded-[1.5rem] p-6 sm:p-7">
      <blockquote className="flex-1 text-base leading-relaxed text-ink">“{review.quote}”</blockquote>
      <footer className="mt-6 flex items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-ink">{review.firstName}</p>
          <p className="mt-0.5 text-xs text-muted">
            {[review.role, review.market, review.date].filter(Boolean).join(" · ")}
          </p>
        </div>
        {review.permalink ? (
          <a
            href={review.permalink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-muted underline-offset-4 hover:text-ink hover:underline"
          >
            {review.sourceLabel}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
        ) : (
          <span className="text-xs text-muted">{review.sourceLabel}</span>
        )}
      </footer>
    </article>
  );
}
