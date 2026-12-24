import { estimateMarketBenchmark } from "./market-benchmark";
import type { BundeslandCode, HaushaltGroesse } from "./types";

type HomeSize = { label: string; zimmer: number; flaeche: number; haushalt: HaushaltGroesse };

/** Musterhaushalte für alle Preistabellen der Website. */
export const HOME_SIZES: HomeSize[] = [
  { label: "1 Zimmer", zimmer: 1, flaeche: 30, haushalt: "1" },
  { label: "2 Zimmer", zimmer: 2, flaeche: 55, haushalt: "2" },
  { label: "3 Zimmer", zimmer: 3, flaeche: 75, haushalt: "2" },
  { label: "4 Zimmer", zimmer: 4, flaeche: 100, haushalt: "3_4" },
  { label: "Haus, 5 Zimmer", zimmer: 5, flaeche: 130, haushalt: "3_4" },
];

/** Spalten der allgemeinen Preistabelle. Bis 50 km bleibt der Richtwert gleich. */
export const TABLE_DISTANCES = [
  { km: 50, label: "bis 50 km" },
  { km: 200, label: "200 km" },
  { km: 500, label: "500 km" },
] as const;

/** Neutraler Regionalfaktor (1,0). */
const REFERENCE_STATE: BundeslandCode = "HE";

export function formatRange(low: number, high: number): string {
  return `${low.toLocaleString("de-DE")} bis ${high.toLocaleString("de-DE")} €`;
}

export function priceFor(size: HomeSize, km: number, bundesland: BundeslandCode = REFERENCE_STATE) {
  const r = estimateMarketBenchmark({
    bundesland,
    wohnflaecheM2: size.flaeche,
    zimmer: size.zimmer,
    haushaltGroesse: size.haushalt,
    km,
  });
  return { low: r.korridorUnten, high: r.korridorOben, range: formatRange(r.korridorUnten, r.korridorOben), volume: Math.round(r.volumenM3Schaetzung) };
}

export function priceRows(bundesland?: BundeslandCode, distances: readonly number[] = TABLE_DISTANCES.map((d) => d.km)) {
  return HOME_SIZES.map((size) => ({
    ...size,
    volume: priceFor(size, distances[0], bundesland).volume,
    ranges: distances.map((km) => priceFor(size, km, bundesland).range),
  }));
}
