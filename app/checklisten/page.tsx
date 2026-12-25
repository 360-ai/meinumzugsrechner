import { JsonLd } from "@/components/JsonLd";
import { webPageOnlySchema } from "@/lib/schema";
import { pageCanonical } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";

const C_TITLE = "Checklisten";
const C_DESC = "Kostenlose Umzugs-Checklisten: Vollständige Umzugscheckliste mit 50 Aufgaben, Countdown, Essential-Kit und mehr.";

export const metadata: Metadata = {
  title: C_TITLE,
  description: C_DESC,
  keywords: ["Umzug Checkliste", "Umzugscheckliste", "Umzug planen Checkliste"],
  ...pageCanonical("/checklisten/"),
  openGraph: { type: "website", title: "Umzugs-Checklisten", description: C_DESC, url: "/checklisten/" },
  robots: { index: true, follow: true },
};

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-link">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
    <line x1="8" y1="14" x2="8" y2="14" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="12" y1="14" x2="12" y2="14" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="16" y1="14" x2="16" y2="14" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="8" y1="18" x2="8" y2="18" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="12" y1="18" x2="12" y2="18" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const BagIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-link">
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

const HomeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-link">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

const checklists = [
  {
    href: "/checklisten/umzugscheckliste/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-link">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
    title: "Vollständige Umzugscheckliste: 50 Aufgaben in 7 Phasen",
    description:
      "Von der Kündigung bis zur Ummeldung: alle Aufgaben interaktiv abhaken, Fortschritt wird gespeichert.",
  },
  {
    href: "/checklisten/umzugs-countdown/",
    icon: <CalendarIcon />,
    title: "Umzugs-Countdown 2027",
    description:
      "5 Phasen von der ersten Planung bis zum Umzugstag, mit allen wichtigen Aufgaben im Überblick.",
  },
  {
    href: "/checklisten/essential-kit/",
    icon: <BagIcon />,
    title: "Essential-Kit: Checkliste für den ersten Tag",
    description:
      "Was muss immer griffbereit sein und darf nicht im LKW verschwinden? 8 Kategorien im Überblick.",
  },
  {
    href: "/checklisten/standort-vorbereitung/",
    icon: <HomeIcon />,
    title: "Site-Management: Standort & Catering",
    description:
      "Freie Zufahrt, sichere Lagerung und Verpflegung für Ihr Helfer-Team, operative Schritte vor Ort.",
  },
  {
    href: "/checklisten/uebergabeprotokoll/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-link">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <path d="M9 15l2 2 4-4"/>
      </svg>
    ),
    title: "Übergabeprotokoll Wohnung",
    description:
      "Zustand dokumentieren, Zählerstände ablesen, Schlüssel zählen: alles für eine rechtssichere Wohnungsübergabe.",
  },
  {
    href: "/checklisten/adressaenderung/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-link">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    title: "Adressänderung beim Umzug",
    description:
      "Alle Stellen die bei einem Umzug informiert werden müssen, von Behörden über Versicherungen bis Online-Shops.",
  },
];

export default function ChecklistenPage() {
  return (
    <>
      <JsonLd
        id="ld-checklisten-hub"
        data={webPageOnlySchema({ path: "/checklisten/", title: C_TITLE, description: C_DESC })}
      />
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 md:pt-14">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">Checklisten</h1>
        <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-muted">
          Druckfertige Checklisten für jeden Schritt Ihres Umzugs, kostenlos und ohne Anmeldung.
        </p>

        <ul className="mt-12 grid md:grid-cols-2 md:gap-x-14">
          {checklists.map((c) => (
            <li key={c.href} className="border-t border-line">
              <Link href={c.href} className="group flex h-full gap-5 py-6">
                <span className="flex-shrink-0">{c.icon}</span>
                <div>
                  <h2 className="text-lg font-bold text-ink group-hover:text-link group-hover:underline">{c.title}</h2>
                  <p className="mt-1 leading-relaxed text-muted">{c.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

