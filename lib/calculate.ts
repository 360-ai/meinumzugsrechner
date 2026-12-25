import preismatrix from "@/data/preismatrix.json";
import { isNationwideHoliday } from "./holidays";
import { estimateInventoryVolume } from "./inventory-volume";
import { REGION_FACTOR, estimateMarketBenchmark } from "./market-benchmark";
import { ENTRUEMPELUNG_PRO_M3, teamSizeForVolume } from "./shared-constants";
import type { CalculateResult, UmzugFormData } from "./types";

export const DETAIL_MODEL_NOTICE = "Unverbindlicher Richtwert aus Ihrer Möbelliste, kein Angebot. Maßgeblich sind Leistungsumfang und Preis im individuellen Angebot des Umzugsunternehmens.";

type Matrix = typeof preismatrix;

function etageToFloors(e: UmzugFormData["buildingA"]["etage"]): number {
  if (e === "eg") return 0;
  if (e === "5plus") return 5;
  if (e === "dg") return 4;
  const n = parseInt(e, 10);
  return Number.isFinite(n) ? n : 0;
}

function parkToZuschlag(
  z: Matrix["zuschlage"],
  p: UmzugFormData["buildingA"]["parkentfernung"],
): number {
  switch (p) {
    case "0_10":
      return 0;
    case "10_30":
      return z.parkentfernung_10_30m;
    case "30_50":
      return z.parkentfernung_30_50m;
    case "50plus":
      return z.parkentfernung_50plus;
    default:
      return 0;
  }
}

function dayMultiplier(z: Matrix["zuschlage"], isoDate: string): number {
  if (!isoDate) return 1;
  const d = new Date(isoDate + "T12:00:00");
  const day = d.getDay();
  if (day === 0 || isNationwideHoliday(isoDate)) return 1 + z.sonntag_feiertag;
  if (day === 6) return 1 + z.samstag;
  if (day === 1) return 1 + (z.werktag_montag ?? 0);
  return 1;
}

function sumCounterMinutes(
  m: Matrix["moebel_zeitwerte_minuten"],
  counts: Record<string, number>,
  keys: (keyof typeof m)[],
): number {
  let sum = 0;
  for (const k of keys) {
    const v = counts[k as string] ?? 0;
    const minutes = m[k as keyof typeof m];
    if (typeof minutes === "number") sum += v * minutes;
  }
  return sum;
}

type RegionRow = Matrix["regions"][keyof Matrix["regions"]];

function truckBasePrice(volumenM3: number): number {
  const tier = preismatrix.lkw_grundpauschale.find((t) => t.bis_m3 === null || volumenM3 <= t.bis_m3);
  return tier?.preis ?? 0;
}

/** Erschwernisse verlängern die Arbeit. Deshalb wirken sie auf die Zeit und nicht nur auf den Preis. */
function accessFactor(form: UmzugFormData): number {
  const z = preismatrix.zuschlage;
  let factor = 1;
  const stairs: number[] = [];
  for (const b of [form.buildingA, form.buildingB]) {
    let stair = 0;
    if (b.aufzug === "nein") stair += etageToFloors(b.etage) * z.etage_ohne_aufzug_pro_etage;
    if (b.treppenhaus === "eng") stair += z.enger_treppenflur;
    stairs.push(stair);
    if (b.gebaeudetyp === "altbau") factor += z.altbau;
    factor += parkToZuschlag(z, b.parkentfernung);
  }
  // Der Preis enthält einen Möbellift. Er ersetzt das Tragen über die aufwendigere der beiden Treppen.
  if (form.extras.moebellift) stairs.splice(stairs.indexOf(Math.max(...stairs)), 1);
  return factor + stairs.reduce((sum, stair) => sum + stair, 0);
}

