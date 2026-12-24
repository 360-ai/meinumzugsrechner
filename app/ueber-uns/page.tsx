import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { webPageOnlySchema } from "@/lib/schema";
import { pageCanonical } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

const TITLE = "Über uns: Wer hinter meinumzugsrechner.de steht";
const DESC = "Wer den Umzugsrechner betreibt, warum es ihn gibt und wie er sich finanziert. Ohne Verkauf von Kontaktdaten.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  ...pageCanonical("/ueber-uns/"),
  openGraph: { type: "website", title: TITLE, description: DESC, url: "/ueber-uns/" },
  robots: { index: true, follow: true },
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm" style={{ borderLeft: "4px solid #0088CC" }}>
      <h2 className="mb-3 text-lg font-bold text-[#0D2137]">{title}</h2>
      <div className="space-y-3 text-sm leading-relaxed text-[#5A7A8A]">{children}</div>
    </section>
  );
}

export default function UeberUnsPage() {
  return (
    <>
      <JsonLd id="ld-ueber-uns" data={webPageOnlySchema({ path: "/ueber-uns/", title: TITLE, description: DESC })} />
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-8 sm:px-6">
        <Breadcrumbs items={[{ name: "Über uns", path: "/ueber-uns/" }]} />
        <h1 className="mb-8 text-3xl font-bold text-[#0D2137]">Über uns</h1>
        <div className="space-y-6">
          <Section title="Wer dahintersteckt">
            <p>meinumzugsrechner.de ist ein Projekt von <strong className="text-[#0D2137]">Denis Schmidt</strong>, 360ai, aus Frankenberg (Eder).</p>
          </Section>
          <Section title="Warum es die Seite gibt">
            <p>Wer wissen will, was ein Umzug kostet, landet oft in einem Formular und bekommt danach Anrufe. Hier sehen Sie den Preisrahmen sofort und entscheiden selbst, ob und wen Sie anfragen.</p>
          </Section>
          <Section title="Was mit Ihren Angaben passiert">
            <p>Die Berechnung läuft in Ihrem Browser. Wir verkaufen keine Kontaktdaten und schicken Ihre Umzugsdaten an keine Firma. Mehr dazu im <Link href="/datenschutz/" className="font-medium text-[#0088CC] hover:underline">Datenschutz</Link>.</p>
          </Section>
          <Section title="Wie sich die Seite finanziert">
            <p>Über Affiliate-Links, die als Anzeige gekennzeichnet sind, und über Partnerfirmen. Auf die berechneten Preise hat das keinen Einfluss.</p>
          </Section>
          <Section title="Woher die Zahlen kommen">
            <p>Aus einem eigenen Rechenmodell, das wir mit veröffentlichten Preisspannen abgleichen. Wie das geht und wo es ungenau wird, steht unter <Link href="/so-rechnen-wir/" className="font-medium text-[#0088CC] hover:underline">So rechnen wir</Link>.</p>
          </Section>
          <Section title="Fehler gefunden?">
            <p>Schreiben Sie an <a href="mailto:info@meinumzugsrechner.de" className="font-medium text-[#0088CC] hover:underline">info@meinumzugsrechner.de</a>. Umzugsfirmen finden Infos unter <Link href="/partner/" className="font-medium text-[#0088CC] hover:underline">Partner werden</Link>.</p>
          </Section>
          <div className="rounded-2xl p-6 text-center" style={{ backgroundColor: "#EBF6FD" }}>
            <Link href="/rechner/" className="inline-flex rounded-full bg-[#FFCC00] px-8 py-3 font-bold text-[#0D2137]">Umzugskosten berechnen</Link>
          </div>
        </div>
      </div>
    </>
  );
}
