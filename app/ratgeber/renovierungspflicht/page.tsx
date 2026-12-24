import { GuideArticle } from "@/components/GuideArticle";
import type { GuideSection } from "@/lib/generateGuidePdf";
import { pageCanonical } from "@/lib/site";
import { RENOVIERUNGSPFLICHT_FAQS } from "@/lib/tool-faq";
import type { Metadata } from "next";

const PATH = "/ratgeber/renovierungspflicht/";
const TITLE = "Renovierungspflicht beim Auszug: Was Mieter wirklich müssen";
const DESC =
  "Wann Sie beim Auszug streichen müssen, welche Klauseln im Mietvertrag unwirksam sind und was besenrein bedeutet. Mit den wichtigsten BGH-Urteilen.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  ...pageCanonical(PATH),
  openGraph: { type: "article", title: TITLE, description: DESC, url: PATH },
};

const sections: GuideSection[] = [
  {
    heading: "Was zu Schönheitsreparaturen gehört",
    items: [
      { label: "Dazu gehören", text: "Wände und Decken streichen oder tapezieren, Heizkörper, Innentüren sowie Fenster und Wohnungstür von innen streichen." },
      { label: "Nicht dazu gehören", text: "Parkett abschleifen, Teppichboden erneuern, Außenanstrich und Reparaturen an der Bausubstanz." },
      { label: "Schäden sind etwas anderes", text: "Löcher im Boden oder ein gesprungenes Waschbecken müssen Sie ersetzen, wenn Sie den Schaden verschuldet haben. Normale Abnutzung ist mit der Miete bezahlt." },
    ],
  },
  {
    heading: "Wann Sie nicht renovieren müssen",
    items: [
      { label: "Keine Klausel im Vertrag", text: "Dann sind Schönheitsreparaturen Sache des Vermieters." },
      { label: "Unrenoviert übernommen", text: "Ohne angemessenen Ausgleich ist die Übertragung auf Sie unwirksam (BGH, VIII ZR 185/14, 2015). Fotos vom Einzug helfen beim Nachweis." },
      { label: "Kein Bedarf", text: "Sieht die Wohnung ordentlich aus, gibt es nichts zu streichen." },
    ],
  },
  {
    heading: "Diese Klauseln sind in der Regel unwirksam",
    items: [
      { label: "Starre Fristen", text: "Zum Beispiel „Küche alle drei Jahre“, egal in welchem Zustand sie ist." },
      { label: "Endrenovierung in jedem Fall", text: "Eine Pflicht zum Streichen beim Auszug, unabhängig vom Zustand." },
      { label: "Anteilige Kosten", text: "Quotenklauseln, nach denen Sie einen Teil späterer Renovierungskosten zahlen (BGH, VIII ZR 242/13, 2015)." },
      { label: "Farbe während der Mietzeit", text: "Der Vermieter darf Ihnen nicht vorschreiben, wie Sie wohnen." },
      { label: "Nur durch Fachbetrieb", text: "Sie dürfen selbst streichen, wenn das Ergebnis ordentlich ist." },
      { label: "Ausnahme", text: "Einzeln ausgehandelte Vereinbarungen können wirksam sein. Unterschreiben Sie beim Auszug nichts ungeprüft." },
    ],
  },
  {
    heading: "Bunte Wände",
    items: [
      { label: "Vor der Übergabe hell streichen", text: "Wer neutral gestrichen übernommen hat und kräftige Farben zurücklässt, kann Schadensersatz schulden (BGH, VIII ZR 416/12, 2013)." },
    ],
  },
  {
    heading: "Besenrein übergeben",
    items: [
      { label: "Das gehört dazu", text: "Fegen oder saugen, groben Schmutz entfernen, alles ausräumen, auch Keller und Dachboden." },
      { label: "Das nicht", text: "Grundreinigung und geputzte Fenster, sofern nichts anderes wirksam vereinbart ist." },
    ],
  },
  {
    heading: "Übergabe und Streit",
    items: [
      { label: "Protokoll", text: "Zustand, Zählerstände und Schlüssel festhalten, Fotos machen, beide unterschreiben." },
      { label: "Nicht vorschnell renovieren", text: "Erst die Klausel prüfen lassen, dann zum Pinsel greifen." },
      { label: "Hilfe", text: "Mieterverein für Mitglieder, sonst anwaltliche Erstberatung. Fragen Sie vorher nach dem Preis." },
    ],
  },
];

export default function RenovierungspflichtPage() {
  return (
    <GuideArticle
      path={PATH}
      title={TITLE}
      description={DESC}
      answer="Sie müssen nur renovieren, wenn der Mietvertrag Schönheitsreparaturen wirksam auf Sie überträgt und die Wohnung es nötig hat. Viele ältere Klauseln sind unwirksam. Besenrein und geräumt übergeben müssen Sie immer."
      sections={sections}
      faqs={RENOVIERUNGSPFLICHT_FAQS}
      links={[
        { href: "/checklisten/uebergabeprotokoll/", label: "Übergabeprotokoll" },
        { href: "/ratgeber/entruempelung/", label: "Entrümpeln vor dem Umzug" },
        { href: "/ratgeber/ummelden/", label: "Ummelden" },
      ]}
      note="Allgemeine Information, keine Rechtsberatung. Lassen Sie Ihren Vertrag im Zweifel von Mieterverein oder Anwalt prüfen. Stand Dezember 2026."
    />
  );
}
