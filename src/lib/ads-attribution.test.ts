import test from "node:test";
import assert from "node:assert/strict";
import { withAdsReference } from "./ads-attribution";

const reference = "A".repeat(70);
test("adds only one reference while preserving original message", () => {
  const base = "https://wa.me/8618059262730?text=Hello";
  const href = withAdsReference(base, reference);
  assert.equal(new URL(href).searchParams.get("text"), "Hello\n\n[SC-Ads:" + reference + "]");
  assert.equal(withAdsReference(href, reference), href);
});
test("does not modify other businesses or invalid reference values", () => {
  for (const link of ["https://wa.me/123456789", "https://evil.example/wa.me/8618059262730", "https://example.com/"]) assert.equal(withAdsReference(link, reference), link);
  const company = "https://wa.me/8618059262730";
  assert.equal(withAdsReference(company, "bad"), company);
});
