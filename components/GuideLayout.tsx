import Link from "next/link";
import { GuideCalculatorBox } from "@/components/GuideCalculatorBox";
import { JsonLd } from "@/components/JsonLd";
import { PrintButton } from "@/components/PrintButton";
import { getRelatedGuides } from "@/lib/related-guides";
import { articleAndBreadcrumbSchema } from "@/lib/schema";
import { SITE_CONTENT_DATE_LABEL } from "@/lib/site";
import type { GuideSection } from "@/lib/generateGuidePdf";

type Props = {
  title: string;
  category: "ratgeber" | "checklisten";
  categoryLabel: string;
  children: React.ReactNode;
  sections?: GuideSection[];
  /** Pfad mit trailing slash, z. B. /ratgeber/ergonomie/, für Article- und Breadcrumb-Schema */
  articleSeo?: { path: string; description: string };
};

export function GuideLayout({ title, category, categoryLabel, children, sections, articleSeo }: Props) {
  const ld =
    articleSeo &&
    articleAndBreadcrumbSchema({
      path: articleSeo.path,
      headline: title,
      description: articleSeo.description,
      categoryPath: `/${category}/`,
      categoryName: categoryLabel,
    });

  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-8 sm:px-6">
      {ld ? (
        <JsonLd
          id={`ld-article-${articleSeo.path.replace(/^\//, "").replace(/\//g, "-").replace(/-$/, "")}`}
          data={ld}
        />
      ) : null}
      {/* Back link */}
      <div className="no-print mb-6">
        <Link
          href={`/${category}/`}
          className="text-sm font-medium text-link hover:underline"
        >
          ← Zurück zu {categoryLabel}
        </Link>
      </div>

      <div className="no-print mb-8 flex flex-col items-start gap-5 sm:mb-10 sm:flex-row sm:justify-between sm:gap-8">
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">{title}</h1>
        <PrintButton title={title} category={category} categoryLabel={categoryLabel} sections={sections} />
      </div>

      {/* Print header (only visible when printing) */}
      <div className="hidden print:block mb-8">
        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
          meinumzugsrechner.de · {categoryLabel}
        </p>
        <p className="text-2xl font-bold text-ink">{title}</p>
      </div>

      {articleSeo ? <GuideCalculatorBox path={articleSeo.path} /> : null}

      {/* Content */}
      <div className="space-y-10">{children}</div>

      {/* Related guides */}
      {articleSeo && (() => {
        const related = getRelatedGuides(articleSeo.path);
        if (related.length === 0) return null;
        return (
          <div className="no-print mt-12 border-t border-line pt-8">
            <h2 className="mb-3 text-xl font-bold text-ink sm:text-2xl">Das könnte Sie auch interessieren</h2>
            <ul>
              {related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="block py-2 font-medium text-link hover:underline">{r.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })()}

      {/* Footer note */}
      <div className="no-print mt-12 rounded-2xl bg-soft p-6 text-sm leading-relaxed text-muted">
        <p>
          <strong className="text-ink">meinumzugsrechner.de</strong>:
          Rechner und Ratgeber für Ihren Umzug, kostenlos und ohne Weitergabe Ihrer Daten an
          Umzugsfirmen. Inhalt überarbeitet: {SITE_CONTENT_DATE_LABEL}.{" "}
          <Link href="/rechner/" className="font-medium text-link hover:underline">
            Zum Umzugskosten-Rechner
          </Link>
        </p>
      </div>
    </div>
  );
}

