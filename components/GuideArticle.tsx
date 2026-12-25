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
        <div className="rounded-2xl p-6 bg-soft">
          <h2 className="mb-4 text-xl font-bold text-ink sm:text-2xl">Kurz beantwortet</h2>
          <p className="leading-relaxed text-ink">{answer}</p>
        </div>

        {sections.map((section) => (
          <section key={section.heading} className="border-t border-line pt-8">
            <h2 className="mb-4 text-xl font-bold text-ink sm:text-2xl">{section.heading}</h2>
            <ul className="space-y-3">
              {section.items.map((item) => (
                <li key={item.label + item.text} className="flex items-start gap-3 leading-relaxed text-muted">
                  <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-link" aria-hidden="true" />
                  <span>
                    {item.label && <strong className="text-ink">{item.label}: </strong>}
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        {note && (
          <p className="rounded-2xl p-4 text-sm text-muted bg-note">
            <strong className="text-ink">Hinweis:</strong> {note}
          </p>
        )}

        <section>
          <h2 className="mb-4 text-xl font-bold text-ink sm:text-2xl">Häufige Fragen</h2>
          <FaqAccordion items={faqs} />
        </section>

        <div className="rounded-2xl p-6 text-center bg-soft">
          <Link href={cta.href} className="inline-flex rounded-full bg-yellow px-8 py-3 font-bold text-ink transition-colors hover:bg-[#F2C200]">{cta.label}</Link>
          <p className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="font-medium text-link hover:underline">{l.label}</Link>
            ))}
          </p>
        </div>
      </GuideLayout>
    </>
  );
}
