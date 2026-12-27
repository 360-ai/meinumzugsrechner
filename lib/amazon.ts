/** Partner-ID im Amazon-Partnerprogramm. Bei einem neuen Konto nur hier ändern. */
export const AMAZON_PARTNER_ID = "meinumzugsrec-21";

/** Von Amazon vorgeschriebener Hinweis, Wortlaut nicht ändern. */
export const AMAZON_HINWEIS = "Als Amazon-Partner verdiene ich an qualifizierten Verkäufen.";

export function amazonLink(asin: string): string {
  return `https://www.amazon.de/dp/${asin}?tag=${AMAZON_PARTNER_ID}`;
}
