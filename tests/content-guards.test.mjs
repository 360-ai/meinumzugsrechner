import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import test from "node:test";

const { jiti } = createRequire(import.meta.url)("./helpers.cjs");
const { CITIES, estimateRoadKm, exampleRoutes, nearestCities, getCityBySlug } = jiti("../lib/city-data.ts");
const { TABLE_DISTANCES, priceRows } = jiti("../lib/price-table.ts");
const { default: sitemap } = jiti("../app/sitemap.ts");

function sources(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const file = path.join(dir, e.name);
    return e.isDirectory() ? sources(file) : /\.tsx?$/.test(e.name) ? [file] : [];
  });
}
const files = [...["app", "components", "lib"].flatMap(sources), "public/llms.txt"];

test("site copy contains no en or em dashes", () => {
  const hits = files.filter((f) => /[–—]/.test(readFileSync(f, "utf8")));
  assert.deepEqual(hits, []);
});

test("internal links point to existing pages", () => {
  const pages = new Set(sitemap().map((e) => new URL(e.url).pathname));
  const missing = [];
  for (const file of files) {
    for (const [, href] of readFileSync(file, "utf8").matchAll(/href(?:=|: )"(\/[^"#?]*)/g)) {
      if (/\.\w+$/.test(href)) {
        if (!existsSync(path.join("public", href))) missing.push(`${file}: ${href}`);
      } else if (!pages.has(href)) missing.push(`${file}: ${href}`);
    }
  }
  assert.deepEqual(missing, []);
});

test("llms.txt price table matches the calculation model", () => {
  const text = readFileSync("public/llms.txt", "utf8");
  for (const row of priceRows()) assert.ok(text.includes(`| ${row.label}, ${row.flaeche} m² | ${row.ranges.join(" | ")} |`), row.label);
});

test("price table rises with size and distance", () => {
  const rows = priceRows(undefined, TABLE_DISTANCES.map((d) => d.km));
  const low = (range) => Number(range.split(" ")[0].replaceAll(".", ""));
  rows.forEach((row, i) => {
    assert.ok(low(row.ranges[0]) < low(row.ranges[1]) && low(row.ranges[1]) < low(row.ranges[2]), row.label);
    if (i) row.ranges.forEach((r, k) => assert.ok(low(r) > low(rows[i - 1].ranges[k])));
  });
});

test("city distances are plausible", () => {
  const km = (a, b) => estimateRoadKm(getCityBySlug(a), getCityBySlug(b));
  // Straßenkilometer laut Routenplaner, Toleranz 15 %.
  for (const [a, b, real] of [["berlin", "hamburg", 289], ["berlin", "muenchen", 585], ["koeln", "frankfurt", 190], ["kiel", "muenchen", 870], ["stuttgart", "dresden", 510]]) {
    assert.ok(Math.abs(km(a, b) - real) / real < 0.15, `${a} ${b}: ${km(a, b)} statt ${real}`);
  }
  for (const city of CITIES) {
    assert.ok(exampleRoutes(city).every((r) => r.km > 50 && r.target.slug !== city.slug));
    assert.equal(new Set(nearestCities(city, 6).map((c) => c.slug)).size, 6);
  }
});
