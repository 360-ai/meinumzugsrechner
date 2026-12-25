import { describeVolume } from "@/lib/volume-explanation";
import type { CalculateResult } from "@/lib/types";

const euro = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const num = (n: number, digits = 1) => n.toLocaleString("de-DE", { maximumFractionDigits: digits });

type Props = { result: CalculateResult; summary: string };

export function ErgebnisKorridor({ result, summary }: Props) {
  const { meta } = result;
  const volume = describeVolume(meta.volumenM3Schaetzung);
  const facts = [
    { label: "Umzugsgut", value: `rund ${num(meta.volumenM3Schaetzung, 0)} m³` },
    { label: "Fahrzeug", value: volume.vehicleLabel },
    { label: "Team", value: `${meta.helfer} Personen` },
    { label: "Be- und Entladen", value: `rund ${num(meta.zeitStunden)} Std.` },
  ];

  return (
    <section className="rounded-2xl bg-ink p-6 sm:p-10" aria-labelledby="ergebnis-h">
      <h1 id="ergebnis-h" className="text-lg font-semibold text-white">Ihr Preisrahmen mit Umzugsfirma</h1>
      <p className="mt-2 text-[2rem] font-extrabold leading-tight tracking-[-0.03em] text-yellow sm:text-6xl">
        {euro.format(result.korridorUnten)} bis {euro.format(result.korridorOben)}
      </p>
      <p className="mt-2 text-white/80">{summary}</p>

      <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/20 pt-6 sm:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label}>
            <dt className="text-sm text-white/70">{f.label}</dt>
            <dd className="mt-0.5 text-lg font-bold text-white">{f.value}</dd>
          </div>
        ))}
      </dl>

      {result.modelNotice && <p className="mt-6 max-w-[80ch] text-sm leading-relaxed text-white/80">{result.modelNotice}</p>}

      <details className="mt-3 text-sm text-white/80">
        <summary className="cursor-pointer font-bold text-white">Rechengrößen anzeigen</summary>
        <ul className="mt-2 list-inside list-disc space-y-1">
          <li>Arbeitszeit aller Helfer zusammen: rund {num(meta.gesamtMinuten / 60)} Stunden</li>
          {meta.kalkulationsStunden !== undefined && (
            <li>Für den Preis angesetzt: {num(meta.kalkulationsStunden)} Stunden je Person (mindestens {num(meta.mindestzeitStunden ?? 0)})</li>
          )}
          {meta.fahrzeitStunden !== undefined && <li>Fahrzeit hin und zurück: rund {num(meta.fahrzeitStunden)} Stunden</li>}
          <li>Region: {result.regionName}</li>
          <li>Kleinster angezeigter Betrag: {euro.format(result.mindestauftrag)}</li>
        </ul>
      </details>
    </section>
  );
}
