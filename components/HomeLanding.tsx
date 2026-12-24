import { FaqAccordion } from "@/components/FaqAccordion";
import { Hero } from "@/components/Hero";
import { PriceTable } from "@/components/PriceTable";
import { CITIES } from "@/lib/city-data";
import { HOME_PAGE_FAQS } from "@/lib/home-faq";
import { HOME_SIZES, priceFor } from "@/lib/price-table";
import { CONTENT_YEAR, SITE_CONTENT_DATE_LABEL } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";

const TOOLS = [
  { href: "/kartonrechner/", image: "/kartonrechner.webp", title: "Kartonrechner", text: "Wie viele Kartons Sie brauchen, getrennt nach Büchern, Kleidung und Geschirr." },
  { href: "/lkw-rechner/", image: "/lkw-rechner.webp", title: "LKW-Rechner", text: "Welches Fahrzeug passt, wie oft Sie fahren und welcher Führerschein nötig ist." },
  { href: "/vergleich/", image: "/umzugsvergleich.webp", title: "Selbst oder Firma?", text: "Eigene Kosten eintragen und mit einem Angebot vergleichen." },
  { href: "/checklisten/", image: "/checklisten.webp", title: "Checklisten", text: "Vom Kündigen bis zum Ummelden, zum Abhaken und Ausdrucken." },
  { href: "/entruempelungsrechner/", image: "/logistik-partner.webp", title: "Entrümpelungsrechner", text: "Was Container oder Räumung durch eine Firma ungefähr kosten." },
  { href: "/materialtipps/", image: "/produkttipps.webp", title: "Materialtipps", text: "Was beim Packen und Tragen wirklich hilft." },
];

const STEPS = [
  { title: "Rahmen kennen", text: "Mit dem Rechner sehen Sie, was in etwa realistisch ist." },
  { title: "Umfang festhalten", text: "Die Möbelliste wird Ihre Vorlage. So bekommt jede Firma dieselben Angaben." },
  { title: "Angebote vergleichen", text: "Zwei bis drei Angebote einholen und Ausreißer gezielt hinterfragen." },
];

const TOP_CITIES = ["berlin", "hamburg", "muenchen", "koeln", "frankfurt", "stuttgart", "duesseldorf", "leipzig", "dortmund", "hannover", "nuernberg", "dresden"];

export function HomeLanding() {
  const [one, , three] = HOME_SIZES;
  return (
    <>
      <Hero />

      <section className="bg-white py-14" aria-labelledby="preise-heading">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 id="preise-heading" className="text-2xl font-bold text-[#0D2137] sm:text-3xl">Was kostet ein Umzug {CONTENT_YEAR}?</h2>
          <p className="mb-6 mt-3 max-w-3xl leading-relaxed text-[#5A7A8A]">
            Mit Umzugsfirma kostet eine 3-Zimmer-Wohnung bis 50 km rund <strong className="text-[#0D2137]">{priceFor(three, 50).range}</strong>.
            Bei 500 km sind es rund <strong className="text-[#0D2137]">{priceFor(three, 500).range}</strong>. Ein Ein-Zimmer-Umzug in der Nähe
            liegt bei etwa <strong className="text-[#0D2137]">{priceFor(one, 50).range}</strong>.
          </p>
          <PriceTable caption="Umzugskosten mit Umzugsfirma nach Wohnungsgröße und Entfernung" />
          <p className="mt-3 text-sm leading-relaxed text-[#5A7A8A]">
            Richtwerte aus unserem Rechenmodell, abgeglichen mit veröffentlichten Preisspannen, Stand {SITE_CONTENT_DATE_LABEL}. Packservice, Küche und Halteverbot kommen dazu.{" "}
            <Link href="/so-rechnen-wir/" className="font-medium text-[#0088CC] underline">So rechnen wir</Link>
          </p>
        </div>
      </section>

      <section className="py-14" style={{ backgroundColor: "#EBF6FD" }} aria-labelledby="tools-heading">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 id="tools-heading" className="text-2xl font-bold text-[#0D2137] sm:text-3xl">Weitere Helfer für Ihren Umzug</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS.map((t) => (
              <li key={t.href}>
                <Link href={t.href} className="group block h-full overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-shadow hover:shadow-md">
                  <Image src={t.image} alt="" width={800} height={533} loading="lazy" className="h-40 w-full object-cover" />
                  <span className="block p-5">
                    <span className="block text-lg font-bold text-[#0D2137] group-hover:text-[#0088CC]">{t.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-[#5A7A8A]">{t.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-[#5A7A8A]">
            Dazu <Link href="/ratgeber/" className="font-medium text-[#0088CC] underline">24 Ratgeber</Link>, zum Beispiel zu{" "}
            <Link href="/ratgeber/halteverbot/" className="font-medium text-[#0088CC] underline">Halteverbot</Link>,{" "}
            <Link href="/ratgeber/umzugsfirma-finden/" className="font-medium text-[#0088CC] underline">Umzugsfirma finden</Link> und{" "}
            <Link href="/ratgeber/ummelden/" className="font-medium text-[#0088CC] underline">Ummelden</Link>.
          </p>
        </div>
      </section>

      <section className="py-14" style={{ backgroundColor: "#0D2137" }} aria-labelledby="steps-heading">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 id="steps-heading" className="text-2xl font-bold text-white sm:text-3xl">So kommen Sie zu einem fairen Angebot</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFCC00] font-bold text-[#0D2137]" aria-hidden="true">{i + 1}</span>
                <h3 className="mt-3 font-bold text-white">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/80">{s.text}</p>
              </li>
            ))}
          </ol>
          <Link href="/rechner/?mode=detail" className="mt-8 inline-flex rounded-full bg-[#FFCC00] px-8 py-3 font-bold text-[#0D2137]">
            Mit Möbelliste rechnen
          </Link>
        </div>
      </section>

      <section className="bg-white py-14" aria-labelledby="cities-heading">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 id="cities-heading" className="text-2xl font-bold text-[#0D2137] sm:text-3xl">Umzugskosten in Ihrer Stadt</h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {TOP_CITIES.map((slug) => CITIES.find((c) => c.slug === slug)!).map((c) => (
              <li key={c.slug}>
                <Link href={`/umzugskosten/${c.slug}/`} className="block rounded-full bg-[#EBF6FD] px-4 py-2 text-sm font-medium text-[#0D2137] hover:text-[#0088CC]">{c.name}</Link>
              </li>
            ))}
            <li>
              <Link href="/umzugskosten/" className="block rounded-full border border-[#0088CC] px-4 py-2 text-sm font-bold text-[#0088CC]">Alle {CITIES.length} Städte</Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="border-t border-slate-100 bg-[#FAFCFE] py-14" id="faq" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 id="faq-heading" className="mb-8 text-2xl font-bold text-[#0D2137] sm:text-3xl">Häufige Fragen zu Umzugskosten</h2>
          <FaqAccordion items={HOME_PAGE_FAQS} />
        </div>
      </section>
    </>
  );
}
