import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { PriceTable } from "@/components/PriceTable";
import { type CityData, exampleRoutes, getAllCitySlugs, getCityBySlug, nearestCities } from "@/lib/city-data";
import { generateCityFaqs } from "@/lib/city-faq";
import { REGION_FACTOR } from "@/lib/market-benchmark";
import { HOME_SIZES, priceFor } from "@/lib/price-table";
import { webPageAndFaqSchema } from "@/lib/schema";
import { CONTENT_YEAR, SITE_CONTENT_DATE_LABEL, pageCanonical } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ stadt: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllCitySlugs().map((stadt) => ({ stadt }));
}

function seo(city: CityData) {
  const three = priceFor(HOME_SIZES[2], 50, city.bundesland).range;
  return {
    path: `/umzugskosten/${city.slug}/`,
    title: `Umzugskosten ${city.name} ${CONTENT_YEAR}: Preise nach Zimmern`,
    description: `Umzug in ${city.name}: 3 Zimmer kosten mit Firma rund ${three}. Preistabelle, Beispielstrecken und Tipps zur Zufahrt.`,
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const city = getCityBySlug((await params).stadt);
  if (!city) return {};
  const { path, title, description } = seo(city);
  return {
    title,
    description,
    ...pageCanonical(path),
    openGraph: { type: "article", title, description, url: path },
    robots: { index: true, follow: true },
  };
}

function regionText(city: CityData): string {
  const percent = Math.round(((REGION_FACTOR[city.bundesland] ?? 1) - 1) * 100);
  if (percent === 0) return `Für ${city.bundeslandName} rechnen wir ohne regionalen Zu- oder Abschlag.`;
  return `Für ${city.bundeslandName} rechnen wir pauschal mit ${Math.abs(percent)} Prozent ${percent > 0 ? "Aufschlag" : "Abschlag"}.`;
}

const TH = "px-4 py-3 text-left font-bold text-[#0D2137]";
const CARD = "rounded-2xl border border-slate-100 bg-white p-6 shadow-sm";

export default async function CityPage({ params }: Props) {
  const city = getCityBySlug((await params).stadt);
  if (!city) notFound();

  const { path, title, description } = seo(city);
  const faqs = generateCityFaqs(city);
  const routes = exampleRoutes(city);
  const [one, two, three] = HOME_SIZES;

  return (
    <>
      <JsonLd id={`ld-umzugskosten-${city.slug}`} data={webPageAndFaqSchema({ path, title, description, faqs })} />
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-8 sm:px-6">
        <Breadcrumbs items={[{ name: "Umzugskosten", path: "/umzugskosten/" }, { name: city.name, path }]} />

        <h1 className="text-3xl font-bold text-[#0D2137]">Was kostet ein Umzug in {city.name}?</h1>
        <p className="mb-6 mt-3 leading-relaxed text-[#5A7A8A]">
          Mit Umzugsfirma kostet eine 3-Zimmer-Wohnung innerhalb von {city.name} rund{" "}
          <strong className="text-[#0D2137]">{priceFor(three, 50, city.bundesland).range}</strong>, eine 1-Zimmer-Wohnung rund{" "}
          <strong className="text-[#0D2137]">{priceFor(one, 50, city.bundesland).range}</strong>. {regionText(city)}
        </p>

        <PriceTable caption={`Umzugskosten ${city.name} nach Wohnungsgröße und Entfernung`} bundesland={city.bundesland} />
        <p className="mt-3 text-xs leading-relaxed text-[#5A7A8A]">
          Richtwerte aus unserem Modell, keine Preiserhebung vor Ort. Stand {SITE_CONTENT_DATE_LABEL}. Etage, Laufweg und Zusatzleistungen kommen dazu.{" "}
          <Link href="/so-rechnen-wir/" className="font-medium text-[#0088CC] underline">So rechnen wir</Link>
        </p>
        <Link href="/rechner/" className="mt-6 inline-flex rounded-full bg-[#FFCC00] px-8 py-3 font-bold text-[#0D2137]">Eigenen Umzug berechnen</Link>

        <div className="mt-10 space-y-6">
          <section>
            <h2 className="mb-3 text-xl font-bold text-[#0D2137]">Umzug von {city.name} in andere Städte</h2>
            <div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-sm" tabIndex={0} role="region" aria-label="Beispielstrecken">
              <table className="w-full min-w-[30rem] text-sm">
                <thead>
                  <tr style={{ backgroundColor: "#EBF6FD" }}>
                    <th scope="col" className={TH}>Ziel</th>
                    <th scope="col" className={TH}>{two.label}</th>
                    <th scope="col" className={TH}>{three.label}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-[#0D2137]">
                  {routes.map(({ target, km }) => (
                    <tr key={target.slug}>
                      <th scope="row" className={TH}>{target.name}<span className="block text-xs font-normal text-[#5A7A8A]">rund {km} km</span></th>
                      <td className="whitespace-nowrap px-4 py-3">{priceFor(two, km, city.bundesland).range}</td>
                      <td className="whitespace-nowrap px-4 py-3">{priceFor(three, km, city.bundesland).range}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-[#5A7A8A]">Entfernungen aus der Luftlinie geschätzt. Für Ihre Route die Strecke aus der Karten-App nehmen.</p>
          </section>

          <section className={CARD} style={{ borderLeft: "4px solid #FF7700" }}>
            <h2 className="mb-3 text-lg font-bold text-[#0D2137]">Worauf Sie in {city.name} achten sollten</h2>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#5A7A8A]">
              {city.hinweise.map((h) => <li key={h}>{h}</li>)}
            </ul>
            <p className="mt-4 text-sm">
              <Link href="/ratgeber/halteverbot/" className="font-medium text-[#0088CC] hover:underline">Halteverbot beantragen: So geht es</Link>
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-[#0D2137]">Häufige Fragen</h2>
            <FaqAccordion items={faqs} />
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-[#0D2137]">Städte in der Nähe</h2>
            <ul className="flex flex-wrap gap-2">
              {nearestCities(city, 6).map((c) => (
                <li key={c.slug}>
                  <Link href={`/umzugskosten/${c.slug}/`} className="block rounded-full bg-[#EBF6FD] px-4 py-2 text-sm font-medium text-[#0D2137] hover:text-[#0088CC]">{c.name}</Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
