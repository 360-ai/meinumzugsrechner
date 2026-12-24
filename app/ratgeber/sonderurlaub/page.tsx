import { GuideArticle } from "@/components/GuideArticle";
import type { GuideSection } from "@/lib/generateGuidePdf";
import { pageCanonical } from "@/lib/site";
import { SONDERURLAUB_FAQS } from "@/lib/tool-faq";
import type { Metadata } from "next";

const PATH = "/ratgeber/sonderurlaub/";
const TITLE = "Sonderurlaub für den Umzug: Wann Sie Anspruch haben";
const DESC =
  "Gibt es Sonderurlaub beim Umzug? Was Gesetz, Arbeitsvertrag und Tarifvertrag regeln, was im öffentlichen Dienst gilt und wie Sie den freien Tag anfragen.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  ...pageCanonical(PATH),
  openGraph: { type: "article", title: TITLE, description: DESC, url: PATH },
};

const sections: GuideSection[] = [
  {
    heading: "Woher ein Anspruch kommen kann",
    items: [
      { label: "Arbeitsvertrag", text: "Suchen Sie nach Sonderurlaub, Freistellung oder Arbeitsbefreiung." },
      { label: "Betriebsvereinbarung", text: "Fragen Sie Betriebsrat oder Personalabteilung." },
      { label: "Tarifvertrag", text: "Regelungen unterscheiden sich stark. Prüfen Sie, ob ein Tarifvertrag gilt und ob er private Umzüge nennt." },
      { label: "§ 616 BGB", text: "Die Vorschrift hilft beim privaten Umzug meist nicht, weil der Termin planbar ist. Sie wird außerdem oft im Vertrag ausgeschlossen." },
    ],
  },
  {
    heading: "Öffentlicher Dienst",
    items: [
      { label: "TVöD", text: "§ 29 TVöD nennt einen Arbeitstag für den Umzug aus dienstlichem oder betrieblichem Grund an einen anderen Ort. Private Umzüge sind nicht genannt." },
      { label: "Beamte", text: "Hier gelten die Sonderurlaubsverordnungen von Bund und Ländern. Fragen Sie Ihre Dienststelle." },
    ],
  },
  {
    heading: "Umzug aus beruflichem Grund",
    items: [
      { label: "Mit dem Arbeitgeber verhandeln", text: "Verlangt er den Ortswechsel, sprechen Sie freie Tage und Kostenübernahme zusammen an und lassen Sie beides schriftlich festhalten." },
      { label: "Steuer", text: "Beruflich veranlasste Umzugskosten können Werbungskosten sein." },
    ],
  },
  {
    heading: "So fragen Sie an",
    items: [
      { label: "Früh melden", text: "Am besten, sobald der Termin feststeht, spätestens einige Wochen vorher." },
      { label: "Kurz und schriftlich", text: "Beispiel: Am 14. Mai ziehe ich um. Gibt es bei uns für den Umzug einen Tag Sonderurlaub? Falls nicht, beantrage ich für diesen Tag Urlaub." },
      { label: "Nachweis bereithalten", text: "Mietvertrag oder Meldebestätigung reichen meist." },
    ],
  },
  {
    heading: "Wenn es keinen freien Tag gibt",
    items: [
      { label: "Samstag", text: "Spart Urlaub, kann bei Umzugsfirmen aber teurer sein." },
      { label: "Urlaub, Überstunden oder Gleitzeit", text: "Oft die einfachste Lösung." },
      { label: "Unbezahlte Freistellung", text: "Nur mit Zustimmung des Arbeitgebers." },
    ],
  },
];

export default function SonderurlaubPage() {
  return (
    <GuideArticle
      path={PATH}
      title={TITLE}
      description={DESC}
      answer="Für einen privaten Umzug gibt es keinen allgemeinen gesetzlichen Anspruch auf Sonderurlaub. Ein freier Tag kann sich aber aus Arbeitsvertrag, Betriebsvereinbarung oder Tarifvertrag ergeben. Viele Arbeitgeber geben ihn auch freiwillig."
      sections={sections}
      faqs={SONDERURLAUB_FAQS}
      cta={{ href: "/umzugstag-planer/", label: "Umzugstag planen" }}
      links={[
        { href: "/ratgeber/steuerspartipps/", label: "Umzug und Steuern" },
        { href: "/checklisten/umzugscheckliste/", label: "Umzugscheckliste" },
        { href: "/ratgeber/ummelden/", label: "Ummelden" },
      ]}
      note="Allgemeine Information, Stand Dezember 2026. Sie ersetzt keine Rechtsberatung."
    />
  );
}
