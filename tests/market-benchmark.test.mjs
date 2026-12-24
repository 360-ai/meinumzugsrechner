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
const { estimateMarketBenchmark } = jiti("../lib/market-benchmark.ts");

test("retains the provisional local three-room model anchor", () => {
  const result = estimateMarketBenchmark({
    bundesland: "HE",
    wohnflaecheM2: 75,
    zimmer: 3,
    haushaltGroesse: "2",
    km: 42,
  });

  assert.equal(result.distanceClass, "local");
  assert.equal(result.sizeClass, "3_rooms");
  assert.deepEqual([result.korridorUnten, result.korridorOben], [900, 1500]);
  assert.equal(result.volumenM3Schaetzung, 34.1);
});

test("raises the benchmark for regional distance and larger households", () => {
  const local = estimateMarketBenchmark({
    bundesland: "HE",
    wohnflaecheM2: 75,
    zimmer: 3,
    haushaltGroesse: "2",
    km: 42,
  });
  const regionalFamily = estimateMarketBenchmark({
    bundesland: "HE",
    wohnflaecheM2: 75,
    zimmer: 3,
    haushaltGroesse: "3_4",
    km: 120,
  });

  assert.equal(regionalFamily.distanceClass, "regional");
  assert.ok(regionalFamily.korridorUnten > local.korridorUnten);
  assert.ok(regionalFamily.korridorOben > local.korridorOben);
  assert.equal(regionalFamily.helfer, 3);
});
