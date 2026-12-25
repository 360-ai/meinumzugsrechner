import { GuideLayout } from "@/components/GuideLayout";
import { JsonLd } from "@/components/JsonLd";
import type { GuideSection } from "@/lib/generateGuidePdf";
import { webPageOnlySchema } from "@/lib/schema";
import { pageCanonical } from "@/lib/site";
import type { Metadata } from "next";

const PAGE_TITLE = "Site-Management: Standort & Catering";
const PAGE_DESC = "Standort-Vorbereitung und Team-Verpflegung am Umzugstag: alle operativen Schritte.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  keywords: ["Umzug Wohnung vorbereiten", "Umzug Standort Checkliste"],
  ...pageCanonical("/checklisten/standort-vorbereitung/"),
  openGraph: {
    title: "Standort & Catering am Umzugstag",
    description: PAGE_DESC,
    url: "/checklisten/standort-vorbereitung/",
    type: "article",
    publishedTime: "2026-05-02T00:00:00Z",
  },
};

const sections: GuideSection[] = [
  {
    heading: "Letzte operative Schritte",
    items: [
      { label: "Bereitstellung", text: "Werkzeug, Erste-Hilfe-Sets und wichtige Dokumente separiert bereitstellen.", isCheckbox: true },
      { label: "Transportsicherung", text: "Trommeln von Waschmaschinen arretieren und IT-Komponenten sichern.", isCheckbox: true },
      { label: "Zugangsmanagement", text: "Freie Anfahrtswege sicherstellen. Nachbarschaft rechtzeitig informieren.", isCheckbox: true },
      { label: "Halteverbotszone", text: "Beim zuständigen Ordnungsamt beantragen (mind. 1 Woche vorher).", isCheckbox: true },
      { label: "Aufzug", text: "Nutzungszeiten mit der Hausverwaltung abstimmen und ggf. reservieren.", isCheckbox: true },
    ],
  },
  {
    heading: "Hospitality: Getränke",
    items: [
      { label: "", text: "Ausreichend Wasser (mind. 0,5 l/h pro Person bei körperlicher Arbeit)", isCheckbox: true },
      { label: "", text: "Säfte, Kaffee und Tee bereitstellen", isCheckbox: true },
      { label: "", text: "Alkohol erst nach Abschluss aller Arbeiten", isCheckbox: true },
    ],
  },
  {
    heading: "Hospitality: Verpflegung",
    items: [
      { label: "", text: "Unkomplizierte Speisen: Suppen, frische Salate oder belegte Vollkornbrötchen", isCheckbox: true },
      { label: "", text: "Mehrweggeschirr oder kompostierbare Alternativen nutzen", isCheckbox: true },
      { label: "", text: "Falls Küche bereits abgebaut: lokale Anbieter koordinieren (Pizza, Catering)", isCheckbox: true },
    ],
  },
  {
    heading: "Zeitplan für den Umzugstag",
    items: [
      { label: "07:00 Uhr", text: "Ankunft aller Helfer, kurze Einweisung" },
      { label: "07:30 Uhr", text: "Verladebeginn (schwere Möbel zuerst)" },
      { label: "10:00 Uhr", text: "Kurze Pause mit Getränken und Snacks" },
      { label: "12:00 Uhr", text: "Mittagspause (30 bis 45 Minuten)" },
      { label: "~15:00 Uhr", text: "Entladung abgeschlossen, Aufbau beginnt" },
      { label: "~18:00 Uhr", text: "Abschluss, Übergabe alter Wohnung, gemeinsames Abendessen" },
    ],
  },
];

