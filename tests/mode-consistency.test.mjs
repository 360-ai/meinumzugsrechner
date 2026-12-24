import assert from "node:assert/strict";
import test from "node:test";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { jiti, detailForm, households } = require("./helpers.cjs");
const { calculateUmzug } = jiti("../lib/calculate.ts");
const { estimateMarketBenchmark } = jiti("../lib/market-benchmark.ts");
const { isNationwideHoliday } = jiti("../lib/holidays.ts");
const { describeRoomSelection, describeVolume } = jiti("../lib/move-logistics.ts");

const middle = (r) => (r.korridorUnten + r.korridorOben) / 2;

for (const [name, household] of Object.entries(households)) {
  test(`detail estimate stays inside the quick corridor: ${name}`, () => {
    for (const bundesland of ["HE", "BY", "SN"]) {
      for (const km of [10, 20, 50, 200, 500, 800]) {
        const quick = estimateMarketBenchmark({ bundesland, km, ...household.quick });
        const detail = middle(calculateUmzug(detailForm(household, km, bundesland)));
        assert.ok(detail >= quick.korridorUnten && detail <= quick.korridorOben,
          `${bundesland} ${km} km: ${detail} outside ${quick.korridorUnten} to ${quick.korridorOben}`);
      }
    }
  });
}

test("difficult access raises both working time and price", () => {
  const easy = detailForm(households["3 Zimmer"], 20);
  const hard = detailForm(households["3 Zimmer"], 20);
  hard.buildingA.aufzug = "nein";
  hard.buildingA.etage = "4";
  const a = calculateUmzug(easy), b = calculateUmzug(hard);
  assert.ok(b.meta.zeitStunden > a.meta.zeitStunden);
  assert.ok(b.korridorUnten > a.korridorUnten);
});

test("insurance depends on goods, not on the length of the trip", () => {
  const delta = (km) => {
    const without = detailForm(households["3 Zimmer"], km);
    const withIt = detailForm(households["3 Zimmer"], km);
    withIt.extras.transportversicherung = true;
    return calculateUmzug(withIt).mittelwert - calculateUmzug(without).mittelwert;
  };
  assert.ok(Math.abs(delta(20) - delta(700)) <= 1);
  assert.ok(delta(20) > 50);
});

test("nationwide holidays use the holiday rate", () => {
  for (const d of ["2027-01-01", "2027-03-26", "2027-03-29", "2027-05-06", "2027-05-17", "2027-10-03", "2027-12-26"]) assert.ok(isNationwideHoliday(d), d);
  for (const d of ["2027-03-16", "2027-03-28", "2027-12-24"]) assert.ok(!isNationwideHoliday(d), d);
});

test("room selection and volume description name the same flat size", () => {
  for (const rooms of [1, 2, 3, 4]) {
    assert.equal(describeVolume(describeRoomSelection(rooms).volumeM3).bandLabel, `${rooms}-Zimmer-Wohnung`);
  }
});
