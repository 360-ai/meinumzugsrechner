import { GuideArticle } from "@/components/GuideArticle";
import type { GuideSection } from "@/lib/generateGuidePdf";
import { pageCanonical } from "@/lib/site";
import { LKW_MIETEN_FAQS } from "@/lib/tool-faq";
import type { Metadata } from "next";

const PATH = "/ratgeber/lkw-mieten/";
const TITLE = "Umzugswagen mieten: Größe, Führerschein und Beladung";
const DESC =
  "Welchen Transporter Sie für den Umzug brauchen, welcher Führerschein reicht, worauf Sie im Mietvertrag achten und wie Sie richtig laden.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  ...pageCanonical(PATH),
  openGraph: { type: "article", title: TITLE, description: DESC, url: PATH },
};

const sections: GuideSection[] = [
  {
    heading: "Führerschein",
    items: [
      { label: "Klasse B", text: "Bis 3,5 Tonnen zulässige Gesamtmasse." },
      { label: "Klasse C1 oder alte Klasse 3", text: "Bis 7,5 Tonnen." },
      { label: "Klasse C", text: "Über 7,5 Tonnen, zum Beispiel 12-Tonner." },
      { label: "Mindestalter", text: "Vermieter verlangen oft ein höheres Alter oder mehrere Jahre Fahrpraxis." },
    ],
  },
  {
    heading: "Welche Größe passt",
    items: [
      { label: "1 Zimmer, rund 11 m³", text: "Transporter, eine bis zwei Fahrten." },
      { label: "2 Zimmer, rund 23 bis 25 m³", text: "Großer Transporter mit Kofferaufbau, zwei Fahrten." },
      { label: "3 Zimmer, rund 34 m³", text: "7,5-Tonner oder drei Transporterfahrten." },
      { label: "4 Zimmer, rund 48 bis 55 m³", text: "12-Tonner bei wenig Hausrat, sonst zwei Fahrten. Hier lohnt sich der Vergleich mit einer Umzugsfirma." },
      { label: "Nutzlast", text: "Ein 3,5-Tonner mit Koffer darf oft nur 700 bis 1.000 Kilogramm laden. Bücher und Geräte bringen ihn schnell ans Limit." },
    ],
  },
  {
    heading: "Vor der Unterschrift",
    items: [
      { label: "Kilometer", text: "Wie viele sind frei, was kostet jeder weitere?" },
      { label: "Selbstbeteiligung", text: "Prüfen, ob auch Dach, Reifen und Glas abgesichert sind." },
      { label: "Fahrer", text: "Alle, die fahren, müssen eingetragen sein." },
      { label: "Rückgabe", text: "Uhrzeit, Tankregel und Kosten bei Verspätung." },
      { label: "Übergabe", text: "Kratzer und Dellen fotografieren und ins Protokoll schreiben lassen." },
    ],
  },
  {
    heading: "Richtig laden",
    items: [
      { label: "Schweres zuerst", text: "Waschmaschine, Schränke und Bücherkisten nach unten und nach vorne zur Fahrerkabine." },
      { label: "Seiten ausgleichen", text: "Gewicht links und rechts gleichmäßig verteilen." },
      { label: "Dicht packen", text: "Lücken mit Decken und Matratzen füllen." },
      { label: "Sichern", text: "Jede Reihe mit Spanngurten festzurren." },
      { label: "Kühlschrank", text: "Stehend transportieren. Danach stehen lassen, bevor er wieder läuft, bei liegendem Transport mindestens 12 Stunden." },
    ],
  },
  {
    heading: "Unterwegs",
    items: [
      { label: "Höhe beachten", text: "Viele Kofferfahrzeuge sind über 3 Meter hoch. Vorsicht bei Tiefgaragen, Ästen und Unterführungen." },
      { label: "Bremsweg", text: "Beladen deutlich länger. Abstand halten und Kurven langsam fahren." },
      { label: "Pausen", text: "Bei langen Strecken zu zweit fahren und die Rückgabezeit großzügig planen." },
    ],
  },
];

export default function LkwMietenPage() {
  return (
    <GuideArticle
      path={PATH}
      title={TITLE}
      description={DESC}
      answer="Mit Führerschein Klasse B dürfen Sie Fahrzeuge bis 3,5 Tonnen fahren. Sie fassen je nach Aufbau etwa 10 bis 20 m³. Das reicht für 1 Zimmer in einer Fahrt. Für 3 Zimmer mit rund 34 m³ brauchen Sie mehrere Fahrten oder einen 7,5-Tonner."
      sections={sections}
      faqs={LKW_MIETEN_FAQS}
      cta={{ href: "/lkw-rechner/", label: "Fahrzeuggröße berechnen" }}
      links={[
        { href: "/vergleich/", label: "Selbst oder Firma" },
        { href: "/ratgeber/sperrgut/", label: "Sperrgut transportieren" },
        { href: "/ratgeber/umzugshelfer/", label: "Umzugshelfer" },
      ]}
      note="Maße und Nutzlast unterscheiden sich je Fahrzeug. Es zählt, was im Fahrzeugschein und im Mietvertrag steht."
    />
  );
}
