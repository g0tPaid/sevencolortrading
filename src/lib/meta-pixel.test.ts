import test from "node:test";
import assert from "node:assert/strict";
import { canTrackAddress, pixelMode } from "./meta-pixel";

test("stays off for European and unknown visitors, and loads for others", () => {
  assert.equal(pixelMode({ timeZone: "America/New_York" }), "on");
  assert.equal(pixelMode({ timeZone: "Asia/Dubai", country: "AE" }), "on");
  assert.equal(pixelMode({ timeZone: "Europe/London" }), "off");
  assert.equal(pixelMode({ timeZone: "America/New_York", country: "DE" }), "off");
  assert.equal(pixelMode({}), "off");
});
test("a visitor's own choice wins, and a browser privacy signal means no", () => {
  assert.equal(pixelMode({ choice: "yes", country: "DE" }), "on");
  assert.equal(pixelMode({ choice: "no", timeZone: "America/New_York" }), "off");
  assert.equal(pixelMode({ privacySignal: true, timeZone: "America/New_York" }), "off");
});
test("never sends addresses that can hold personal details", () => {
  assert.equal(canTrackAddress("/", ""), true);
  assert.equal(canTrackAddress("/shop/lamp", "?utm_source=fb&fbclid=abc&gclid=1"), true);
  assert.equal(canTrackAddress("/tracking-tips", ""), true);
  for (const [path, query] of [["/track", ""], ["/track/LB123", ""], ["/shopify-connect", ""], ["/contact", "?email=a@b.c"], ["/", "?text=hello"]]) {
    assert.equal(canTrackAddress(path, query), false);
  }
});
