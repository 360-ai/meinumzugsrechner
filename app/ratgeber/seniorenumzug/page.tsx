import { GuideArticle } from "@/components/GuideArticle";
import type { GuideSection } from "@/lib/generateGuidePdf";
import { pageCanonical } from "@/lib/site";
import { SENIORENUMZUG_FAQS } from "@/lib/tool-faq";
import type { Metadata } from "next";

const PATH = "/ratgeber/seniorenumzug/";
const TITLE = "Seniorenumzug planen: Schritte, Zuschuss und Entlastung";
const DESC =
  "Umzug im Alter: wie viel Vorlauf Sie brauchen, worauf Sie bei der Wohnung achten und wann die Pflegekasse bis zu 4.180 Euro zahlt.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  ...pageCanonical(PATH),
  openGraph: { type: "article", title: TITLE, description: DESC, url: PATH },
};

const sections: GuideSection[] = [
  {
    heading: "Zeitplan",
    items: [
      { label: "6 Monate vorher", text: "Wohnform klären: kleinere Wohnung, betreutes Wohnen oder Einrichtung. Nach Wartelisten fragen." },
      { label: "4 Monate vorher", text: "Zuschuss beantragen und mit dem Aussortieren beginnen." },
      { label: "3 Monate vorher", text: "Wohnung kündigen, wenn der neue Vertrag unterschrieben ist. Zwei bis drei Umzugsfirmen anfragen." },
      { label: "4 Wochen vorher", text: "Adresse bei Rentenversicherung, Krankenkasse, Pflegekasse, Bank und Ärzten ändern." },
    ],
  },
  {
    heading: "Geld von der Pflegekasse",
    items: [
      { label: "Voraussetzung", text: "Ein Pflegegrad, und die neue Wohnung erleichtert die Pflege oder macht selbstständiges Wohnen wieder möglich." },
      { label: "Höhe", text: "Bis zu 4.180 Euro je Maßnahme. Wohnen mehrere Pflegebedürftige zusammen, kann es mehr sein." },
      { label: "Reihenfolge", text: "Erst Antrag mit Kostenvoranschlag, dann beauftragen." },
      { label: "Wenig Einkommen", text: "Das Sozialamt kann Umzugskosten übernehmen, wenn es vorher zugestimmt hat." },
    ],
  },
  {
    heading: "Die neue Wohnung prüfen",
    items: [
      { label: "Zugang", text: "Eingang ohne Stufen, Aufzug oder Erdgeschoss." },
      { label: "Türen", text: "Mindestens 80 cm breit für den Rollator, 90 cm sind für den Rollstuhl besser." },
      { label: "Bad", text: "Bodengleiche Dusche, rutschfester Boden, Platz und Halt für Griffe." },
      { label: "Umgebung", text: "Arzt, Apotheke, Einkauf und Haltestelle zu Fuß erreichbar." },
      { label: "Persönlich ansehen", text: "Auf Fotos sind Schwellen und enge Türen leicht zu übersehen." },
    ],
  },
  {
    heading: "Aussortieren",
    items: [
      { label: "In kleinen Schritten", text: "Ein Schrank oder ein Raum je Termin. Mit Keller und Dachboden anfangen, daran hängen weniger Erinnerungen." },
      { label: "Vom Grundriss ausgehen", text: "Neue Wohnung ausmessen und festlegen, welche Möbel hineinpassen." },
      { label: "Weitergeben", text: "Erst Familie und Freunde, dann Verkauf, Sozialkaufhaus und Sperrmüll." },
      { label: "Selbst entscheiden lassen", text: "Angehörige helfen beim Tragen und Ordnen. Was bleibt, entscheidet die Person, die umzieht." },
    ],
  },
  {
    heading: "Umzugstag und danach",
    items: [
      { label: "Ruhiger Ort", text: "Den Tag bei Familie oder Nachbarn verbringen, statt zwischen Kartons zu sitzen." },
      { label: "Handgepäck", text: "Medikamente, Brille, Hörgerät, Ausweise, Telefon und Ladekabel nicht in den LKW geben." },
      { label: "Zuerst aufbauen", text: "Bett, Nachttisch, Licht und der gewohnte Sessel." },
      { label: "Ankommen", text: "In den ersten Wochen Besuch einplanen und die Wege zu Arzt und Laden gemeinsam gehen." },
    ],
  },
];

export default function SeniorenumzugPage() {
  return (
    <GuideArticle
      path={PATH}
      title={TITLE}
      description={DESC}
      answer="Planen Sie drei bis sechs Monate ein. Klären Sie zuerst die neue Wohnung, dann Zuschüsse, dann sortieren Sie Raum für Raum aus. Mit Pflegegrad kann die Pflegekasse einen Umzug in eine besser geeignete Wohnung mit bis zu 4.180 Euro bezuschussen."
      sections={sections}
      faqs={SENIORENUMZUG_FAQS}
      links={[
        { href: "/ratgeber/wohnungsaufloesung/", label: "Wohnungsauflösung" },
        { href: "/ratgeber/entruempelung/", label: "Entrümpeln vor dem Umzug" },
        { href: "/ratgeber/umzugsfirma-finden/", label: "Umzugsfirma finden" },
      ]}
      note="Ob und wie viel die Pflegekasse zahlt, entscheidet sie im Einzelfall. Stand Dezember 2026."
    />
  );
}
