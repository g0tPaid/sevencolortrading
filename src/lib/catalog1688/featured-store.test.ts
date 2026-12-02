import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { openFeaturedStore, featuredCategories } from "./featured-store";
import type { CatalogResult } from "./model";

function fixture(ids: string[]): CatalogResult {
  return { offers: ids.map(id => ({ id, title: "Test fixture", url: "https://detail.1688.com/offer/" + id + ".html" })), page: 1, hasMore: false, rates: {}, fetchedAt: new Date().toISOString() };
}

test("snapshots survive restart, deduplicate, interleave and preserve old listings after failure", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "buy-catalog-"));
  const file = path.join(dir, "catalog.sqlite");
  const [a,b] = featuredCategories;
  const now = Date.now();
  try {
    const first = openFeaturedStore(file);
    try {
      assert.equal(first.snapshot(), null);
      assert.equal(first.claim(a, now), true);
      assert.equal(first.claim(a, now), false);
      first.save(a, fixture(["100001","100002"]), now);
      first.save(b, fixture(["100003","100001","100004"]), now);
      assert.throws(() => first.save(a, fixture([]), now));
    } finally { first.close(); }
    const second = openFeaturedStore(file);
    try {
      assert.deepEqual(second.snapshot()?.offers.map(o => o.id), ["100001","100003","100002","100004"]);
      assert.equal(second.claim(a, now + 12 * 3600000), false);
      assert.equal(second.claim(a, now + 24 * 3600000), true);
      // Simulate a failed refresh: claim persists, but successful data remains.
      assert.equal(second.claim(a, now + 24 * 3600000 + 1), false);
      assert.equal(second.snapshot()?.offers.length, 4);
    } finally { second.close(); }
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
