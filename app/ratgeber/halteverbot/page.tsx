import { GuideArticle } from "@/components/GuideArticle";
import type { GuideSection } from "@/lib/generateGuidePdf";
import { pageCanonical } from "@/lib/site";
import { HALTEVERBOT_FAQS } from "@/lib/tool-faq";
import type { Metadata } from "next";

const PATH = "/ratgeber/halteverbot/";
const TITLE = "Halteverbot für den Umzug beantragen: Frist, Kosten, Ablauf";
const DESC =
  "Halteverbotszone für den Umzug: Wo Sie sie beantragen, wie viel Vorlauf nötig ist, was sie kostet und was Sie tun, wenn trotzdem jemand parkt.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  ...pageCanonical(PATH),
  openGraph: { type: "article", title: TITLE, description: DESC, url: PATH },
};

const sections: GuideSection[] = [
  {
    heading: "So beantragen Sie die Zone",
    items: [
      { label: "1. Zuständigkeit klären", text: "Straßenverkehrsbehörde oder Ordnungsamt der Stadt, in der die Zone liegt. Bei zwei Städten sind es zwei Anträge." },
      { label: "2. Antrag stellen", text: "Adresse, Länge, Datum, Uhrzeit und Fahrzeug angeben. Viele Städte haben ein Onlineformular." },
      { label: "3. Schilder besorgen", text: "Über Schilderverleih, Umzugsfirma oder Halteverbots-Dienstleister. Einfach selbst gemalte Schilder oder Absperrband gelten nicht." },
      { label: "4. Rechtzeitig aufstellen", text: "Mindestens drei volle Tage vorher, manche Städte verlangen mehr. Die Frist steht in der Genehmigung." },
      { label: "5. Protokoll führen", text: "Aufstellzeit, Fotos und Kennzeichen der dort parkenden Autos notieren. Das brauchen Sie, falls abgeschleppt werden muss." },
    ],
  },
  {
    heading: "Kosten",
    items: [
      { label: "Mit Dienstleister", text: "Meist 80 bis 200 Euro je Adresse, inklusive Antrag und Schildern." },
      { label: "Selbst organisiert", text: "Behördengebühr plus Miete der Schilder. Fragen Sie vorher beides ab, die Unterschiede sind groß." },
      { label: "Über die Umzugsfirma", text: "Lassen Sie den Betrag im Angebot einzeln ausweisen." },
    ],
  },
  {
    heading: "Wie lang muss die Zone sein?",
    items: [
      { label: "Transporter bis 3,5 t", text: "Rund 10 Meter." },
      { label: "LKW 7,5 bis 12 t", text: "Rund 12 bis 15 Meter." },
      { label: "Mit Anhänger oder Möbellift", text: "Mehr Platz einplanen und mit der Firma abstimmen." },
      { label: "Gegenüberliegende Seite", text: "In engen Straßen kann auch dort eine Zone nötig sein." },
    ],
  },
  {
    heading: "Wenn trotzdem jemand parkt",
    items: [
      { label: "Erst suchen, dann melden", text: "Klingeln Sie in der Nähe. Hilft das nicht, rufen Sie Ordnungsamt oder Polizei." },
      { label: "Nicht selbst abschleppen", text: "Auf öffentlicher Straße entscheidet die Behörde." },
      { label: "Nachweise zeigen", text: "Genehmigung, Aufstellprotokoll und Fotos." },
    ],
  },
];

export default function HalteverbotPage() {
  return (
    <GuideArticle
      path={PATH}
      title={TITLE}
      description={DESC}
      answer="Beantragen Sie die Zone mindestens zwei Wochen vorher bei der Straßenverkehrsbehörde. Die Schilder müssen in der Regel mindestens drei volle Tage vor dem Umzug stehen. Mit Dienstleister kostet das meist 80 bis 200 Euro je Adresse."
      sections={sections}
      faqs={HALTEVERBOT_FAQS}
      links={[
        { href: "/ratgeber/umzugsfirma-finden/", label: "Umzugsfirma finden" },
        { href: "/umzugstag-planer/", label: "Umzugstag planen" },
        { href: "/lkw-rechner/", label: "LKW-Größe berechnen" },
      ]}
      note="Fristen und Gebühren legt jede Kommune selbst fest. Stand Dezember 2026."
    />
  );
}
