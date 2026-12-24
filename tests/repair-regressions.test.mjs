import assert from "node:assert/strict";
import test from "node:test";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const Module = require("node:module");
const originalResolve = Module._resolveFilename;
Module._resolveFilename = function (request, parent, isMain, options) {
  if (request.startsWith("@/")) request = path.join(process.cwd(), request.slice(2));
  return originalResolve.call(this, request, parent, isMain, options);
};
const jiti = require("jiti")(path.join(process.cwd(), "tests", "jiti-entry.cjs"));
const { getDefaultForm } = jiti("../lib/form-defaults.ts");
const { prepareDetailForm } = jiti("../lib/detail-form.ts");
const { calculateUmzug } = jiti("../lib/calculate.ts");
const { estimateTruckTrips, describeVolume } = jiti("../lib/move-logistics.ts");
const { getExportSections, buildMailtoLink } = jiti("../lib/export-summary.ts");

function quickForm() {
  const form = getDefaultForm();
  form.distance.km = 50;
  form.distance.umzugsdatum = "2026-10-14";
  form.summary.quickEstimate = { wohnflaecheM2: 75, zimmer: 3, haushaltGroesse: "2" };
  return form;
}

test("switching from stored quick data uses detailed inventory and preserves the source", () => {
  const saved = quickForm();
  saved.inventory.schlafzimmer.bett_doppel = 1;
  const detail = prepareDetailForm(JSON.parse(JSON.stringify(saved)));
  assert.equal(detail.summary.quickEstimate, undefined);
  assert.ok(saved.summary.quickEstimate);
  assert.equal(detail.inventory.schlafzimmer.bett_doppel, 1);
  const before = calculateUmzug(detail);
  detail.inventory.sperrgut.klavier = 8;
  const after = calculateUmzug(prepareDetailForm(detail));
  assert.ok(after.korridorOben > before.korridorOben);
  assert.ok(after.meta.volumenM3Schaetzung > before.meta.volumenM3Schaetzung);
});

test("same-city export keeps the target building access and shares only location", () => {
  const form = getDefaultForm();
  form.buildingA.stadtOrt = "Frankenberg";
  form.buildingA.aufzug = "ja";
  form.buildingB.stadtOrt = "stale location";
  form.buildingB.etage = "4";
  form.buildingB.aufzug = "nein";
  form.buildingB.parkentfernung = "50plus";
  const lines = getExportSections(form)[0].lines;
  const target = lines.slice(lines.indexOf("Gebäude B / Einzug")).join("\n");
  assert.match(target, /Ort: Frankenberg/);
  assert.match(target, /Etage: 4\. OG/);
  assert.match(target, /Aufzug: Nein/);
  assert.match(target, /über 50 m/);
  assert.doesNotMatch(target, /stale location/);
});

test("different-city export preserves the destination location", () => {
  const form = getDefaultForm();
  form.buildingA.stadtOrt = "Frankenberg";
  form.buildingB.gleicheStadt = false;
  form.buildingB.stadtOrt = "Berlin";
  form.buildingB.bundesland = "BE";
  assert.match(getExportSections(form)[0].lines.join("\n"), /Ort: Berlin, Berlin/);
});

test("email contains standalone appliances and all shared PDF sections", () => {
  const form = getDefaultForm();
  form.inventory.kueche.kueche_vorhanden = "nein";
  form.inventory.kueche.kuehlschrank = "standard";
  form.inventory.kueche.waschmaschine = 1;
  form.inventory.kueche.trockner = 1;
  const url = buildMailtoLink(form, calculateUmzug(form), "mailto:test@example.com?subject=old");
  assert.ok(url.startsWith("mailto:test@example.com?"));
  const body = new URL(url).searchParams.get("body");
  assert.match(body, /Kühlschrank: Standard/);
  assert.match(body, /Waschmaschine: 1x/);
  assert.match(body, /Trockner: 1x/);
  for (const section of getExportSections(form)) {
    assert.ok(body.includes([section.title, ...section.lines].join("\n")));
  }
  assert.doesNotMatch(body, /hänge ich|Rückfrage sollte/);
});

test("quick exports mark unasked details as unknown instead of exporting defaults", () => {
  const form = quickForm();
  const sections = getExportSections(form);
  const text = sections.flatMap(s => s.lines).join("\n");
  assert.match(text, /Wohnfläche: 75 m²/);
  assert.match(text, /Distanz: 50 km/);
  assert.match(text, /Umzugsdatum: nicht erfasst/);
  assert.match(text, /Zusatzleistungen: nicht erfasst/);
  assert.doesNotMatch(text, /2026-10-14|Erdgeschoss|Aufzug: Ja|Waschmaschine: 0|Keine Zusatzleistungen/);
  const url = new URL(buildMailtoLink(form, calculateUmzug(form)));
  assert.equal(url.searchParams.get("subject"), "Umzugsanfrage: erste Kostenschätzung");
  assert.doesNotMatch(url.searchParams.get("body"), /2026-10-14|Erdgeschoss/);
});

for (const capacity of [10, 16, 35, 50]) {
  test(`truck capacity ${capacity} respects fractional overflow`, () => {
    const exact = estimateTruckTrips(capacity).find(e => e.truck.m3 === capacity);
    const overflow = estimateTruckTrips(capacity + 0.1).find(e => e.truck.m3 === capacity);
    assert.equal(exact.fahrten, 1);
    assert.equal(overflow.fahrten, 2);
    assert.equal(overflow.fitsOneTrip, false);
  });
}

test("volume explanation never recommends a 16 m³ truck for 16.4 m³ in one trip", () => {
  assert.doesNotMatch(describeVolume(16.4).vehicleLabel, /1x Transporter 3,5t/);
  assert.match(describeVolume(16.4).vehicleLabel, /1x LKW 7,5t/);
});
