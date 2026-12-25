import { JsonLd } from "@/components/JsonLd";
import { webPageOnlySchema } from "@/lib/schema";
import { pageCanonical } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";

const R_TITLE = "Ratgeber";
const R_DESC = "Experten-Ratgeber rund um Ihren Umzug: Ergonomie, Verpacken, Haustiere, Selbst vs. Profi und mehr.";

export const metadata: Metadata = {
  title: R_TITLE,
  description: R_DESC,
  keywords: ["Umzug Ratgeber", "Umzugstipps", "Umzug planen", "Umzugsguide"],
  ...pageCanonical("/ratgeber/"),
  openGraph: { type: "website", title: "Ratgeber zum Umzug", description: R_DESC, url: "/ratgeber/" },
  robots: { index: true, follow: true },
};

const groups = [
  {
    name: "Planen und beauftragen",
    guides: [
      {
        href: "/ratgeber/selbst-vs-profi/",
        title: "Selbst umziehen oder Umzugsfirma? Ehrlicher Vergleich",
        description: "Was kostet mehr: Eigenregie oder Profi? Versteckte Kosten, Risiken und wann welche Option sinnvoll ist.",
      },
      {
        href: "/ratgeber/umzugsfirma-finden/",
        title: "Umzugsfirma finden: Seriositäts-Check & Vertragstipps",
        description: "Woran Sie eine seriöse Umzugsfirma erkennen, was im Vertrag stehen muss und wie Sie Angebote richtig vergleichen.",
      },
      {
        href: "/ratgeber/umzugshelfer/",
        title: "Umzugshelfer organisieren: Freunde, Studenten oder Profis?",
        description: "Was kosten Umzugshelfer, was gilt bei Mindestlohn und Haftung und wie Sie den Umzugstag mit der richtigen Mannschaft reibungslos planen.",
      },
      {
        href: "/ratgeber/lkw-mieten/",
        title: "LKW mieten: Führerschein, Größe & Kosten im Überblick",
        description: "Welchen Führerschein braucht man, wie viel Laderaum reicht für Ihre Wohnung und worauf Sie bei der Buchung achten sollten.",
      },
      {
        href: "/ratgeber/halteverbot/",
        title: "Halteverbot für den Umzug beantragen",
        description: "Wie Sie eine temporäre Halteverbotszone beantragen: Wo, wie früh, was es kostet und was passiert, wenn jemand trotzdem parkt.",
      },
      {
        href: "/ratgeber/teilumzug/",
        title: "Teilumzug: Wann er sich lohnt & wie man ihn plant",
        description: "WG-Auszug, einzelne Möbel, Beiladung: was ein Teilumzug ist, wann welche Transportoption sinnvoll ist und wie man Kosten spart.",
      },
      {
        href: "/ratgeber/moderne-umzugslogistik/",
        title: "Leitbild: Moderne Umzugslogistik",
        description: "So planen Sie Ihren Umzug wie ein Profi, effizient, nachhaltig und stressfrei.",
      },
    ],
  },
  {
    name: "Packen, tragen, aussortieren",
    guides: [
      {
        href: "/ratgeber/profi-guide-verpacken/",
        title: "Profi-Guide: Systematisches Verpacken",
        description: "Die richtige Packtechnik für Glas, Möbel und Dokumente, damit nichts zu Bruch geht.",
      },
      {
        href: "/ratgeber/ergonomie/",
        title: "Ergonomie-Leitfaden: Sicher Heben und Tragen",
        description: "Rückenfreundliche Techniken, damit Ihr Umzug ohne Verletzungen gelingt. Schritt für Schritt erklärt.",
      },
      {
        href: "/ratgeber/sperrgut/",
        title: "Sperrgut: Was gilt als sperrig & wie transportiert man es?",
        description: "Kühlschrank, Waschmaschine, Klavier, Wasserbett: besondere Regeln für den Transport von Sperrgutstücken erklärt.",
      },
      {
        href: "/ratgeber/entruempelung/",
        title: "Entrümpelung vor dem Umzug: Kosten, Tipps & wann sich ein Profi lohnt",
        description: "Was kostet eine Entrümpelung, was ist Wertanrechnung und wie viel kann man durch Eigenleistung sparen, vor dem Umzug richtig aussortieren.",
      },
      {
        href: "/ratgeber/moebel-einlagern/",
        title: "Möbel einlagern: Self-Storage, Kosten & worauf es ankommt",
        description: "Wann ein Lagerraum sinnvoll ist, was Self-Storage kostet und wie man Möbel richtig für die Zwischenlagerung vorbereitet.",
      },
    ],
  },
  {
    name: "Ämter, Recht und Geld",
    guides: [
      {
        href: "/ratgeber/ummelden/",
        title: "Ummelden nach dem Umzug: Unterlagen, Frist, Ablauf",
        description: "Wann muss man sich ummelden, was ist mitzubringen und welche Behörden informiert man selbst? Alles auf einen Blick.",
      },
      {
        href: "/ratgeber/nachsendeauftrag/",
        title: "Nachsendeauftrag bei der Post",
        description: "Was ein Nachsendeauftrag kostet, wie lange er dauert, online vs. Filiale und welche Post trotzdem nicht weitergeleitet wird.",
      },
      {
        href: "/ratgeber/renovierungspflicht/",
        title: "Renovierungspflicht beim Auszug: Was Mieter wirklich müssen",
        description: "Schönheitsreparaturen, unwirksame Klauseln, besenrein: was Sie beim Auszug renovieren müssen und was nicht.",
      },
      {
        href: "/ratgeber/sonderurlaub/",
        title: "Sonderurlaub beim Umzug: Wer hat Anspruch?",
        description: "Wann es einen freien Tag gibt, was im öffentlichen Dienst gilt und wie Sie anfragen.",
      },
      {
        href: "/ratgeber/steuerspartipps/",
        title: "Steuern sparen beim Umzug",
        description: "Private und beruflich veranlasste Umzüge: Welche steuerlichen Voraussetzungen und Nachweise wichtig sind.",
      },
    ],
  },
  {
    name: "Besondere Umzüge",
    guides: [
      {
        href: "/ratgeber/erste-eigene-wohnung/",
        title: "Erste eigene Wohnung: Checkliste, Kosten & Grundausstattung",
        description: "Was Sie für die erste Wohnung brauchen: Budget, Grundausstattung, Mietvertrag und Versicherungen: alles auf einen Blick.",
      },
      {
        href: "/ratgeber/studentenumzug/",
        title: "Studentenumzug: Günstig & stressfrei ins WG-Zimmer",
        description: "Kosten senken, BAföG-Adressänderung nicht vergessen, Erstausstattung realistisch planen, ohne teure Fehler beim ersten Umzug.",
      },
      {
        href: "/ratgeber/umzug-mit-kindern/",
        title: "Umzug mit Kindern: Stressfrei umziehen mit der Familie",
        description: "Schulwechsel, Kita-Anmeldung, emotionale Vorbereitung: wie Sie einen Umzug mit Kindern altersgerecht planen.",
      },
      {
        href: "/ratgeber/haustiere/",
        title: "Umzug mit Haustieren: Katze, Hund & Co. stressfrei umziehen",
        description: "Was Tierbesitzer vor, während und nach dem Umzug beachten sollten, mit konkreten Tipps je nach Tierart.",
      },
      {
        href: "/ratgeber/seniorenumzug/",
        title: "Seniorenumzug: Stressfrei umziehen im Alter",
        description: "Barrierefreiheit, Aussortieren, emotionale Vorbereitung: Tipps für Betroffene und Angehörige, die beim Umzug unterstützen.",
      },
      {
        href: "/ratgeber/wohnungsaufloesung/",
        title: "Wohnungsauflösung: Todesfall, Pflegeheim & Umzug",
        description: "Mietvertrag kündigen, Vollmacht, Kosten der Räumung und die Schritte der Reihe nach, nach Todesfall oder Umzug ins Pflegeheim.",
      },
      {
        href: "/ratgeber/firmenumzug/",
        title: "Firmenumzug: Checkliste für Büro & Gewerbe",
        description: "Planungsvorlauf, Mietvertrag kündigen, IT sichern, Mitarbeiter und Kunden informieren: alles Schritt für Schritt.",
      },
    ],
  },
];

export default function RatgeberPage() {
  return (
    <>
      <JsonLd
        id="ld-ratgeber-hub"
        data={webPageOnlySchema({ path: "/ratgeber/", title: R_TITLE, description: R_DESC })}
      />
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 md:pt-14">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">Ratgeber</h1>
        <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-muted">
          Fundiertes Wissen für einen reibungslosen Umzug, kostenlos und ohne Anmeldung.
        </p>

        <div className="mt-12 space-y-14">
          {groups.map((group) => (
            <section key={group.name}>
              <h2 className="mb-5 text-2xl font-bold tracking-tight text-ink">{group.name}</h2>
              <ul className="grid md:grid-cols-2 md:gap-x-14">
              {group.guides.map((g) => (
                <li key={g.href} className="border-t border-line">
                  <Link href={g.href} className="group block h-full py-5">
                    <h3 className="text-lg font-bold text-ink group-hover:text-link group-hover:underline">{g.title}</h3>
                    <p className="mt-1 leading-relaxed text-muted">{g.description}</p>
                  </Link>
                </li>
              ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
