import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { PriceTable } from "@/components/PriceTable";
import { RechnerModeTabs } from "@/components/RechnerModeTabs";
import { EinfacherRechnerForm } from "@/components/EinfacherRechnerForm";
import { HOME_SIZES, priceFor } from "@/lib/price-table";
import { webApplicationSchema, webPageAndFaqSchema } from "@/lib/schema";
import { CONTENT_YEAR, SITE_CONTENT_DATE_LABEL, pageCanonical } from "@/lib/site";
import { RECHNER_FAQS } from "@/lib/tool-faq";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

const PAGE_TITLE = `Umzugskosten berechnen ${CONTENT_YEAR}: schnell oder mit Möbelliste`;
const PAGE_DESC =
  "Umzugskosten berechnen: Schnellschätzung mit 5 Angaben oder genauer mit Möbelliste, Etage und Zusatzleistungen. Kostenlos und ohne Anmeldung.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  ...pageCanonical("/rechner/"),
  openGraph: { title: PAGE_TITLE, description: PAGE_DESC, url: "/rechner/" },
  robots: { index: true, follow: true },
};

export default function RechnerPage() {
  const threeRooms = HOME_SIZES[2];
  return (
    <>
      <JsonLd id="ld-rechner" data={webPageAndFaqSchema({ path: "/rechner/", title: PAGE_TITLE, description: PAGE_DESC, faqs: RECHNER_FAQS })} />
      <JsonLd id="ld-rechner-app" data={webApplicationSchema()} />
      <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
        <Breadcrumbs items={[{ name: "Umzugskosten-Rechner", path: "/rechner/" }]} />
        <h1 className="text-2xl font-bold text-[#0D2137] sm:text-3xl">Umzugskosten berechnen</h1>
        <p className="mb-5 mt-2 text-sm leading-relaxed text-[#5A7A8A]">
          Sie sehen sofort einen Preisrahmen für den Umzug mit einer Firma. Ihre Angaben gehen an niemanden.
        </p>
        <Suspense fallback={<EinfacherRechnerForm />}>
          <RechnerModeTabs />
        </Suspense>

        <section className="mt-14" aria-labelledby="preise-h">
          <h2 id="preise-h" className="text-xl font-bold text-[#0D2137]">Was kostet ein Umzug {CONTENT_YEAR}?</h2>
          <p className="mb-4 mt-2 text-sm leading-relaxed text-[#5A7A8A]">
            Eine 3-Zimmer-Wohnung mit 75 m² kostet mit einer Umzugsfirma bis 50 km rund{" "}
            <strong className="text-[#0D2137]">{priceFor(threeRooms, 50).range}</strong>, auf 500 km rund{" "}
            <strong className="text-[#0D2137]">{priceFor(threeRooms, 500).range}</strong>.
          </p>
          <PriceTable caption="Umzugskosten nach Wohnungsgröße und Entfernung" />
          <p className="mt-3 text-xs leading-relaxed text-[#5A7A8A]">
            Richtwerte aus unserem Rechenmodell, Stand {SITE_CONTENT_DATE_LABEL}. Ohne Zusatzleistungen wie Packservice, Küchenmontage oder Halteverbot.{" "}
            <Link href="/so-rechnen-wir/" className="font-medium text-[#0088CC] underline">So rechnen wir</Link>
          </p>
        </section>

        <section className="mt-12 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm" style={{ borderLeft: "4px solid #0088CC" }}>
          <h2 className="text-lg font-bold text-[#0D2137]">Schnell oder mit Möbelliste?</h2>
          <ul className="mt-3 space-y-3 text-sm leading-relaxed text-[#5A7A8A]">
            <li><strong className="text-[#0D2137]">Schnell:</strong> Fläche, Zimmer, Haushalt, Bundesland und Entfernung. Gut für ein erstes Gefühl.</li>
            <li><strong className="text-[#0D2137]">Mit Möbelliste:</strong> Dazu kommen Möbel, Kartons, Etage, Aufzug, Laufweg, Termin und Zusatzleistungen. Am Ende können Sie alles als PDF speichern und für Ihre Anfragen nutzen.</li>
          </ul>
        </section>

        <section className="mt-12" id="faq-rechner" aria-labelledby="faq-rechner-h">
          <h2 id="faq-rechner-h" className="mb-6 text-xl font-bold text-[#0D2137]">Häufige Fragen zum Rechner</h2>
          <FaqAccordion items={RECHNER_FAQS} />
        </section>
      </div>
    </>
  );
}
