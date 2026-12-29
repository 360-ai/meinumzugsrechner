import { homeSizeRows } from "@/lib/move-logistics";
import { cartonSetRange } from "@/lib/amazon";

const HEAD = "px-3 py-3 text-left font-bold text-ink sm:px-4";
const CELL = "px-3 py-4 text-ink sm:px-4";

/** Richtwerte je Wohnungsgröße, aus denselben Zahlen wie die Rechner. */
export function HomeSizeTable({ kind, caption }: { kind: "cartons" | "truck"; caption: string }) {
  const columns = kind === "cartons" ? ["Umzugskartons", "Sets mit je 25"] : ["In einer Fahrt", "Mit Führerschein B"];
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={caption}>
      <table className="w-full text-sm sm:text-base">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="bg-soft">
            <th scope="col" className={HEAD}>Wohnung</th>
            {columns.map((column) => <th key={column} scope="col" className={HEAD}>{column}</th>)}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {homeSizeRows().map((row) => (
            <tr key={row.label}>
              <th scope="row" className={`${CELL} text-left font-bold`}>
                {row.label}
                <span className="block text-xs font-normal text-muted sm:text-sm">
                  {kind === "cartons" ? row.area : `rund ${row.volumeM3} m³`}
                </span>
              </th>
              {kind === "cartons" ? (
                <>
                  <td className={`${CELL} font-bold`}>{row.cartonRange}</td>
                  <td className={CELL}>{cartonSetRange(`${row.cartonRange} Kartons`)}</td>
                </>
              ) : (
                <>
                  <td className={CELL}>{row.oneTrip ?? "Meist zwei Fahrten"}</td>
                  <td className={CELL}>
                    {row.classBTrips === 1 ? "1 Fahrt" : `${row.classBTrips} Fahrten`}
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
