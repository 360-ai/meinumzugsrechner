"use client";

import { trackCalculatorEvent } from "@/lib/calculator-analytics";
import { useCalculatorTracking } from "@/lib/use-calculator-tracking";

import { getDefaultForm, STORAGE_KEY } from "@/lib/form-defaults";
import { sanitizeUmzugForm } from "@/lib/form-sanitize";
import { MAX_ROOM_SELECTION } from "@/lib/move-logistics";
import type { BundeslandCode, HaushaltGroesse, UmzugFormData } from "@/lib/types";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const BUNDESLAENDER: { value: BundeslandCode; label: string }[] = [
  { value: "BW", label: "Baden-Württemberg" },
  { value: "BY", label: "Bayern" },
  { value: "BE", label: "Berlin" },
  { value: "BB", label: "Brandenburg" },
  { value: "HB", label: "Bremen" },
  { value: "HH", label: "Hamburg" },
  { value: "HE", label: "Hessen" },
  { value: "MV", label: "Mecklenburg-Vorpommern" },
  { value: "NI", label: "Niedersachsen" },
  { value: "NW", label: "Nordrhein-Westfalen" },
  { value: "RP", label: "Rheinland-Pfalz" },
  { value: "SL", label: "Saarland" },
  { value: "SN", label: "Sachsen" },
  { value: "ST", label: "Sachsen-Anhalt" },
  { value: "SH", label: "Schleswig-Holstein" },
  { value: "TH", label: "Thüringen" },
];

const HAUSHALT_OPTIONS: { value: HaushaltGroesse; label: string }[] = [
  { value: "1", label: "1 Person" },
  { value: "2", label: "2 Personen" },
  { value: "3_4", label: "3 bis 4 Personen" },
  { value: "5plus", label: "5 oder mehr Personen" },
];

const ZIMMER_OPTIONS = Array.from({ length: MAX_ROOM_SELECTION }, (_, i) => i + 1);

const LABEL = "block text-sm font-bold text-ink";
const FIELD =
  "mt-1 h-12 w-full rounded-lg border border-slate-300 bg-white px-3 text-base text-ink focus:border-link focus:outline-none focus:ring-2 focus:ring-link/30";

export function EinfacherRechnerForm({ headingLevel: Heading = "h2" }: { headingLevel?: "h2" | "h3" }) {
  const router = useRouter();
  const trackInteraction = useCalculatorTracking("quick");
  const [bundesland, setBundesland] = useState<BundeslandCode>("HE");
  // Zahlenfelder als Text halten, damit sie sich leeren und neu tippen lassen.
  const [wohnflaeche, setWohnflaeche] = useState("70");
  const [zimmer, setZimmer] = useState(3);
  const [haushaltGroesse, setHaushaltGroesse] = useState<HaushaltGroesse>("2");
  const [km, setKm] = useState("50");
  const [err, setErr] = useState<string | null>(null);

  const fail = (message: string) => {
    trackCalculatorEvent("calculator_validation_error", "quick");
    setErr(message);
  };

  const submit = () => {
    setErr(null);
    const area = wohnflaeche.trim() === "" ? NaN : Number(wohnflaeche);
    const distance = km.trim() === "" ? NaN : Number(km);
    if (!Number.isFinite(area) || area < 10 || area > 500) {
      return fail("Bitte eine Wohnfläche zwischen 10 und 500 m² angeben.");
    }
    if (!Number.isFinite(distance) || distance < 0 || distance > 2000) {
      return fail("Bitte eine Entfernung zwischen 0 und 2.000 km angeben.");
    }

    const base = getDefaultForm();
    const form: UmzugFormData = {
      ...base,
      buildingA: { ...base.buildingA, bundesland, landkreisAgs: "00000" },
      buildingB: { ...base.buildingB, bundesland, gleicheStadt: false, landkreisAgs: "00000" },
      distance: { ...base.distance, km: distance },
      summary: {
        nutzungsart: "privat",
        agbAccepted: true,
        quickEstimate: { wohnflaecheM2: area, zimmer, haushaltGroesse },
      },
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitizeUmzugForm(form)));
    } catch {
      setErr("Ihr Browser blockiert die lokale Speicherung. Bitte erlauben Sie sie und versuchen Sie es erneut.");
      return;
    }
    trackCalculatorEvent("calculator_submit", "quick");
    router.push("/ergebnis/");
  };

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      onChangeCapture={() => trackInteraction()}
      className="rounded-2xl border border-line bg-white p-5 text-left shadow-[0_18px_40px_-24px_rgba(13,33,55,0.35)] sm:p-7"
    >
      <Heading className="text-xl font-bold text-ink">Umzugskosten schnell schätzen</Heading>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <label className={LABEL}>
          Wohnfläche (m²)
          <input
            type="number"
            inputMode="numeric"
            min={10}
            max={500}
            value={wohnflaeche}
            onChange={(e) => setWohnflaeche(e.target.value)}
            className={FIELD}
          />
        </label>

        <label className={LABEL}>
          Zimmer
          <select value={zimmer} onChange={(e) => setZimmer(Number(e.target.value))} className={FIELD}>
            {ZIMMER_OPTIONS.map((z) => (
              <option key={z} value={z}>{z}</option>
            ))}
          </select>
        </label>

        <label className={LABEL}>
          Entfernung (km)
          <input
            type="number"
            inputMode="numeric"
            min={0}
            max={2000}
            value={km}
            onChange={(e) => setKm(e.target.value)}
            className={FIELD}
          />
        </label>

        <label className={LABEL}>
          Haushalt
          <select
            value={haushaltGroesse}
            onChange={(e) => setHaushaltGroesse(e.target.value as HaushaltGroesse)}
            className={FIELD}
          >
            {HAUSHALT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </label>

        <label className={`${LABEL} col-span-2`}>
          Bundesland (Auszug)
          <select
            value={bundesland}
            onChange={(e) => setBundesland(e.target.value as BundeslandCode)}
            className={FIELD}
          >
            {BUNDESLAENDER.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </label>
      </div>

      {err && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">{err}</p>}

      <button
        type="submit"
        className="mt-5 h-12 w-full rounded-full bg-yellow px-6 text-base font-bold text-ink transition-colors hover:bg-[#F2C200] active:translate-y-px"
      >
        Preisrahmen anzeigen
      </button>
      <p className="mt-3 text-xs leading-relaxed text-muted">
        Kostenlos und unverbindlich. Die Berechnung läuft in Ihrem Browser. Es gelten unsere{" "}
        <Link href="/agb/" className="text-link underline">Nutzungsbedingungen</Link> und die{" "}
        <Link href="/datenschutz/" className="text-link underline">Datenschutzhinweise</Link>.
      </p>
    </form>
  );
}
