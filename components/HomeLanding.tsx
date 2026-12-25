import { FaqAccordion } from "@/components/FaqAccordion";
import { Hero } from "@/components/Hero";
import { PriceTable } from "@/components/PriceTable";
import { CITIES } from "@/lib/city-data";
import { HOME_PAGE_FAQS } from "@/lib/home-faq";
import { HOME_SIZES, priceFor } from "@/lib/price-table";
import { CONTENT_YEAR, SITE_CONTENT_DATE_LABEL } from "@/lib/site";
import Link from "next/link";
import type { ReactNode } from "react";

const TOOLS: { href: string; icon: ReactNode; title: string; text: string }[] = [
  { href: "/kartonrechner/", icon: <><path d="M3 8l9-5 9 5v8l-9 5-9-5z" /><path d="M3 8l9 5 9-5M12 13v8M7.5 5.5l9 5" /></>, title: "Kartonrechner", text: "Wie viele Kartons Sie brauchen, getrennt nach Büchern, Kleidung und Geschirr." },
  { href: "/lkw-rechner/", icon: <><path d="M2 6h12v11H2zM14 10h4l4 4v3h-8z" /><circle cx="6.5" cy="17.5" r="2" /><circle cx="17.5" cy="17.5" r="2" /></>, title: "LKW-Rechner", text: "Welches Fahrzeug passt, wie oft Sie fahren und welcher Führerschein nötig ist." },
  { href: "/vergleich/", icon: <><path d="M12 4v16M7 20h10M4 7h16" /><path d="M5 7l-3 7h6zM19 7l-3 7h6z" /></>, title: "Selbst oder Firma?", text: "Eigene Kosten eintragen und mit einem Angebot vergleichen." },
  { href: "/entruempelungsrechner/", icon: <><path d="M3 9h18l-2 11H5z" /><path d="M8 9l2-6h7l-1 6M9 13v3M15 13v3" /></>, title: "Entrümpelungsrechner", text: "Was Container oder Räumung durch eine Firma ungefähr kosten." },
  { href: "/checklisten/", icon: <><path d="M10 6h11M10 12h11M10 18h11" /><path d="M3 6l1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17" /></>, title: "Checklisten", text: "Vom Kündigen bis zum Ummelden, zum Abhaken und Ausdrucken." },
  { href: "/materialtipps/", icon: <><circle cx="10" cy="11" r="7" /><circle cx="10" cy="11" r="2.5" /><path d="M10 18h11v-3" /></>, title: "Materialtipps", text: "Was beim Packen und Tragen wirklich hilft." },
];

const STEPS = [
  { title: "Rahmen kennen", text: "Mit dem Rechner sehen Sie, was in etwa realistisch ist." },
  { title: "Umfang festhalten", text: "Die Möbelliste wird Ihre Vorlage. So bekommt jede Firma dieselben Angaben." },
  { title: "Angebote vergleichen", text: "Zwei bis drei Angebote einholen und Ausreißer gezielt hinterfragen." },
];

const TOP_CITIES = ["berlin", "hamburg", "muenchen", "koeln", "frankfurt", "stuttgart", "duesseldorf", "leipzig", "dortmund", "hannover", "nuernberg", "dresden"];

const H2 = "text-3xl font-extrabold tracking-[-0.02em] text-ink sm:text-4xl";
const LINK = "font-medium text-link underline underline-offset-2";

