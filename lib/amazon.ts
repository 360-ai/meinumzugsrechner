/** Partner-ID im Amazon-Partnerprogramm. Bei einem neuen Konto nur hier ändern. */
export const AMAZON_PARTNER_ID = "meinumzugsrec-21";

/** Von Amazon vorgeschriebener Hinweis, Wortlaut nicht ändern. */
export const AMAZON_HINWEIS = "Als Amazon-Partner verdiene ich an qualifizierten Verkäufen.";

export function amazonLink(asin: string): string {
  return `https://www.amazon.de/dp/${asin}?tag=${AMAZON_PARTNER_ID}`;
}

/** Produkte für Hinweise außerhalb von /materialtipps/. Die Namen stehen so auch in Umami. */
export const AMAZON_PRODUCTS = {
  kartons: { name: "Umzugskartons (25er Set)", desc: "Stabile Kartons in Standardgröße", href: amazonLink("B00PB03S5S") },
  packpapier: { name: "Packpapier / Einschlagpapier", desc: "Schützt Glas und Porzellan beim Transport", href: amazonLink("B00EZNLETE") },
  klebeband: { name: "Tesaband-Abroller", desc: "Set mit Abroller, verschließt Kartons schnell", href: amazonLink("B000Z6F7IY") },
  decken: { name: "Umzugsdecke / Möbelschutz", desc: "Schützt Möbel vor Kratzern beim Transport", href: amazonLink("B01MRO5PDS") },
  matratze: { name: "Matratzenhülle", desc: "Schützt die Matratze vor Schmutz und Feuchtigkeit", href: amazonLink("B0C4LJ1G2L") },
  roller: { name: "Möbelroller / Möbelheber", desc: "Schwere Möbel einfach verschieben", href: amazonLink("B0B3XTLW16") },
  spanngurte: { name: "Spanngurte mit Ratsche", desc: "Sichern die Ladung während der Fahrt", href: amazonLink("B09VPD324B") },
} as const;

export type AmazonProduct = keyof typeof AMAZON_PRODUCTS;

const SET_SIZE = 25;

/** Anzahl 25er-Sets, die für die Kartonzahl nötig sind. */
export function cartonSets(cartons: number): number {
  return Math.max(1, Math.ceil(cartons / SET_SIZE));
}

/** "ca. 50 bis 75 Kartons" wird zu "2 bis 3 Sets". Ohne Spanne gibt es keine Angabe. */
export function cartonSetRange(cartonRange: string): string | null {
  const match = cartonRange.match(/(\d+) bis (\d+) Kartons/);
  if (!match) return null;
  const [from, to] = [cartonSets(Number(match[1])), cartonSets(Number(match[2]))];
  if (from !== to) return `${from} bis ${to} Sets`;
  return to === 1 ? "1 Set" : `${to} Sets`;
}
