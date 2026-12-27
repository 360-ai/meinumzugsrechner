import { AMAZON_HINWEIS, amazonLink } from "@/lib/amazon";
import { JsonLd } from "@/components/JsonLd";
import { webPageOnlySchema } from "@/lib/schema";
import { pageCanonical } from "@/lib/site";
import type { Metadata } from "next";

const BoxIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
    <line x1="12" y1="22.08" x2="12" y2="12" />
  </svg>
);

const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const WrenchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </svg>
);

const MT_TITLE = "Materialtipps für Ihren Umzug";
const MT_DESC =
  "Empfohlenes Umzugsmaterial bei Amazon, von Kartons über Polstermaterial bis zum Transportwerkzeug.";

export const metadata: Metadata = {
  title: MT_TITLE,
  description: MT_DESC,
  keywords: ["Umzugsmaterial", "Umzugskartons kaufen", "Verpackungsmaterial Umzug"],
  ...pageCanonical("/materialtipps/"),
  openGraph: {
    type: "website",
    title: "Materialtipps für Ihren Umzug",
    description: MT_DESC,
    url: "/materialtipps/",
  },
  robots: { index: true, follow: true },
};

// Partner-ID und Linkaufbau stehen in lib/amazon.ts.

export default function MaterialtippsPage() {
  const categories = [
    {
      label: "Verpackung",
      icon: <BoxIcon />,
      products: [
        {
          name: "Umzugskartons (25er-Set, zweiwellig)",
          description: "Stabile doppelwellige Kartons mit Grifflöchern, bewährt für Haushaltsumzüge aller Größen.",
          tag: "Bestseller",
          href: amazonLink("B00PB03S5S"),
        },
        {
          name: "Packpapier / Einschlagpapier",
          description: "Unbedrucktes Papier in Industriequalität für Glas, Porzellan und Keramik. Schützt besser als Zeitungspapier.",
          tag: "Empfohlen",
          href: amazonLink("B00EZNLETE"),
        },
        {
          name: "Paketband-Abroller (tesa-Set)",
          description: "Abroller mit Paketbändern im Set. Macht das Verschließen schwerer Kartons deutlich schneller und sicherer.",
          tag: "Zeitsparend",
          href: amazonLink("B000Z6F7IY"),
        },
      ],
    },
    {
      label: "Schutz",
      icon: <ShieldIcon />,
      products: [
        {
          name: "Möbelschutzdecken (Set)",
          description: "Gepolsterte Decken für Holzmöbel, Türfronten und empfindliche Oberflächen beim Transport.",
          tag: "Top-Qualität",
          href: amazonLink("B01MRO5PDS"),
        },
        {
          name: "Stretchfolie transparent",
          description: "Hält Schubladen und Türen geschlossen, bündelt Stangen, schützt Polstermöbel vor Schmutz.",
          tag: "Vielseitig",
          href: amazonLink("B08GNNDDWH"),
        },
        {
          name: "Luftpolsterfolie (40 cm Breite)",
          description: "Für zerbrechliche Gegenstände, die kein Papier ausreichend schützt: Figuren, Elektronik, Vasen.",
          tag: "Stoßschutz",
          href: amazonLink("B09685PW98"),
        },
        {
          name: "Matratzenhülle / Matratzenfolie",
          description: "Schützt die Matratze vor Schmutz, Feuchtigkeit und Beschädigungen beim Transport.",
          tag: "Hygieneschutz",
          href: amazonLink("B0C4LJ1G2L"),
        },
      ],
    },
    {
      label: "Werkzeug & Transport",
      icon: <WrenchIcon />,
      products: [
        {
          name: "Möbeltransportgurt (Schultertragegurt)",
          description: "Verteilt das Gewicht auf Schultern und Hüfte statt auf den Rücken. Hilfreich bei schweren Möbeln.",
          tag: "Rückenschonend",
          href: amazonLink("B0CFPP9GW2"),
        },
        {
          name: "Möbelheber / Möbelroller",
          description: "Für glatten Untergrund: Kühlschrank, Waschmaschine oder Schrank mühelos alleine bewegen.",
          tag: "Zeitsparer",
          href: amazonLink("B0B3XTLW16"),
        },
        {
          name: "Spanngurte / Zurrgurte mit Ratsche",
          description: "Sichern Ladung im LKW gegen Verrutschen. Bei Eigenumzug mit Mietfahrzeug Pflicht.",
          tag: "Ladungssicherung",
          href: amazonLink("B09VPD324B"),
        },
        {
          name: "Werkzeugkoffer (bestückt, Alu)",
          description: "Beim Umzug unverzichtbar: Möbel zerlegen, aufbauen, Haken montieren: alles Nötige in einem Koffer.",
          tag: "Komplett-Set",
          href: amazonLink("B005ERFK9U"),
        },
        {
          name: "Arbeitshandschuhe (ATG MaxiFlex)",
          description: "Rutschfeste Montagehandschuhe für sicheren Grip beim Tragen schwerer Kartons und Möbel.",
          tag: "Griffsicher",
          href: amazonLink("B07B8TNL1J"),
        },
      ],
    },
  ];
  return (
    <>
      <JsonLd
        id="ld-materialtipps"
        data={webPageOnlySchema({
          path: "/materialtipps/",
          title: MT_TITLE,
          description: MT_DESC,
        })}
      />
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-10 sm:px-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-ink sm:text-4xl">
          Materialtipps für Ihren Umzug
        </h1>
        <p className="mt-3 text-muted">
          Empfohlenes Material für einen reibungslosen Umzug, kuratiert und verlinkt bei Amazon.
        </p>
      </div>
      <div
        className="mb-10 rounded-2xl p-5 text-sm bg-note"
      >
        <p className="mb-1 font-bold text-ink">
          Anzeige · {AMAZON_HINWEIS}
        </p>
        <p className="text-muted leading-relaxed">
          meinumzugsrechner.de ist und bleibt kostenlos: kein Konto, kein Formular, keine
          Datenweitergabe. Damit das so bleibt, finanzieren wir uns über Amazon-Partnerlinks auf
          dieser Seite. Wenn Sie über einen unserer Links einkaufen, erhalten wir eine kleine
          Provision, der Preis für Sie bleibt dabei exakt gleich. Die Produktauswahl treffen wir
          unabhängig davon: Hier landen nur Artikel, die wir wirklich empfehlen würden. Danke,
          dass Sie den Service dadurch am Leben halten.
        </p>
      </div>

      {/* Product categories */}
      <div className="space-y-12">
        {categories.map((cat) => (
          <section key={cat.label}>
            <div className="mb-5 flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center text-link"
              >
                {cat.icon}
              </div>
              <h2
                className="text-2xl font-bold tracking-tight text-ink"
              >
                {cat.label}
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {cat.products.map((p) => (
                <a
                  key={p.name}
                  href={p.href}
                  data-umami-event="affiliate_click"
                  data-umami-event-product={p.name}
                  data-umami-event-place="materialtipps"
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="group rounded-2xl border border-line bg-white p-6 transition-colors hover:border-link flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-ink group-hover:text-link transition-colors">
                      {p.name}
                    </h3>
                    <span
                      className="flex-shrink-0 rounded-full bg-soft px-2 py-0.5 text-xs font-semibold text-ink"
                    >
                      {p.tag}
                    </span>
                  </div>
                  <p className="text-sm text-muted">{p.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-link group-hover:underline">
                      Bei Amazon ansehen →
                    </span>
                    <span className="text-xs text-muted">Anzeige</span>
                  </div>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-14 rounded-2xl bg-soft p-8 text-center">
        <p className="text-lg font-bold text-ink mb-2">
          Noch nicht sicher, was Ihr Umzug kostet?
        </p>
        <p className="text-sm text-muted mb-4">
          Jetzt Umzugskosten als realistischen Preiskorridor schätzen, kostenlos und ohne
          Datenweitergabe an Umzugsfirmen.
        </p>
        <a
          href="/rechner/"
          className="inline-flex items-center justify-center rounded-full px-8 py-3 text-sm font-bold text-ink transition-colors bg-yellow hover:bg-[#F2C200]"
        >
          Zum Umzugskosten-Rechner →
        </a>
      </div>
    </div>
    </>
  );
}

