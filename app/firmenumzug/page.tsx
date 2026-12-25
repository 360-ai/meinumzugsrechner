import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { formatRange } from "@/lib/price-table";
import { webPageAndFaqSchema } from "@/lib/schema";
import { CONTENT_YEAR, SITE_CONTENT_DATE_LABEL, pageCanonical } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";

/** Überschlag: 6 bis 8 m³ je Arbeitsplatz, rund 25 bis 55 € je m³. Quellen: docs/preisquellen-2026-12.md */
const PER_DESK: [number, number] = [150, 450];
const DESKS = [5, 10, 20, 50];

const PATH = "/firmenumzug/";
const TITLE = `Firmenumzug Kosten ${CONTENT_YEAR}: Was kostet ein Büroumzug?`;
const DESC = `Büroumzug überschlagen: rund ${formatRange(...PER_DESK)} je Arbeitsplatz bis 50 km. Mit Tabelle nach Bürogröße, Kostentreibern und Tipps für die Anfrage.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  ...pageCanonical(PATH),
  openGraph: { type: "website", title: TITLE, description: DESC, url: PATH },
  robots: { index: true, follow: true },
};

const range = (n: number, factor = 1) => formatRange(n * PER_DESK[0] * factor, n * PER_DESK[1] * factor);

const DRIVERS = [
  { title: "Menge und Archiv", text: "Je Arbeitsplatz fallen mit Schrank und Anteil an Gemeinschaftsräumen oft 6 bis 8 m³ an. Akten sind schwer und kosten Zeit. Vorher aussortieren lohnt sich." },
  { title: "IT und Technik", text: "Server, Drucker und Verkabelung sind im Überschlag nicht enthalten. Holen Sie dafür ein eigenes Angebot ein." },
  { title: "Termin", text: "Umzüge am Abend, am Wochenende oder in Etappen halten den Betrieb am Laufen, kosten aber meist Zuschläge." },
  { title: "Doppelte Miete", text: "Planen Sie eine Überlappung von einigen Wochen und den Rückbau der alten Räume ein." },
];

const FAQS = [
  { question: "Was kostet ein Umzug mit 10 Arbeitsplätzen?", answer: `Als Überschlag ${range(10)} bis 50 km, ohne IT, Montage und Wochenendzuschläge. Bei weiten Strecken grob das Doppelte.` },
  { question: "Wie lange vorher sollte man planen?", answer: "Kleine Büros brauchen etwa drei Monate, größere sechs bis zwölf. Der Internetanschluss am neuen Standort bestimmt oft den Zeitplan." },
  { question: "Sind die Kosten steuerlich absetzbar?", answer: "Betrieblich veranlasste Umzugskosten sind in der Regel Betriebsausgaben. Einzelheiten klärt Ihre Steuerberatung." },
  { question: "Eignet sich der Umzugsrechner für Firmen?", answer: "Nur für sehr kleine Büros und nur als grober Anhalt. Er ist auf Haushalte ausgelegt. Für Firmen ist eine Besichtigung der bessere Weg." },
];

const TH = "px-4 py-3 text-left font-bold text-ink";

export default function FirmenumzugPage() {
  return (
    <>
      <JsonLd id="ld-firmenumzug" data={webPageAndFaqSchema({ path: PATH, title: TITLE, description: DESC, faqs: FAQS })} />
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-8 sm:px-6">
        <Breadcrumbs items={[{ name: "Firmenumzug", path: PATH }]} />
        <h1 className="text-3xl font-bold text-ink">Was kostet ein Firmenumzug?</h1>
        <p className="mb-6 mt-3 leading-relaxed text-muted">
          Rechnen Sie bis 50 km grob mit <strong className="text-ink">{formatRange(...PER_DESK)} je Arbeitsplatz</strong> für Tragen und Transport. Auf langen Strecken wird es etwa doppelt so teuer.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-line bg-white" tabIndex={0} role="region" aria-label="Kosten nach Bürogröße">
          <table className="w-full min-w-[28rem] text-sm">
            <thead><tr className="bg-soft"><th scope="col" className={TH}>Bürogröße</th><th scope="col" className={TH}>bis 50 km</th><th scope="col" className={TH}>Fernumzug</th></tr></thead>
            <tbody className="divide-y divide-line text-ink">
              {DESKS.map((n) => (
                <tr key={n}>
                  <th scope="row" className={TH}>{n} Arbeitsplätze</th>
                  <td className="whitespace-nowrap px-4 py-3">{range(n)}</td>
                  <td className="whitespace-nowrap px-4 py-3">{range(n, 2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted">
          Eigener Überschlag, Stand {SITE_CONTENT_DATE_LABEL}. Ohne IT, Montage, Entsorgung und Zuschläge. Veröffentlichte Richtwerte liegen bei 150 bis 200 € je Arbeitsplatz. Den oberen Wert haben wir aus unseren Umzugspreisen je Kubikmeter abgeleitet.
        </p>
        <div className="mt-8 space-y-12">
          {DRIVERS.map((d) => (
            <section key={d.title} className="border-t border-line pt-8">
              <h2 className="mb-2 text-lg font-bold text-ink">{d.title}</h2>
              <p className="text-sm leading-relaxed text-muted">{d.text}</p>
            </section>
          ))}
          <section>
            <h2 className="mb-4 text-xl font-bold text-ink">Häufige Fragen</h2>
            <FaqAccordion items={FAQS} />
          </section>
          <div className="rounded-2xl p-6 text-center bg-soft">
            <Link href="/ratgeber/firmenumzug/" className="inline-flex rounded-full bg-yellow px-8 py-3 font-bold text-ink transition-colors hover:bg-[#F2C200]">Checkliste Firmenumzug</Link>
          </div>
        </div>
      </div>
    </>
  );
}
