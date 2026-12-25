import { GuideArticle } from "@/components/GuideArticle";
import type { GuideSection } from "@/lib/generateGuidePdf";
import { pageCanonical } from "@/lib/site";
import { MOEBEL_EINLAGERN_FAQS } from "@/lib/tool-faq";
import type { Metadata } from "next";

const PATH = "/ratgeber/moebel-einlagern/";
const TITLE = "Möbel einlagern: Kosten, Größe und Vorbereitung";
const DESC =
  "Was Möbel einlagern kostet, wie viel Lagerfläche Sie brauchen, wann Self-Storage oder ein Möbellager passt und wie Sie Möbel richtig vorbereiten.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  ...pageCanonical(PATH),
  openGraph: { type: "article", title: TITLE, description: DESC, url: PATH },
};

const sections: GuideSection[] = [
  {
    heading: "Welche Lagerart passt",
    items: [
      { label: "Self-Storage", text: "Eigene Box mit Zugang zu festen Zeiten oder rund um die Uhr. Gut, wenn Sie zwischendurch an Ihre Sachen müssen." },
      { label: "Container beim Umzugsunternehmen", text: "Die Firma holt, lagert und liefert. Gut für Monate ohne Zugriff und meist günstiger je Kubikmeter." },
      { label: "Privat", text: "Keller oder Garage von Bekannten. Auf Feuchtigkeit und Versicherung achten." },
    ],
  },
  {
    heading: "Wie viel Platz Sie brauchen",
    items: [
      { label: "WG-Zimmer, 8 bis 11 m³", text: "Etwa 4 bis 5 m²." },
      { label: "2 Zimmer, rund 23 bis 25 m³", text: "Etwa 9 bis 12 m²." },
      { label: "3 Zimmer, rund 34 m³", text: "Etwa 14 bis 17 m²." },
      { label: "Gang lassen", text: "Wer regelmäßig an etwas muss, braucht mehr Fläche." },
    ],
  },
  {
    heading: "Den Anbieter prüfen",
    items: [
      { label: "Gesamtpreis", text: "Nach der Aktionszeit, mit Versicherung, Schloss und Kaution." },
      { label: "Kündigung", text: "Mindestlaufzeit und Frist." },
      { label: "Klima", text: "Trocken, sauber und möglichst ohne große Temperatursprünge." },
      { label: "Zugang", text: "Öffnungszeiten, Aufzug, Transportwagen und Zufahrt für den LKW." },
      { label: "Versicherung", text: "Fragen Sie Ihre Hausratversicherung, ob und wie lange sie im Lager gilt." },
    ],
  },
  {
    heading: "Möbel vorbereiten",
    items: [
      { label: "Reinigen und trocknen", text: "Feuchtigkeit ist die häufigste Ursache für Schimmel. Geräte offen auslüften lassen." },
      { label: "Zerlegen", text: "Schrauben in beschriftete Beutel." },
      { label: "Atmungsaktiv abdecken", text: "Decken statt luftdichter Folie." },
      { label: "Vom Boden abheben", text: "Paletten oder Leisten unterlegen." },
      { label: "Liste führen", text: "Inhalt je Karton notieren und Fotos machen. Das hilft auch im Schadensfall." },
    ],
  },
  {
    heading: "Nicht ins Lager",
    items: [
      { label: "Verboten", text: "Lebensmittel, Pflanzen, Tiere, Gas, Benzin und andere Gefahrstoffe." },
      { label: "Besser woanders", text: "Bargeld, Schmuck, Originaldokumente und wichtige Datenträger." },
    ],
  },
];

export default function MoebelEinlagernPage() {
  return (
    <GuideArticle
      path={PATH}
      title={TITLE}
      description={DESC}
      answer="Self-Storage kostet je nach Stadt und Größe grob 10 bis 75 Euro je m² im Monat. Beim Spediteur sind es meist 3 bis 18 Euro je m³ im Monat, dazu kommt oft das Ein- und Auslagern. Für 3 Zimmer brauchen Sie rund 34 m³, also etwa 14 bis 17 m² bei 2 bis 2,5 Metern Stapelhöhe."
      sections={sections}
      faqs={MOEBEL_EINLAGERN_FAQS}
      links={[
        { href: "/ratgeber/entruempelung/", label: "Vorher entrümpeln" },
        { href: "/ratgeber/profi-guide-verpacken/", label: "Richtig verpacken" },
        { href: "/lkw-rechner/", label: "Volumen schätzen" },
      ]}
      note="Preise sind Orientierungswerte aus veröffentlichten Übersichten, Stand Dezember 2026."
    />
  );
}
