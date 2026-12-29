import { TrackedTool } from "@/components/TrackedTool";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HomeSizeTable } from "@/components/HomeSizeTable";
import { JsonLd } from "@/components/JsonLd";
import { KartonrechnerClient } from "@/components/KartonrechnerClient";
import { webPageAndFaqSchema } from "@/lib/schema";
import { pageCanonical } from "@/lib/site";
import { KARTONRECHNER_FAQS } from "@/lib/tool-faq";
import type { Metadata } from "next";
import { Suspense } from "react";

const PAGE_TITLE = "Wie viele Umzugskartons brauche ich? Tabelle und Rechner";
const PAGE_DESC =
  "2 Zimmer brauchen etwa 35 bis 55 Umzugskartons, 3 Zimmer etwa 50 bis 75. Tabelle nach Wohnungsgröße und Kartonrechner ohne Anmeldung.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  keywords: ["Kartonrechner", "Umzugskartons berechnen", "wie viele Kartons Umzug", "Kartonbedarf"],
  ...pageCanonical("/kartonrechner/"),
  openGraph: {
    type: "website",
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: "/kartonrechner/",
  },
  robots: { index: true, follow: true },
};

export default function KartonrechnerPage() {
  const ld = webPageAndFaqSchema({
    path: "/kartonrechner/",
    title: PAGE_TITLE,
    description: PAGE_DESC,
    faqs: KARTONRECHNER_FAQS,
  });

  return (
    <>
      <JsonLd id="ld-kartonrechner" data={ld} />
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="mb-10">
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
            Wie viele Umzugskartons brauche ich?
          </h1>
          <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-muted">
            Für eine 2-Zimmer-Wohnung rechnen Sie mit etwa 35 bis 55 Umzugskartons, für 3 Zimmer mit 50 bis 75.
            Wie viele es bei Ihnen werden, hängt vor allem von Büchern, Küche und Keller ab.
          </p>
          <div className="mt-6">
            <HomeSizeTable kind="cartons" caption="Anzahl Umzugskartons nach Wohnungsgröße" />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Richtwerte für normal eingerichtete Haushalte. Mit dem Kartonrechner darunter bestimmen Sie Ihren Bedarf genauer.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#kartonrechner" className="inline-flex rounded-full bg-yellow px-8 py-3 font-bold text-ink transition-colors hover:bg-[#F2C200]">
              Genau berechnen
            </a>
            <a href="#material" data-umami-event="material_jump" className="font-medium text-link hover:underline">
              Kartons und Packpapier ansehen
            </a>
          </div>
        </div>
        <Suspense fallback={<p className="py-12 text-center text-muted">Lädt…</p>}>
          <div id="kartonrechner" className="scroll-mt-24"><TrackedTool tool="carton"><KartonrechnerClient /></TrackedTool></div>
        </Suspense>

        <section className="mt-10 border-t border-line pt-8">
          <h2 className="mb-4 text-xl font-bold text-ink sm:text-2xl">Wann Sie mehr oder weniger Kartons brauchen</h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-link" aria-hidden="true" />
              <span><strong className="text-ink">Mehr Kartons:</strong> Viele Bücher, eine volle Küche, Kinder, ein genutzter Keller oder mehr als zehn Jahre in derselben Wohnung.</span>
            </li>
            <li className="flex items-start gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-link" aria-hidden="true" />
              <span><strong className="text-ink">Weniger Kartons:</strong> Sie haben vorher aussortiert, wohnen erst kurz dort oder nehmen Kleidung in Koffern und Taschen mit.</span>
            </li>
            <li className="flex items-start gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-link" aria-hidden="true" />
              <span><strong className="text-ink">Reserve:</strong> Planen Sie rund 10 bis 15 Prozent zusätzlich ein. Bad, Flur und Schubladen werden fast immer unterschätzt.</span>
            </li>
          </ul>
        </section>

        <section className="mt-10 border-t border-line pt-8">
          <h2 className="mb-4 text-xl font-bold text-ink sm:text-2xl">Welche Kartons für welchen Inhalt</h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-link" aria-hidden="true" />
              <span><strong className="text-ink">Standardkartons:</strong> Textilien, Spielzeug, Deko, Vorräte und leichte Haushaltsdinge.</span>
            </li>
            <li className="flex items-start gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-link" aria-hidden="true" />
              <span><strong className="text-ink">Kleine, stabile Kartons:</strong> Bücher, Akten und Werkzeug. Mehr als 15 bis 20 kg sollte ein Karton nicht wiegen.</span>
            </li>
            <li className="flex items-start gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-link" aria-hidden="true" />
              <span><strong className="text-ink">Kartons mit Polsterung:</strong> Gläser, Porzellan und Elektronik. Rechnen Sie Platz für Packpapier ein.</span>
            </li>
            <li className="flex items-start gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-link" aria-hidden="true" />
              <span><strong className="text-ink">Kleiderboxen:</strong> Kleidung, die auf dem Bügel bleiben soll.</span>
            </li>
          </ul>
          <p className="mt-4 leading-relaxed text-muted">
            Wie Sie die Kartons richtig füllen, steht im{" "}
            <a href="/ratgeber/profi-guide-verpacken/" className="font-medium text-link hover:underline">Ratgeber zum Verpacken</a>. Ob alles in einen
            Transporter passt, zeigt der <a href="/lkw-rechner/" className="font-medium text-link hover:underline">LKW-Rechner</a>. Was eine Umzugsfirma kostet,
            berechnen Sie im <a href="/rechner/" className="font-medium text-link hover:underline">Umzugskosten-Rechner</a>.
          </p>
        </section>

        <section className="mt-14" id="faq-kartonrechner" aria-labelledby="faq-kartonrechner-h">
          <h2 id="faq-kartonrechner-h" className="mb-6 text-xl font-bold text-ink">
            Häufige Fragen zum Kartonbedarf
          </h2>
          <FaqAccordion items={KARTONRECHNER_FAQS} />
        </section>
      </div>
    </>
  );
}