export default function StandortVorbereitungPage() {
  return (
    <>
      <JsonLd id="ld-standort-vorbereitung" data={webPageOnlySchema({ path: "/checklisten/standort-vorbereitung/", title: PAGE_TITLE, description: PAGE_DESC })} />
      <GuideLayout
      title="Site-Management: Standort & Catering"
      category="checklisten"
      categoryLabel="Checklisten"
      sections={sections}
      articleSeo={{
        path: "/checklisten/standort-vorbereitung/",
        description: "Standort-Vorbereitung und Team-Verpflegung am Umzugstag: alle operativen Schritte.",
      }}
    >
      <div className="space-y-10">

        {/* Section 1: Letzte operative Schritte */}
        <div className="rounded-2xl border border-line bg-white p-6">
          <h2 className="mb-1 font-bold text-ink">Letzte operative Schritte</h2>
          <p className="mb-4 text-xs text-muted">
            Die Vorbereitung beider Standorte ist ein oft unterschätzter Faktor.
            Freie Zufahrt und koordinierte Abläufe sparen Zeit und damit Kosten.
          </p>
          <ul className="space-y-3">
            <li>
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" className="mt-0.5 flex-shrink-0 accent-link" />
                <span className="text-sm text-muted"><strong className="text-ink">Bereitstellung:</strong> Werkzeug, Erste-Hilfe-Sets und wichtige Dokumente separiert bereitstellen, damit diese nicht versehentlich verladen werden.</span>
              </label>
            </li>
            <li>
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" className="mt-0.5 flex-shrink-0 accent-link" />
                <span className="text-sm text-muted"><strong className="text-ink">Transportsicherung:</strong> Trommeln von Waschmaschinen arretieren und IT-Komponenten (Smart Home Zentralen etc.) sichern.</span>
              </label>
            </li>
            <li>
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" className="mt-0.5 flex-shrink-0 accent-link" />
                <span className="text-sm text-muted"><strong className="text-ink">Zugangsmanagement:</strong> Freie Anfahrtswege und Parkflächen direkt am Eingang sicherstellen. Nachbarschaft rechtzeitig über kurzzeitige Beeinträchtigungen informieren.</span>
              </label>
            </li>
            <li>
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" className="mt-0.5 flex-shrink-0 accent-link" />
                <span className="text-sm text-muted"><strong className="text-ink">Halteverbotszone:</strong> Beim zuständigen Ordnungsamt beantragen (mindestens 2 Wochen vorher). Mit Dienstleister meist 80 bis 200 € je Adresse.</span>
              </label>
            </li>
            <li>
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" className="mt-0.5 flex-shrink-0 accent-link" />
                <span className="text-sm text-muted"><strong className="text-ink">Aufzug:</strong> Nutzungszeiten mit der Hausverwaltung abstimmen und ggf. reservieren.</span>
              </label>
            </li>
          </ul>
        </div>

        {/* Section 2: Hospitality */}
        <div className="rounded-2xl border border-line bg-white p-6">
          <h2 className="mb-1 font-bold text-ink">Verpflegung für Helfer</h2>
          <p className="mb-4 text-xs text-muted">
            Ein motiviertes Team arbeitet effizienter. Sorgen Sie für angemessene
            Verpflegung. Das zahlt sich aus.
          </p>

          <div className="space-y-5">
            {/* Sub-group: Getränke */}
            <div>
              <h3 className="mb-2 text-sm font-semibold text-ink">Getränke</h3>
              <ul className="space-y-3">
                <li>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" className="mt-0.5 flex-shrink-0 accent-link" />
                    <span className="text-sm text-muted">Ausreichend Wasser (mind. 0,5 l/h pro Person bei körperlicher Arbeit)</span>
                  </label>
                </li>
                <li>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" className="mt-0.5 flex-shrink-0 accent-link" />
                    <span className="text-sm text-muted">Säfte, Kaffee und Tee bereitstellen</span>
                  </label>
                </li>
                <li>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" className="mt-0.5 flex-shrink-0 accent-link" />
                    <span className="text-sm text-muted">Alkohol erst nach Abschluss aller Arbeiten als &bdquo;Feierabendbier&ldquo;</span>
                  </label>
                </li>
              </ul>
            </div>

            <div className="border-t border-line" />

            {/* Sub-group: Verpflegung */}
            <div>
              <h3 className="mb-2 text-sm font-semibold text-ink">Verpflegung</h3>
              <ul className="space-y-3">
                <li>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" className="mt-0.5 flex-shrink-0 accent-link" />
                    <span className="text-sm text-muted">Unkomplizierte Speisen: Suppen, frische Salate oder belegte Vollkornbrötchen</span>
                  </label>
                </li>
                <li>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" className="mt-0.5 flex-shrink-0 accent-link" />
                    <span className="text-sm text-muted">Mehrweggeschirr oder kompostierbare Alternativen nutzen</span>
                  </label>
                </li>
                <li>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" className="mt-0.5 flex-shrink-0 accent-link" />
                    <span className="text-sm text-muted">
                      Falls Küche bereits abgebaut: lokale Anbieter koordinieren
                      (Pizza, Catering)
                    </span>
                  </label>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Section 3: Zeitplan */}
        <div className="rounded-2xl border border-line bg-white p-6">
          <h2 className="mb-1 font-bold text-ink">Zeitplan für den Umzugstag</h2>
          <p className="mb-4 text-xs text-muted">
            Ein grober Zeitplan hilft allen Beteiligten, Erwartungen zu managen und
            Pausen einzuplanen:
          </p>
          <div className="space-y-2">
            {[
              { time: "07:00 Uhr", text: "Ankunft aller Helfer, kurze Einweisung" },
              { time: "07:30 Uhr", text: "Verladebeginn (schwere Möbel zuerst)" },
              { time: "10:00 Uhr", text: "Kurze Pause mit Getränken und Snacks" },
              { time: "12:00 Uhr", text: "Mittagspause (30 bis 45 Minuten)" },
              { time: "~15:00 Uhr", text: "Entladung abgeschlossen, Aufbau beginnt" },
              { time: "~18:00 Uhr", text: "Abschluss, Übergabe alter Wohnung, gemeinsames Abendessen" },
            ].map((item) => (
              <div key={item.time} className="flex items-start gap-3">
                <span className="flex-shrink-0 rounded-full px-2 py-0.5 text-xs font-bold text-white bg-link">{item.time}</span>
                <span className="text-sm text-muted">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </GuideLayout>
    </>
  );
}

