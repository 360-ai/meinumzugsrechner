import { TrackedTool } from "@/components/TrackedTool";
import { EntruempelungsRechner } from "@/components/EntruempelungsRechner";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { webPageAndFaqSchema } from "@/lib/schema";
import { pageCanonical } from "@/lib/site";
import { ENTRUEMPELUNG_RECHNER_FAQS } from "@/lib/tool-faq";
import type { Metadata } from "next";
import Link from "next/link";

const PAGE_TITLE =
  "Entrümpelungsrechner: Was kostet eine Entrümpelung? ";
const PAGE_DESC =
  "Was kostet eine Entrümpelung pro qm? Kosten für Container oder Firma nach Wohnfläche, Füllgrad und Etage berechnen. Kostenlos, ohne Anmeldung.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  keywords: [
    "Entrümpelung Kosten",
    "Entrümpelungsrechner",
    "Entrümpelung Kosten pro qm",
    "Wohnungsauflösung Kosten",
    "Container Entrümpelung",
  ],
  ...pageCanonical("/entruempelungsrechner/"),
  openGraph: {
    type: "website",
    title: "Entrümpelungs-Rechner: Kosten berechnen",
    description: PAGE_DESC,
    url: "/entruempelungsrechner/",
  },
  robots: { index: true, follow: true },
};

export default function EntruempelungsRechnerPage() {
  return (
    <>
      <JsonLd
        id="ld-entruempelungsrechner"
        data={webPageAndFaqSchema({
          path: "/entruempelungsrechner/",
          title: PAGE_TITLE,
          description: PAGE_DESC,
          faqs: ENTRUEMPELUNG_RECHNER_FAQS,
        })}
      />

      <div className="mx-auto max-w-3xl px-4 pb-16 pt-8 sm:px-6">
        {/* Hero */}
        <div className="mb-8">
          <Link
            href="/"
            className="mb-3 inline-flex items-center gap-1 text-sm font-medium text-link hover:underline"
          >
            ← Startseite
          </Link>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Entrümpelungs-Rechner
            </h1>
            <p className="mt-3 leading-relaxed text-muted">
              Schätzen Sie die Kosten einer Entrümpelung, ob Container mieten
              oder Firma beauftragen. Unverbindlich und ohne Anmeldung.
            </p>
          </div>
        </div>

        {/* Rechner */}
        <TrackedTool tool="clearance"><EntruempelungsRechner /></TrackedTool>

        {/* Tipps + FAQ + CTA */}
        <div className="mt-8 space-y-12">
          <div
            className="rounded-2xl p-4 text-sm bg-note"
          >
            <strong className="text-ink">Spartipp:</strong>{" "}
            <span className="text-muted">
              Sortieren Sie vor der Entrümpelung selbst aus: Brauchbares
              verschenken (z.&nbsp;B. nebenan.de, Kleinanzeigen) oder
              zum Wertstoffhof bringen. So reduzieren Sie das Volumen und
              sparen bei Container und Firma.
            </span>
          </div>

          {/* Anbieter-Empfehlung */}
          <div
            className="border-t border-line pt-8"
          >
            <h2 className="mb-3 text-lg font-bold text-ink">
              Anbieter für Haushaltsauflösungen
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              Anzeige, Raum Baden-Württemberg:{" "}
              <a
                href="https://www.fritsch-haushaltsaufloesung.de/"
                data-umami-event="partner_click"
                data-umami-event-partner="fritsch"
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="font-medium text-link hover:underline"
              >
                Haushaltsauflösung Peter Fritsch
              </a>
              .
            </p>
          </div>

          {/* FAQ */}
          <div className="border-t border-line pt-8">
            <h2 className="mb-4 text-lg font-bold text-ink">
              Häufige Fragen
            </h2>
            <FaqAccordion items={ENTRUEMPELUNG_RECHNER_FAQS} />
          </div>

          {/* CTA */}
          <div
            className="rounded-2xl p-6 text-center bg-soft"
          >
            <p className="mb-4 font-bold text-ink">
              Entrümpelung erledigt? Jetzt den Umzug planen!
            </p>
            <Link
              href="/rechner/"
              className="inline-flex items-center justify-center rounded-full px-8 py-3 font-bold text-ink transition-colors bg-yellow hover:bg-[#F2C200]"
            >
              Zum Umzugskosten-Rechner →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
