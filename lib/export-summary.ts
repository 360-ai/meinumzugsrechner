import type { CalculateResult, UmzugFormData } from "./types";

type BuildingDetails = UmzugFormData["buildingA"];

const BUNDESLAND_LABELS: Record<string, string> = {
  BW: "Baden-Württemberg",
  BY: "Bayern",
  BE: "Berlin",
  BB: "Brandenburg",
  HB: "Bremen",
  HH: "Hamburg",
  HE: "Hessen",
  MV: "Mecklenburg-Vorpommern",
  NI: "Niedersachsen",
  NW: "Nordrhein-Westfalen",
  RP: "Rheinland-Pfalz",
  SL: "Saarland",
  SN: "Sachsen",
  ST: "Sachsen-Anhalt",
  SH: "Schleswig-Holstein",
  TH: "Thüringen",
};

const ETAGE_LABELS: Record<string, string> = {
  eg: "Erdgeschoss",
  "1": "1. OG",
  "2": "2. OG",
  "3": "3. OG",
  "4": "4. OG",
  "5plus": "5. OG+",
  dg: "Dachgeschoss",
};

const AUFZUG_LABELS: Record<string, string> = {
  ja: "Ja",
  nein: "Nein",
  lasten: "Lastenaufzug",
};

const TREPPEN_LABELS: Record<string, string> = {
  normal: "Normal",
  eng: "Eng (< 1,20 m)",
};

const PARK_LABELS: Record<string, string> = {
  "0_10": "0-10 m",
  "10_30": "10-30 m",
  "30_50": "30-50 m",
  "50plus": "über 50 m",
};

const HALTEVERBOT_LABELS: Record<string, string> = {
  ja: "Ja, wird benötigt",
  nein: "Nein",
  weiss_nicht: "Unbekannt",
};

const GEBAEUDE_LABELS: Record<string, string> = {
  altbau: "Altbau",
  neubau: "Neubau",
  efh: "Einfamilienhaus",
  mfh: "Mehrfamilienhaus",
};

const HAUSHALT_LABELS: Record<string, string> = {
  "1": "1 Person",
  "2": "2 Personen",
  "3_4": "3-4 Personen",
  "5plus": "5+ Personen",
};

const KUECHE_LFM_LABELS: Record<string, string> = {
  bis_2m: "bis 2 m",
  "2_3m": "2-3 m",
  "3_4m": "3-4 m",
  ueber_4m: "über 4 m",
};

const KUEHLSCHRANK_LABELS: Record<string, string> = {
  keiner: "keiner",
  standard: "Standard",
  sidebyside: "Side-by-Side",
};

const EINBAU_LABELS: Record<string, string> = {
  einbau: "Einbau",
  freistehend: "Freistehend",
  keiner: "keiner",
};

const GARTEN_LABELS: Record<string, string> = {
  keine: "keine",
  wenig: "wenig",
  mittel: "mittel",
  viel: "viel",
};

const INVENTORY_LABELS: Record<string, { title: string; labels: Record<string, string> }> = {
  schlafzimmer: {
    title: "Schlafzimmer",
    labels: {
      bett_einzel: "Einzelbett",
      bett_doppel: "Doppelbett",
      boxspringbett: "Boxspringbett",
      kleiderschrank_klein: "Kleiderschrank klein",
      kleiderschrank_mittel: "Kleiderschrank mittel",
      kleiderschrank_gross: "Kleiderschrank groß",
      kleiderschrank_begehbar: "Begehbarer Kleiderschrank",
      kommode: "Kommode",
      nachttisch: "Nachttisch",
      spiegel_gross: "Spiegel groß",
      matratze_extra: "Extra-Matratze",
    },
  },
  wohnzimmer: {
    title: "Wohnzimmer",
    labels: {
      sofa_2sitzer: "Sofa 2-Sitzer",
      sofa_3sitzer: "Sofa 3-Sitzer",
      sofa_l_form: "Sofa L-Form",
      sessel: "Sessel",
      couchtisch: "Couchtisch",
      tv_moebel: "TV-Möbel",
      regal_klein: "Regal klein",
      regal_gross: "Regal groß",
      vitrine: "Vitrine",
      teppich_gross: "Teppich groß",
    },
  },
  buero: {
    title: "Arbeitszimmer / Sonstiges",
    labels: {
      schreibtisch_normal: "Schreibtisch",
      schreibtisch_eck: "Eckschreibtisch",
      buerostuhl: "Bürostuhl",
      buecherregal: "Bücherregal",
      drucker: "Drucker",
    },
  },
  keller: {
    title: "Keller / Garage",
    labels: {
      fahrrad: "Fahrrad",
      ebike: "E-Bike",
      motorrad: "Motorrad",
      werkzeugschrank: "Werkzeugschrank",
      kellerregal: "Kellerregal",
    },
  },
  kartons: {
    title: "Umzugskartons",
    labels: {
      karton_standard: "Standard-Karton",
      karton_buch: "Bücherkarton",
      haengekarton: "Hängekarton",
      karton_spezial: "Spezialkarton",
    },
  },
};

