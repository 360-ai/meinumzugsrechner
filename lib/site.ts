import type { Metadata } from "next";

/** Production domain - used when NEXT_PUBLIC_APP_URL is unset */
export const SITE_HOST = "meinumzugsrechner.de";

export const SITE_NAME = "meinumzugsrechner.de";

/** Jahr, für das Preise und Fakten geprüft wurden. Erst nach inhaltlicher Prüfung hochsetzen. */
export const CONTENT_YEAR = 2027;

/** Datum der letzten inhaltlichen Prüfung (ISO). Speist Artikel-Schema, Sitemap und sichtbares Stand-Datum. */
export const SITE_CONTENT_DATE = "2026-12-24";

export const SITE_CONTENT_DATE_LABEL = "Dezember 2026";

export const DEFAULT_TITLE = `Umzugskostenrechner ${CONTENT_YEAR}: kostenlos, ohne Anmeldung`;

export const DEFAULT_DESCRIPTION =
  "Umzugskosten in einer Minute schätzen: Wohnfläche, Zimmer und Entfernung eingeben, Preisrahmen sofort sehen. Kostenlos, ohne Anmeldung, ohne Weitergabe an Firmen.";

export function getSiteUrl(): URL {
  const raw = (process.env.NEXT_PUBLIC_APP_URL ?? `https://${SITE_HOST}`).trim();
  const withProtocol = raw.startsWith("http") ? raw : `https://${raw.replace(/^\/\//, "")}`;
  const noTrail = withProtocol.replace(/\/+$/, "");
  return new URL(noTrail);
}

/** Path with trailing slash (matches next.config trailingSlash) */
export function withTrailingSlash(path: string): string {
  if (path === "/" || path === "") return "/";
  const p = path.startsWith("/") ? path : `/${path}`;
  return p.endsWith("/") ? p : `${p}/`;
}

/** Absolute URL for canonical / JSON-LD */
export function absoluteUrl(path: string): string {
  const base = getSiteUrl().origin;
  const p = withTrailingSlash(path);
  return p === "/" ? `${base}/` : new URL(p.slice(1), `${base}/`).href;
}

export function pageCanonical(path: string): Pick<Metadata, "alternates"> {
  return { alternates: { canonical: withTrailingSlash(path) } };
}
