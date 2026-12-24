import { estimateInventoryVolume } from "./inventory-volume";
import type { UmzugFormData } from "./types";

/** Einzelschritt — gleiche Regeln wie im Rechner-UI. */
export function validateStepForm(form: UmzugFormData, step: number): string | null {
  if (step === 1) {
    if (!form.buildingA.stadtOrt.trim()) return "Bitte Ort bei Gebäude A angeben.";
    if (form.buildingA.landkreisAgs === "00000")
      return "Bitte einen Landkreis wählen.";
  }
  if (step === 2) {
    if (!form.buildingB.gleicheStadt) {
      if (!form.buildingB.stadtOrt.trim()) return "Bitte Ort bei Gebäude B angeben.";
      if (form.buildingB.landkreisAgs === "00000")
        return "Bitte einen Landkreis für Gebäude B wählen.";
    }
  }
  if (step === 3) {
    if (!Number.isFinite(form.distance.km) || form.distance.km <= 0 || form.distance.km > 50_000)
      return "Bitte eine gültige Entfernung über 0 und bis 50.000 km angeben.";
    const date = form.distance.umzugsdatum;
    const parsed = new Date(date + "T12:00:00Z");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date)
      return "Bitte ein gültiges Umzugsdatum auswählen.";
  }
  if (step === 4) {
    const volume = estimateInventoryVolume(form);
    if (!Number.isFinite(volume) || volume <= 0) return "Bitte mindestens einen Gegenstand oder Karton im Inventar erfassen.";
  }
  if (step === 5) {
    const ex = form.extras;
    if (ex.einpackservice_komplett && ex.einpackservice_teilweise) return "Bitte entweder vollständigen oder teilweisen Einpackservice wählen.";
    if (ex.zwischenlagerung && (!Number.isInteger(ex.zwischenlagerung_tage) || ex.zwischenlagerung_tage <= 0 || !Number.isFinite(ex.zwischenlagerung_m3) || ex.zwischenlagerung_m3 <= 0)) return "Bitte für die Zwischenlagerung Tage und Volumen größer als null angeben.";
    if (ex.entruempelung && (!Number.isFinite(ex.entruempelung_m3) || ex.entruempelung_m3 <= 0)) return "Bitte das Entrümpelungsvolumen größer als null angeben.";
  }
  if (step === 6) {
    if (!form.summary.agbAccepted) return "Bitte AGB und Datenschutz bestätigen.";
  }
  return null;
}

const FULL_STEPS = [1, 2, 3, 4, 5, 6] as const;

/** Vor Navigation zur Ergebnisseite: alle Pflichtschritte prüfen. */
export function validateFullForm(form: UmzugFormData): string | null {
  for (const s of FULL_STEPS) {
    const err = validateStepForm(form, s);
    if (err) return err;
  }
  return null;
}
