"use client";

import { trackCalculatorEvent } from "@/lib/calculator-analytics";

import { buildMailtoLink } from "@/lib/export-summary";
import { validateFullForm } from "@/lib/form-validation";
import { calculateUmzug } from "@/lib/calculate";
import { STORAGE_KEY, getDefaultForm } from "@/lib/form-defaults";
import { sanitizeUmzugForm } from "@/lib/form-sanitize";
import { describeVolume, estimateTruckTrips } from "@/lib/move-logistics";
import { resolvePartners } from "@/lib/partner";
import type { CalculateResult, UmzugFormData } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ErgebnisKorridor } from "./ErgebnisKorridor";
import { PartnerBanner } from "./PartnerBanner";
import { PdfExportButton } from "./PdfExportButton";
import { TrustBadges } from "./TrustBadges";
import { WunschfirmaSection } from "./WunschfirmaSection";

function LkwBedarfSection({ volumenM3, inventoryBased }: { volumenM3: number; inventoryBased: boolean }) {
  const vol = volumenM3;
  const volumeDescription = describeVolume(vol);
  const truckTrips = estimateTruckTrips(vol);
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      <h2 className="mb-1 text-lg font-bold text-[#0D2137]">Selbst umziehen? LKW-Bedarf</h2>
      <p className="mb-5 text-sm text-[#5A7A8A]">
        Dein geschätztes Volumen: <strong className="text-[#0D2137]">ca. {vol.toLocaleString("de-DE")} m³</strong> — so viele Fahrten wären nötig:
      </p>
      {!inventoryBased && <p className="mb-5 rounded-xl bg-[#F4FAFE] p-3 text-sm text-[#5A7A8A]">
        Karton-Richtwert: <strong className="text-[#0D2137]">{volumeDescription.cartonRange}</strong>
      </p>}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {truckTrips.map(({ truck, fahrten, fitsOneTrip }) => {
          const isTwo = fahrten === 2;
          return (
            <div
              key={truck.name}
              className="rounded-xl p-4 border"
              style={{
                borderColor: fitsOneTrip ? "#22c55e" : isTwo ? truck.color : "#e2e8f0",
                backgroundColor: fitsOneTrip ? "#f0fdf4" : "#f8fafc",
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[#5A7A8A] uppercase tracking-wide">{truck.name}</span>
                <span
                  className="text-xs font-bold rounded-full px-2 py-0.5 text-white"
                  style={{ backgroundColor: truck.fsk === "B" ? "#22c55e" : "#FF7700" }}
                >
                  FS {truck.fsk}
                </span>
              </div>
              <p className="text-xs text-[#5A7A8A] mb-2">{truck.label} · max. {truck.m3} m³</p>
              <p className="text-2xl font-black" style={{ color: fitsOneTrip ? "#22c55e" : truck.color }}>
                {fahrten}×
              </p>
              <p className="text-xs text-[#5A7A8A]">{fahrten === 1 ? "Fahrt reicht" : "Fahrten nötig"}</p>
            </div>
          );
        })}
      </div>
      <p className="mt-4 text-xs text-[#5A7A8A]">
        Bis 3,5 t: Klasse B. Über 3,5 bis 7,5 t: Klasse C1 oder C. Für den 12-t-LKW: Klasse C.
        Die Fahrtenzahl berücksichtigt das Ladevolumen. Nutzlast, Packverluste und tatsächliche Fahrzeugmaße zusätzlich prüfen.
      </p>
      <div className="mt-3">
        <a href="/lkw-rechner/" className="text-sm font-medium hover:underline" style={{ color: "#0088CC" }}>
          LKW-Rechner ohne Berechnung öffnen →
        </a>
      </div>
    </div>
  );
}

function DiyVergleichSection() {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      <h2 className="mb-3 text-lg font-bold text-[#0D2137]">Selbst umziehen oder eine Firma beauftragen?</h2>
      <p className="text-sm leading-relaxed text-[#5A7A8A]">Vergleichen Sie dieselben Leistungen. Eine pauschale Selbstumzugssumme wäre hier irreführend: Fahrzeuggröße, Zahl der Fahrten und Miettage können den Aufwand deutlich verändern.</p>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[#5A7A8A]">
        <li>Selbstumzug: Fahrzeugmiete, Kilometerpaket, Kraftstoff, zusätzliche Fahrten und Miettage, Verpackungsmaterial sowie Helfer einplanen.</li>
        <li>Firmenangebot: Inventar, Zugänge, Strecke und Zusatzleistungen vollständig angeben. Leistungsumfang und mögliche Zuschläge schriftlich klären.</li>
        <li>Zeit: Be- und Entladen, Fahrzeiten, Pausen und Rückgabe des Mietfahrzeugs berücksichtigen. Die technische Arbeitszeitschätzung oben ist kein vollständiger Zeitplan.</li>
        <li>Versicherung: Deckung, Ausschlüsse und Selbstbeteiligung für die jeweilige Variante prüfen.</li>
      </ul>
      <a href="/ratgeber/steuerspartipps/" className="mt-4 inline-block text-sm font-medium text-[#0088CC] hover:underline">Hinweise zu möglichen steuerlichen Abzügen</a>
    </div>
  );
}

export function ErgebnisClient() {
  const trackedResult = useRef(false);
  const [form, setForm] = useState<UmzugFormData | null>(null);
  const [result, setResult] = useState<CalculateResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let raw: string | null = null;
    try {
      raw = localStorage.getItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    if (!raw) {
      setError("Keine Formulardaten gefunden. Bitte Rechner erneut ausfüllen.");
      setLoading(false);
      return;
    }

    let parsed: UmzugFormData;
    try {
      parsed = sanitizeUmzugForm(JSON.parse(raw) as UmzugFormData);
    } catch {
      setError("Formulardaten ungültig.");
      setLoading(false);
      return;
    }

    setForm(parsed);
    const validationError = parsed.summary.quickEstimate
      ? (!parsed.summary.agbAccepted ? "Bitte die Hinweise im Rechner bestätigen." : null)
      : validateFullForm(parsed);
    if (validationError) {
      setError(validationError);
      setLoading(false);
      return;
    }

    try {
      const calc = calculateUmzug(parsed);
      setResult(calc);
      if (!trackedResult.current) {
        trackedResult.current = true;
        trackCalculatorEvent("calculator_result", parsed.summary.quickEstimate ? "quick" : "detail");
      }
    } catch (e) {
      console.error("calculateUmzug failed:", e);
      setError("Berechnung fehlgeschlagen. Bitte Rechner erneut ausfüllen.");
    } finally {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <div className="py-20 text-center">
        <p className="text-lg font-medium text-primary">Wird berechnet…</p>
        <p className="mt-2 text-sm text-muted">Bitte einen Moment.</p>
      </div>
    );
  }

  if (error || !form) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-900">
        <p className="font-semibold">{error ?? "Fehler"}</p>
        <Link href={form && !form.summary.quickEstimate ? "/rechner/?mode=detail" : "/rechner/"} className="mt-4 inline-block text-accent underline">
          Zum Rechner
        </Link>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-6">
        <p>Ergebnis konnte nicht geladen werden.</p>
        <Link href="/rechner/" className="mt-2 inline-block text-accent underline">
          Zurück
        </Link>
      </div>
    );
  }

  const partners = resolvePartners(form.buildingA.landkreisAgs, form.buildingA.bundesland);
  const anfragMailto = buildMailtoLink(form, result, partners.primary?.url);

  return (
    <div className="space-y-8">
      {/* AdSense Slot 1 — nach Genehmigung aktivieren */}
      {/* <ins className="adsbygoogle" style={{ display: "block" }}
           data-ad-client="ca-pub-IHRE_PUBLISHER_ID"
           data-ad-slot="XXXXXXXXXX"
           data-ad-format="auto"
           data-full-width-responsive="true" /> */}

      {!form.summary.quickEstimate && (
        <div className="rounded-2xl border border-[#FF7700]/30 bg-[#FFF8F3] p-4 text-sm leading-relaxed text-[#5A7A8A]">
          <span className="mb-1 block font-bold text-[#0D2137]">
            Detailberechnung in Beta-Testphase
          </span>
          Dieser detaillierte Preisrahmen beruht auf vorläufigen Annahmen. Eine repräsentative Prüfung anhand aktueller Angebote fehlt.
          Nutzen Sie ihn als strukturierte Vorbereitung f&uuml;r Angebotsanfragen; verbindlich ist
          erst das individuelle Angebot eines Umzugsunternehmens.
        </div>
      )}

      <ErgebnisKorridor result={result} anfragMailto={anfragMailto} />

      {/* ── Selbst umziehen / DIY ─── */}
      <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
        <div className="flex flex-col sm:flex-row items-center gap-0">
          <div className="w-full sm:w-48 flex-shrink-0">
            <Image
              src="/umzugsvergleich.webp"
              alt="Selbst umziehen oder Profi beauftragen — Vergleich"
              width={400}
              height={260}
              className="w-full h-40 sm:h-full object-cover"
            />
          </div>
          <div className="flex-1 px-6 py-4 bg-white">
            <span className="inline-block rounded-full px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-white mb-2" style={{ backgroundColor: "#0088CC" }}>
              Option 1
            </span>
            <h2 className="text-xl font-black text-[#0D2137]">Selbst umziehen (DIY)</h2>
            <p className="text-sm text-[#5A7A8A] mt-1">LKW-Bedarf und Kostenvergleich auf Basis deiner Angaben</p>
          </div>
        </div>
        <div className="bg-white border-t border-slate-100 p-6 space-y-6">
          <LkwBedarfSection volumenM3={result.meta.volumenM3Schaetzung} inventoryBased={!form.summary.quickEstimate} />
          <DiyVergleichSection />
        </div>
      </div>

      {/* ── Profi beauftragen ─── */}
      <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
        <div className="flex flex-col sm:flex-row items-center gap-0">
          <div className="w-full sm:w-48 flex-shrink-0">
            <Image
              src="/logistik-partner.webp"
              alt="Profi-Umzugsfirma beauftragen"
              width={400}
              height={260}
              className="w-full h-40 sm:h-full object-cover"
            />
          </div>
          <div className="flex-1 px-6 py-4 bg-white">
            <span className="inline-block rounded-full px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-white mb-2" style={{ backgroundColor: "#FF7700" }}>
              Option 2
            </span>
            <h2 className="text-xl font-black text-[#0D2137]">Profi beauftragen</h2>
            <p className="text-sm text-[#5A7A8A] mt-1">Regionale Umzugsunternehmen direkt anschreiben</p>
          </div>
        </div>
        <div className="bg-white border-t border-slate-100 p-6">
          <WunschfirmaSection
            bundesland={form.buildingA.bundesland}
            anfragMailtoBase={(partnerUrl) => buildMailtoLink(form, result, partnerUrl)}
          />
        </div>
      </div>

      {/* ── Materialtipps ─── */}
      <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
        <div className="flex flex-col sm:flex-row items-center gap-0">
          <div className="w-full sm:w-48 flex-shrink-0">
            <Image
              src="/produkttipps.webp"
              alt="Umzugsmaterial: Kartons, Polsterfolie und mehr"
              width={400}
              height={260}
              className="w-full h-40 sm:h-full object-cover"
            />
          </div>
          <div className="flex-1 px-6 py-4 bg-white">
            <span className="inline-block rounded-full px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-white mb-2" style={{ backgroundColor: "#FFCC00", color: "#0D2137" }}>
              Tipp
            </span>
            <h2 className="text-xl font-black text-[#0D2137]">Materialtipps</h2>
            <p className="text-sm text-[#5A7A8A] mt-1">Kartons, Polstermaterial, Transporthilfen — kuratierte Empfehlungen</p>
          </div>
        </div>
        <div className="bg-white border-t border-slate-100 p-6">
          <AffiliateProdukte />
        </div>
      </div>

      <TrustBadges />
      <div id="export-pdf" className="no-print scroll-mt-24 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <p className="mb-3 text-sm font-bold text-[#0D2137]">PDF und nächste Schritte</p>
        <div className="flex flex-wrap gap-3">
        <PdfExportButton form={form} result={result} />
        <Link
          href="/rechner/"
          className="touch-target inline-flex items-center justify-center rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold hover:bg-slate-50"
          onClick={() => {
            try {
              localStorage.setItem(STORAGE_KEY, JSON.stringify(getDefaultForm()));
            } catch {
              /* ignore */
            }
          }}
        >
          Neue Berechnung
        </Link>
        </div>
      </div>
      <PartnerBanner
        primary={partners.primary}
        listings={partners.listings}
        affiliateNote={partners.note}
        anfragMailto={anfragMailto ?? undefined}
      />

      {/* AdSense Slot 2 — nach Genehmigung aktivieren */}
      {/* <ins className="adsbygoogle" style={{ display: "block" }}
           data-ad-client="ca-pub-IHRE_PUBLISHER_ID"
           data-ad-slot="YYYYYYYYYY"
           data-ad-format="auto"
           data-full-width-responsive="true" /> */}
    </div>
  );
}

const AFFILIATE_PRODUCTS = [
  {
    name: "Umzugskartons (25er Set)",
    desc: "Stabile Kartons in Standardgröße",
    emoji: "📦",
    href: "https://www.amazon.de/dp/B00PB03S5S?th=1&linkCode=ll2&tag=360ai07-21&linkId=daf33927954badc9c41f9b6f511f8880&ref_=as_li_ss_tl",
  },
  {
    name: "Packpapier / Einschlagpapier",
    desc: "Schützt Glas & Porzellan beim Transport",
    emoji: "📰",
    href: "https://www.amazon.de/dp/B00EZNLETE?th=1&linkCode=ll2&tag=360ai07-21&linkId=c6f0137dec88e55dad4d8d7cd4340dfe&ref_=as_li_ss_tl",
  },
  {
    name: "Tesaband-Abroller",
    desc: "Set mit Abroller — Kartons schnell verschließen",
    emoji: "🎀",
    href: "https://www.amazon.de/dp/B000Z6F7IY?th=1&linkCode=ll2&tag=360ai07-21&linkId=f267f7b78cfc1ab09414ffdbda3816a5&ref_=as_li_ss_tl",
  },
  {
    name: "Umzugsdecke / Möbelschutz",
    desc: "Schützt Möbel vor Kratzern beim Transport",
    emoji: "🛋️",
    href: "https://www.amazon.de/dp/B01MRO5PDS?th=1&linkCode=ll2&tag=360ai07-21&linkId=2b97ce31d5c7d6ee19188b2c2040391f&ref_=as_li_ss_tl",
  },
  {
    name: "Matratzenhülle",
    desc: "Schützt die Matratze vor Schmutz & Feuchtigkeit",
    emoji: "🛏️",
    href: "https://www.amazon.de/dp/B0C4LJ1G2L?th=1&linkCode=ll2&tag=360ai07-21&linkId=8173093651701ca711fa75799aec885b&ref_=as_li_ss_tl",
  },
  {
    name: "Möbelroller / Möbelheber",
    desc: "Schwere Möbel einfach verschieben",
    emoji: "🔧",
    href: "https://www.amazon.de/dp/B0B3XTLW16?th=1&linkCode=ll2&tag=360ai07-21&linkId=39f564236de8640276eac05f420c0dbb&ref_=as_li_ss_tl",
  },
];

function AffiliateProdukte() {
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold text-primary">Das brauchst du für deinen Umzug</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {AFFILIATE_PRODUCTS.map((p) => (
          <a
            key={p.name}
            href={p.href}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="flex flex-col gap-1 rounded-xl border border-slate-200 p-3 hover:border-accent hover:bg-slate-50 transition-colors"
          >
            <span className="text-2xl">{p.emoji}</span>
            <span className="text-sm font-semibold text-primary leading-tight">{p.name} *</span>
            <span className="text-xs text-muted">{p.desc}</span>
            <span className="mt-auto text-xs text-accent font-medium">Bei Amazon ansehen →</span>
          </a>
        ))}
      </div>
      <p className="text-xs text-muted">
        Anzeige · Als Amazon-Partner verdiene ich an qualifizierten Käufen. Mit * gekennzeichnete
        Links sind Affiliate-Links — für dich entstehen keine Mehrkosten.
      </p>
    </section>
  );
}

