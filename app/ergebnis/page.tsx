import { ErgebnisClient } from "@/components/ErgebnisClient";
import { pageCanonical } from "@/lib/site";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Ihr Preisrahmen für den Umzug",
  description:
    "Ihr persönliches Ergebnis aus dem Umzugskostenrechner.",
  ...pageCanonical("/ergebnis/"),
  robots: { index: false, follow: true },
};

export default function ErgebnisPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <Suspense
        fallback={<p className="py-12 text-center text-muted">Ergebnis wird geladen…</p>}
      >
        <ErgebnisClient />
      </Suspense>
    </div>
  );
}

