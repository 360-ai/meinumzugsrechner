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


const {trackCalculatorEvent,trackAction,trackToolUse}=jiti('../lib/calculator-analytics.ts');
test('analytics sends only allowlisted categories and ignores local previews',async()=>{
 const old=global.window,enabled=process.env.NEXT_PUBLIC_CALCULATOR_EVENTS;const calls=[];
 try {
 process.env.NEXT_PUBLIC_CALCULATOR_EVENTS='true';
 global.window={location:{hostname:'localhost'},umami:{track:(...args)=>calls.push(args)}};
 trackCalculatorEvent('calculator_start','detail'); assert.equal(calls.length,0);
 window.location.hostname='meinumzugsrechner.de';
 trackCalculatorEvent('calculator_step','detail',4);
 trackCalculatorEvent('calculator_result','quick',999);
 trackCalculatorEvent('private-address','detail');trackCalculatorEvent('calculator_start','secret-city');
 assert.deepEqual(calls,[['calculator_step',{mode:'detail',step:4}],['calculator_result',{mode:'quick'}]]);
 trackAction('result_pdf');trackToolUse('truck');trackAction('secret');trackToolUse('secret');
 assert.deepEqual(calls.splice(2),[['result_pdf',{}],['tool_use',{tool:'truck'}]]);
 process.env.NEXT_PUBLIC_CALCULATOR_EVENTS='false';trackCalculatorEvent('calculator_start','quick');assert.equal(calls.length,2);
 process.env.NEXT_PUBLIC_CALCULATOR_EVENTS='true';window.umami.track=()=>{throw Error('blocked')};assert.doesNotThrow(()=>trackCalculatorEvent('calculator_start','quick'));
 window.umami.track=()=>Promise.reject(Error('offline'));trackCalculatorEvent('calculator_start','quick');await new Promise(resolve=>setImmediate(resolve));
 delete window.umami;assert.doesNotThrow(()=>trackCalculatorEvent('calculator_start','quick'));
 }finally{if(old===undefined)delete global.window;else global.window=old;if(enabled===undefined)delete process.env.NEXT_PUBLIC_CALCULATOR_EVENTS;else process.env.NEXT_PUBLIC_CALCULATOR_EVENTS=enabled;}
});
