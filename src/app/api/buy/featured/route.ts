import { NextResponse } from "next/server";
import { catalogEnabled, lookup1688, catalogFailureCode } from "@/lib/catalog1688/provider";
import { featuredCategories, featuredStore } from "@/lib/catalog1688/featured-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const noStore = { "Cache-Control": "no-store" };
type RefreshResult = { ok: boolean; code?: string };
const pending = new Map<string, Promise<RefreshResult>>();
const failures = new Map<string, string>();

function refresh(category: string) {
  const existing = pending.get(category);
  if (existing) return existing;
  const store = featuredStore();
  if (!store.claim(category)) return null;
  const task = (async (): Promise<RefreshResult> => {
    try {
      const result = await lookup1688({ mode: "keyword", query: category, page: 1 });
      store.save(category, result);
      failures.delete(category);
      return { ok: true };
    } catch (error) {
      const code = catalogFailureCode(error);
      failures.set(category, code);
      console.warn("Buy catalog category refresh failed", category, code);
      return { ok: false, code };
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
      return NextResponse.json({ ok: true, catalogVersion: 4, connected: catalogEnabled(), categories: Object.keys(snapshot?.groups ?? {}).length, products: snapshot?.offers.length ?? 0, failures: [...new Set(failures.values())] }, { headers: noStore });
    }
    const requested = params.get("refresh");
    if (requested !== null) {
      if (!/^[0-9]$/.test(requested)) return NextResponse.json({ ok: false }, { status: 400, headers: noStore });
      if (!catalogEnabled()) return NextResponse.json({ ok: false, catalogVersion: 4 }, { status: 503, headers: noStore });
      const category = featuredCategories[Number(requested)];
      const task = refresh(category);
      const failure = failures.get(category);
      const outcome = task ? await task : failure ? { ok: false, code: failure } : { ok: true };
      return NextResponse.json({ ...outcome, catalogVersion: 4, skipped: !task, products: store.snapshot()?.offers.length ?? 0 }, { status: outcome.ok ? 200 : 502, headers: noStore });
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
    if (!snapshot) return NextResponse.json({ ok: false, catalogVersion: 4, message: "Supplier listings are not available yet. Please try again or submit a product link for sourcing." }, { status: 503, headers: noStore });
    return NextResponse.json({ ok: true, catalogVersion: 4, ...snapshot }, { headers: { "Cache-Control": "public, max-age=60, stale-while-revalidate=300" } });
  } catch {
    console.error("Buy catalog storage unavailable");
    return NextResponse.json({ ok: false, catalogVersion: 4, message: "Supplier listings are temporarily unavailable. You can still submit a product link for sourcing." }, { status: 503, headers: noStore });
  }
}
