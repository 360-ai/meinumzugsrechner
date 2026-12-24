import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { METHODOLOGY_FAQS } from "@/lib/methodology-faq";
import { webPageAndFaqSchema } from "@/lib/schema";
import { pageCanonical } from "@/lib/site";
import { QUICK_MODEL_NOTICE } from "@/lib/market-benchmark";
import type { Metadata } from "next";
import Link from "next/link";
const TITLE = "So rechnen wir: Annahmen und Grenzen | meinumzugsrechner.de";
const DESC = "So entsteht die vorläufige Umzugskostenschätzung: Preisannahmen, Rechenweg und Grenzen des Schnell- und Detailmodus.";
export const metadata: Metadata = { title: TITLE, description: DESC, ...pageCanonical("/so-rechnen-wir/") };
export default function SoRechnenWirPage() {
  return <>
    <JsonLd id="ld-so-rechnen-wir" data={webPageAndFaqSchema({ path: "/so-rechnen-wir/", title: TITLE, description: DESC, faqs: METHODOLOGY_FAQS })} />
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-10 sm:px-6">
      <Link href="/" className="text-sm text-[#0088CC] hover:underline">Zur Startseite</Link>
      <h1 className="mt-6 text-3xl font-bold text-[#0D2137]">So rechnen wir</h1>
      <p className="mt-4 rounded-2xl border border-[#FF770040] bg-[#FFF3E8] p-4 text-sm leading-relaxed text-[#0D2137]">{QUICK_MODEL_NOTICE}</p>
      <section className="mt-10 space-y-4 text-sm leading-relaxed text-[#5A7A8A]">
        <h2 className="text-xl font-bold text-[#0D2137]">Was die Schnellschätzung berücksichtigt</h2>
        <p>Wohnfläche, Zimmerzahl, Haushaltsgröße, Bundesland und Entfernung bestimmen den Preisrahmen. Grundlage sind interne Preisbänder. Sie wurden nicht durch eine repräsentative Auswertung aktueller Angebote bestätigt. Die Ergebnisse sind deshalb eine erste Rechenhilfe zur Vorbereitung Ihrer Anfrage.</p>
        <p>Etagen, Aufzüge, Laufwege, Umzugstermin, besondere Möbel und Zusatzleistungen werden im Schnellmodus nicht abgefragt und verändern dort den Preis nicht. Bundeslandfaktoren sind pauschale Annahmen. Stadtseiten verwenden dasselbe Modell und enthalten keine eigenen lokalen Preisstudien.</p>
      </section>
      <section className="mt-10 space-y-4 text-sm leading-relaxed text-[#5A7A8A]">
        <h2 className="text-xl font-bold text-[#0D2137]">Rechenweg und technische Stützpunkte</h2>
        <p>Für die Größe verwenden wir Stützpunkte bei 30, 55, 75, 100 und 130 m² sowie bei 1 bis 5 Zimmern. Zwischen den Flächenwerten rechnen wir linear. Maßgeblich ist die größere Einordnung aus Fläche und Zimmerzahl. Haushaltsgröße und Bundesland verändern die Preisbänder über pauschale Faktoren.</p>
        <p>Die bisherigen Preisbänder für lokale, regionale und weite Umzüge liegen rechnerisch bei 50, 200 und 600 km. Bis 50 km bleibt das lokale Band gleich. Dazwischen werden die Preise linear interpoliert; oberhalb von 600 km läuft die Steigung des letzten Abschnitts weiter. Insbesondere 600 km ist eine technische Annahme, kein aus Angeboten ermittelter Schwellenwert.</p>
        <p>Über 130 m² oder 5 Zimmer wird das Haus-Preisband je weiterer Größenstufe um 25 Prozent erhöht. Eine Stufe entspricht 30 m² oder einem zusätzlichen Zimmer; die größere Überschreitung zählt. Diese Fortschreibung verhindert identische Ergebnisse für stark unterschiedlich große Haushalte. Für diese Bereiche fehlen belegte Preisgrundlagen.</p>
        <p>Die Ausgabe wird auf 50 Euro gerundet. Kleine Eingabeänderungen können deshalb denselben angezeigten Betrag ergeben. Unterstützt werden 10 bis 500 m², 1 bis 15 Zimmer und 0 bis 2.000 km.</p>
      </section>
      <section className="mt-10 space-y-4 text-sm leading-relaxed text-[#5A7A8A]">
        <h2 className="text-xl font-bold text-[#0D2137]">Beispiel und Grenzen</h2>
        <p>75 m², 3 Zimmer, 2 Personen, Hessen und 50 km ergeben im Modell 900 bis 1.500 Euro. Bei 200 km sind es 1.300 bis 2.200 Euro. Dies sind Rechenbeispiele, keine verifizierten Angebote.</p>
        <p>Volumen, Personal und Arbeitszeit werden separat überschlagen. Die Zeitangabe im Schnellmodus enthält keine Fahrzeit und ist kein Ablaufplan. Das geschätzte Volumen ist im bisherigen Modell auf 220 m³ begrenzt; bei sehr großen Haushalten ersetzt es keine Inventarliste. Auch die ergänzende Selbstumzugsschätzung ist vereinfacht und kann zusätzliche Fahrt- oder Miettage nicht zuverlässig abbilden.</p>
        <p>Der Detailmodus nutzt eine eigene interne Zeit- und Preismatrix. Das Volumen wird je Gegenstandsart mit vorläufigen Ladevolumen angesetzt, zum Beispiel 0,2 m³ für einen Nachttisch und 3 m³ für einen großen Kleiderschrank. Das sind keine vermessenen Möbelmaße. Küchengeräte zählen unabhängig davon, ob eine Küchenzeile mitgenommen wird. Personenminuten werden durch die Helferzahl geteilt; für den Preis kann eine längere Mindestzeit gelten. Beide Zeiten werden getrennt angezeigt. Auch diese Berechnung befindet sich in der Erprobung. Mehr Eingaben helfen bei der Vorbereitung einer Angebotsanfrage, belegen aber noch keine höhere Preisgenauigkeit. Lassen Sie sich Leistungen, Umsatzsteuer, Versicherung und mögliche Zuschläge im konkreten Angebot ausweisen.</p>
      </section>
      <section className="mt-10 rounded-2xl bg-[#EBF6FD] p-6">
        <h2 className="text-lg font-bold text-[#0D2137]">Den eigenen Umzug vorbereiten</h2>
        <p className="mt-2 text-sm text-[#5A7A8A]">Nutzen Sie die Schätzung als Ausgangspunkt und vergleichen Sie Angebote mit demselben Leistungsumfang.</p>
        <Link href="/rechner/" className="mt-4 inline-flex rounded-full bg-[#FFCC00] px-8 py-3 font-bold text-[#0D2137]">Zum Umzugskosten-Rechner</Link>
      </section>
      <section className="mt-10"><h2 className="mb-4 text-xl font-bold text-[#0D2137]">Fragen zur Methodik</h2><FaqAccordion items={METHODOLOGY_FAQS} /></section>
    </div>
  </>;
}
