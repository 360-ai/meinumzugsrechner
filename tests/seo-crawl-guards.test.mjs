import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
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
const { default: robots } = jiti("../app/robots.ts");
const { default: sitemap } = jiti("../app/sitemap.ts");
const { articleAndBreadcrumbSchema } = jiti("../lib/schema.ts");
const { SITE_CONTENT_DATE } = jiti("../lib/site.ts");

test("robots excludes Cloudflare internal helper endpoints from crawl", () => {
  const rules = robots().rules.find(rule => rule.userAgent === "*");
  assert.ok(rules.disallow.includes("/cdn-cgi/"));
  assert.ok(rules.disallow.includes("/home/"));
  assert.equal(rules.allow, "/");
  assert.equal(new URL(robots().sitemap).pathname, "/sitemap.xml");
});

test("headers prevent Cloudflare HTML transforms while keeping immutable assets cached", () => {
  const headers = readFileSync("public/_headers", "utf8");

  assert.match(
    headers,
    /^\/\r?\n\s+Cache-Control:\s*public, max-age=0, must-revalidate, no-transform/m,
  );
  assert.match(
    headers,
    /^\/\*\/\r?\n\s+Cache-Control:\s*public, max-age=0, must-revalidate, no-transform/m,
  );
  assert.match(
    headers,
    /^\/_next\/static\/\*\r?\n\s+Cache-Control:\s*public,max-age=31536000,immutable/m,
  );
});


test("sitemap contains unique canonical routes with the shared content date", () => {
  const entries = sitemap();
  assert.ok(entries.length > 90);
  assert.equal(new Set(entries.map(e => e.url)).size, entries.length);
  for (const entry of entries) {
    assert.ok(entry.url.endsWith("/"));
    assert.ok(!["/home/", "/ergebnis/"].includes(new URL(entry.url).pathname));
    assert.equal(entry.lastModified, SITE_CONTENT_DATE);
  }
});

test("article schema uses the shared content date unless a date is supplied", () => {
  const args = {path:"/ratgeber/test/", headline:"Test", description:"Test", categoryPath:"/ratgeber/", categoryName:"Ratgeber"};
  const article = articleAndBreadcrumbSchema(args)["@graph"][0];
  assert.ok(!Object.hasOwn(article, "datePublished"));
  assert.equal(article.dateModified, SITE_CONTENT_DATE);
  const dated = articleAndBreadcrumbSchema({...args, datePublished:"2026-05-02", dateModified:"2026-10-17"})["@graph"][0];
  assert.equal(dated.datePublished,"2026-05-02");
  assert.equal(dated.dateModified,"2026-10-17");
});
