import { TrackedTool } from "@/components/TrackedTool";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { UmzugstagPlaner } from "@/components/UmzugstagPlaner";
import { webPageAndFaqSchema } from "@/lib/schema";
import { pageCanonical } from "@/lib/site";
import { UMZUGSTAG_PLANER_FAQS } from "@/lib/tool-faq";
import type { Metadata } from "next";
import Link from "next/link";

const PAGE_TITLE =
  "Umzugstag-Planer: Ablauf & Zeitplan am Umzugstag";
const PAGE_DESC =
  "Wie plane ich meinen Umzugstag? Interaktiver Zeitplan mit Aufgabenliste zum Abhaken, von morgens bis abends alles im Griff. Kostenlos und ohne Anmeldung.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  keywords: [
    "Umzugstag planen",
    "Umzug Zeitplan",
    "Umzugstag Ablauf",
    "Umzug Tagesplan",
    "Umzugstag Checkliste",
  ],
  ...pageCanonical("/umzugstag-planer/"),
  openGraph: {
    type: "website",
    title: "Umzugstag-Planer: Interaktiver Zeitplan",
    description: PAGE_DESC,
    url: "/umzugstag-planer/",
  },
  robots: { index: true, follow: true },
};

export default function UmzugstagPlanerPage() {
  return (
    <>
      <JsonLd
        id="ld-umzugstag-planer"
        data={webPageAndFaqSchema({
          path: "/umzugstag-planer/",
          title: PAGE_TITLE,
          description: PAGE_DESC,
          faqs: UMZUGSTAG_PLANER_FAQS,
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
              Umzugstag-Planer
            </h1>
            <p className="mt-3 leading-relaxed text-muted">
              Planen Sie den Ablauf Ihres Umzugstags, mit realistischen
              Zeitschätzungen und interaktiver Aufgabenliste zum Abhaken.
            </p>
          </div>
        </div>

        {/* Planer */}
        <TrackedTool tool="moving_day"><UmzugstagPlaner /></TrackedTool>

        {/* Tipps */}
        <div className="mt-8 space-y-12">
          <div
            className="rounded-2xl p-4 text-sm bg-note"
          >
            <strong className="text-ink">Tipp:</strong>{" "}
            <span className="text-muted">
              Drucken Sie diese Seite am Vorabend aus (Strg+P) oder lassen Sie
              sie auf dem Handy offen. So behalten Sie am Umzugstag den
              Überblick. Die Zeiten sind Richtwerte. Passen Sie diese an
              Ihre Situation an.
            </span>
          </div>

          {/* FAQ */}
          <div className="border-t border-line pt-8">
            <h2 className="mb-4 text-lg font-bold text-ink">
              Häufige Fragen
            </h2>
            <FaqAccordion items={UMZUGSTAG_PLANER_FAQS} />
          </div>

          {/* CTA */}
          <div
            className="rounded-2xl p-6 text-center bg-soft"
          >
            <p className="mb-4 font-bold text-ink">
              Was wird Ihr Umzug kosten?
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
