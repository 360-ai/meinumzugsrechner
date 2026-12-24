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


const { parseBudgetAmount, sumBudget }=jiti('../lib/comparison-budget.ts');
test('comparison accepts German decimals and sums in cents',()=>{assert.equal(parseBudgetAmount('12,35'),1235);assert.equal(sumBudget(['0,10','0.20','100','0','0']),100.3);});
test('missing costs never produce a deceptively complete budget',()=>{assert.equal(sumBudget(['150','','30','0','0']),null);assert.equal(sumBudget(['0','0','0','0','0']),0);});
test('negative, nonfinite and ambiguous monetary inputs are rejected',()=>{for(const s of ['-1','NaN','Infinity','1e3','1.000,00','1,234','1000001',' '])assert.equal(parseBudgetAmount(s),null,s);});
