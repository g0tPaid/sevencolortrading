"use client";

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

/** Meta pixel for public marketing pages. Off in Europe unless the visitor turns it on. */
export function MetaPixel() {
  if (usePixelMode() !== "on") return null;
  return (
    <Suspense fallback={null}>
      <PixelEvents />
    </Suspense>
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
