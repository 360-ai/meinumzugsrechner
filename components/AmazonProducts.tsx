import { AMAZON_HINWEIS, AMAZON_PRODUCTS, type AmazonProduct } from "@/lib/amazon";
import type { ReactNode } from "react";

/** Knopf in einer Karte, die als Ganzes verlinkt ist (`group` am Link nötig). */
export const AMAZON_BUTTON =
  "touch-target mt-auto inline-flex items-center justify-center self-start rounded-full border-2 border-link bg-white px-5 py-2 text-sm font-bold text-ink transition-colors group-hover:bg-link group-hover:text-white";

const ICONS: Record<AmazonProduct, ReactNode> = {
  kartons: <><path d="M3 8l9-5 9 5v8l-9 5-9-5z" /><path d="M3 8l9 5 9-5M12 13v8M7.5 5.5l9 5" /></>,
  packpapier: <><path d="M6 3h9l4 4v14H6z" /><path d="M15 3v4h4M9 12h7M9 16h7" /></>,
  klebeband: <><circle cx="10" cy="11" r="7" /><circle cx="10" cy="11" r="2.5" /><path d="M10 18h11v-3" /></>,
  decken: <><path d="M4 5h16v14H4z" /><path d="M4 10h16M4 15h16M9 5v14M15 5v14" /></>,
  matratze: <><rect x="2" y="9" width="20" height="8" rx="2" /><path d="M2 13h20M6 17v2M18 17v2" /></>,
  roller: <><path d="M6 4h12v9H6zM3 16h18" /><circle cx="7" cy="19" r="1.8" /><circle cx="17" cy="19" r="1.8" /></>,
  spanngurte: <><path d="M2 12h5M17 12h5" /><rect x="7" y="8" width="10" height="8" rx="1.5" /><path d="M12 8v8" /></>,
};

/** Einzelner Textlink zu Amazon, immer mit Kennzeichnung. `place` erscheint in Umami. */
export function AmazonLink({ product, place, children }: { product: AmazonProduct; place: string; children: ReactNode }) {
  const p = AMAZON_PRODUCTS[product];
  return (
    <span className="no-print">
      <a
        href={p.href}
        data-umami-event="affiliate_click"
        data-umami-event-product={p.name}
        data-umami-event-place={place}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="font-medium text-link hover:underline"
      >
        {children}
      </a>{" "}
      (Anzeige)
    </span>
  );
}

/** Produktkarten mit Anzeige-Hinweis und Amazon-Pflichttext. */
export function AmazonProducts({ products, place }: { products: readonly AmazonProduct[]; place: string }) {
  return (
    <div className="no-print space-y-4 text-muted">
      <p className="text-sm">Anzeige</p>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((key) => {
          const p = AMAZON_PRODUCTS[key];
          return (
            <li key={key}>
              <a
                href={p.href}
                data-umami-event="affiliate_click"
                data-umami-event-product={p.name}
                data-umami-event-place={place}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="group flex h-full flex-col rounded-2xl bg-soft p-5"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="mb-3 h-8 w-8 text-link" aria-hidden="true">
                  {ICONS[key]}
                </svg>
                <strong className="block text-lg leading-snug text-ink">{p.name}&nbsp;*</strong>
                <span className="mb-4 mt-1 block text-sm leading-relaxed">{p.desc}</span>
                <span className={AMAZON_BUTTON}>Bei Amazon ansehen</span>
              </a>
            </li>
          );
        })}
      </ul>
      <p className="text-sm">* Affiliate-Links: {AMAZON_HINWEIS} Für Sie ändert sich der Preis nicht.</p>
    </div>
  );
}
