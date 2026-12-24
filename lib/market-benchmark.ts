import { PERSON_HOURS_PER_M3, teamSizeForVolume, estimateVolumeFromQuickInput, roundTo50 } from "./shared-constants";
import type { BundeslandCode, HaushaltGroesse } from "./types";

export type BenchmarkDistanceClass = "local" | "regional" | "long_distance";
export type BenchmarkSizeClass = "1_room" | "2_rooms" | "3_rooms" | "4_rooms" | "house";

export type MarketBenchmarkInput = {
  bundesland: BundeslandCode;
  wohnflaecheM2: number;
  zimmer: number;
  haushaltGroesse: HaushaltGroesse;
  km: number;
};

export type MarketBenchmarkResult = {
  modelNotice: string;
  korridorUnten: number;
  korridorOben: number;
  mittelwert: number;
  volumenM3Schaetzung: number;
  helfer: number;
  gesamtMinuten: number;
  zeitStunden: number;
  distanceClass: BenchmarkDistanceClass;
  sizeClass: BenchmarkSizeClass;
};

const SIZE_ORDER: BenchmarkSizeClass[] = ["1_room", "2_rooms", "3_rooms", "4_rooms", "house"];

/**
 * Preisbänder in Euro (Endpreis für Privatkunden) an den Stützpunkten 50, 200 und 400 km.
 * Abgeglichen im Dezember 2026 mit veröffentlichten Preisspannen, siehe docs/preisquellen-2026-12.md.
 */
const BENCHMARK_RANGES: Record<
  BenchmarkDistanceClass,
  Record<BenchmarkSizeClass, [number, number]>
> = {
  local: {
    "1_room": [450, 900],
    "2_rooms": [750, 1400],
    "3_rooms": [1000, 1900],
    "4_rooms": [1500, 2700],
    house: [2200, 4000],
  },
  regional: {
    "1_room": [700, 1300],
    "2_rooms": [1100, 2000],
    "3_rooms": [1500, 2700],
    "4_rooms": [2100, 3700],
    house: [2900, 5300],
  },
  long_distance: {
    "1_room": [1100, 2000],
    "2_rooms": [1600, 2900],
    "3_rooms": [2000, 3700],
    "4_rooms": [2700, 4700],
    house: [3700, 6600],
  },
};

/** Ab 400 km steigt der Preis je Kilometer nur noch halb so stark (weniger Fixanteil, bessere Auslastung). */
const LONG_DISTANCE_SLOPE = 0.5;

const HOUSEHOLD_FACTOR: Record<HaushaltGroesse, number> = {
  "1": 0.92,
  "2": 1,
  "3_4": 1.1,
  "5plus": 1.2,
};

/** Pauschale Annahme je Bundesland. Gilt für Schnell- und Detailmodus. */
export const REGION_FACTOR: Partial<Record<BundeslandCode, number>> = {
  BW: 1.06,
  BY: 1.06,
  BE: 1.04,
  HH: 1.08,
  HE: 1,
  NW: 1.02,
  SN: 0.95,
  ST: 0.94,
  TH: 0.94,
  MV: 0.95,
};

// VOLUME_FACTOR, VOLUME_EXTRA_M3 und roundTo50 jetzt zentral in shared-constants.ts

function distanceClass(km: number): BenchmarkDistanceClass {
  if (km <= 50) return "local";
  if (km <= 200) return "regional";
  return "long_distance";
}

// Technische Stützpunkte für die Interpolation zwischen den Wohnungsgrößen.
const AREA_ANCHORS = [30, 55, 75, 100, 130];
export const QUICK_MODEL_NOTICE = "Unverbindlicher Richtwert, kein Angebot. Etage, Zugang, Termin und Zusatzleistungen fragt die Schnellschätzung nicht ab. Sie können den Preis deutlich verändern.";

