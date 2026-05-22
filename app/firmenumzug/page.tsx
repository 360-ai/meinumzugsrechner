import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { webPageAndFaqSchema } from "@/lib/schema";
import { pageCanonical } from "@/lib/site";

const PAGE_TITLE =
  "Firmenumzug Kosten 2026 – Was kostet ein Büroumzug? | meinumzugsrechner.de";
const PAGE_DESC =
  "Büroumzug bis 10 Personen: 1.500–4.000 €. Größere Firmen: 5.000–15.000 €+. Kostenlos berechnen – mit Preistabelle nach Bürogröße.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  keywords: [
    "Firmenumzug Kosten",
    "Büroumzug Kosten",
    "Firmenumzug planen",
    "Gewerbeumzug",
    "Büroumzug was kostet",
    "Firmenumzug beauftragen",
  ],
  ...pageCanonical("/firmenumzug/"),
  openGraph: {
    type: "website",
    title: "Firmenumzug Kosten 2026 – Was kostet ein Büroumzug?",
    description: PAGE_DESC,
    url: "/firmenumzug/",
  },
  robots: { index: true, follow: true },
};

const PRICE_TABLE = [
  {
    size: "Kleines Büro",
    persons: "1–5 Personen",
    area: "bis 80 m²",
    local: "1.500–3.500 €",
    long: "3.000–6.000 €",
  },
  {
    size: "Mittleres Büro",
    persons: "6–15 Personen",
    area: "80–200 m²",
    local: "3.500–8.000 €",
    long: "6.000–15.000 €",
  },
  {
    size: "Großes Büro",
    persons: "16–30 Personen",
    area: "200–400 m²",
    local: "8.000–18.000 €",
    long: "15.000–35.000 €",
  },
  {
    size: "Unternehmen",
    persons: "30+ Personen",
    area: "400+ m²",
    local: "ab 18.000 €",
    long: "ab 35.000 €",
  },
];

const KEY_POINTS = [
  {
    title: "IT-Infrastruktur",
    text: "Server, Workstations und Netzwerktechnik müssen professionell transportiert und neu eingerichtet werden. IT-Kosten machen oft 20–30 % der Gesamtkosten aus.",
    color: "#FF7700",
  },
  {
    title: "Doppelte Miete & Leerstand",
    text: "Gewerbemietverträge haben meist 6 Monate Kündigungsfrist. In der Übergangszeit werden beide Objekte bezahlt — das erhöht den Gesamtaufwand erheblich.",
    color: "#0088CC",
  },
  {
    title: "Mitarbeiter-Downtime",
    text: "Jede Stunde, in der Mitarbeiter nicht arbeiten können, kostet Geld. Ein gut geplanter Umzug minimiert Ausfallzeiten auf einen halben bis einen Arbeitstag.",
    color: "#0D2137",
  },
];

const FAQS = [
  {
    question: "Was kostet ein Firmenumzug?",
    answer:
      "Die Kosten hängen stark von der Bürogröße ab: Ein kleines Büro mit 1–5 Personen kostet lokal rund 1.500–3.500 €. Mittlere Büros (6–15 Personen) liegen bei 3.500–8.000 €, größere Unternehmen zahlen 8.000–35.000 € und mehr. Dazu kommen IT-Umzug, ggf. doppelte Miete und Renovierungsarbeiten.",
  },
  {
    question: "Was ist beim Gewerbe-Mietvertrag zu beachten?",
    answer:
      "Gewerbemietverträge haben gesetzlich keine festen Kündigungsfristen — was im Vertrag steht, gilt. Üblich sind sechs Monate zum Quartalsende. Wer zu spät kündigt, zahlt weiter Miete für leere Räume. Den Vertrag frühzeitig prüfen und den Kündigungstermin verbindlich vormerken — am besten schriftlich kündigen und Empfang bestätigen lassen.",
  },
  {
    question: "Wie weit im Voraus sollte ein Firmenumzug geplant werden?",
    answer:
      "Mindestens sechs Monate, besser zwölf. Bei größeren Unternehmen oder komplexer IT-Infrastruktur sind auch 18 Monate realistisch. Der Grund: Gewerbemietverträge haben oft sechs Monate Kündigungsfrist, IT-Umzüge müssen geplant und getestet werden, und Mitarbeiter brauchen ausreichend Vorlaufzeit zur eigenen Planung.",
  },
  {
    question: "Was passiert mit der IT beim Firmenumzug?",
    answer:
      "IT ist oft der kritischste Punkt. Internetzugang an der neuen Adresse muss rechtzeitig bestellt werden — Vorlaufzeiten von sechs bis acht Wochen sind je nach Anbieter normal. Server, Workstations und Netzwerkinfrastruktur sollten von Fachleuten transportiert und neu aufgesetzt werden. Am Umzugstag selbst ist ein dediziertes IT-Team oder ein externer Dienstleister sinnvoll.",
  },
];

