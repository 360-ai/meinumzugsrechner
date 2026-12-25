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
      className="no-print mb-6 flex flex-col gap-4 rounded-2xl bg-soft p-6 sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <p className="font-bold text-ink">{content.heading}</p>
        <p className="mt-1 text-sm leading-relaxed text-muted">
          {content.text} Kostenlos und ohne Anmeldung.
        </p>
      </div>
      <Link
        href="/rechner/"
        onClick={() => trackAction("guide_calculator")}
        className="touch-target inline-flex flex-shrink-0 items-center justify-center rounded-full bg-yellow px-6 py-3 text-sm font-bold text-ink transition-colors hover:bg-[#F2C200]"
      >
        Kosten schätzen
      </Link>
    </aside>
  );
}
