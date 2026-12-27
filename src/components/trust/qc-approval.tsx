import Image from "next/image";
import { ButtonLink, Container } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

const photos = [
  { src: "/proof/logo-headphones.webp", label: "Product" },
  { src: "/proof/logo-gift-boxes.webp", label: "Boxes" },
  { src: "/proof/carton-weighing.webp", label: "Weight" },
] as const;

/**
 * A picture of the approval screen customers see on their private page.
 * It copies the real wording and colors, but it is an example and nothing in it can be pressed.
 */
export function QcApprovalPicture({ className }: { className?: string }) {
  return (
    <figure className={cn("mx-auto w-full max-w-[21rem]", className)}>
      <div
        role="img"
        aria-label="Example of a customer's private page: three quality check photos, a green button to approve and ship, and a red button to report an issue."
        className="rounded-[2.5rem] border border-black/10 bg-[#17171a] p-2.5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)]"
      >
        <div aria-hidden className="overflow-hidden rounded-[2rem] bg-[#f6f5f7] text-[#241f22]">
          <div className="flex items-center gap-2 border-b border-[#e6e4e9] bg-white px-4 py-3">
            <Image src="/seven-color-mark-128.png" alt="" width={24} height={24} />
            <span className="text-sm font-semibold">Your private page</span>
          </div>
          <div className="p-3">
            <div className="rounded-2xl border border-[#e0dfe3] bg-white p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold">Example order</span>
                <span className="rounded-full bg-[#fff2dc] px-2.5 py-1 text-[11px] font-bold text-[#925309]">
                  Awaiting QC approval
                </span>
              </div>
              <p className="mt-3 text-[13px] leading-snug text-[#635a60]">
                Our team has inspected your products. Please review them before shipment.
              </p>
              <p className="mt-3 text-sm font-bold text-[#774356]">QC photos (3)</p>
              <div className="mt-1.5 grid grid-cols-3 gap-2">
                {photos.map((photo) => (
                  <span key={photo.src} className="block">
                    <span className="relative block aspect-square overflow-hidden rounded-[10px] bg-[#f2f2f4]">
                      <Image src={photo.src} alt="" fill sizes="96px" className="object-cover" />
                    </span>
                    <span className="mt-1 block text-center text-[11px] text-[#635a60]">
                      {photo.label}
                    </span>
                  </span>
                ))}
              </div>
              <span className="mt-3 block rounded-full bg-[#087e37] px-3 py-2.5 text-center text-[13px] font-bold text-white">
                ✓ Approve &amp; proceed to shipment
              </span>
              <span
                className="mt-2 block rounded-full bg-white px-3 py-2.5 text-center text-[13px] font-bold text-[#b21c37]"
                style={{ border: "1px solid #d02b47" }}
              >
                Report an issue
              </span>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-sm text-muted">
        Example of the approval screen
      </figcaption>
    </figure>
  );
}

const points = [
  ["We check it", "Your goods arrive at our China warehouse and we photograph them."],
  ["You look", "The photos appear on your private page. Open it on any phone."],
  ["You decide", "Approve and we ship. Report an issue and the order stays on hold."],
] as const;

export function QcApprovalSection({
  action,
  className,
}: {
  action?: { href: string; label: string };
  className?: string;
}) {
  return (
    <section aria-labelledby="qc-approval-heading" className={className}>
      <div className="grid items-center gap-10 lg:grid-cols-[3fr_2fr] lg:gap-12">
        <div>
          <h2
            id="qc-approval-heading"
            className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl"
          >
            Nothing ships until you approve it
          </h2>
          <p className="mt-4 max-w-xl text-muted sm:text-lg">
            On every sourcing order, you see photos of your real goods first. Your order leaves
            China only after you say yes.
          </p>
          <ol className="mt-6 max-w-xl divide-y divide-line border-y border-line">
            {points.map(([title, text]) => (
              <li key={title} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-4">
                <span className="font-display text-lg font-semibold text-ink">{title}</span>
                <span className="text-muted">{text}</span>
              </li>
            ))}
          </ol>
          {action ? (
            <div className="mt-6">
              <ButtonLink href={action.href}>{action.label}</ButtonLink>
            </div>
          ) : null}
        </div>
        <QcApprovalPicture />
      </div>
    </section>
  );
}

/** Homepage version, with its own page width. */
export function QcApprovalBand() {
  return (
    <Container className="section-y">
      <QcApprovalSection action={{ href: "/pricing", label: "See our prices" }} />
    </Container>
  );
}
