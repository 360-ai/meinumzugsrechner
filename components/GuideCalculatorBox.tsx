"use client";

import { trackAction } from "@/lib/calculator-analytics";
import Link from "next/link";

const TEXTS: Record<string, { heading: string; text: string }> = {
  "/checklisten/adressaenderung/": {
    heading: "Steht der Umzug noch bevor?",
    text: "Schätzen Sie gleich mit, was er kostet. Wenige Angaben reichen für einen ersten Preisrahmen.",
  },
  "/ratgeber/ummelden/": {
    heading: "Noch nicht umgezogen?",
    text: "Mit wenigen Angaben erhalten Sie einen ersten Preisrahmen für Ihren Umzug.",
  },
  "/ratgeber/erste-eigene-wohnung/": {
    heading: "Was kostet der Umzug in die erste Wohnung?",
    text: "Mit wenigen Angaben sehen Sie einen ersten Preisrahmen und können Ihr Budget besser planen.",
  },
  "/checklisten/umzugscheckliste/": {
    heading: "Umzugsbudget schon geplant?",
    text: "Mit wenigen Angaben erhalten Sie einen ersten Preisrahmen für Ihren Umzug.",
  },
};

/** Hinweis auf den Schnellrechner, nur auf den oben genannten Seiten. */
export function GuideCalculatorBox({ path }: { path: string }) {
  const content = TEXTS[path];
  if (!content) return null;
  return (
    <aside
      aria-label="Umzugskosten schätzen"
      className="no-print mb-6 flex flex-col gap-4 rounded-2xl bg-[#EBF6FD] p-6 sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <p className="font-bold text-[#0D2137]">{content.heading}</p>
        <p className="mt-1 text-sm leading-relaxed text-[#5A7A8A]">
          {content.text} Kostenlos und ohne Anmeldung.
        </p>
      </div>
      <Link
        href="/rechner/"
        onClick={() => trackAction("guide_calculator")}
        className="touch-target inline-flex flex-shrink-0 items-center justify-center rounded-full bg-[#FFCC00] px-6 py-3 text-sm font-bold text-[#0D2137] transition-transform hover:scale-105"
      >
        Kosten schätzen
      </Link>
    </aside>
  );
}
