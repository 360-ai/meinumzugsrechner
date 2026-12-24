import { GuideArticle } from "@/components/GuideArticle";
import type { GuideSection } from "@/lib/generateGuidePdf";
import { pageCanonical } from "@/lib/site";
import { ENTRUEMPELUNG_FAQS } from "@/lib/tool-faq";
import type { Metadata } from "next";

const PATH = "/ratgeber/entruempelung/";
const TITLE = "Entrümpelung: Kosten, Ablauf und Spartipps";
const DESC =
  "Was kostet eine Entrümpelung je Kubikmeter? Preise für Keller, Wohnung und Haus, Wertanrechnung, Eigenleistung und Tipps zur Wahl der Firma.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  ...pageCanonical(PATH),
  openGraph: { type: "article", title: TITLE, description: DESC, url: PATH },
};

const sections: GuideSection[] = [
  {
    heading: "Beispiele nach Volumen",
    items: [
      { label: "Keller oder Garage, 5 m³", text: "400 bis 800 Euro." },
      { label: "Wohnung 50 m², normal gefüllt, 10 m³", text: "800 bis 1.600 Euro." },
      { label: "Wohnung 75 m², normal gefüllt, 15 m³", text: "1.200 bis 2.400 Euro." },
      { label: "Haus 130 m², normal gefüllt, 26 m³", text: "2.100 bis 4.150 Euro." },
      { label: "Zuschläge", text: "Etagen ohne Aufzug, lange Wege, Sondermüll, Abbau von Küche oder Böden." },
    ],
  },
  {
    heading: "Entrümpelung oder Haushaltsauflösung",
    items: [
      { label: "Entrümpelung", text: "Sie sortieren aus, die Firma holt ab, was weg soll." },
      { label: "Haushaltsauflösung", text: "Die ganze Wohnung wird geleert und meist besenrein übergeben. Verwertbares kann angerechnet werden." },
    ],
  },
  {
    heading: "Selbst machen",
    items: [
      { label: "Sperrmüll", text: "Fragen Sie Ihre Kommune nach Abholung, Mengen und Gebühren." },
      { label: "Wertstoffhof", text: "Nimmt haushaltsübliche Mengen an. Farben, Lacke und Akkus gehören zur Schadstoffannahme." },
      { label: "Elektrogeräte", text: "Rückgabe ist am Wertstoffhof und bei vielen Händlern möglich." },
      { label: "Verkaufen und verschenken", text: "Früh anfangen, damit nichts unter Zeitdruck im Müll landet." },
    ],
  },
  {
    heading: "Die richtige Firma finden",
    items: [
      { label: "Besichtigung", text: "Vor Ort oder mit Fotos aller Räume, auch Keller und Dachboden." },
      { label: "Festpreis", text: "Schriftlich, inklusive Entsorgung, Anfahrt und Mehrwertsteuer." },
      { label: "Wertanrechnung", text: "Als eigener Posten mit Betrag, nicht nur als Versprechen." },
      { label: "Entsorgung", text: "Fragen Sie, wohin der Abfall geht, und lassen Sie sich bei größeren Mengen einen Nachweis geben." },
      { label: "Zahlung", text: "Nach der Arbeit und mit Rechnung. Vorsicht bei hoher Vorkasse." },
    ],
  },
  {
    heading: "Vor einem Umzug",
    items: [
      { label: "Früh anfangen", text: "Vier bis acht Wochen vorher, Raum für Raum." },
      { label: "Erst aussortieren, dann anfragen", text: "Umzugsfirmen rechnen nach Menge. Was weg ist, müssen Sie nicht transportieren." },
      { label: "Zwei Stapel", text: "Behalten und weg. Ein dritter Stapel für später wächst nur." },
    ],
  },
];

export default function EntruempelungPage() {
  return (
    <GuideArticle
      path={PATH}
      title={TITLE}
      description={DESC}
      answer="Eine Firma nimmt grob 80 bis 160 Euro je Kubikmeter, inklusive Tragen und Entsorgung. Ein Keller mit 5 m³ kostet damit etwa 400 bis 800 Euro, eine normal gefüllte 75-m²-Wohnung etwa 1.200 bis 2.400 Euro."
      sections={sections}
      faqs={ENTRUEMPELUNG_FAQS}
      cta={{ href: "/entruempelungsrechner/", label: "Entrümpelungskosten berechnen" }}
      links={[
        { href: "/ratgeber/wohnungsaufloesung/", label: "Wohnungsauflösung" },
        { href: "/ratgeber/moebel-einlagern/", label: "Möbel einlagern" },
        { href: "/rechner/", label: "Umzugskosten berechnen" },
      ]}
      note="Richtwerte, Stand Dezember 2026. Region, Etage und Abfallart entscheiden."
    />
  );
}
