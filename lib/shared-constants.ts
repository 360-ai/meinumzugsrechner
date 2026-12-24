import type { HaushaltGroesse } from "./types";

/**
 * Zentrale Konstanten für Volumen- und Kostenberechnungen.
 * Alle Rechner (Haupt, LKW, Benchmark) greifen auf diese Werte zu.
 */

// ── Volumen-Schätzung (Quick-Estimate / Benchmark) ──

export const VOLUME_FACTOR: Record<HaushaltGroesse, number> = {
  "1": 0.9,
  "2": 1,
  "3_4": 1.15,
  "5plus": 1.3,
};

export const VOLUME_EXTRA_M3: Record<HaushaltGroesse, number> = {
  "1": 0,
  "2": 2,
  "3_4": 5,
  "5plus": 9,
};

export const AREA_VOLUME_FACTOR = 0.34;
export const ROOM_VOLUME_FACTOR = 2.2;
export const VOLUME_MIN_M3 = 6;
export const VOLUME_MAX_M3 = 220;
export const VOLUME_MIN_AREA_M2 = 10;

export function estimateVolumeFromQuickInput(
  wohnflaecheM2: number,
  zimmer: number,
  haushaltGroesse: HaushaltGroesse,
): number {
  const wohnflaeche = Math.max(VOLUME_MIN_AREA_M2, wohnflaecheM2);
  const rooms = Math.max(1, zimmer);
  const householdFactor = VOLUME_FACTOR[haushaltGroesse];
  const householdExtra = VOLUME_EXTRA_M3[haushaltGroesse];
  const areaVolume = wohnflaeche * AREA_VOLUME_FACTOR;
  const roomVolume = rooms * ROOM_VOLUME_FACTOR;
  const raw = (areaVolume + roomVolume + householdExtra) * householdFactor;

  return Math.round(Math.min(VOLUME_MAX_M3, Math.max(VOLUME_MIN_M3, raw)) * 10) / 10;
}

// ── Team und Arbeitszeit ──

/** Laden, Tragen und Entladen einschließlich Ab- und Aufbau einfacher Möbel. */
export const PERSON_HOURS_PER_M3 = 0.55;

export function teamSizeForVolume(volumenM3: number): number {
  if (volumenM3 < 20) return 2;
  if (volumenM3 < 45) return 3;
  if (volumenM3 < 80) return 4;
  return 5;
}

// ── Entrümpelung ──

/** Preisspanne einer Firma je m³. Gilt für den Entrümpelungsrechner und die Zusatzleistung im Detailmodus. */
export const ENTRUEMPELUNG_PRO_M3: [number, number] = [80, 160];

// ── Rundung ──

export function roundTo50(value: number): number {
  return Math.round(value / 50) * 50;
}
