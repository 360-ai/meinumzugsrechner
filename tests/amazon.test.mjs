import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";

const { jiti } = createRequire(import.meta.url)("./helpers.cjs");
const { AMAZON_PARTNER_ID, AMAZON_PRODUCTS, cartonSetRange, cartonSets } = jiti("../lib/amazon.ts");
const { describeVolume } = jiti("../lib/move-logistics.ts");

test("carton sets round up to full 25-packs", () => {
  assert.deepEqual([0, 1, 25, 26, 75].map(cartonSets), [1, 1, 1, 2, 3]);
});

test("carton set range follows the volume description", () => {
  const ranges = [5, 12, 20, 34, 50, 65, 90].map((m3) => cartonSetRange(describeVolume(m3).cartonRange));
  assert.deepEqual(ranges, ["1 Set", "1 bis 2 Sets", "2 bis 3 Sets", "2 bis 3 Sets", "3 bis 5 Sets", "4 bis 6 Sets", null]);
});

test("every product link carries the partner id", () => {
  for (const p of Object.values(AMAZON_PRODUCTS)) assert.equal(new URL(p.href).searchParams.get("tag"), AMAZON_PARTNER_ID);
});