export default function FirmenumzugPage() {
  const ld = webPageAndFaqSchema({
    path: "/firmenumzug/",
    title: PAGE_TITLE,
    description: PAGE_DESC,
    faqs: FAQS,
  });

  return (
    <>
      <JsonLd id="ld-firmenumzug" data={ld} />

      <div className="mx-auto max-w-4xl px-4 pb-16 pt-8 sm:px-6">
        {/* Hero */}
        <div
          className="mb-10 rounded-2xl p-8 text-center"
          style={{ backgroundColor: "#0D2137" }}
        >
          <p
            className="mb-2 text-xs font-bold uppercase tracking-wider"
            style={{ color: "#FFCC00" }}
          >
            Firmenumzug & Büroumzug
          </p>
          <h1 className="text-3xl font-black text-white sm:text-4xl">
            Was kostet ein Firmenumzug?
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-white/70">
            Kleine Büros zahlen ab 1.500 €, mittlere Unternehmen 5.000–15.000 €.
            Die genauen Kosten hängen von Bürogröße, Entfernung und IT-Aufwand ab.
          </p>
          <Link
            href="/rechner/"
            className="mt-6 inline-block rounded-xl px-6 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#0088CC" }}
          >
            Kosten jetzt berechnen
          </Link>
        </div>

        {/* Preis-Tabelle */}
        <div className="mb-10">
          <h2 className="mb-4 text-xl font-bold text-[#0D2137]">
            Firmenumzug Kosten nach Bürogröße
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-left">
                  <th className="px-4 py-3 font-semibold text-[#0D2137]">Bürogröße</th>
                  <th className="px-4 py-3 font-semibold text-[#0D2137]">Mitarbeiter</th>
                  <th className="px-4 py-3 font-semibold text-[#0D2137]">Fläche</th>
                  <th className="px-4 py-3 font-semibold text-[#0088CC]">Lokal (bis 50 km)</th>
                  <th className="px-4 py-3 font-semibold text-[#FF7700]">Fernumzug (50+ km)</th>
                </tr>
              </thead>
              <tbody>
                {PRICE_TABLE.map((row, i) => (
                  <tr
                    key={row.size}
                    className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}
                  >
                    <td className="px-4 py-3 font-medium text-[#0D2137]">{row.size}</td>
                    <td className="px-4 py-3 text-[#5A7A8A]">{row.persons}</td>
                    <td className="px-4 py-3 text-[#5A7A8A]">{row.area}</td>
                    <td className="px-4 py-3 font-semibold text-[#0088CC]">{row.local}</td>
                    <td className="px-4 py-3 font-semibold text-[#FF7700]">{row.long}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-[#5A7A8A]">
            Richtwerte ohne IT-Umzug, doppelte Miete und Renovierung. Für eine genaue Kalkulation den Rechner nutzen.
          </p>
        </div>

        {/* Rechner-CTA */}
        <div
          className="mb-10 rounded-2xl p-6 text-center"
          style={{ backgroundColor: "#0088CC" }}
        >
          <p className="mb-1 text-sm font-bold text-white/80">Kostenloser Rechner</p>
          <p className="mb-4 text-lg font-bold text-white">
            Exakten Kostenrahmen für Ihren Firmenumzug berechnen
          </p>
          <Link
            href="/rechner/"
            className="inline-block rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#0088CC] transition-opacity hover:opacity-90"
          >
            Jetzt berechnen — kostenlos & ohne Anmeldung
          </Link>
        </div>

        {/* Kernpunkte */}
        <div className="mb-10">
          <h2 className="mb-4 text-xl font-bold text-[#0D2137]">
            Warum ist ein Firmenumzug teurer als ein Privatumzug?
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {KEY_POINTS.map((point) => (
              <div
                key={point.title}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
                style={{ borderTop: `3px solid ${point.color}` }}
              >
                <h3 className="mb-2 text-sm font-bold text-[#0D2137]">{point.title}</h3>
                <p className="text-sm leading-relaxed text-[#5A7A8A]">{point.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-10">
          <h2 className="mb-4 text-xl font-bold text-[#0D2137]">
            Häufige Fragen zum Firmenumzug
          </h2>
          <div className="space-y-3">
            {FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-100 bg-white shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-sm font-semibold text-[#0D2137]">
                  {faq.question}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="h-4 w-4 flex-shrink-0 text-[#0088CC] transition-transform group-open:rotate-180"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </summary>
                <p className="px-5 pb-4 text-sm leading-relaxed text-[#5A7A8A]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>

        {/* Link zum Ratgeber */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="mb-2 text-base font-bold text-[#0D2137]">
            Detaillierter Ratgeber: Firmenumzug planen
          </h2>
          <p className="mb-4 text-sm text-[#5A7A8A]">
            Von der Vertragskündigung über IT-Absicherung bis zur Gewerbeummeldung — alle Schritte
            in der richtigen Reihenfolge.
          </p>
          <Link
            href="/ratgeber/firmenumzug/"
            className="text-sm font-semibold text-[#0088CC] hover:underline"
          >
            Zum Firmenumzug-Ratgeber →
          </Link>
        </div>
      </div>
    </>
  );
}
