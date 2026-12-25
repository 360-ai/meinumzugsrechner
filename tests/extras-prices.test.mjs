import assert from "node:assert/strict";
import test from "node:test";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { jiti, detailForm, households } = require("./helpers.cjs");
const { calculateUmzug } = jiti("../lib/calculate.ts");
const { describeVolume } = jiti("../lib/move-logistics.ts");

const flat = households["3 Zimmer"];
/** Mehrpreis einer Änderung am Formular. */
const delta = (change, km = 20, prepare = () => {}) => {
  const before = detailForm(flat, km);
  prepare(before);
  const after = structuredClone(before);
  change(after);
  return calculateUmzug(after).mittelwert - calculateUmzug(before).mittelwert;
};

test("packing, assembly and material cost the same on every distance", () => {
  for (const key of ["einpackservice_komplett", "einpackservice_teilweise", "auspackservice", "moebelmontage", "verpackungsmaterial"]) {
    const change = (f) => { f.extras[key] = true; };
    assert.ok(delta(change) > 50, key);
    assert.ok(Math.abs(delta(change, 20) - delta(change, 700)) <= 1, key);
  }
});

test("storage stays within published prices of 3 to 18 euros per m³ and month", () => {
  const store = (days) => (f) => Object.assign(f.extras, { zwischenlagerung: true, zwischenlagerung_tage: days, zwischenlagerung_m3: 30 });
  const perMonth = (delta(store(60)) - delta(store(30))) / 30;
  assert.ok(perMonth >= 3 && perMonth <= 18, String(perMonth));
});

test("kitchen service grows with the length of the kitchen", () => {
  const prices = ["bis_2m", "2_3m", "3_4m", "ueber_4m"].map((length) =>
    delta((f) => { f.extras.kueche_demo_montage = true; }, 20, (f) => Object.assign(f.inventory.kueche, { kueche_vorhanden: "ja", kueche_laufmeter: length })));
  assert.deepEqual(prices, [...prices].sort((a, b) => a - b));
  assert.equal(new Set(prices).size, 4);
});

test("a furniture lift replaces one staircase, not both", () => {
  const lift = (f) => { f.extras.moebellift = true; };
  const floors = (...sides) => (f) => sides.forEach((side) => Object.assign(f[side], { etage: "4", aufzug: "nein" }));
  const none = delta(lift);
  const one = delta(lift, 20, floors("buildingA"));
  assert.ok(one < none);
  assert.ok(Math.abs(delta(lift, 20, floors("buildingA", "buildingB")) - one) <= 1);
});

test("piano surcharge matches the range named on the website", () => {
  const piano = delta((f) => { f.inventory.sperrgut.klavier = 1; });
  assert.ok(piano >= 150 && piano <= 400, String(piano));
  assert.ok(delta((f) => { f.inventory.sperrgut.fluegel = 1; }) > piano);
});

test("a family flat with 4 rooms is not described as a house", () => {
  assert.equal(describeVolume(55).bandLabel, "4-Zimmer-Wohnung");
  assert.match(describeVolume(55).vehicleLabel, /^2x LKW 7,5t/);
});
