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
    <div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-sm" tabIndex={0} role="region" aria-label={caption}>
      <table className="w-full min-w-[34rem] text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr style={{ backgroundColor: "#EBF6FD" }}>
            <th scope="col" className="px-4 py-3 text-left font-bold text-[#0D2137]">Wohnung</th>
            {TABLE_DISTANCES.map((d) => (
              <th key={d.km} scope="col" className="px-4 py-3 text-left font-bold text-[#0D2137]">{d.label}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row" className="min-w-[7.5rem] px-4 py-3 text-left font-bold text-[#0D2137]">
                {row.label}
                <span className="block text-xs font-normal text-[#5A7A8A]">{row.flaeche} m², rund {row.volume} m³</span>
              </th>
              {row.ranges.map((range, i) => (
                <td key={TABLE_DISTANCES[i].km} className="whitespace-nowrap px-4 py-3 text-[#0D2137]">{range}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
