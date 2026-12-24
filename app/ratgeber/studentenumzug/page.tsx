import { GuideArticle } from "@/components/GuideArticle";
import type { GuideSection } from "@/lib/generateGuidePdf";
import { pageCanonical } from "@/lib/site";
import { STUDENTENUMZUG_FAQS } from "@/lib/tool-faq";
import type { Metadata } from "next";

const PATH = "/ratgeber/studentenumzug/";
const TITLE = "Studentenumzug: Günstig ins WG-Zimmer umziehen";
const DESC =
  "Umzug zum Studium: günstig transportieren, das Nötigste besorgen, ummelden, BAföG-Amt informieren und den WG-Vertrag prüfen.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  ...pageCanonical(PATH),
  openGraph: { type: "article", title: TITLE, description: DESC, url: PATH },
};

const sections: GuideSection[] = [
  {
    heading: "Günstig transportieren",
    items: [
      { label: "Klein anfangen", text: "Möblierte Zimmer brauchen nur Kleidung, Technik und Bücher. Das passt oft in ein Auto." },
      { label: "Transporter", text: "Ein WG-Zimmer mit Möbeln braucht 8 bis 15 m³. Führerschein Klasse B reicht bis 3,5 Tonnen, manche Vermieter verlangen ein Mindestalter oder einen Aufpreis für junge Fahrer." },
      { label: "Beiladung", text: "Bei weiter Strecke und flexiblem Termin anfragen." },
      { label: "Kartons", text: "In der Uni-Gruppe, über Kleinanzeigen oder im Supermarkt fragen. 20 bis 30 Stück reichen meist." },
    ],
  },
  {
    heading: "Wo Sie wohnen",
    items: [
      { label: "Wohnheim", text: "Oft die günstigste Lösung, häufig möbliert. Früh beim Studierendenwerk bewerben, es gibt Wartelisten." },
      { label: "WG-Zimmer", text: "Küche und Waschmaschine sind meist da. Das spart Anschaffungen." },
      { label: "Eigene Wohnung", text: "Mehr Ruhe, aber höhere Kosten für Miete, Kaution und Einrichtung." },
    ],
  },
  {
    heading: "Was Sie am ersten Tag brauchen",
    items: [
      { label: "Schlafen", text: "Matratze, Decke, Kissen, Bettwäsche." },
      { label: "Bad", text: "Handtuch, Seife, Toilettenpapier, bei Bedarf Duschvorhang." },
      { label: "Küche", text: "Topf, Pfanne, Messer, Teller, Besteck, Glas." },
      { label: "Später", text: "Schreibtisch, Stuhl, Lampe und Regal gibt es gebraucht günstig, vor allem zum Semesterwechsel." },
    ],
  },
  {
    heading: "Behörden",
    items: [
      { label: "Ummelden", text: "Innerhalb von zwei Wochen nach dem Einzug, mit Ausweis und Wohnungsgeberbestätigung. Manche Städte erheben Zweitwohnungsteuer." },
      { label: "BAföG-Amt", text: "Neue Adresse und geänderte Wohnsituation selbst melden. Der Bedarf hängt auch davon ab, ob Sie bei den Eltern wohnen." },
      { label: "Rundfunkbeitrag", text: "18,36 Euro im Monat je Wohnung, die WG teilt sich den Betrag. Mit BAföG können Sie sich befreien lassen, wenn Sie nicht bei den Eltern wohnen." },
      { label: "Wohngeld", text: "Wer grundsätzlich BAföG bekommen könnte, ist meist ausgeschlossen. Ausnahmen klärt die Wohngeldstelle." },
      { label: "Krankenkasse und Bank", text: "Adresse direkt nach dem Einzug ändern." },
    ],
  },
  {
    heading: "WG-Vertrag prüfen",
    items: [
      { label: "Wer ist Ihr Vertragspartner?", text: "Als Untermieter haben Sie einen Vertrag mit dem Hauptmieter. Lassen Sie sich die Erlaubnis des Vermieters zeigen." },
      { label: "Kaution", text: "Höchstens drei Nettokaltmieten, zahlbar in drei Raten." },
      { label: "Kündigung", text: "Fristen, Nachmieter und Mindestmietzeit vor der Unterschrift klären." },
      { label: "Übergabe", text: "Zustand des Zimmers und Zählerstände mit Fotos festhalten." },
    ],
  },
];

export default function StudentenumzugPage() {
  return (
    <GuideArticle
      path={PATH}
      title={TITLE}
      description={DESC}
      answer="Mit Transporter und Freunden kostet ein Umzug ins WG-Zimmer je nach Strecke grob 100 bis 400 Euro. Eine Firma verlangt in der Nähe meist ab etwa 400 Euro. Nach dem Einzug haben Sie zwei Wochen Zeit zum Ummelden, das BAföG-Amt müssen Sie selbst informieren."
      sections={sections}
      faqs={STUDENTENUMZUG_FAQS}
      links={[
        { href: "/ratgeber/erste-eigene-wohnung/", label: "Erste eigene Wohnung" },
        { href: "/ratgeber/teilumzug/", label: "Teilumzug und Beiladung" },
        { href: "/ratgeber/ummelden/", label: "Ummelden" },
      ]}
      note="Beträge sind Orientierungswerte. Bei Fragen zu BAföG und Wohngeld hilft die Sozialberatung des Studierendenwerks."
    />
  );
}
