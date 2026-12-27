"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { isWhatsAppClickHref } from "@/lib/ga";
import {
  PIXEL_CHOICE_EVENT,
  canTrackAddress,
  loadMetaPixel,
  pauseMetaPixel,
  readPixelMode,
  savePixelChoice,
  type PixelChoice,
  type PixelMode,
} from "@/lib/meta-pixel";

function usePixelMode(): PixelMode | null {
  const [mode, setMode] = useState<PixelMode | null>(null);
  useEffect(() => {
    setMode(readPixelMode());
    const onChoice = (event: Event) =>
      setMode((event as CustomEvent<PixelChoice>).detail === "yes" ? "on" : "off");
    window.addEventListener(PIXEL_CHOICE_EVENT, onChoice);
    return () => window.removeEventListener(PIXEL_CHOICE_EVENT, onChoice);
  }, []);
  return mode;
}

function PixelEvents() {
  const pathname = usePathname();
  const search = useSearchParams()?.toString() ?? "";

  useEffect(() => {
    if (!canTrackAddress(pathname, search)) {
      pauseMetaPixel();
      return;
    }
    loadMetaPixel();
    window.fbq?.("track", "PageView");
  }, [pathname, search]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.type === "auxclick" && event.button !== 1) return;
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(link instanceof HTMLAnchorElement) || !isWhatsAppClickHref(link.href)) return;
      if (canTrackAddress(window.location.pathname, window.location.search)) window.fbq?.("track", "Contact");
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
      pauseMetaPixel();
    };
  }, []);

  return null;
}

/** Meta pixel for public marketing pages. European visitors are asked first. */
export function MetaPixel() {
  const mode = usePixelMode();
  if (mode === "on") {
    return (
      <Suspense fallback={null}>
        <PixelEvents />
      </Suspense>
    );
  }
  if (mode !== "ask") return null;
  return (
    <section aria-label="Facebook ad cookies" className="sc-cookie">
      <p className="text-sm leading-relaxed text-ink">
        Can we use Facebook cookies to measure our ads and show you ones that fit?{" "}
        <Link href="/shop/policies/privacy" className="underline underline-offset-2">
          Privacy
        </Link>
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {(["no", "yes"] as const).map((choice) => (
          <button
            key={choice}
            type="button"
            onClick={() => savePixelChoice(choice)}
            className="min-h-11 rounded-full border border-line bg-canvas px-4 text-sm font-semibold text-ink hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {choice === "no" ? "No thanks" : "Yes, allow"}
          </button>
        ))}
      </div>
    </section>
  );
}

/** Lets any visitor change their mind, shown on the privacy page. */
export function MetaPixelChoice() {
  const mode = usePixelMode();
  if (!mode) return null;
  const on = mode === "on";
  return (
    <div className="mt-4 flex flex-wrap items-center gap-3">
      <p role="status" className="text-sm">
        Facebook cookies are <strong>{on ? "on" : "off"}</strong> in this browser.
      </p>
      <button
        type="button"
        onClick={() => savePixelChoice(on ? "no" : "yes")}
        className="min-h-11 rounded-full border border-line px-4 text-sm font-semibold hover:border-ink"
      >
        {on ? "Turn off" : "Turn on"}
      </button>
    </div>
  );
}
