import { GuideArticle } from "@/components/GuideArticle";
import type { GuideSection } from "@/lib/generateGuidePdf";
import { pageCanonical } from "@/lib/site";
import { ERSTE_WOHNUNG_FAQS } from "@/lib/tool-faq";
import type { Metadata } from "next";

const PATH = "/ratgeber/erste-eigene-wohnung/";
const TITLE = "Erste eigene Wohnung: Kosten, Ausstattung und Checkliste";
const DESC =
  "Was die erste eigene Wohnung kostet, was Sie am ersten Tag brauchen und welche Verträge wichtig sind. Mit Budgetübersicht und Checkliste.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  ...pageCanonical(PATH),
  openGraph: { type: "article", title: TITLE, description: DESC, url: PATH },
};

const sections: GuideSection[] = [
  {
    heading: "Einmalige Kosten",
    items: [
      { label: "Kaution", text: "Höchstens drei Monatsmieten ohne Nebenkosten (§ 551 BGB). Die erste Rate ist zu Mietbeginn fällig, die beiden anderen mit den nächsten Mieten." },
      { label: "Umzug", text: "Mit Transporter und Freunden oft 100 bis 400 Euro. Mit Firma für 1 Zimmer in der Nähe meist ab etwa 400 Euro." },
      { label: "Möbel und Geräte", text: "Bett, Schrank, Tisch, Kühlschrank und Waschmaschine sind die größten Posten. Kleinanzeigen und Sozialkaufhäuser sparen viel." },
      { label: "Küche", text: "Prüfen Sie vor der Unterschrift, ob eine Küche vorhanden ist und ob dafür Ablöse verlangt wird." },
    ],
  },
  {
    heading: "Monatliche Kosten",
    items: [
      { label: "Warmmiete", text: "Als grobe Faustregel nicht mehr als ein Drittel des Nettoeinkommens." },
      { label: "Strom", text: "Hängt vom Verbrauch ab. Fragen Sie, ob Warmwasser über Strom läuft, das wird teurer." },
      { label: "Internet und Handy", text: "Vertragslaufzeit und Preis nach den ersten Monaten vergleichen." },
      { label: "Rundfunkbeitrag", text: "18,36 Euro je Wohnung und Monat. In der WG zahlt nur eine Person. Mit BAföG ist eine Befreiung möglich." },
    ],
  },
  {
    heading: "Vor der Unterschrift",
    items: [
      { label: "Nebenkosten", text: "Welche Posten stecken in der Vorauszahlung, sind Heizung und Warmwasser dabei?" },
      { label: "Mietart", text: "Staffel- und Indexmiete steigen nach festen Regeln. Lassen Sie sich die Folgen erklären." },
      { label: "Mindestlaufzeit", text: "Ein Kündigungsverzicht bindet Sie oft ein bis zwei Jahre." },
      { label: "Zustand", text: "Mängel vor dem Einzug schriftlich festhalten." },
    ],
  },
  {
    heading: "Versicherungen",
    items: [
      { label: "Private Haftpflicht", text: "Freiwillig, aber sehr sinnvoll. In Ausbildung oder Erststudium sind Sie oft noch über die Eltern versichert." },
      { label: "Hausrat", text: "Lohnt sich, wenn Sie Ihre Sachen nach einem Schaden nicht selbst ersetzen könnten." },
    ],
  },
  {
    heading: "Für die erste Nacht",
    items: [
      { label: "Schlafen", text: "Matratze, Decke, Kissen, Bettwäsche." },
      { label: "Bad", text: "Handtuch, Seife, Toilettenpapier, eventuell Duschvorhang." },
      { label: "Küche", text: "Topf, Pfanne, Messer, Besteck, Teller, Glas, Spülmittel." },
      { label: "Licht und Strom", text: "Lampe, Leuchtmittel, Mehrfachsteckdose, Ladekabel." },
    ],
  },
  {
    heading: "Checkliste rund um den Einzug",
    items: [
      { label: "Vier bis sechs Wochen vorher", text: "Internet bestellen, Transport und Helfer organisieren." },
      { label: "Zwei Wochen vorher", text: "Stromvertrag zum Einzugstag abschließen, Nachsendeauftrag stellen." },
      { label: "Bei der Übergabe", text: "Protokoll, Fotos, Zählerstände, Schlüsselzahl." },
      { label: "Innerhalb von zwei Wochen danach", text: "Wohnsitz anmelden, dafür die Wohnungsgeberbestätigung mitnehmen." },
      { label: "Danach", text: "Adresse bei Bank, Krankenkasse, Arbeitgeber und Beitragsservice ändern." },
    ],
  },
];

export default function ErsteEigeneWohnungPage() {
  return (
    <GuideArticle
      path={PATH}
      title={TITLE}
      description={DESC}
      answer="Planen Sie neben der Miete eine Rücklage für Kaution, Umzug und Möbel ein. Die Kaution darf höchstens drei Nettokaltmieten betragen und in drei Raten gezahlt werden. Für eine einfache neue Ausstattung kommen schnell 2.000 bis 3.500 Euro zusammen, gebraucht deutlich weniger."
      sections={sections}
      faqs={ERSTE_WOHNUNG_FAQS}
      links={[
        { href: "/kartonrechner/", label: "Umzugskartons berechnen" },
        { href: "/ratgeber/studentenumzug/", label: "Umzug für Studierende" },
        { href: "/ratgeber/ummelden/", label: "Ummelden" },
        { href: "/checklisten/uebergabeprotokoll/", label: "Übergabeprotokoll" },
      ]}
      note="Preise sind grobe Orientierungswerte, Stand Dezember 2026."
    />
  );
}
