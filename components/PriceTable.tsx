import { TABLE_DISTANCES, priceRows } from "@/lib/price-table";
import type { BundeslandCode } from "@/lib/types";

type Props = {
  caption: string;
  bundesland?: BundeslandCode;
};

/** Preistabelle Wohnungsgröße × Strecke, direkt aus dem Rechenmodell. */
export function PriceTable({ caption, bundesland }: Props) {
  const rows = priceRows(bundesland);
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={caption}>
      <table className="w-full min-w-[34rem] text-sm sm:text-base">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b-2 border-ink">
            <th scope="col" className="py-3 pr-4 text-left font-bold text-ink">Wohnung</th>
            {TABLE_DISTANCES.map((d) => (
              <th key={d.km} scope="col" className="px-4 py-3 text-left font-bold text-[#0D2137]">{d.label}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row" className="whitespace-nowrap py-4 pr-4 text-left font-bold text-[#0D2137]">
                {row.label}
                <span className="block text-xs font-normal text-muted sm:text-sm">{row.flaeche} m², rund {row.volume} m³</span>
              </th>
              {row.ranges.map((range, i) => (
                <td key={TABLE_DISTANCES[i].km} className="whitespace-nowrap px-4 py-4 text-[#0D2137]">{range}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
