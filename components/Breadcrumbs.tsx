import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import Link from "next/link";

type Crumb = { name: string; path: string };

/** Sichtbare Brotkrumen samt BreadcrumbList-Schema. „Start“ wird automatisch vorangestellt. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: "Start", path: "/" }, ...items];
  return (
    <>
      <JsonLd id={`ld-breadcrumb-${items.map((i) => i.path).join("").replace(/\//g, "-")}`} data={breadcrumbSchema(all)} />
      <nav aria-label="Brotkrumen" className="no-print mb-6 text-sm text-[#5A7A8A]">
        <ol className="flex flex-wrap gap-x-2 gap-y-1">
          {all.map((c, i) => (
            <li key={c.path} className="flex gap-2">
              {i > 0 && <span aria-hidden="true">/</span>}
              {i < all.length - 1 ? (
                <Link href={c.path} className="font-medium text-[#0088CC] hover:underline">{c.name}</Link>
              ) : (
                <span aria-current="page">{c.name}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
