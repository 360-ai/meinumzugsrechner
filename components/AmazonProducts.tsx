import { AMAZON_HINWEIS, AMAZON_PRODUCTS, type AmazonProduct } from "@/lib/amazon";
import type { ReactNode } from "react";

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
                className="block h-full rounded-xl border border-line bg-white p-4 transition-colors hover:border-link"
              >
                <strong className="block text-ink">{p.name}&nbsp;*</strong>
                <span className="block text-sm">{p.desc}</span>
                <span className="mt-1 block text-sm font-bold text-link">Bei Amazon ansehen</span>
              </a>
            </li>
          );
        })}
      </ul>
      <p className="text-sm">* Affiliate-Links: {AMAZON_HINWEIS} Für Sie ändert sich der Preis nicht.</p>
    </div>
  );
}
