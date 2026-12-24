import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { RechnerModeTabs } from "@/components/RechnerModeTabs";
import { webApplicationSchema, webPageAndFaqSchema } from "@/lib/schema";
import { pageCanonical } from "@/lib/site";
import { RECHNER_FAQS } from "@/lib/tool-faq";
import type { Metadata } from "next";
import { Suspense } from "react";

const PAGE_TITLE = "Umzugskosten berechnen 2026: kostenlos & ohne Anmeldung | meinumzugsrechner.de";
const PAGE_DESC =
  "Umzugskosten kostenlos und ohne Anmeldung schätzen. Vorläufiges Modell mit Wohnfläche und Strecke oder Detailmodus mit Möbelliste.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  keywords: ["Umzugskostenrechner", "Umzugskostenrechner online", "Umzugskosten berechnen", "was kostet ein Umzug", "Umzugskosten berechnen ohne Anmeldung", "Umzug Kosten berechnen kostenlos"],
  ...pageCanonical("/rechner/"),
  openGraph: {
    title: "Umzugskosten berechnen 2026: kostenlos & ohne Anmeldung",
    description:
      "Umzugskosten kostenlos und ohne Anmeldung schätzen. Vorläufiges Modell mit Wohnfläche und Strecke oder Detailmodus mit Möbelliste.",
    url: "/rechner/",
  },
  robots: { index: true, follow: true },
};

export default function RechnerPage() {
  const ld = webPageAndFaqSchema({
    path: "/rechner/",
    title: PAGE_TITLE,
    description: PAGE_DESC,
    faqs: RECHNER_FAQS,
  });

  return (
    <>
      <JsonLd id="ld-rechner" data={ld} />
      <JsonLd id="ld-rechner-app" data={webApplicationSchema()} />
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#0D2137] sm:text-3xl">Umzugskosten-Rechner</h1>
          <p className="mt-2 text-sm leading-relaxed text-[#5A7A8A]">
            Wählen Sie zwischen einer vorläufigen Schnellschätzung und dem Detailmodus mit Inventar, Gebäudedetails und Zusatzleistungen. Beide Preisrahmen beruhen auf Modellannahmen, nicht auf einer repräsentativen Auswertung aktueller Angebote.
          </p>
        </div>
        <Suspense fallback={<p className="py-12 text-center text-muted">Formular wird geladen...</p>}>
          <RechnerModeTabs />
        </Suspense>

        <section className="mt-10 space-y-4">
          <h2 className="text-xl font-bold text-[#0D2137]">Welcher Modus passt zu Ihnen?</h2>
          <p className="text-sm leading-relaxed text-[#5A7A8A]">
            Die Schnellschätzung ist ideal, wenn Sie in unter einer Minute ein Gefühl für den
            möglichen Kostenrahmen bekommen möchten. Der Detailmodus lohnt sich, wenn Sie Möbel,
            schwierige Zugänge oder Zusatzleistungen bereits konkreter einordnen wollen und mit
            einer vorläufigen Berechnung arbeiten können.
          </p>
          <p className="text-sm leading-relaxed text-[#5A7A8A]">
            Wenn Sie verstehen möchten, wie der Korridor zustande kommt, finden Sie die Logik
            transparent auf{" "}
            <a href="/so-rechnen-wir/" className="text-[#0088CC] hover:underline">
              So rechnen wir
            </a>
            .
          </p>
        </section>

        <section className="mt-14 rounded-2xl border border-slate-100 bg-[#FAFCFE] p-6">
          <h2 className="mb-4 text-lg font-bold text-[#0D2137]">
            Umzugskosten berechnen: So funktioniert es
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-[#5A7A8A]">
            <p>
              Unser <strong>Umzugskostenrechner</strong> zeigt Ihnen einen vorläufigen Preiskorridor
              für Ihren Umzug in Deutschland. Egal ob Lokalumzug innerhalb der Stadt oder Fernumzug in
              eine andere Region. Der Rechner berücksichtigt <strong>Wohnfläche, Zimmerzahl, Entfernung,
              Bundesland und Haushaltsgröße</strong>.
            </p>
            <p>
              Im Detailmodus können Sie zusätzlich Ihre Möbel, Etage, Aufzug, Zugangsweg und
              Zusatzleistungen wie Ein-/Auspacken oder Möbelmontage angeben. So erhalten Sie eine
              ausführlichere Grundlage für Ihre Angebotsanfrage. Eine höhere Preisgenauigkeit ist damit noch nicht belegt.
            </p>
            <p>
              <strong>Rechenbeispiel:</strong> Für 75 m², 3 Zimmer, 2 Personen, Hessen und 50 km ergibt das Modell 900 bis 1.500 Euro. Dies ist kein verifiziertes Marktangebot. Etagen, Zugang, Saison und Zusatzleistungen sind im Schnellmodus nicht berücksichtigt.
            </p>
          </div>
        </section>

        <section className="mt-10" id="faq-rechner" aria-labelledby="faq-rechner-h">
          <h2 id="faq-rechner-h" className="mb-6 text-xl font-bold text-[#0D2137]">
            Häufige Fragen zum Rechner
          </h2>
          <FaqAccordion items={RECHNER_FAQS} />
        </section>
      </div>
    </>
  );
}

