import assert from "node:assert/strict";
import test from "node:test";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const Module = require("node:module");
const originalResolve = Module._resolveFilename;

Module._resolveFilename = function resolveAlias(request, parent, isMain, options) {
  if (typeof request === "string" && request.startsWith("@/")) {
    request = path.join(process.cwd(), request.slice(2));
  }
  return originalResolve.call(this, request, parent, isMain, options);
};

const jiti = require("jiti")(path.join(process.cwd(), "tests", "jiti-entry.cjs"));
const {
  describeRoomSelection,
  describeVolume,
  estimateQuickMoveVolume,
} = jiti("../lib/move-logistics.ts");

test("describes move volume with everyday comparisons", () => {
  const description = describeVolume(32);

  assert.equal(description.bandLabel, "3-Zimmer-Wohnung");
  assert.equal(description.cartonRange, "ca. 50 bis 75 Kartons plus Möbel");
  assert.equal(description.vehicleLabel, "1x LKW 7,5t oder 2x Transporter 3,5t");
});

test("quick volume estimate increases for larger households", () => {
  const single = estimateQuickMoveVolume({
    wohnflaecheM2: 70,
    zimmer: 3,
    haushaltGroesse: "1",
  });
  const family = estimateQuickMoveVolume({
    wohnflaecheM2: 70,
    zimmer: 3,
    haushaltGroesse: "3_4",
  });

  assert.ok(family > single);
  assert.ok(family >= 30);
});

test("describes selected room counts with concrete examples", () => {
  const description = describeRoomSelection(4);

  assert.equal(description.volumeM3, 48);
  assert.equal(description.example, "Familienwohnung mit mehreren Schränken");
  assert.equal(description.details, "Wohnzimmer, Schlafzimmer, 1 bis 2 Kinder- oder Arbeitszimmer, Keller oft relevant");
});
