const { jiti, detailForm, households } = require("../tests/helpers.cjs");
const { calculateUmzug } = jiti("../lib/calculate.ts");
const { estimateMarketBenchmark } = jiti("../lib/market-benchmark.ts");
for (const [n, h] of Object.entries(households)) for (const km of [20,50,200,500]) {
  const d = calculateUmzug(detailForm(h, km)), q = estimateMarketBenchmark({ bundesland: "HE", km, ...h.quick });
  const m = (d.korridorUnten + d.korridorOben) / 2;
  console.log(n, String(km).padStart(4), "detail", d.korridorUnten, d.korridorOben, "quick", q.korridorUnten, q.korridorOben, m >= q.korridorUnten && m <= q.korridorOben ? "ok" : "WIDERSPRUCH", `| m3 ${d.meta.volumenM3Schaetzung}/${q.volumenM3Schaetzung} min ${d.meta.gesamtMinuten} h ${d.meta.zeitStunden}/${q.zeitStunden} p ${d.meta.helfer}/${q.helfer}`);
}
