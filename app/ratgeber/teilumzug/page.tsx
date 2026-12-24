import { GuideArticle } from "@/components/GuideArticle";
import type { GuideSection } from "@/lib/generateGuidePdf";
import { pageCanonical } from "@/lib/site";
import { TEILUMZUG_FAQS } from "@/lib/tool-faq";
import type { Metadata } from "next";

const PATH = "/ratgeber/teilumzug/";
const TITLE = "Teilumzug und Beiladung: Einzelne Möbel transportieren";
const DESC =
  "WG-Zimmer, Sofa oder einzelne Möbel transportieren: Transporter, Beiladung oder Firma im Vergleich, mit Volumen, Kosten und Tipps zur Haftung.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  ...pageCanonical(PATH),
  openGraph: { type: "article", title: TITLE, description: DESC, url: PATH },
};

const sections: GuideSection[] = [
  {
    heading: "Welche Lösung passt",
    items: [
      { label: "Transporter selbst fahren", text: "Für kurze Strecken mit Helfern. Ab etwa 40 bis 80 Euro am Tag plus Kilometer und Kraftstoff." },
      { label: "Beiladung", text: "Für weite Strecken mit flexiblem Termin. Ihre Sachen fahren auf einer Tour mit, die ohnehin stattfindet. Oft 150 bis 500 Euro, je nach Menge und Strecke." },
      { label: "Umzugsfirma nach Stunden", text: "Für schwere Einzelstücke. Zwei Helfer mit LKW kosten meist 60 bis 90 Euro je Stunde, dazu kommen Anfahrt und oft eine Mindestdauer." },
      { label: "Paketdienst", text: "Für Bücher und Kleidung in wenigen Kartons. Gewichtsgrenze und Haftungssumme beachten." },
    ],
  },
  {
    heading: "Wie viel Platz Sie brauchen",
    items: [
      { label: "WG-Zimmer mit Möbeln", text: "Rund 8 bis 15 m³." },
      { label: "WG-Zimmer nur mit Kartons und Kleidung", text: "Rund 3 bis 8 m³." },
      { label: "Großer Kleiderschrank", text: "Aufgebaut rund 2 bis 3 m³, zerlegt deutlich weniger." },
      { label: "Doppelbett", text: "Rund 1,5 bis 2 m³." },
      { label: "Zweisitzer-Sofa", text: "Rund 1 bis 2 m³." },
    ],
  },
  {
    heading: "So klappt die Beiladung",
    items: [
      { label: "Anfragen", text: "Umzugsfirmen direkt ansprechen, am besten solche, die Ihre Strecke regelmäßig fahren." },
      { label: "Angaben machen", text: "Start, Ziel, Zeitraum, Etagen, Maße, Volumen und Fotos." },
      { label: "Zeitfenster", text: "Je größer, desto besser die Chancen. Rechnen Sie mit mehreren Wochen Vorlauf." },
      { label: "Leistung klären", text: "Wird bis in die Wohnung getragen oder nur bis zur Bordsteinkante geliefert?" },
    ],
  },
  {
    heading: "Haftung",
    items: [
      { label: "Gewerblicher Umzug", text: "Die Firma haftet gesetzlich mit bis zu 620 Euro je Kubikmeter Laderaum, der für Ihre Sachen gebraucht wird. Bei teuren Stücken höher versichern." },
      { label: "Privater Transport", text: "Bei privaten Mitfahrangeboten gibt es diesen Schutz nicht automatisch." },
      { label: "Zustand festhalten", text: "Vor dem Verladen fotografieren und Schäden bei der Ankunft sofort schriftlich melden." },
    ],
  },
];

export default function TeilumzugPage() {
  return (
    <GuideArticle
      path={PATH}
      title={TITLE}
      description={DESC}
      answer="Bei kurzer Strecke ist ein selbst gefahrener Transporter meist am günstigsten. Bei weiter Strecke und flexiblem Termin lohnt sich eine Anfrage als Beiladung. Schwere Einzelstücke übernimmt eine Firma nach Stunden."
      sections={sections}
      faqs={TEILUMZUG_FAQS}
      cta={{ href: "/lkw-rechner/", label: "Fahrzeuggröße berechnen" }}
      links={[
        { href: "/ratgeber/lkw-mieten/", label: "Umzugswagen mieten" },
        { href: "/ratgeber/sperrgut/", label: "Sperrgut transportieren" },
        { href: "/ratgeber/moebel-einlagern/", label: "Möbel einlagern" },
      ]}
      note="Beträge sind grobe Orientierungswerte. Holen Sie für Ihre Strecke Angebote ein."
    />
  );
}
