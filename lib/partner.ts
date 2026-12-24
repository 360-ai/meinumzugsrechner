import partners from "@/data/partners.json";
import type { BundeslandCode } from "./types";

/** Leistungen, für die ein Partner tatsächlich gelistet werden darf. */
export type PartnerService = "umzug" | "entruempelung";

export interface PartnerEntry {
  id: string;
  name: string;
  tagline?: string;
  url: string;
  services: PartnerService[];
}

const byBundesland = partners.byBundesland as Partial<Record<BundeslandCode, PartnerEntry[]>>;

export function partnersFor(bundesland: BundeslandCode, service: PartnerService): PartnerEntry[] {
  return (byBundesland[bundesland] ?? []).filter((p) => p.services.includes(service));
}
