import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PriceTable } from "@/components/PriceTable";
import { CITIES } from "@/lib/city-data";
import { HOME_SIZES, priceFor } from "@/lib/price-table";
import { webPageOnlySchema } from "@/lib/schema";
import { CONTENT_YEAR, SITE_CONTENT_DATE_LABEL, pageCanonical } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";

const PAGE_TITLE = `Umzugskosten ${CONTENT_YEAR}: Tabelle und Preise nach Stadt`;
const PAGE_DESC = `Was kostet ein Umzug ${CONTENT_YEAR}? Preistabelle nach Wohnungsgröße und Entfernung, typische Zusatzkosten und Richtwerte für ${CITIES.length} deutsche Städte.`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  ...pageCanonical("/umzugskosten/"),
  openGraph: { type: "website", title: PAGE_TITLE, description: PAGE_DESC, url: "/umzugskosten/" },
  robots: { index: true, follow: true },
};

/** Spannen aus docs/preisquellen-2026-12.md */
const EXTRAS = [
  { name: "Halteverbotszone, je Adresse", price: "80 bis 200 €" },
  { name: "Küche ab- und aufbauen", price: "400 bis 1.200 €" },
  { name: "Klavier transportieren", price: "150 bis 400 €" },
  { name: "Möbellift, je Tag", price: "150 bis 350 €" },
  { name: "Umzugskarton, je Stück", price: "2 bis 4 €" },
];

export default function UmzugskostenHubPage() {
  const states = [...new Set(CITIES.map((c) => c.bundeslandName))].sort((a, b) => a.localeCompare(b, "de"));
  const three = HOME_SIZES[2];

  return (
    <>
      <JsonLd id="ld-umzugskosten-hub" data={webPageOnlySchema({ path: "/umzugskosten/", title: PAGE_TITLE, description: PAGE_DESC })} />
      <div className="mx-auto max-w-5xl px-4 pb-16 pt-8 sm:px-6">
        <Breadcrumbs items={[{ name: "Umzugskosten", path: "/umzugskosten/" }]} />
        <h1 className="text-3xl font-bold text-[#0D2137]">Umzugskosten {CONTENT_YEAR}</h1>
        <p className="mb-6 mt-3 max-w-3xl leading-relaxed text-[#5A7A8A]">
          Ein Umzug mit Firma kostet für 3 Zimmer bis 50 km rund <strong className="text-[#0D2137]">{priceFor(three, 50).range}</strong>.
          Entscheidend sind Menge, Strecke, Etage und Zusatzleistungen.
        </p>
        <PriceTable caption="Umzugskosten nach Wohnungsgröße und Entfernung" />
        <p className="mt-3 text-sm text-[#5A7A8A]">
          Richtwerte, Stand {SITE_CONTENT_DATE_LABEL}. <Link href="/so-rechnen-wir/" className="font-medium text-[#0088CC] underline">So rechnen wir</Link>
        </p>
        <Link href="/rechner/" className="mt-6 inline-flex rounded-full bg-[#FFCC00] px-8 py-3 font-bold text-[#0D2137]">Eigenen Umzug berechnen</Link>

        <section className="mt-12 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm" style={{ borderLeft: "4px solid #FF7700" }}>
          <h2 className="text-xl font-bold text-[#0D2137]">Typische Zusatzkosten</h2>
          <dl className="mt-4 divide-y divide-slate-100 text-sm">
            {EXTRAS.map((e) => (
              <div key={e.name} className="flex justify-between gap-4 py-2">
                <dt className="text-[#5A7A8A]">{e.name}</dt>
                <dd className="whitespace-nowrap font-bold text-[#0D2137]">{e.price}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-[#5A7A8A]">Übliche Spannen aus veröffentlichten Preisübersichten. Region und Aufwand entscheiden.</p>
        </section>

        <section className="mt-12" aria-labelledby="staedte-h">
          <h2 id="staedte-h" className="text-xl font-bold text-[#0D2137]">Umzugskosten nach Stadt</h2>
          <p className="mt-2 text-sm text-[#5A7A8A]">Die Preise unterscheiden sich im Modell nach Bundesland. Auf den Stadtseiten finden Sie zusätzlich Beispielstrecken und Hinweise zur Zufahrt.</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {states.map((state) => (
              <div key={state}>
                <h3 className="text-sm font-bold text-[#0D2137]">{state}</h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {CITIES.filter((c) => c.bundeslandName === state).map((c) => (
                    <li key={c.slug}>
                      <Link href={`/umzugskosten/${c.slug}/`} className="block rounded-full bg-[#EBF6FD] px-4 py-2 text-sm font-medium text-[#0D2137] hover:text-[#0088CC]">{c.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
