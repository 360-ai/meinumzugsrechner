import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { METHODOLOGY_FAQS } from "@/lib/methodology-faq";
import { HOME_SIZES, priceFor } from "@/lib/price-table";
import { webPageAndFaqSchema } from "@/lib/schema";
import { SITE_CONTENT_DATE_LABEL, pageCanonical } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

const TITLE = "So rechnen wir: Methode, Quellen und Grenzen";
const DESC = "Wie der Umzugskostenrechner zu seinem Preisrahmen kommt: Preisbänder, Entfernung, Region, Möbelliste und wo die Grenzen liegen.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  ...pageCanonical("/so-rechnen-wir/"),
  openGraph: { title: TITLE, description: DESC, url: "/so-rechnen-wir/" },
};

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm" style={{ borderLeft: "4px solid #0088CC" }}>
      <h2 className="mb-3 text-lg font-bold text-[#0D2137]">{title}</h2>
      <div className="space-y-3 text-sm leading-relaxed text-[#5A7A8A]">{children}</div>
    </section>
  );
}

export default function SoRechnenWirPage() {
  const three = HOME_SIZES[2];
  return (
    <>
      <JsonLd id="ld-so-rechnen-wir" data={webPageAndFaqSchema({ path: "/so-rechnen-wir/", title: TITLE, description: DESC, faqs: METHODOLOGY_FAQS })} />
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-8 sm:px-6">
        <Breadcrumbs items={[{ name: "So rechnen wir", path: "/so-rechnen-wir/" }]} />
        <h1 className="text-3xl font-bold text-[#0D2137]">So rechnen wir</h1>
        <p className="mb-8 mt-3 leading-relaxed text-[#5A7A8A]">
          Der Rechner zeigt, womit Sie bei einer Umzugsfirma ungefähr rechnen können. Hier steht, wie der Betrag entsteht und wo er ungenau wird. Stand: {SITE_CONTENT_DATE_LABEL}.
        </p>
        <div className="space-y-6">
          <Block title="Woher die Preise kommen">
            <p>Grundlage sind eigene Preisbänder für fünf Wohnungsgrößen. Wir haben sie mit veröffentlichten Preisspannen aus mehreren deutschen Umzugsratgebern und von Umzugsfirmen abgeglichen. Wo die Quellen auseinanderliegen, haben wir die Mitte gewählt.</p>
            <p>Das ist keine eigene Marktstudie. Wir haben keine Sammlung echter Angebote ausgewertet. Die Beträge verstehen wir als Endpreise für Privatkunden, auch wenn nicht jede Quelle die Mehrwertsteuer ausweist.</p>
          </Block>
          <Block title="Schnellschätzung">
            <p><strong className="text-[#0D2137]">Größe:</strong> Aus Wohnfläche und Zimmerzahl zählt der größere Wert. Stützpunkte sind 30, 55, 75, 100 und 130 m². Dazwischen rechnen wir gleichmäßig.</p>
            <p><strong className="text-[#0D2137]">Entfernung:</strong> Bis 50 km bleibt der Preis gleich. Danach steigt er bis 200 und bis 400 km. Ab 400 km steigt er je Kilometer nur noch halb so stark.</p>
            <p><strong className="text-[#0D2137]">Haushalt:</strong> Bei einer Person ziehen wir 8 Prozent ab. Ab drei Personen kommen 10 Prozent dazu, ab fünf Personen 20 Prozent.</p>
            <p><strong className="text-[#0D2137]">Bundesland:</strong> Pauschale Faktoren von 6 Prozent Abschlag bis 8 Prozent Aufschlag. Sie sind Annahmen und gelten für das ganze Land, nicht für einzelne Städte.</p>
            <p><strong className="text-[#0D2137]">Beispiel:</strong> 75 m², 3 Zimmer, 2 Personen, Hessen: {priceFor(three, 50).range} bei 50 km und {priceFor(three, 200).range} bei 200 km.</p>
          </Block>
          <Block title="Berechnung mit Möbelliste">
            <p>Jedes Möbelstück und jeder Karton hat einen Wert für Volumen und Arbeitszeit. Daraus ergeben sich Fahrzeug, Teamgröße und Stunden. Etagen ohne Aufzug, enge Treppen, Altbau und lange Laufwege verlängern die Arbeitszeit.</p>
            <p>Dazu kommen Fahrzeit und Kilometer für Hin- und Rückweg, ein Aufschlag für Samstag, Sonntag und bundesweite Feiertage sowie die gewählten Zusatzleistungen. Kleine Mengen tragen die Strecke nur anteilig, weil sie oft zusammen mit anderer Ladung fahren.</p>
            <p>Regionale Feiertage, Saison und kurzfristige Buchung berücksichtigt der Rechner nicht.</p>
          </Block>
          <Block title="Wo der Rechner ungenau wird">
            <ul className="list-disc space-y-1 pl-5">
              <li>bei mehr als 130 m² oder mehr als 5 Zimmern</li>
              <li>bei Strecken über 600 km und Umzügen ins Ausland</li>
              <li>bei sehr wenig oder sehr viel Hausrat für die Wohnungsgröße, wenn Sie nur schnell schätzen</li>
              <li>bei Klavier, Tresor, Kunst und schwer erreichbaren Häusern</li>
            </ul>
            <p>In diesen Fällen hilft eine Besichtigung vor Ort oder per Video. Alle Beträge sind auf 50 Euro gerundet.</p>
          </Block>
          <section>
            <h2 className="mb-4 text-xl font-bold text-[#0D2137]">Fragen zur Methode</h2>
            <FaqAccordion items={METHODOLOGY_FAQS} />
          </section>
          <div className="rounded-2xl p-6 text-center" style={{ backgroundColor: "#EBF6FD" }}>
            <Link href="/rechner/" className="inline-flex rounded-full bg-[#FFCC00] px-8 py-3 font-bold text-[#0D2137]">Zum Umzugskosten-Rechner</Link>
          </div>
        </div>
      </div>
    </>
  );
}
