import { Breadcrumbs } from "@/components/Breadcrumbs";
import partners from "@/data/partners.json";
import { pageCanonical } from "@/lib/site";
import type { Metadata } from "next";

const TITLE = "Partner werden: für Umzugs- und Entrümpelungsfirmen";
const DESC = "Regional sichtbar auf meinumzugsrechner.de: So können Umzugsfirmen und Entrümpler Partner werden. Ohne Datenhandel und ohne gekaufte Anfragen.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  ...pageCanonical("/partner/"),
  openGraph: { type: "website", title: TITLE, description: DESC, url: "/partner/" },
  robots: { index: true, follow: true },
};

export default function PartnerPage() {
  const listed = Object.values(partners.byBundesland).flat();
  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-8 sm:px-6">
      <Breadcrumbs items={[{ name: "Partner", path: "/partner/" }]} />
      <h1 className="text-3xl font-bold text-[#0D2137]">Partner werden</h1>
      <p className="mt-3 leading-relaxed text-[#5A7A8A]">
        Wer hier rechnet, plant einen Umzug. Als regionale Firma können Sie an dieser Stelle sichtbar werden. Wir verkaufen keine Kundendaten: Interessierte melden sich selbst bei Ihnen.
      </p>
      <a
        href="mailto:info@meinumzugsrechner.de?subject=Partnerschaft%20meinumzugsrechner.de"
        className="mt-6 inline-flex rounded-full bg-[#FFCC00] px-8 py-3 font-bold text-[#0D2137]"
      >
        Per E-Mail anfragen
      </a>
      <section className="mt-10 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm" style={{ borderLeft: "4px solid #0088CC" }}>
        <h2 className="text-lg font-bold text-[#0D2137]">Derzeit gelistet</h2>
        <ul className="mt-3 space-y-3 text-sm text-[#5A7A8A]">
          {listed.map((p) => (
            <li key={p.id}>
              <a href={p.url} data-umami-event="partner_click" data-umami-event-partner={p.id} target="_blank" rel="noopener noreferrer sponsored" className="font-bold text-[#0088CC] hover:underline">{p.name}</a>
              <span className="block">{p.tagline}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-[#5A7A8A]">Das Netzwerk ist im Aufbau. Umzugsfirmen sind noch nicht gelistet.</p>
      </section>
    </div>
  );
}
