import { AmazonProducts } from "@/components/AmazonProducts";
import { GuideLayout } from "@/components/GuideLayout";
import type { GuideSection } from "@/lib/generateGuidePdf";
import { pageCanonical } from "@/lib/site";
import type { Metadata } from "next";

const PAGE_TITLE = "Profi-Guide: Systematisches Verpacken 2027";
const PAGE_DESC = "Die richtige Packtechnik für Glas, Möbel und Dokumente, damit nichts zu Bruch geht.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  keywords: ["richtig verpacken Umzug", "Umzugskartons packen", "Verpackungstipps"],
  ...pageCanonical("/ratgeber/profi-guide-verpacken/"),
  openGraph: {
    title: "Systematisches Verpacken beim Umzug",
    description: PAGE_DESC,
    url: "/ratgeber/profi-guide-verpacken/",
    type: "article",
    publishedTime: "2026-05-02T00:00:00Z",
  },
};

const sections: GuideSection[] = [
  {
    heading: "Die Kunst des richtigen Packens",
    items: [
      { label: "Bedarfsanalyse", text: "Kalkulieren Sie pro Quadratmeter Wohnfläche mindestens einen Standard-Karton ein." },
      { label: "Qualitätsmaterial", text: "Nutzen Sie zertifizierte, stapelbare Boxen. Kleinteile in Unterboxen vororganisieren." },
      { label: "Schutz & Polsterung", text: "Verwenden Sie nachhaltiges Einschlagpapier oder Textilien für Glas und Porzellan." },
      { label: "Gewichtskontrolle", text: "Ein Karton sollte 15 bis 20 kg nicht überschreiten." },
      { label: "Schichtprinzip", text: "Schwere Lasten nach unten, leichte Gegenstände nach oben in die Box." },
      { label: "Inhaltstrennung", text: "Sortieren Sie Unnötiges aus. Kennzeichnen Sie Boxen klar nach Inhalt und Zielraum." },
    ],
  },
  {
    heading: "Spezial-Handling",
    items: [
      { label: "Glaswaren", text: "Einzeln einwickeln, immer stehend transportieren, niemals liegend." },
      { label: "Flüssigkeiten", text: "Verschlüsse prüfen und mit Klebeband sichern. Gefahrgut separat transportieren." },
      { label: "Möbeloberflächen", text: "Lackierte oder furnierte Möbel mit Schutzfolie oder Umzugsdecken sichern." },
      { label: "Wertsachen & Dokumente", text: "Wichtige Dokumente und Schmuck persönlich transportieren, niemals im LKW." },
    ],
  },
  {
    heading: "Am Umzugstag",
    items: [
      { label: "Reserve-Kartons bereithalten", text: "3 bis 5 leere Kartons plus Packpapier für Last-Minute-Gegenstände griffbereit lassen." },
      { label: "Kühlschrank vorbereiten", text: "Mind. 24 Stunden vorher abtauen, Restwasser auffangen, Innenraum auswischen. Tür beim Transport leicht geöffnet lassen." },
      { label: "Empfindliche Geräte sichern", text: "Waschmaschine mit Transportsicherung fixieren. TV/Monitore mit Decken polstern. Drucker: Tintenkartuschen entfernen." },
      { label: "Reihenfolge beim Beladen", text: "Schwere Gegenstände zuerst (Waschmaschine, Sofa, Schränke), dann Kartons, fragile Gegenstände zuletzt." },
      { label: "Letzter Rundgang", text: "Alle Räume, Keller, Dachboden und Briefkasten kontrollieren. Zähler ablesen, Schlüssel bereitlegen." },
    ],
  },
  {
    heading: "Beschriftungs-System",
    items: [
      { label: "", text: "Zielraum (z. B. Küche, Schlafzimmer Kind)" },
      { label: "", text: "Kurzinhalt (z. B. Bücher / Deko)" },
      { label: "", text: "Handhabungshinweis bei Bedarf (z. B. OBEN / ZERBRECHLICH)" },
      { label: "", text: "Priorität beim Auspacken (z. B. Tag 1, später)" },
    ],
  },
];