function finalizeKorridor(
  form: UmzugFormData,
  region: RegionRow,
  regionKeyOut: string,
  rohMinuten: number,
  volumenM3: number,
): CalculateResult {
  const z = preismatrix.zuschlage;
  const zx = preismatrix.zusatzleistungen;

  const minuten = rohMinuten * preismatrix.handhabung_faktor * accessFactor(form);
  const helfer = teamSizeForVolume(volumenM3);
  const mindestzeit = preismatrix.mindestzeit_stunden;
  const zeitStunden = minuten / 60 / helfer;
  const kalkulationsStunden = Math.max(zeitStunden, mindestzeit);

  // Hin- und Rückfahrt des Umzugswagens: bezahlt werden Fahrer und Beifahrer.
  // Kleine Mengen fahren meist als Beiladung oder mit nur einem Fahrer und tragen die Strecke nur anteilig.
  const streckenAnteil = Math.min(1, 0.28 + volumenM3 / 30);
  const fahrzeitStunden = (form.distance.km * 2) / preismatrix.fahrzeit.kmh;
  const stundensatz = region.stundensatz_helfer * (REGION_FACTOR[form.buildingA.bundesland] ?? 1);
  const lohn =
    (kalkulationsStunden * helfer + fahrzeitStunden * preismatrix.fahrzeit.personen * streckenAnteil) * stundensatz;

  const basis =
    lohn * dayMultiplier(z, form.distance.umzugsdatum) +
    truckBasePrice(volumenM3) +
    form.distance.km * region.km_pauschale * streckenAnteil;

  const ex = form.extras;
  // Zusatzleistungen sind bereits Endpreise. Packen und Montage hängen von der Menge ab, nicht von der Strecke.
  let addFix = 0;
  let proM3 = 0;
  if (ex.einpackservice_komplett) proM3 += zx.einpackservice_komplett_pro_m3;
  if (ex.einpackservice_teilweise) proM3 += zx.einpackservice_teilweise_pro_m3;
  if (ex.auspackservice) proM3 += zx.auspackservice_pro_m3;
  if (ex.moebelmontage) proM3 += zx.moebelmontage_pro_m3;
  if (ex.verpackungsmaterial) proM3 += zx.verpackungsmaterial_pro_m3;
  addFix += proM3 * volumenM3;

  addFix += form.inventory.sperrgut.klavier * zx.klavier + form.inventory.sperrgut.fluegel * zx.fluegel;
  if (ex.kueche_demo_montage) addFix += zx.kueche_demontage_montage[form.inventory.kueche.kueche_laufmeter];
  if (ex.elektro_anschluss) addFix += zx.elektrogeraete_anschluss;
  if (ex.halteverbot_service) {
    const zonen = [form.buildingA, form.buildingB].filter((b) => b.halteverbot === "ja").length;
    addFix += zx.halteverbot_beantragen * Math.max(1, zonen);
  }
  if (ex.reinigung_alt) addFix += zx.reinigung_alte_wohnung;
  if (ex.moebellift) addFix += zx.moebellift;

  if (ex.zwischenlagerung) {
    addFix +=
      zx.zwischenlagerung_ein_auslagern +
      ex.zwischenlagerung_tage *
      ex.zwischenlagerung_m3 *
      zx.zwischenlagerung_pro_tag_pro_m3;
  }
  if (ex.entruempelung) {
    addFix += (ex.entruempelung_m3 * (ENTRUEMPELUNG_PRO_M3[0] + ENTRUEMPELUNG_PRO_M3[1])) / 2;
  }

  if (ex.transportversicherung) {
    // Prämie richtet sich nach dem Wert des Umzugsguts, nicht nach dem Umzugspreis.
    addFix += (volumenM3 * zx.transportversicherung_warenwert_pro_m3 * zx.transportversicherung_promille_warenwert) / 1000;
  }

  const puffer = 1 + (preismatrix.puffer_prozent ?? 15) / 100;
  const mittelwert = basis * puffer + addFix;

  const ku = preismatrix.korridor_unten ?? 0.9;
  const ko = preismatrix.korridor_oben ?? 1.15;
  const rnd = preismatrix.rundung_euro ?? 50;

  let unten = mittelwert * ku;
  let oben = mittelwert * ko;

  const round50 = (x: number) => Math.round(x / rnd) * rnd;
  unten = round50(unten);
  oben = round50(oben);

  if (unten < region.mindestauftrag) unten = region.mindestauftrag;
  if (oben < unten) oben = unten + rnd;

  return {
    modelNotice: DETAIL_MODEL_NOTICE,
    mittelwert: Math.round(mittelwert),
    korridorUnten: unten,
    korridorOben: oben,
    regionKey: regionKeyOut,
    regionName: region.name,
    mindestauftrag: region.mindestauftrag,
    meta: {
      gesamtMinuten: Math.round(minuten),
      kalkulationsStunden: Math.round(kalkulationsStunden * 10) / 10,
      mindestzeitStunden: mindestzeit,
      helfer,
      zeitStunden: Math.round(zeitStunden * 10) / 10,
      fahrzeitStunden: Math.round(fahrzeitStunden * 10) / 10,
      volumenM3Schaetzung: volumenM3,
    },
  };
}

