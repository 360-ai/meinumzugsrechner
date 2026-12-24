import { GuideArticle } from "@/components/GuideArticle";
import type { GuideSection } from "@/lib/generateGuidePdf";
import { pageCanonical } from "@/lib/site";
import { WOHNUNGSAUFLOESUNG_FAQS } from "@/lib/tool-faq";
import type { Metadata } from "next";

const PATH = "/ratgeber/wohnungsaufloesung/";
const TITLE = "Wohnungsauflösung: Kündigung, Kosten und Ablauf";
const DESC =
  "Wohnung nach einem Todesfall oder Umzug ins Pflegeheim auflösen: Kündigungsfristen, Vollmacht, Kosten je Kubikmeter und die Schritte der Reihe nach.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  ...pageCanonical(PATH),
  openGraph: { type: "article", title: TITLE, description: DESC, url: PATH },
};

const sections: GuideSection[] = [
  {
    heading: "Nach einem Todesfall",
    items: [
      { label: "Wer übernimmt den Vertrag", text: "Lebte jemand mit in der Wohnung, zum Beispiel Ehepartner oder Kinder, tritt diese Person in den Mietvertrag ein (§ 563 BGB). Sonst geht er auf die Erben über." },
      { label: "Sonderkündigung", text: "Erben und Vermieter können innerhalb eines Monats kündigen, nachdem sie vom Tod und davon wissen, dass niemand eingetreten ist (§ 564 BGB)." },
      { label: "Frist", text: "Kündigung bis zum dritten Werktag eines Monats beendet den Vertrag zum Ablauf des übernächsten Monats. Beispiel: Kündigung am 2. März, Ende am 31. Mai." },
      { label: "Nachweis", text: "Vermieter fragen oft nach Erbschein oder eröffnetem Testament. Gibt es mehrere Erben, sollten alle unterschreiben." },
      { label: "Erbe unklar", text: "Wer eine Ausschlagung erwägt, sollte die Wohnung nicht räumen und nichts verkaufen, bevor das geklärt ist. Das kann als Annahme des Erbes gewertet werden. Die Frist zur Ausschlagung beträgt in der Regel sechs Wochen." },
    ],
  },
  {
    heading: "Beim Umzug ins Pflegeheim",
    items: [
      { label: "Kein Sonderrecht", text: "Ein Heimplatz verkürzt die Kündigungsfrist nicht. Es gilt die Frist aus Vertrag und Gesetz, meist drei Monate. Fragen Sie nach einem Aufhebungsvertrag oder Nachmieter." },
      { label: "Vollmacht", text: "Wer für einen Angehörigen kündigt, braucht eine schriftliche Vollmacht für Wohnungsangelegenheiten. Legen Sie das Original bei, sonst kann der Vermieter die Kündigung zurückweisen." },
      { label: "Betreuung", text: "Ohne Vollmacht bestellt das Betreuungsgericht eine Betreuung. Für die Kündigung der selbst genutzten Wohnung ist zusätzlich eine gerichtliche Genehmigung nötig (§ 1833 BGB). Rechnen Sie dafür Zeit ein." },
      { label: "Kostenhilfe", text: "Reichen Einkommen und Vermögen nicht, fragen Sie das Sozialamt, bevor Sie eine Firma beauftragen." },
    ],
  },
  {
    heading: "Was die Räumung kostet",
    items: [
      { label: "Faustwert", text: "80 bis 160 Euro je Kubikmeter, inklusive Tragen und Entsorgung." },
      { label: "60 m², normal gefüllt", text: "Rund 12 m³, also etwa 950 bis 1.950 Euro." },
      { label: "60 m², sehr voll", text: "Rund 24 m³, also etwa 1.900 bis 3.850 Euro." },
      { label: "Was den Preis erhöht", text: "Etagen ohne Aufzug, lange Laufwege, Keller und Dachboden, Sondermüll, abzubauende Küchen und Bodenbeläge." },
      { label: "Was ihn senkt", text: "Verwertbare Möbel und Sammlerstücke. Lassen Sie die Anrechnung einzeln im Angebot ausweisen." },
    ],
  },
  {
    heading: "Ablauf in sieben Schritten",
    items: [
      { label: "1. Kündigen", text: "Frist prüfen, schriftlich kündigen, Zugang belegen." },
      { label: "2. Unterlagen sichern", text: "Testament, Verträge, Bankpost, Renten- und Versicherungsunterlagen, Schlüssel, Datenträger." },
      { label: "3. Wertsachen aussortieren", text: "Schmuck, Bargeld und Erinnerungsstücke gemeinsam mit den anderen Berechtigten sichten." },
      { label: "4. Verträge beenden", text: "Strom, Gas, Internet, Versicherungen, Rundfunkbeitrag und Abos." },
      { label: "5. Angebote einholen", text: "Zwei bis drei Firmen vor Ort besichtigen lassen, Festpreis schriftlich vereinbaren." },
      { label: "6. Räumen und reinigen", text: "Klären, ob besenrein genügt und welche Einbauten entfernt werden müssen." },
      { label: "7. Übergeben", text: "Protokoll mit Zählerständen, Schlüsseln und Fotos." },
    ],
  },
];

export default function WohnungsaufloesungPage() {
  return (
    <GuideArticle
      path={PATH}
      title={TITLE}
      description={DESC}
      answer="Kündigen Sie zuerst den Mietvertrag, sichern Sie Unterlagen und Wertsachen und holen Sie erst dann Angebote ein. Eine Räumung kostet grob 80 bis 160 Euro je Kubikmeter. Nach einem Todesfall haben Erben einen Monat Zeit für die Sonderkündigung."
      sections={sections}
      faqs={WOHNUNGSAUFLOESUNG_FAQS}
      cta={{ href: "/entruempelungsrechner/", label: "Räumungskosten überschlagen" }}
      links={[
        { href: "/ratgeber/seniorenumzug/", label: "Umzug im Alter" },
        { href: "/ratgeber/entruempelung/", label: "Entrümpelung" },
        { href: "/checklisten/uebergabeprotokoll/", label: "Übergabeprotokoll" },
      ]}
      note="Allgemeine Information, Stand Dezember 2026. Sie ersetzt keine Rechtsberatung."
    />
  );
}
