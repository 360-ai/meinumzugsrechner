import { TrackedTool } from "@/components/TrackedTool";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HomeSizeTable } from "@/components/HomeSizeTable";
import { JsonLd } from "@/components/JsonLd";
import { LkwRechnerClient } from "@/components/LkwRechnerClient";
import { webPageAndFaqSchema } from "@/lib/schema";
import { pageCanonical } from "@/lib/site";
import { LKW_RECHNER_FAQS } from "@/lib/tool-faq";
import type { Metadata } from "next";
import { Suspense } from "react";

const PAGE_TITLE = "LKW-Rechner Umzug: Welche Größe für 1 bis 5 Zimmer?";
const PAGE_DESC =
  "Welcher LKW für den Umzug? 1 Zimmer passt meist in einen 3,5-Tonner, 3 Zimmer in einen 7,5-Tonner. Größe, Fahrten und Führerschein berechnen.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  keywords: ["LKW Rechner Umzug", "Transporter Größe berechnen", "LKW mieten Umzug", "Umzugswagen Größe"],
  ...pageCanonical("/lkw-rechner/"),
  openGraph: {
    type: "website",
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: "/lkw-rechner/",
  },
  robots: { index: true, follow: true },
};

export default function LkwRechnerPage() {
  const ld = webPageAndFaqSchema({
    path: "/lkw-rechner/",
    title: PAGE_TITLE,
    description: PAGE_DESC,
    faqs: LKW_RECHNER_FAQS,
  });

  return (
    <>
      <JsonLd id="ld-lkw-rechner" data={ld} />
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="mb-10">
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
            LKW-Rechner: Welcher LKW passt zu Ihrem Umzug?
          </h1>
          <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-muted">
            Für 1 Zimmer reicht meist ein Transporter mit 3,5 Tonnen. Für 2 bis 3 Zimmer brauchen Sie einen 7,5-Tonner
            oder mehrere Fahrten, für 4 Zimmer einen 12-Tonner.
          </p>
          <div className="mt-6">
            <HomeSizeTable kind="truck" caption="Passender LKW nach Wohnungsgröße" />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Mit Führerschein B gerechnet auf einen großen Transporter mit 16 m³. Es sind Richtwerte, auch die Nutzlast zählt.
          </p>
          <div className="mt-6">
            <a href="#lkw-rechner" className="inline-flex rounded-full bg-yellow px-8 py-3 font-bold text-ink transition-colors hover:bg-[#F2C200]">
              Genau berechnen
            </a>
          </div>
        </div>
        <Suspense fallback={<p className="py-12 text-center text-muted">Lädt…</p>}>
          <div id="lkw-rechner" className="scroll-mt-24"><TrackedTool tool="truck"><LkwRechnerClient /></TrackedTool></div>
        </Suspense>

        <section className="mt-10 border-t border-line pt-8">
          <h2 className="mb-4 text-xl font-bold text-ink sm:text-2xl">Worauf es neben der Größe ankommt</h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-link" aria-hidden="true" />
              <span><strong className="text-ink">Nutzlast:</strong> Ein 3,5-Tonner mit Koffer darf oft nur 700 bis 1.000 kg laden. Bücher und Geräte bringen ihn schnell ans Limit.</span>
            </li>
            <li className="flex items-start gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-link" aria-hidden="true" />
              <span><strong className="text-ink">Strecke:</strong> Bei kurzen Wegen sind zwei Fahrten oft kein Problem. Bei langen Strecken lohnt sich ein größerer LKW.</span>
            </li>
            <li className="flex items-start gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-link" aria-hidden="true" />
              <span><strong className="text-ink">Zufahrt:</strong> Prüfen Sie Parkplatz, Durchfahrtshöhe und enge Straßen an beiden Adressen.</span>
            </li>
            <li className="flex items-start gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-link" aria-hidden="true" />
              <span><strong className="text-ink">Puffer:</strong> Wählen Sie im Zweifel die nächste Größe. Wer zu knapp plant, fährt oft ein weiteres Mal.</span>
            </li>
          </ul>
          <p className="mt-4 leading-relaxed text-muted">
            Worauf Sie im Mietvertrag achten, steht im{" "}
            <a href="/ratgeber/lkw-mieten/" className="font-medium text-link hover:underline">Ratgeber zum Umzugswagen</a>. Den Bedarf an Umzugskartons
            zeigt der <a href="/kartonrechner/" className="font-medium text-link hover:underline">Kartonrechner</a>. Was eine Umzugsfirma kostet, berechnen
            Sie im <a href="/rechner/" className="font-medium text-link hover:underline">Umzugskosten-Rechner</a>.
          </p>
        </section>

        <section className="mt-14" id="faq-lkw-rechner" aria-labelledby="faq-lkw-rechner-h">
          <h2 id="faq-lkw-rechner-h" className="mb-6 text-xl font-bold text-ink">
            Häufige Fragen zur Fahrzeuggröße
          </h2>
          <FaqAccordion items={LKW_RECHNER_FAQS} />
        </section>
      </div>
    </>
  );
}