export default function ProfiGuideVerpackenPage() {
  return (
    <GuideLayout
      title="Profi-Guide: Systematisches Verpacken"
      category="ratgeber"
      categoryLabel="Ratgeber"
      sections={sections}
      articleSeo={{
        path: "/ratgeber/profi-guide-verpacken/",
        description: "Die richtige Packtechnik für Glas, Möbel und Dokumente, damit nichts zu Bruch geht.",
      }}
    >
      <div className="space-y-10">

        {/* Section 1 */}
        <div className="border-t border-line pt-8">
          <h2 className="mb-4 text-xl font-bold text-ink sm:text-2xl">Die Kunst des richtigen Packens</h2>
          <p className="mb-4 leading-relaxed text-muted">
            Professionelles Verpacken spart Zeit, schützt Ihr Eigentum und macht das
            Auspacken am neuen Standort deutlich angenehmer. Diese Grundregeln haben
            sich bewährt:
          </p>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-link flex-shrink-0" />
              <span><strong className="text-ink">Bedarfsanalyse:</strong> Kalkulieren Sie pro Quadratmeter Wohnfläche mindestens einen Standard-Karton ein.</span>
            </li>
            <li className="flex items-start gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-link flex-shrink-0" />
              <span><strong className="text-ink">Qualitätsmaterial:</strong> Nutzen Sie zertifizierte, stapelbare Boxen. Kleinteile sollten in Unterboxen (z. B. wiederverwendbare Behälter) vororganisiert werden.</span>
            </li>
            <li className="flex items-start gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-link flex-shrink-0" />
              <span><strong className="text-ink">Schutz &amp; Polsterung:</strong> Verwenden Sie nachhaltiges Einschlagpapier oder Textilien für Glas und Porzellan. Vermeiden Sie Zeitungspapier, um Verschmutzungen durch Druckerschwärze zu verhindern.</span>
            </li>
            <li className="flex items-start gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-link flex-shrink-0" />
              <span><strong className="text-ink">Gewichtskontrolle:</strong> Ein Karton sollte die Grenze von 15 bis 20 kg nicht überschreiten. Testen Sie das Gewicht durch kurzes Anheben.</span>
            </li>
            <li className="flex items-start gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-link flex-shrink-0" />
              <span><strong className="text-ink">Schichtprinzip:</strong> Schwere Lasten nach unten, leichte Gegenstände nach oben in die Box.</span>
            </li>
            <li className="flex items-start gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-link flex-shrink-0" />
              <span><strong className="text-ink">Inhaltstrennung:</strong> Sortieren Sie Unnötiges konsequent aus (Spenden statt Entsorgen). Kennzeichnen Sie Boxen klar nach Inhalt und Zielraum.</span>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="mb-4 text-xl font-bold text-ink sm:text-2xl">Spezial-Handling für besondere Gegenstände</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-line bg-white p-4">
              <h3 className="mb-2 font-bold text-link text-sm">Glaswaren</h3>
              <p className="leading-relaxed text-muted">
                Polstern Sie Gläser und Porzellan einzeln mit Einschlagpapier oder
                Küchentüchern. Glaswaren müssen grundsätzlich stehend transportiert
                werden, niemals liegend.
              </p>
            </div>
            <div className="rounded-xl border border-line bg-white p-4">
              <h3 className="mb-2 font-bold text-link text-sm">Flüssigkeiten</h3>
              <p className="leading-relaxed text-muted">
                Prüfen Sie jeden Verschluss sorgfältig und sichern Sie ihn mit Klebeband
                oder Frischhaltefolie. Gefahrgut (Reinigungsmittel, Farben) erfordert
                zusätzliche Schutzhüllen oder sollte separat transportiert werden.
              </p>
            </div>
            <div className="rounded-xl border border-line bg-white p-4">
              <h3 className="mb-2 font-bold text-link text-sm">Empfindliche Möbeloberflächen</h3>
              <p className="leading-relaxed text-muted">
                Schützen Sie lackierte oder furnierte Möbel mit Schutzfolie oder
                Umzugsdecken. Besonders anfällig sind Tischplatten und Türfronten.
              </p>
            </div>
            <div className="rounded-xl border border-line bg-white p-4">
              <h3 className="mb-2 font-bold text-link text-sm">Wertsachen &amp; Dokumente</h3>
              <p className="leading-relaxed text-muted">
                Wichtige Dokumente und Schmuck verbleiben in Ihrer persönlichen Obhut,
                niemals im LKW. Nutzen Sie eine separate Tasche oder einen verschlossenen
                Rucksack.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3 */}
        <div className="border-t border-line pt-8">
          <h2 className="mb-4 text-xl font-bold text-ink sm:text-2xl">Am Umzugstag</h2>
          <ul className="space-y-2">
            <li className="flex items-start gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-link" />
              <span>
                <strong className="text-ink">Reserve-Kartons bereithalten:</strong>{" "}
                Es tauchen immer Last-Minute-Gegenstände auf: Gardinen, Reinigungsutensilien,
                vergessene Küchenutensilien. 3 bis 5 leere Kartons plus Packpapier griffbereit lassen.
              </span>
            </li>
            <li className="flex items-start gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-link" />
              <span>
                <strong className="text-ink">Kühlschrank vorbereiten:</strong>{" "}
                Mindestens 24 Stunden vor dem Umzug abtauen. Restwasser auffangen, Innenraum
                auswischen. Tür beim Transport leicht geöffnet lassen (Gummiband), damit keine
                Gerüche entstehen.
              </span>
            </li>
            <li className="flex items-start gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-link" />
              <span>
                <strong className="text-ink">Empfindliche Geräte sichern:</strong>{" "}
                Waschmaschine mit Transportsicherung fixieren (oft im Lieferumfang enthalten).
                TV und Monitore mit Decken und Gurten polstern, nicht flach legen. Drucker:
                Tintenkartuschen entfernen.
              </span>
            </li>
            <li className="flex items-start gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-link" />
              <span>
                <strong className="text-ink">Reihenfolge beim Beladen:</strong>{" "}
                Schwere, stabile Gegenstände zuerst (Waschmaschine, Sofa, Schränke). Sie
                bilden die Basis. Dann Kartons stapeln, fragile Gegenstände zuletzt. Den
                Zielraum auf jeden Karton schreiben erleichtert das Ausladen enorm.
              </span>
            </li>
            <li className="flex items-start gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-link" />
              <span>
                <strong className="text-ink">Letzter Rundgang:</strong>{" "}
                Bevor der LKW abfährt: alle Räume, Keller, Dachboden und Briefkasten
                kontrollieren. Zähler ablesen und dokumentieren. Schlüssel bereitlegen.
              </span>
            </li>
          </ul>
        </div>

        {/* Section 4 */}
        <div className="border-t border-line pt-8">
          <h2 className="mb-4 text-xl font-bold text-ink sm:text-2xl">Beschriftungs-System</h2>
          <p className="mb-4 leading-relaxed text-muted">
            Bewährt hat sich folgende Beschriftung auf jeder Box, gut sichtbar auf
            mindestens zwei Seiten:
          </p>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-link flex-shrink-0" />
              <span>Zielraum (z. B. &bdquo;Küche&ldquo;, &bdquo;Schlafzimmer Kind&ldquo;)</span>
            </li>
            <li className="flex items-start gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-link flex-shrink-0" />
              <span>Kurzinhalt (z. B. &bdquo;Bücher / Deko&ldquo;)</span>
            </li>
            <li className="flex items-start gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-link flex-shrink-0" />
              <span>Handhabungshinweis bei Bedarf (z. B. &bdquo;OBEN&ldquo; / &bdquo;ZERBRECHLICH&ldquo;)</span>
            </li>
            <li className="flex items-start gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-link flex-shrink-0" />
              <span>Priorität beim Auspacken (z. B. &bdquo;Tag 1&ldquo;, &bdquo;später&ldquo;)</span>
            </li>
          </ul>
        </div>

        {/* Material */}
        <div className="border-t border-line pt-8">
          <h2 className="mb-4 text-xl font-bold text-ink sm:text-2xl">Material zum Packen</h2>
          <p className="mb-4 leading-relaxed text-muted">
            Wie viele Kartons Sie brauchen, zeigt der{" "}
            <a href="/kartonrechner/" className="font-medium text-link hover:underline">Kartonrechner</a>.
          </p>
          <AmazonProducts products={["kartons", "packpapier", "klebeband"]} place="ratgeber-verpacken" />
        </div>

      </div>
    </GuideLayout>
  );
}

