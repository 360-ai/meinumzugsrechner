import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import helpers from "./helpers.cjs";

const { homeSizeRows } = helpers.jiti("../lib/move-logistics.ts");
const { KARTONRECHNER_FAQS, LKW_RECHNER_FAQS } = helpers.jiti("../lib/tool-faq.ts");
const rows = homeSizeRows();
const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");

test("Tabellenwerte je Wohnungsgröße", () => {
  assert.deepEqual(rows.map((r) => r.cartonRange), ["20 bis 35", "35 bis 55", "50 bis 75", "75 bis 110", "100 bis 140"]);
  assert.deepEqual(rows.map((r) => r.oneTrip), ["Transporter 3,5t", "LKW 7,5t", "LKW 7,5t", "LKW 12t", null]);
  assert.deepEqual(rows.map((r) => r.classBTrips), [1, 2, 3, 3, 4]);
});

test("Texte nennen dieselben Zahlen wie die Tabelle", () => {
  const page = read("app/kartonrechner/page.tsx");
  assert.ok(page.includes(`etwa ${rows[1].cartonRange} Umzugskartons`) && page.includes(rows[2].cartonRange));
  assert.ok(KARTONRECHNER_FAQS[0].answer.includes(rows[2].cartonRange));
  assert.ok(KARTONRECHNER_FAQS[1].answer.includes(rows[1].cartonRange));
  for (const row of rows.slice(0, 4)) assert.ok(LKW_RECHNER_FAQS[0].answer.includes(`${row.volumeM3} m³`));
});
