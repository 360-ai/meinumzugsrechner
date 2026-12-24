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
const { calculateUmzug } = jiti("../lib/calculate.ts");
const { getDefaultForm } = jiti("../lib/form-defaults.ts");


const { estimateMarketBenchmark } = jiti('../lib/market-benchmark.ts');
const { buildMailtoLink } = jiti('../lib/export-summary.ts');
const base = { bundesland: 'HE', wohnflaecheM2: 75, zimmer: 3, haushaltGroesse: '2', km: 50 };
const estimate = changes => estimateMarketBenchmark({ ...base, ...changes });
test('technical distance anchors retain documented ranges', () => {
  for (const [km, low, high] of [[50,1000,1900],[200,1500,2700],[400,2000,3700],[600,2250,4200]]) {
    const r=estimate({km}); assert.deepEqual([r.korridorUnten,r.korridorOben],[low,high]);
  }
});
test('distance bands have no large discontinuities and remain monotone through 2000 km',()=>{
  let previous=estimate({km:0});
  for(let km=1;km<=2000;km++) {
    const r=estimate({km});
    for(const key of ['korridorUnten','korridorOben']) {
      assert.ok(r[key]>=previous[key],key+' '+km);
      assert.ok(r[key]-previous[key]<=50,key+' jump '+km);
    }
    previous=r;
  }
  assert.ok(estimate({km:2000}).korridorUnten>estimate({km:201}).korridorUnten);
});
test('area increases continuously and a large house costs more than the reference house',()=>{
  let previous=estimate({wohnflaecheM2:10,zimmer:1});
  for(let area=11;area<=500;area++) {
    const r=estimate({wohnflaecheM2:area,zimmer:1});
    assert.ok(r.korridorUnten>=previous.korridorUnten);
    assert.ok(r.korridorOben>=previous.korridorOben);
    assert.ok(r.korridorOben-previous.korridorOben<=100);
    previous=r;
  }
  assert.ok(estimate({wohnflaecheM2:500,zimmer:15}).korridorUnten>estimate({wohnflaecheM2:130,zimmer:5}).korridorUnten);
});
test('model notices distinguish extrapolation and follow result into email',()=>{
  assert.doesNotMatch(estimate({}).modelNotice,/besonders hoch/);
  for (const change of [{km:601},{wohnflaecheM2:131},{zimmer:6}]) assert.match(estimate(change).modelNotice,/besonders hoch/);
  const form=getDefaultForm();form.summary.quickEstimate={wohnflaecheM2:300,zimmer:8,haushaltGroesse:'2'};form.distance.km=1000;
  const result=calculateUmzug(form);
  assert.match(result.modelNotice,/besonders hoch/);
  assert.ok(decodeURIComponent(buildMailtoLink(form,result)).includes(result.modelNotice));
});
test('invalid inputs fail explicitly instead of producing NaN or plausible prices',()=>{
  for(const change of [{km:NaN},{km:Infinity},{km:-1},{km:2001},{wohnflaecheM2:NaN},{wohnflaecheM2:9},{wohnflaecheM2:501},{zimmer:1.5},{zimmer:16},{haushaltGroesse:'unknown'}]) assert.throws(()=>estimate(change),RangeError);
});