export function calculateUmzug(form: UmzugFormData): CalculateResult {
  const matrix = preismatrix as Matrix & {
    region_overrides_by_ags?: Record<string, RegionRow>;
  };
  const regions = matrix.regions as Record<string, RegionRow>;
  const bl = form.buildingA.bundesland;
  const ags = form.buildingA.landkreisAgs;

  let region: RegionRow =
    (regions as Record<string, RegionRow>)[bl] ?? regions.DEFAULT;
  let regionKeyOut: string = bl;

  const ov = matrix.region_overrides_by_ags;
  if (ov && ags && ags !== "00000" && ov[ags]) {
    region = ov[ags];
    regionKeyOut = ags;
  }

  const zm = preismatrix.moebel_zeitwerte_minuten;

  let minuten = 0;
  let volumenM3: number;

  if (form.summary.quickEstimate) {
    const q = form.summary.quickEstimate;
    const benchmark = estimateMarketBenchmark({
      bundesland: bl,
      wohnflaecheM2: q.wohnflaecheM2,
      zimmer: q.zimmer,
      haushaltGroesse: q.haushaltGroesse,
      km: form.distance.km,
    });

    return {
      modelNotice: benchmark.modelNotice,
      mittelwert: benchmark.mittelwert,
      korridorUnten: Math.max(benchmark.korridorUnten, region.mindestauftrag),
      korridorOben: Math.max(benchmark.korridorOben, region.mindestauftrag + 50),
      regionKey: regionKeyOut,
      regionName: region.name,
      mindestauftrag: region.mindestauftrag,
      meta: {
        gesamtMinuten: benchmark.gesamtMinuten,
        helfer: benchmark.helfer,
        zeitStunden: benchmark.zeitStunden,
        volumenM3Schaetzung: benchmark.volumenM3Schaetzung,
      },
    };
  }

  minuten += sumCounterMinutes(
    zm,
    form.inventory.schlafzimmer,
    [
      "bett_einzel",
      "bett_doppel",
      "boxspringbett",
      "kleiderschrank_klein",
      "kleiderschrank_mittel",
      "kleiderschrank_gross",
      "kleiderschrank_begehbar",
      "kommode",
      "nachttisch",
      "spiegel_gross",
      "matratze_extra",
    ] as (keyof typeof zm)[],
  );

  minuten += sumCounterMinutes(
    zm,
    form.inventory.wohnzimmer,
    [
      "sofa_2sitzer",
      "sofa_3sitzer",
      "sofa_l_form",
      "sessel",
      "couchtisch",
      "tv_moebel",
      "regal_klein",
      "regal_gross",
      "vitrine",
      "teppich_gross",
    ] as (keyof typeof zm)[],
  );

  if (form.inventory.kueche.kueche_vorhanden === "ja") {
    const lfm = form.inventory.kueche.kueche_laufmeter;
    const add = preismatrix.kueche_laufmeter[lfm as keyof typeof preismatrix.kueche_laufmeter];
    minuten += Math.round(add / 5);
  }

  if (form.inventory.kueche.kuehlschrank === "standard")
    minuten += zm.kuehlschrank_standard;
  if (form.inventory.kueche.kuehlschrank === "sidebyside")
    minuten += zm.kuehlschrank_sidebyside;

  if (form.inventory.kueche.herd !== "keiner") minuten += 10;
  if (form.inventory.kueche.geschirrspueler !== "keiner") minuten += 10;

  minuten += form.inventory.kueche.waschmaschine * zm.waschmaschine;
  minuten += form.inventory.kueche.trockner * zm.trockner;

  minuten += sumCounterMinutes(
    zm,
    form.inventory.buero,
    [
      "schreibtisch_normal",
      "schreibtisch_eck",
      "buerostuhl",
      "buecherregal",
      "drucker",
    ] as (keyof typeof zm)[],
  );

  minuten += sumCounterMinutes(
    zm,
    form.inventory.keller,
    ["fahrrad", "ebike", "motorrad", "werkzeugschrank", "kellerregal"] as (keyof typeof zm)[],
  );

  const gg = form.inventory.gartengeraete;
  if (gg === "wenig") minuten += zm.gartengeraete_wenig;
  else if (gg === "mittel") minuten += zm.gartengeraete_mittel;
  else if (gg === "viel") minuten += zm.gartengeraete_viel;

  const sp = form.inventory.sperrgut;
  minuten += sp.klavier * zm.klavier;
  minuten += sp.fluegel * zm.fluegel;
  minuten += sp.safe_schwer * zm.safe_schwer;
  minuten += sp.aquarium_gross * zm.aquarium_gross;
  if (sp.kunst_antik) minuten += 45;

  minuten += sumCounterMinutes(
    zm,
    form.inventory.kartons,
    ["karton_standard", "karton_buch", "haengekarton", "karton_spezial"] as (keyof typeof zm)[],
  );

  volumenM3 = estimateInventoryVolume(form);
  if (!Number.isFinite(volumenM3) || volumenM3 <= 0) {
    throw new RangeError("Bitte mindestens einen Gegenstand oder Karton im Inventar erfassen.");
  }
  return finalizeKorridor(form, region, regionKeyOut, minuten, volumenM3);
}
