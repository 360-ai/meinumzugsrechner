import { TrackedTool } from "@/components/TrackedTool";
import { JsonLd } from "@/components/JsonLd";
import { VergleichClient } from "@/components/VergleichClient";
import { webPageOnlySchema } from "@/lib/schema";
import { pageCanonical } from "@/lib/site";
import type { Metadata } from "next";
import { Suspense } from "react";

const PAGE_TITLE = "Selbst umziehen oder Umzugsfirma? Kosten vergleichen";
const PAGE_DESC =
  "Selbstumzug und Firmenangebot vergleichen: eigene Miet-, Fahrt-, Material- und Helferkosten eintragen und die Geldbeträge gegenüberstellen.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  keywords: ["Umzugskosten vergleichen", "Umzug Preisvergleich", "Umzugsfirma Kosten"],
  ...pageCanonical("/vergleich/"),
  openGraph: {
    type: "website",
    title: "Selbst umziehen oder Umzugsfirma?",
    description: PAGE_DESC,
    url: "/vergleich/",
  },
  robots: { index: true, follow: true },
};

export default function VergleichPage() {
  return (
    <>
      <JsonLd id="ld-vergleich" data={webPageOnlySchema({ path: "/vergleich/", title: PAGE_TITLE, description: PAGE_DESC })} />
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#0D2137] sm:text-4xl">
          Selbst umziehen oder Profis beauftragen?
        </h1>
        <p className="mt-3 leading-relaxed text-[#5A7A8A]">
          Vergleichen Sie Ihre geplanten Selbstumzugskosten mit einem konkreten Firmenangebot. Berücksichtigen Sie denselben Leistungsumfang und alle Fahrt- und Miettage.
        </p>
      </div>
      <Suspense fallback={<p className="py-12 text-center text-[#5A7A8A]">Lädt…</p>}>
        <TrackedTool tool="compare"><VergleichClient /></TrackedTool>
      </Suspense>
    </div>
    </>
  );
}

