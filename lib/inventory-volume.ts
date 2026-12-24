import type { UmzugFormData } from "./types";

// Provisional loading-volume assumptions in m³ per item, not measured dimensions.
// Dismantling, packing, actual dimensions and payload require individual checks.
export const ITEM_VOLUME_M3: Record<string, Record<string, number>> = {
  schlafzimmer: { bett_einzel: 1, bett_doppel: 1.8, boxspringbett: 2.5, kleiderschrank_klein: 1,
    kleiderschrank_mittel: 1.8, kleiderschrank_gross: 3, kleiderschrank_begehbar: 5,
    kommode: 0.6, nachttisch: 0.2, spiegel_gross: 0.2, matratze_extra: 0.4 },
  wohnzimmer: { sofa_2sitzer: 1.5, sofa_3sitzer: 2.2, sofa_l_form: 3.5, sessel: 0.8,
    couchtisch: 0.4, tv_moebel: 0.6, regal_klein: 0.5, regal_gross: 1.2, vitrine: 1, teppich_gross: 0.2 },
  buero: { schreibtisch_normal: 0.8, schreibtisch_eck: 1.2, buerostuhl: 0.4, buecherregal: 1, drucker: 0.1 },
  keller: { fahrrad: 0.5, ebike: 0.5, motorrad: 1.5, werkzeugschrank: 0.8, kellerregal: 0.8 },
  kartons: { karton_standard: 0.06, karton_buch: 0.04, haengekarton: 0.1, karton_spezial: 0.08 },
};

export function estimateInventoryVolume(form: UmzugFormData): number {
  let volume = 0;
  for (const [group, items] of Object.entries(ITEM_VOLUME_M3)) {
    const counts = form.inventory[group as keyof typeof form.inventory] as Record<string, number>;
    for (const [key, perItem] of Object.entries(items)) volume += (counts[key] ?? 0) * perItem;
  }
  const kitchen = form.inventory.kueche;
  if (kitchen.kueche_vorhanden === "ja") {
    volume += { bis_2m: 1.5, "2_3m": 2.5, "3_4m": 3.5, ueber_4m: 4.5 }[kitchen.kueche_laufmeter];
  }
  volume += { keiner: 0, standard: 0.6, sidebyside: 1.2 }[kitchen.kuehlschrank];
  if (kitchen.herd !== "keiner") volume += 0.4;
  if (kitchen.geschirrspueler !== "keiner") volume += 0.4;
  volume += (kitchen.waschmaschine + kitchen.trockner) * 0.4;
  const special = form.inventory.sperrgut;
  volume += special.klavier * 2 + special.fluegel * 3 + special.safe_schwer * 0.5 + special.aquarium_gross;
  if (special.kunst_antik) volume += 0.5;
  volume += { keine: 0, wenig: 0.5, mittel: 1.5, viel: 3 }[form.inventory.gartengeraete];
  // Keep box-sized moves positive; rounding to one decimal would erase one book box.
  return Math.round(volume * 100) / 100;
}