function buildingLines(title: string, building: BuildingDetails): string[] {
  return [
    title,
    `Ort: ${building.stadtOrt || "-"}, ${BUNDESLAND_LABELS[building.bundesland] ?? building.bundesland}`,
    `Landkreis/AGS: ${building.landkreisAgs}`,
    `Etage: ${ETAGE_LABELS[building.etage] ?? building.etage}`,
    `Aufzug: ${AUFZUG_LABELS[building.aufzug] ?? building.aufzug}`,
    `Treppenhaus: ${TREPPEN_LABELS[building.treppenhaus] ?? building.treppenhaus}`,
    `Entfernung Haustür -> LKW: ${PARK_LABELS[building.parkentfernung] ?? building.parkentfernung}`,
    `Halteverbot: ${HALTEVERBOT_LABELS[building.halteverbot] ?? building.halteverbot}`,
    `Gebäudetyp: ${GEBAEUDE_LABELS[building.gebaeudetyp] ?? building.gebaeudetyp}`,
  ];
}

function inventoryLines(form: UmzugFormData): string[] {
  const lines: string[] = [];

  for (const [key, group] of Object.entries(INVENTORY_LABELS)) {
    const data = form.inventory[key as keyof typeof form.inventory] as Record<string, number>;
    const entries = Object.entries(data)
      .filter(([, value]) => value > 0)
      .map(([itemKey, value]) => `${group.labels[itemKey] ?? itemKey}: ${value}x`);

    if (entries.length > 0) {
      lines.push(group.title, ...entries.map((entry) => `  ${entry}`));
    }
  }

  const kitchen = form.inventory.kueche;
  lines.push("Küche");
  lines.push(`  Einbauküche vorhanden: ${kitchen.kueche_vorhanden === "ja" ? "Ja" : "Nein"}`);
  if (kitchen.kueche_vorhanden === "ja") {
    lines.push(`  Küchenzeile: ${KUECHE_LFM_LABELS[kitchen.kueche_laufmeter] ?? kitchen.kueche_laufmeter}`);
  }
  lines.push(`  Kühlschrank: ${KUEHLSCHRANK_LABELS[kitchen.kuehlschrank] ?? kitchen.kuehlschrank}`);
  lines.push(`  Herd: ${EINBAU_LABELS[kitchen.herd] ?? kitchen.herd}`);
  lines.push(`  Geschirrspüler: ${EINBAU_LABELS[kitchen.geschirrspueler] ?? kitchen.geschirrspueler}`);
  lines.push(`  Waschmaschine: ${kitchen.waschmaschine}x`);
  lines.push(`  Trockner: ${kitchen.trockner}x`);

  lines.push("Sperrgut / Besonderes");
  lines.push(`  Klavier: ${form.inventory.sperrgut.klavier}x`);
  lines.push(`  Flügel: ${form.inventory.sperrgut.fluegel}x`);
  lines.push(`  Safe/Tresor über 50 kg: ${form.inventory.sperrgut.safe_schwer}x`);
  lines.push(`  Aquarium über 200 l: ${form.inventory.sperrgut.aquarium_gross}x`);
  lines.push(
    `  Kunst/Antikes: ${
      form.inventory.sperrgut.kunst_antik
        ? form.inventory.sperrgut.kunst_antik_text || "vorhanden"
        : "nein"
    }`,
  );
  lines.push(`Gartengeräte: ${GARTEN_LABELS[form.inventory.gartengeraete] ?? form.inventory.gartengeraete}`);

  return lines;
}

