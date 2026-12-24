import { GuideArticle } from "@/components/GuideArticle";
import type { GuideSection } from "@/lib/generateGuidePdf";
import { pageCanonical } from "@/lib/site";
import { UMZUG_MIT_KINDERN_FAQS } from "@/lib/tool-faq";
import type { Metadata } from "next";

const PATH = "/ratgeber/umzug-mit-kindern/";
const TITLE = "Umzug mit Kindern: Schule, Kita und Umzugstag planen";
const DESC =
  "Umzug mit Kindern: der passende Zeitpunkt, Schulwechsel, Kita-Platz, Vorbereitung nach Alter und ein Umzugstag ohne unnötigen Stress.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  ...pageCanonical(PATH),
  openGraph: { type: "article", title: TITLE, description: DESC, url: PATH },
};

const sections: GuideSection[] = [
  {
    heading: "Schule und Kita",
    items: [
      { label: "Grundschule", text: "In vielen Bundesländern richtet sich die Schule nach der Adresse. Auskunft geben Gemeinde oder Schulamt." },
      { label: "Weiterführende Schule", text: "Direkt anfragen. Bei einem Wechsel des Bundeslands Fremdsprachen und Lehrplan vergleichen." },
      { label: "Unterlagen", text: "Meist Geburtsurkunde, letztes Zeugnis und Nachweis der neuen Adresse, dazu der Masernschutz." },
      { label: "Kita", text: "Sofort anmelden, wenn der Umzug feststeht. Ab dem ersten Geburtstag gibt es einen Rechtsanspruch auf Betreuung, die Kommunen verlangen dafür Vorlauf." },
      { label: "Lücke einplanen", text: "Zwischen alter und neuer Betreuung liegen oft Wochen, dazu kommt die Eingewöhnung." },
    ],
  },
  {
    heading: "Der passende Zeitpunkt",
    items: [
      { label: "Schulkinder", text: "Sommerferien oder Halbjahreswechsel." },
      { label: "Kita-Kinder", text: "Nicht mitten in der Eingewöhnung." },
      { label: "Abschlussklassen", text: "Wenn möglich erst nach den Prüfungen umziehen." },
    ],
  },
  {
    heading: "Nach Alter vorbereiten",
    items: [
      { label: "Bis 3 Jahre", text: "Gewohnte Abläufe beibehalten, Kuscheltier und Decke immer dabeihaben." },
      { label: "3 bis 6 Jahre", text: "Bilderbücher zum Umzug lesen, die neue Wohnung und den Spielplatz zeigen, eigene Spielsachen mit einpacken lassen." },
      { label: "6 bis 10 Jahre", text: "Abschied feiern, Adressen der Freunde sammeln und einen Besuch fest verabreden." },
      { label: "Ab 11 Jahren", text: "Früh und ehrlich reden, bei Zimmer, Schulweg und Verein mitentscheiden lassen." },
    ],
  },
  {
    heading: "Am Umzugstag",
    items: [
      { label: "Betreuung", text: "Kleine Kinder sind bei Großeltern oder Freunden besser aufgehoben." },
      { label: "Tasche fürs Kind", text: "Kuscheltier, Wechselkleidung, Essen, Trinken, Medikamente und Lieblingsspielzeug." },
      { label: "Kinderzimmer zuerst", text: "Bett aufbauen, Lieblingssachen auspacken." },
      { label: "Abend wie immer", text: "Abendessen und Vorlesen zur gewohnten Zeit." },
    ],
  },
  {
    heading: "Nach dem Einzug",
    items: [
      { label: "Zeit lassen", text: "Manche Kinder schlafen schlechter oder klammern mehr. Hält das an, sprechen Sie mit der Kinderarztpraxis." },
      { label: "Anschluss finden", text: "Verein, Musikschule und Nachbarskinder." },
      { label: "Adressen ändern", text: "Familienkasse, Krankenkasse, Kinderarzt, Schule, Kita und Verein." },
    ],
  },
  {
    heading: "Getrennte Eltern",
    items: [
      { label: "Gemeinsames Sorgerecht", text: "Zieht ein Kind so weit um, dass sich Schule oder Kontakt zum anderen Elternteil ändern, braucht es in der Regel dessen Zustimmung. Klären Sie das vor der Unterschrift unter den Mietvertrag." },
    ],
  },
];

export default function UmzugMitKindernPage() {
  return (
    <GuideArticle
      path={PATH}
      title={TITLE}
      description={DESC}
      answer="Suchen Sie Schule oder Kita, sobald die neue Adresse feststeht. Für Schulkinder passen die Sommerferien am besten. Erzählen Sie früh vom Umzug, lassen Sie das Kind mitentscheiden und bauen Sie am Umzugstag das Kinderzimmer zuerst auf."
      sections={sections}
      faqs={UMZUG_MIT_KINDERN_FAQS}
      links={[
        { href: "/checklisten/adressaenderung/", label: "Adressen ändern" },
        { href: "/checklisten/umzugscheckliste/", label: "Umzugscheckliste" },
        { href: "/umzugstag-planer/", label: "Umzugstag planen" },
      ]}
      note="Regeln für Schule und Kita unterscheiden sich je Bundesland und Kommune."
    />
  );
}
