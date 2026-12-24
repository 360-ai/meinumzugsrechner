const Module = require("node:module");
const path = require("node:path");
const root = path.join(__dirname, "..");
const originalResolve = Module._resolveFilename;
Module._resolveFilename = function (request, parent, isMain, options) {
  if (typeof request === "string" && request.startsWith("@/")) request = path.join(root, request.slice(2));
  return originalResolve.call(this, request, parent, isMain, options);
};
const jiti = require("jiti")(path.join(root, "tests", "jiti-entry.cjs"));
const { getDefaultForm } = jiti("../lib/form-defaults.ts");
/** Baut aus einem Referenzhaushalt ein vollständiges Detailformular (Dienstag, EG mit Aufzug). */
function detailForm(household, km, bundesland = "HE") {
  const form = getDefaultForm();
  form.buildingA.bundesland = bundesland;
  form.buildingA.stadtOrt = "Teststadt"; form.buildingA.landkreisAgs = "06635";
  form.distance = { km, umzugsdatum: "2027-03-16" };
  form.summary.agbAccepted = true;
  for (const [group, items] of Object.entries(household.inventory)) Object.assign(form.inventory[group], items);
  return form;
}
module.exports = { jiti, detailForm, households: require("./reference-households.cjs") };
