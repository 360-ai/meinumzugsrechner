import { FaqAccordion } from "@/components/FaqAccordion";
import { GuideLayout } from "@/components/GuideLayout";
import { JsonLd } from "@/components/JsonLd";
import type { GuideSection } from "@/lib/generateGuidePdf";
import { webPageAndFaqSchema } from "@/lib/schema";
import Link from "next/link";

type Props = {
  path: string;
  title: string;
  description: string;
  /** Kernantwort in zwei, drei Sätzen. Steht als Erstes auf der Seite. */
  answer: string;
  sections: GuideSection[];
  faqs: { question: string; answer: string }[];
  links: { href: string; label: string }[];
  /** Hinweis unter den Abschnitten, z. B. bei Rechtsthemen. */
  note?: string;
  cta?: { href: string; label: string };
};

/** Ratgeber, bei dem Seite und PDF denselben Inhalt aus `sections` nutzen. */
export function GuideArticle({ path, title, description, answer, sections, faqs, links, note, cta = { href: "/rechner/", label: "Umzugskosten berechnen" } }: Props) {
  return (
    <>
      <JsonLd id={`ld-faq-${path.split("/").filter(Boolean).pop()}`} data={webPageAndFaqSchema({ path, title, description, faqs })} />
      <GuideLayout title={title} category="ratgeber" categoryLabel="Ratgeber" sections={sections} articleSeo={{ path, description }}>
        <div className="rounded-2xl p-6" style={{ backgroundColor: "#EBF6FD" }}>
          <h2 className="mb-2 text-lg font-bold text-[#0D2137]">Kurz beantwortet</h2>
          <p className="leading-relaxed text-[#0D2137]">{answer}</p>
        </div>

        {sections.map((section) => (
          <section key={section.heading} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm" style={{ borderLeft: "4px solid #0088CC" }}>
            <h2 className="mb-3 text-lg font-bold text-[#0D2137]">{section.heading}</h2>
            <ul className="space-y-3">
              {section.items.map((item) => (
                <li key={item.label + item.text} className="flex items-start gap-2 text-sm leading-relaxed text-[#5A7A8A]">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#0088CC]" aria-hidden="true" />
                  <span>
                    {item.label && <strong className="text-[#0D2137]">{item.label}: </strong>}
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        {note && (
          <p className="rounded-2xl border p-4 text-sm text-[#5A7A8A]" style={{ borderColor: "#FF770040", backgroundColor: "#FFF3E8" }}>
            <strong className="text-[#0D2137]">Hinweis:</strong> {note}
          </p>
        )}

        <section>
          <h2 className="mb-4 text-lg font-bold text-[#0D2137]">Häufige Fragen</h2>
          <FaqAccordion items={faqs} />
        </section>

        <div className="rounded-2xl p-6 text-center" style={{ backgroundColor: "#EBF6FD" }}>
          <Link href={cta.href} className="inline-flex rounded-full bg-[#FFCC00] px-8 py-3 font-bold text-[#0D2137]">{cta.label}</Link>
          <p className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="font-medium text-[#0088CC] hover:underline">{l.label}</Link>
            ))}
          </p>
        </div>
      </GuideLayout>
    </>
  );
}