function extrasLines(form: UmzugFormData): string[] {
  const extras = form.extras;
  const lines = [
    extras.einpackservice_komplett && "Einpackservice komplett",
    extras.einpackservice_teilweise && "Einpackservice teilweise",
    extras.auspackservice && "Auspackservice",
    extras.moebelmontage && "Möbelmontage/-demontage",
    extras.kueche_demo_montage && "Küche demontieren/montieren",
    extras.elektro_anschluss && "Elektrogeräte ab-/anklemmen",
    extras.halteverbot_service && "Halteverbot beantragen",
    extras.verpackungsmaterial && "Verpackungsmaterial liefern",
    extras.entruempelung && `Entrümpelung: ca. ${extras.entruempelung_m3} m³`,
    extras.zwischenlagerung && `Zwischenlagerung: ${extras.zwischenlagerung_tage} Tage, ca. ${extras.zwischenlagerung_m3} m³`,
    extras.reinigung_alt && "Reinigung alte Wohnung",
    extras.moebellift && "Möbellift/Kran",
    extras.transportversicherung && "Transportversicherung gewünscht",
  ].filter(Boolean) as string[];

  return lines.length > 0 ? lines : ["Keine Zusatzleistungen angegeben"];
}


export type ExportSection = { title: string; lines: string[] };

/** Shared by PDF and email: location sharing must never overwrite building access. */
export function getTargetBuilding(form: UmzugFormData): BuildingDetails {
  return form.buildingB.gleicheStadt
    ? { ...form.buildingB, bundesland: form.buildingA.bundesland, landkreisAgs: form.buildingA.landkreisAgs, stadtOrt: form.buildingA.stadtOrt }
    : form.buildingB;
}

export function getExportSections(form: UmzugFormData): ExportSection[] {
  const quick = form.summary.quickEstimate;
  if (quick) {
    return [
      { title: "Schnellschätzung", lines: [
        `Region für die Schätzung: ${BUNDESLAND_LABELS[form.buildingA.bundesland]}`,
        `Wohnfläche: ${quick.wohnflaecheM2} m²`,
        `Zimmer: ${quick.zimmer}`,
        `Haushaltsgröße: ${HAUSHALT_LABELS[quick.haushaltGroesse]}`,
        `Distanz: ${form.distance.km} km`,
      ] },
      { title: "Noch zu ergänzen", lines: [
        "Auszugsort und Einzugsort: nicht erfasst",
        "Etagen, Aufzüge, Laufwege und Gebäudesituation: nicht erfasst",
        "Umzugsdatum: nicht erfasst",
        "Inventar und Kartonanzahl: nicht erfasst",
        "Zusatzleistungen: nicht erfasst",
      ] },
    ];
  }
  return [
    { title: "Gebäude und Strecke", lines: [
      ...buildingLines("Gebäude A / Auszug", form.buildingA), "",
      ...buildingLines("Gebäude B / Einzug", getTargetBuilding(form)),
      `Distanz: ${form.distance.km} km`,
      `Umzugsdatum: ${form.distance.umzugsdatum || "nicht angegeben"}`,
      `Nutzungsart: ${form.summary.nutzungsart === "gewerbe" ? "Gewerbe" : "Privat"}`,
    ] },
    { title: "Inventar und Kartons", lines: inventoryLines(form) },
    { title: "Zusatzleistungen", lines: extrasLines(form) },
  ];
}

export function buildMailtoLink(form: UmzugFormData, result: CalculateResult, partnerUrl?: string): string {
  const email = partnerUrl?.startsWith("mailto:") ? partnerUrl.slice(7).split("?")[0] : "";
  const target = getTargetBuilding(form);
  const subject = form.summary.quickEstimate
    ? "Umzugsanfrage: erste Kostenschätzung"
    : `Umzugsanfrage: ${form.buildingA.stadtOrt || "Auszugsort offen"} nach ${target.stadtOrt || "Einzugsort offen"} am ${form.distance.umzugsdatum || "Termin offen"}`;
  const body = [
    "Guten Tag,", "",
    "ich habe meinen Umzug auf meinumzugsrechner.de eingeschätzt und möchte ein Angebot anfragen.",
    "Die erfassten Angaben finden Sie unten. Fehlende Details und Rückfragen klären wir gern gemeinsam.",
    "",
    ...getExportSections(form).flatMap(section => [section.title, ...section.lines, ""]),
    "Geschätzter Preisrahmen",
    `${result.korridorUnten.toLocaleString("de-DE")} bis ${result.korridorOben.toLocaleString("de-DE")} EUR`,
    `Geschätztes Volumen: ca. ${result.meta.volumenM3Schaetzung} m³`,
    result.modelNotice || "Unverbindlicher Orientierungswert, kein Angebot eines Umzugsunternehmens.",
    "", "Ich freue mich auf Ihr Angebot.",
  ].join("\n");
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
