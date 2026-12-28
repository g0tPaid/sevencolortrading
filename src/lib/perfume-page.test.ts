import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { itemSize, itemsIn, perfumeItems } from "./perfume-catalogue";
import { perfumeMessage } from "./perfume-page";

test("every item has its own code and a photo that exists", () => {
  assert.equal(new Set(perfumeItems.map((item) => item.code)).size, perfumeItems.length);
  for (const item of perfumeItems) assert.ok(existsSync(`public${item.image}`), item.image);
});

test("boxes and labels are in both groups and every item is in at least one", () => {
  const codes = (group: "perfume" | "dukhoon") => itemsIn(group).map((item) => item.code);
  assert.ok(codes("perfume").includes("B01") && codes("dukhoon").includes("B01"));
  assert.equal(new Set([...codes("perfume"), ...codes("dukhoon")]).size, perfumeItems.length);
});

test("size shows only what the supplier gave", () => {
  const find = (code: string) => perfumeItems.find((item) => item.code === code)!;
  assert.equal(itemSize(find("P24"), "en"), "30 ml · 12.3 × 3 cm");
  assert.equal(itemSize(find("P16"), "ar"), "100 مل");
  assert.equal(itemSize(find("P01"), "en"), null);
});

test("the WhatsApp message names the code and size of each chosen item", () => {
  const text = perfumeMessage("en", { items: ["P24", "D07"], quantity: "50", logo: false });
  assert.match(text, /- P24 Tall cut-glass bottle, clear cap \(30 ml · 12\.3 × 3 cm\)/);
  assert.match(text, /- D07 Bukhoor burner\n/);
  assert.match(perfumeMessage("ar", { items: ["P16"], quantity: null, logo: false }), /P16 .*100 ml/);
});