export function HomeLanding() {
  const [one, , three] = HOME_SIZES;
  return (
    <>
      <Hero />

      <section className="bg-white py-14 md:py-20" aria-labelledby="preise-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 id="preise-heading" className={H2}>Was kostet ein Umzug {CONTENT_YEAR}?</h2>
          <p className="mb-8 mt-4 max-w-[68ch] text-lg leading-relaxed text-muted">
            Mit Umzugsfirma kostet eine 3-Zimmer-Wohnung bis 50 km rund <strong className="text-ink">{priceFor(three, 50).range}</strong>.
            Bei 500 km sind es rund <strong className="text-ink">{priceFor(three, 500).range}</strong>. Ein Ein-Zimmer-Umzug in der Nähe
            liegt bei etwa <strong className="text-ink">{priceFor(one, 50).range}</strong>.
          </p>
          <PriceTable caption="Umzugskosten mit Umzugsfirma nach Wohnungsgröße und Entfernung" />
          <p className="mt-5 max-w-[80ch] text-sm leading-relaxed text-muted">
            Richtwerte aus unserem Rechenmodell, abgeglichen mit veröffentlichten Preisspannen, Stand {SITE_CONTENT_DATE_LABEL}. Packservice, Küche und Halteverbot kommen dazu.{" "}
            <Link href="/so-rechnen-wir/" className={LINK}>So rechnen wir</Link>
          </p>
        </div>
      </section>

      <section className="bg-soft py-14 md:py-20" aria-labelledby="tools-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 id="tools-heading" className={H2}>Weitere Helfer für Ihren Umzug</h2>
          <ul className="mt-8 grid md:grid-cols-2 md:gap-x-14">
            {TOOLS.map((t) => (
              <li key={t.href} className="border-t border-[#C3DCEA]">
                <Link href={t.href} className="group flex h-full gap-5 py-6">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-9 w-9 flex-shrink-0 text-link" aria-hidden="true">{t.icon}</svg>
                  <span>
                    <span className="block text-lg font-bold text-ink group-hover:text-link group-hover:underline">{t.title}</span>
                    <span className="mt-1 block leading-relaxed text-muted">{t.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="border-t border-[#C3DCEA] pt-6 text-muted">
            Dazu <Link href="/ratgeber/" className={LINK}>24 Ratgeber</Link>, zum Beispiel zu{" "}
            <Link href="/ratgeber/halteverbot/" className={LINK}>Halteverbot</Link>,{" "}
            <Link href="/ratgeber/umzugsfirma-finden/" className={LINK}>Umzugsfirma finden</Link> und{" "}
            <Link href="/ratgeber/ummelden/" className={LINK}>Ummelden</Link>.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20" aria-labelledby="steps-heading">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-[1fr_1.3fr] md:gap-14">
          <div>
            <h2 id="steps-heading" className={H2}>So kommen Sie zu einem fairen Angebot</h2>
            <Link href="/rechner/?mode=detail" className="mt-7 inline-flex rounded-full bg-yellow px-7 py-3 font-bold text-ink transition-colors hover:bg-[#F2C200]">
              Mit Möbelliste rechnen
            </Link>
          </div>
          <ol className="space-y-7">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-5">
                <span className="w-8 flex-shrink-0 text-4xl font-extrabold leading-none text-link" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3 className="text-lg font-bold text-ink">{s.title}</h3>
                  <p className="mt-1 leading-relaxed text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white pb-14 md:pb-20" aria-labelledby="cities-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="border-t border-line pt-14 md:pt-20">
            <h2 id="cities-heading" className={H2}>Umzugskosten in Ihrer Stadt</h2>
            <ul className="mt-6 grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:grid-cols-4">
              {TOP_CITIES.map((slug) => CITIES.find((c) => c.slug === slug)!).map((c) => (
                <li key={c.slug}>
                  <Link href={`/umzugskosten/${c.slug}/`} className="block py-2.5 font-medium text-ink hover:text-link hover:underline">{c.name}</Link>
                </li>
              ))}
            </ul>
            <Link href="/umzugskosten/" className={`mt-4 inline-block ${LINK}`}>Alle {CITIES.length} Städte</Link>
          </div>
        </div>
      </section>

      <section className="bg-soft py-14 md:py-20" id="faq" aria-labelledby="faq-heading">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-[1fr_1.8fr] md:gap-14">
          <h2 id="faq-heading" className={H2}>Häufige Fragen zu Umzugskosten</h2>
          <FaqAccordion items={HOME_PAGE_FAQS} />
        </div>
      </section>
    </>
  );
}
