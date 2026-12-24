import { GuideArticle } from "@/components/GuideArticle";
import type { GuideSection } from "@/lib/generateGuidePdf";
import { HOME_SIZES, priceFor } from "@/lib/price-table";
import { pageCanonical } from "@/lib/site";
import { UMZUGSFIRMA_FAQS } from "@/lib/tool-faq";
import type { Metadata } from "next";

const PATH = "/ratgeber/umzugsfirma-finden/";
const TITLE = "Umzugsfirma finden: Angebote prüfen, Warnsignale erkennen";
const DESC =
  "So finden Sie eine seriöse Umzugsfirma: Warnsignale, Preisrahmen nach Wohnungsgröße, was ins Angebot gehört und wie Schäden abgesichert sind.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  ...pageCanonical(PATH),
  openGraph: { type: "article", title: TITLE, description: DESC, url: PATH },
};

const sections: GuideSection[] = [
  {
    heading: "Warnsignale",
    items: [
      { label: "Kein klarer Absender", text: "Im Impressum fehlen Name, Anschrift oder Rechtsform, oder die Adresse passt nicht." },
      { label: "Preis ohne Umfang", text: "Ein Pauschalpreis am Telefon, ohne nach Menge, Etage und Laufweg zu fragen." },
      { label: "Hohe Vorkasse", text: "Üblich ist die Zahlung am Umzugstag oder nach Rechnung. Eine kleine Anzahlung kann vorkommen, sie muss im Vertrag stehen." },
      { label: "Nur bar, ohne Rechnung", text: "Dann fehlen Ihnen Nachweis, Gewährleistung und Steuervorteil." },
      { label: "Weit unter allen anderen", text: "Fragen Sie schriftlich nach, was nicht enthalten ist." },
      { label: "Zeitdruck", text: "Ein Angebot, das nur heute gilt, ist kein gutes Zeichen." },
    ],
  },
  {
    heading: "Preisrahmen",
    items: HOME_SIZES.map((s) => ({ label: s.label, text: `${priceFor(s, 50).range} bis 50 km, ${priceFor(s, 500).range} bei 500 km.` })),
  },
  {
    heading: "Das gehört ins Angebot",
    items: [
      { label: "Adressen, Datum und Zeitfenster", text: "Auch Etagen, Aufzug und Laufwege." },
      { label: "Menge", text: "Umzugsliste oder Volumen in Kubikmetern." },
      { label: "Leistungen", text: "Packen, Abbau, Aufbau, Küche, Halteverbot, Kartons." },
      { label: "Preis", text: "Endpreis mit Mehrwertsteuer. Bei Stundenabrechnung eine Obergrenze." },
      { label: "Haftung und Storno", text: "Was passiert bei Schäden, Verspätung oder Absage?" },
    ],
  },
  {
    heading: "Haftung und Versicherung",
    items: [
      { label: "Gesetzliche Grenze", text: "620 Euro je Kubikmeter Laderaum (§ 451e HGB). Das ist die Obergrenze der Haftung, keine Versicherung." },
      { label: "Selbst gepackte Kartons", text: "Für Schäden darin haftet die Firma oft nicht." },
      { label: "Zusatzschutz", text: "Für wertvolle Stücke eine Transportversicherung anbieten lassen und auf Neu- oder Zeitwert achten." },
      { label: "Schäden melden", text: "Offene spätestens am Tag nach der Ablieferung, verdeckte innerhalb von 14 Tagen. Am besten schriftlich mit Fotos." },
    ],
  },
  {
    heading: "So gehen Sie vor",
    items: [
      { label: "Sechs bis acht Wochen vorher", text: "Umzugsliste erstellen und Firmen anfragen, in der Hauptsaison früher." },
      { label: "Besichtigung", text: "Alle Räume zeigen, auch Keller, Dachboden und Balkon." },
      { label: "Vergleichen", text: "Dieselben Leistungen nebeneinanderstellen." },
      { label: "Beauftragen", text: "Schriftlich, mit Ansprechperson und Telefonnummer für den Umzugstag." },
    ],
  },
];

export default function UmzugsfirmaFindenPage() {
  return (
    <GuideArticle
      path={PATH}
      title={TITLE}
      description={DESC}
      answer="Fragen Sie zwei bis drei Firmen mit derselben Umzugsliste an, lassen Sie den Umfang besichtigen und vereinbaren Sie einen schriftlichen Festpreis mit Mehrwertsteuer. Vorsicht bei hoher Anzahlung, fehlender Anschrift und Preisen weit unter allen anderen."
      sections={sections}
      faqs={UMZUGSFIRMA_FAQS}
      links={[
        { href: "/umzugskosten/", label: "Umzugskosten nach Stadt" },
        { href: "/vergleich/", label: "Selbst oder Firma" },
        { href: "/ratgeber/halteverbot/", label: "Halteverbot" },
      ]}
      note="Preise sind Richtwerte aus unserem Rechenmodell, Stand Dezember 2026."
    />
  );
}
