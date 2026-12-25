import { HOME_SIZES, formatRange, priceFor } from "./price-table";
import { ENTRUEMPELUNG_PRO_M3 } from "./shared-constants";
import { CONTENT_YEAR } from "./site";

const [one, two, three, four] = HOME_SIZES;

/** Sichtbare FAQ und FAQPage-Schema. Beträge kommen aus dem Rechenmodell. */
export const HOME_PAGE_FAQS: { question: string; answer: string }[] = [
  {
    question: `Was kostet ein Umzug mit einer 3-Zimmer-Wohnung ${CONTENT_YEAR}?`,
    answer: `Für 75 m² und zwei Personen rechnen wir mit ${priceFor(three, 50).range} bis 50 km, ${priceFor(three, 200).range} bei 200 km und ${priceFor(three, 500).range} bei 500 km. Enthalten sind Be- und Entladen sowie Transport durch eine Firma. Packservice, Küchenmontage und Halteverbot kommen dazu.`,
  },
  {
    question: "Was kostet ein Umzug mit 1, 2 oder 4 Zimmern?",
    answer: `Bis 50 km liegen die Richtwerte bei ${priceFor(one, 50).range} für 1 Zimmer, ${priceFor(two, 50).range} für 2 Zimmer und ${priceFor(four, 50).range} für 4 Zimmer.`,
  },
  {
    question: "Was kostet ein Umzug in eine andere Stadt?",
    answer: `Mit der Strecke steigen Fahrzeit, Kilometer und Personalkosten. Eine 2-Zimmer-Wohnung kostet bei 200 km rund ${priceFor(two, 200).range}, bei 500 km rund ${priceFor(two, 500).range}. Bei wenig Umzugsgut und flexiblem Termin kann eine Beiladung günstiger sein.`,
  },
  {
    question: "Wie genau ist der Rechner?",
    answer:
      "Er liefert einen Richtwert, keinen Festpreis. Die Preisbänder haben wir mit veröffentlichten Preisspannen abgeglichen, nicht mit einer eigenen Auswertung von Angeboten. Etage, Laufweg, Saison und Zusatzleistungen können ein Angebot nach oben oder unten verschieben.",
  },
  {
    question: "Kann ich Umzugskosten berechnen, ohne eine Anfrage zu stellen?",
    answer:
      "Ja. Sie geben Wohnfläche, Zimmer, Entfernung, Haushalt und Bundesland ein und sehen den Preisrahmen direkt auf der Seite. Dafür wird keine Anfrage an Umzugsfirmen verschickt, und Sie müssen keine Kontaktdaten angeben.",
  },
  {
    question: "Werden meine Angaben an Umzugsfirmen weitergegeben?",
    answer:
      "Nein. Die Berechnung läuft in Ihrem Browser, und wir fragen weder Telefonnummer noch E-Mail-Adresse ab. Ob Sie eine Firma anfragen, entscheiden Sie selbst.",
  },
  {
    question: "Wie finanziert sich die Seite?",
    answer:
      "Über gekennzeichnete Affiliate-Links, zum Beispiel zu Umzugskartons bei Amazon. Kaufen Sie darüber etwas, erhalten wir eine Provision. Ihr Preis ändert sich dadurch nicht.",
  },
  {
    question: "Welche Kosten werden oft vergessen?",
    answer: `Häufig fehlen im Budget das Halteverbot (über Dienstleister oft 80 bis 200 € je Adresse), Kartons, die Küchenmontage, doppelte Miete, Kaution und Entsorgung (rund ${formatRange(ENTRUEMPELUNG_PRO_M3[0], ENTRUEMPELUNG_PRO_M3[1])} je m³).`,
  },
  {
    question: "Wie kann ich beim Umzug sparen?",
    answer:
      "Weniger mitnehmen, selbst packen, einen Termin in der Wochen- und Monatsmitte wählen und zwei bis drei Angebote mit identischer Umzugsliste vergleichen. Klären Sie früh, ob ein Aufzug nutzbar ist und wo der LKW stehen kann.",
  },
];