function sizePosition(area: number, rooms: number): number {
  let areaPosition = 4 + Math.max(0, area - 130) / 30;
  for (let i = 1; i < AREA_ANCHORS.length; i++) {
    if (area <= AREA_ANCHORS[i]) {
      areaPosition = i - 1 + Math.max(0, area - AREA_ANCHORS[i - 1]) / (AREA_ANCHORS[i] - AREA_ANCHORS[i - 1]);
      break;
    }
  }
  return Math.max(areaPosition, rooms - 1);
}

function rangeForSize(dc: BenchmarkDistanceClass, position: number): [number, number] {
  const lower = Math.min(4, Math.floor(position));
  const upper = Math.min(4, lower + 1);
  const fraction = position - lower;
  const a = BENCHMARK_RANGES[dc][SIZE_ORDER[lower]];
  const b = BENCHMARK_RANGES[dc][SIZE_ORDER[upper]];
  // Beyond 130 m² / 5 rooms: each extra size step adds 25% of the house range.
  const extra = 1 + Math.max(0, position - 4) * 0.25;
  return [0, 1].map(i => (a[i] + (b[i] - a[i]) * Math.min(1, fraction)) * extra) as [number, number];
}

function estimateBenchmarkVolume(input: MarketBenchmarkInput): number {
  return estimateVolumeFromQuickInput(input.wohnflaecheM2, input.zimmer, input.haushaltGroesse);
}

export function estimateMarketBenchmark(input: MarketBenchmarkInput): MarketBenchmarkResult {
  if (!Number.isFinite(input.wohnflaecheM2) || input.wohnflaecheM2 < 10 || input.wohnflaecheM2 > 500 ||
      !Number.isInteger(input.zimmer) || input.zimmer < 1 || input.zimmer > 15 ||
      !Number.isFinite(input.km) || input.km < 0 || input.km > 2000 ||
      !Object.hasOwn(HOUSEHOLD_FACTOR, input.haushaltGroesse)) {
    throw new RangeError("Ungültige Eingaben für die Schnellschätzung.");
  }
  const position = sizePosition(input.wohnflaecheM2, input.zimmer);
  const sizeClass = SIZE_ORDER[Math.min(4, Math.ceil(position))];
  const dc = distanceClass(input.km);
  const from = rangeForSize(input.km <= 200 ? "local" : "regional", position);
  const to = rangeForSize(input.km <= 200 ? "regional" : "long_distance", position);
  const distanceFraction = input.km <= 200
    ? Math.max(0, input.km - 50) / 150
    : Math.min(1, (input.km - 200) / 200) + Math.max(0, input.km - 400) / 200 * LONG_DISTANCE_SLOPE;
  const [baseLow, baseHigh] = from.map((value, i) => value + (to[i] - value) * distanceFraction);
  const extrapolated = position > 4 || input.km > 600;
  const modelNotice = QUICK_MODEL_NOTICE + (extrapolated
    ? " Bei mehr als 130 m², mehr als 5 Zimmern oder über 600 km ist die Unsicherheit besonders hoch. Lassen Sie den Umfang hier vor Ort oder per Video aufnehmen."
    : "");
  const householdFactor = HOUSEHOLD_FACTOR[input.haushaltGroesse] ?? 1;
  const regionFactor = REGION_FACTOR[input.bundesland] ?? 1;
  const factor = householdFactor * regionFactor;
  const korridorUnten = roundTo50(baseLow * factor);
  const korridorOben = Math.max(korridorUnten + 50, roundTo50(baseHigh * factor));
  const volumenM3Schaetzung = estimateBenchmarkVolume(input);
  const helfer = teamSizeForVolume(volumenM3Schaetzung);
  const zeitStunden = Math.round(Math.max(3, (volumenM3Schaetzung * PERSON_HOURS_PER_M3) / helfer) * 10) / 10;
  const gesamtMinuten = Math.round(zeitStunden * 60 * helfer);

  return {
    modelNotice,
    korridorUnten,
    korridorOben,
    mittelwert: Math.round((korridorUnten + korridorOben) / 2),
    volumenM3Schaetzung,
    helfer,
    gesamtMinuten,
    zeitStunden,
    distanceClass: dc,
    sizeClass,
  };
}
