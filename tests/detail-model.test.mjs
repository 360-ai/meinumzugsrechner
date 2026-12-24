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


const { estimateInventoryVolume }=jiti('../lib/inventory-volume.ts');
const { validateFullForm, validateStepForm }=jiti('../lib/form-validation.ts');
const { sanitizeUmzugForm }=jiti('../lib/form-sanitize.ts');
function validForm(){const f=getDefaultForm();f.buildingA.stadtOrt='Teststadt';f.buildingA.landkreisAgs='06635';f.distance.km=10;f.distance.umzugsdatum='2026-11-04';f.summary.agbAccepted=true;f.inventory.kartons.karton_standard=1;return f;}
test('empty inventory has no phantom garden items and cannot yield a detailed price',()=>{
 const f=getDefaultForm();assert.equal(f.inventory.gartengeraete,'keine');assert.equal(f.distance.umzugsdatum,'');assert.equal(estimateInventoryVolume(f),0);assert.throws(()=>calculateUmzug(f),/Inventar/);
 const ready=validForm();ready.inventory.kartons.karton_standard=0;assert.match(validateFullForm(ready),/Inventar/);
});
test('single book box stays positive and is accepted as a small move',()=>{
 const f=validForm();f.inventory.kartons.karton_standard=0;f.inventory.kartons.karton_buch=1;assert.equal(estimateInventoryVolume(f),0.04);assert.equal(validateFullForm(f),null);assert.equal(calculateUmzug(f).meta.volumenM3Schaetzung,0.04);
});
test('large furniture occupies more volume than a bedside table or printer',()=>{
 const f=getDefaultForm();f.inventory.schlafzimmer.nachttisch=1;const small=estimateInventoryVolume(f);f.inventory.schlafzimmer.nachttisch=0;f.inventory.schlafzimmer.kleiderschrank_gross=1;assert.ok(estimateInventoryVolume(f)>small*5);
 const office=getDefaultForm();office.inventory.buero.drucker=1;const printer=estimateInventoryVolume(office);office.inventory.buero.drucker=0;office.inventory.buero.schreibtisch_eck=1;assert.ok(estimateInventoryVolume(office)>printer);
});
test('standalone oven and dishwasher add volume without a kitchen',()=>{
 const f=getDefaultForm();f.inventory.kueche.herd='freistehend';assert.equal(estimateInventoryVolume(f),0.4);f.inventory.kueche.geschirrspueler='freistehend';assert.equal(estimateInventoryVolume(f),0.8);assert.ok(calculateUmzug(f).meta.volumenM3Schaetzung>0);
});
test('kitchen size and refrigerator type affect the estimate',()=>{
 const f=getDefaultForm();f.inventory.kueche.kueche_vorhanden='ja';const small=estimateInventoryVolume(f);f.inventory.kueche.kueche_laufmeter='ueber_4m';assert.ok(estimateInventoryVolume(f)>small);f.inventory.kueche.kuehlschrank='standard';const standard=estimateInventoryVolume(f);f.inventory.kueche.kuehlschrank='sidebyside';assert.ok(estimateInventoryVolume(f)>standard);
});
test('estimated team duration and minimum priced duration remain distinct',()=>{
 const r=calculateUmzug(validForm());assert.ok(r.meta.zeitStunden<r.meta.kalkulationsStunden);assert.equal(r.meta.kalkulationsStunden,r.meta.mindestzeitStunden);assert.ok(Math.abs(r.meta.zeitStunden*60*r.meta.helfer-r.meta.gesamtMinuten)<=3*r.meta.helfer+1);assert.match(r.modelNotice,/Unverbindlicher Richtwert/);
});
test('large workload overrides minimum without changing person-time meaning',()=>{
 const f=validForm();f.inventory.schlafzimmer.kleiderschrank_gross=30;const r=calculateUmzug(f);assert.ok(r.meta.zeitStunden>r.meta.mindestzeitStunden);assert.equal(r.meta.zeitStunden,r.meta.kalkulationsStunden);assert.ok(Math.abs(r.meta.zeitStunden*60*r.meta.helfer-r.meta.gesamtMinuten)<=3*r.meta.helfer+1);
});
test('result prerequisites include missing place and invalid date, but not a missing date',()=>{
 for(const mutate of [f=>f.buildingA.stadtOrt='',f=>f.distance.umzugsdatum='2026-02-30',f=>f.distance.km=NaN]){const f=validForm();mutate(f);assert.ok(validateFullForm(f));}
 assert.equal(validateFullForm(validForm()),null);
 const undated=validForm();undated.distance.umzugsdatum='';undated.summary.agbAccepted=false;assert.equal(validateFullForm(undated),null);
});
test('storage sanitation preserves no-garden and does not invent a missing date',()=>{
 const f=sanitizeUmzugForm({});assert.equal(f.inventory.gartengeraete,'keine');assert.equal(f.distance.umzugsdatum,'');assert.ok(validateFullForm(f));
 const old=validForm();old.inventory.gartengeraete='wenig';assert.equal(sanitizeUmzugForm(old).inventory.gartengeraete,'wenig');
});
test('conflicting packing options and zero-quantity extras require correction',()=>{
 const f=validForm();f.extras.einpackservice_komplett=true;f.extras.einpackservice_teilweise=true;assert.match(validateStepForm(f,5),/entweder/);
 f.extras.einpackservice_teilweise=false;f.extras.zwischenlagerung=true;assert.match(validateStepForm(f,5),/Zwischenlagerung/);f.extras.zwischenlagerung_tage=2;f.extras.zwischenlagerung_m3=1;assert.equal(validateStepForm(f,5),null);f.extras.entruempelung=true;assert.match(validateStepForm(f,5),/Entrümpelungsvolumen/);
});
