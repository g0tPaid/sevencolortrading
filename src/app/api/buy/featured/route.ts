import { NextResponse } from "next/server";
import { catalogEnabled, lookup1688 } from "@/lib/catalog1688/provider";
import { featuredCategories, featuredStore } from "@/lib/catalog1688/featured-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const noStore = { "Cache-Control": "no-store" };
const pending = new Map<string, Promise<boolean>>();

function refresh(category: string) {
  const existing = pending.get(category);
  if (existing) return existing;
  const store = featuredStore();
  if (!store.claim(category)) return null;
  const task = (async () => {
    try {
      const result = await lookup1688({ mode: "keyword", query: category, page: 1 });
      store.save(category, result);
      return true;
    } catch {
      console.warn("Buy catalog category refresh failed", category);
      return false;
    } finally {
      pending.delete(category);
    }
  })();
  pending.set(category, task);
  return task;
}

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  try {
    const store = featuredStore();
    if (params.get("status") === "1") {
      const snapshot = store.snapshot();
      return NextResponse.json({ ok: true, catalogVersion: 3, connected: catalogEnabled(), categories: Object.keys(snapshot?.groups ?? {}).length, products: snapshot?.offers.length ?? 0 }, { headers: noStore });
    }
    const requested = params.get("refresh");
    if (requested !== null) {
      if (!/^[0-9]$/.test(requested)) return NextResponse.json({ ok: false }, { status: 400, headers: noStore });
      if (!catalogEnabled()) return NextResponse.json({ ok: false, catalogVersion: 3 }, { status: 503, headers: noStore });
      const task = refresh(featuredCategories[Number(requested)]);
      const success = task ? await task : true;
      return NextResponse.json({ ok: success, catalogVersion: 3, skipped: !task, products: store.snapshot()?.offers.length ?? 0 }, { status: success ? 200 : 502, headers: noStore });
    }
    // Browsing never waits for refreshes once any genuine listings have been saved.
    let snapshot = store.snapshot();
    if (!snapshot && catalogEnabled()) {
      // Bootstrap at most one category per cold request. Scheduled refreshes fill the rest.
      for (const category of featuredCategories) {
        const task = refresh(category);
        if (task) { await task; break; }
      }
      snapshot = store.snapshot();
    }
    if (!snapshot) return NextResponse.json({ ok: false, catalogVersion: 3, message: "Supplier listings are not available yet. Please try again or submit a product link for sourcing." }, { status: 503, headers: noStore });
    return NextResponse.json({ ok: true, catalogVersion: 3, ...snapshot }, { headers: { "Cache-Control": "public, max-age=60, stale-while-revalidate=300" } });
  } catch {
    console.error("Buy catalog storage unavailable");
    return NextResponse.json({ ok: false, catalogVersion: 3, message: "Supplier listings are temporarily unavailable. You can still submit a product link for sourcing." }, { status: 503, headers: noStore });
  }
}
