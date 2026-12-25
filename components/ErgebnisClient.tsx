"use client";

import { calculateUmzug } from "@/lib/calculate";
import { trackAction, trackCalculatorEvent } from "@/lib/calculator-analytics";
import { buildMailtoLink } from "@/lib/export-summary";
import { STORAGE_KEY } from "@/lib/form-defaults";
import { sanitizeUmzugForm } from "@/lib/form-sanitize";
import { validateFullForm } from "@/lib/form-validation";
import { describeVolume, estimateTruckTrips } from "@/lib/move-logistics";
import { partnersFor } from "@/lib/partner";
import type { CalculateResult, UmzugFormData } from "@/lib/types";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ErgebnisKorridor } from "./ErgebnisKorridor";
import { PdfExportButton } from "./PdfExportButton";

const BUTTON_OUTLINE =
  "touch-target inline-flex items-center justify-center rounded-full border-2 border-link px-4 py-2.5 text-sm font-bold sm:px-6 sm:text-base text-link transition-colors hover:bg-soft";
const BUTTON_PRIMARY =
  "touch-target inline-flex flex-shrink-0 items-center justify-center rounded-full bg-yellow px-7 py-3 font-bold text-ink transition-colors hover:bg-[#F2C200]";

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t-2 border-ink pt-6">
      <h2 className="mb-4 text-2xl font-extrabold [text-wrap:wrap] tracking-[-0.02em] text-ink">{title}</h2>
      <div className="space-y-5 leading-relaxed text-muted">{children}</div>
    </section>
  );
}

function describeInput(form: UmzugFormData): string {
  const km = `${form.distance.km.toLocaleString("de-DE")} km`;
  const quick = form.summary.quickEstimate;
  if (quick) return `${quick.wohnflaecheM2} m², ${quick.zimmer} Zimmer, ${km}`;
  const from = form.buildingA.stadtOrt;
  const to = form.buildingB.gleicheStadt ? from : form.buildingB.stadtOrt;
  return `${from} nach ${to}, ${km}, aus Ihrer Möbelliste`;
}

function SelfMove({ volume, showCartons }: { volume: number; showCartons: boolean }) {
  return (
    <Card title="Selbst fahren: So viele Touren wären es">
      <ul className="divide-y divide-line border-y border-line">
        {estimateTruckTrips(volume).map(({ truck, fahrten, fitsOneTrip }) => (
          <li
            key={truck.name}
            className={`flex items-center justify-between gap-3 px-3 py-3 ${fitsOneTrip ? "bg-soft" : ""}`}
          >
            <span>
              <strong className="block text-ink">{truck.name}</strong>
              <span className="text-sm">bis {truck.m3} m³, Führerschein {truck.fsk}</span>
            </span>
            <strong className="whitespace-nowrap text-ink">{fahrten} {fahrten === 1 ? "Fahrt" : "Fahrten"}</strong>
          </li>
        ))}
      </ul>
      {showCartons && (
        <p>
          Kartonbedarf: <strong className="text-ink">{describeVolume(volume).cartonRange}</strong>.{" "}
          <Link href="/kartonrechner/" className="font-medium text-link hover:underline">Genauer berechnen</Link>
        </p>
      )}
      <p>
        Rechnen Sie Miete, Kilometer, Kraftstoff, Kartons und Helfer zusammen und stellen Sie die Summe einem Firmenangebot gegenüber.
        Prüfen Sie beim Mietwagen auch die Nutzlast, nicht nur das Volumen.
      </p>
      <Link href="/vergleich/" className={BUTTON_OUTLINE}>Kosten gegenüberstellen</Link>
    </Card>
  );
}

function OfferCheck({ mailto }: { mailto: string }) {
  return (
    <Card title="Angebote einholen und vergleichen">
      <ul className="list-disc space-y-1 pl-5">
        <li>Fragen Sie zwei bis drei Firmen mit denselben Angaben an.</li>
        <li>Lassen Sie sich einen Festpreis oder eine Obergrenze schriftlich geben, jeweils inklusive Mehrwertsteuer.</li>
        <li>Klären Sie vorab Etage, Laufweg, Halteverbot, Küche und Versicherungssumme.</li>
        <li>Liegt ein Angebot weit unter dem Rahmen, fragen Sie nach, was fehlt.</li>
      </ul>
      <div className="flex flex-wrap gap-3">
        <a href={mailto} onClick={() => trackAction("offer_mail")} className={BUTTON_OUTLINE}>E-Mail-Vorlage öffnen</a>
        <Link href="/ratgeber/umzugsfirma-finden/" className="self-center font-medium text-link hover:underline">
          Seriöse Umzugsfirma erkennen
        </Link>
      </div>
      <p className="text-sm">Die Vorlage öffnet sich in Ihrem Mailprogramm. Empfänger und Versand bestimmen Sie.</p>
    </Card>
  );
}

function ClearancePartners({ form }: { form: UmzugFormData }) {
  const partners = form.extras.entruempelung ? partnersFor(form.buildingA.bundesland, "entruempelung") : [];
  if (partners.length === 0) return null;
  return (
    <Card title="Entrümpelung in Ihrem Bundesland">
      <p className="text-sm">Anzeige</p>
      {partners.map((p) => (
        <p key={p.id}>
          <a href={p.url} data-umami-event="partner_click" data-umami-event-partner={p.id} target="_blank" rel="noopener noreferrer sponsored" className="font-bold text-link hover:underline">{p.name}</a>
          <span className="block">{p.tagline}</span>
        </p>
      ))}
    </Card>
  );
}

function Message({ title, text, href, action }: { title: string; text: string; href: string; action: string }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-8 text-center">
      <h1 className="text-xl font-bold text-ink">{title}</h1>
      <p className="mt-2 text-sm text-muted">{text}</p>
      <Link href={href} className="mt-5 inline-flex rounded-full bg-[#FFCC00] px-8 py-3 font-bold text-ink">{action}</Link>
    </div>
  );
}

type State =
  | { status: "loading" }
  | { status: "empty" }
  | { status: "invalid"; message: string; detail: boolean }
  | { status: "ready"; form: UmzugFormData; result: CalculateResult };

function loadResult(): State {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    /* Speicher gesperrt: wie „keine Eingaben“ behandeln */
  }
  if (!raw) return { status: "empty" };

  let form: UmzugFormData;
  try {
    form = sanitizeUmzugForm(JSON.parse(raw));
  } catch {
    return { status: "empty" };
  }
  const detail = !form.summary.quickEstimate;
  const message = detail ? validateFullForm(form) : null;
  if (message) return { status: "invalid", message, detail };
  try {
    return { status: "ready", form, result: calculateUmzug(form) };
  } catch (e) {
    console.error("calculateUmzug failed:", e);
    return { status: "invalid", message: "Mit diesen Angaben ist keine Berechnung möglich.", detail };
  }
}

export function ErgebnisClient() {
  const tracked = useRef(false);
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    const next = loadResult();
    setState(next);
    if (next.status === "ready" && !tracked.current) {
      tracked.current = true;
      trackCalculatorEvent("calculator_result", next.form.summary.quickEstimate ? "quick" : "detail");
    }
  }, []);

  if (state.status === "loading") {
    return <p className="py-20 text-center text-muted">Wird berechnet…</p>;
  }
  if (state.status === "empty") {
    return <Message title="Noch kein Ergebnis" text="Geben Sie zuerst Ihre Daten im Rechner ein." href="/rechner/" action="Zum Rechner" />;
  }
  if (state.status === "invalid") {
    return (
      <Message
        title="Es fehlt noch eine Angabe"
        text={state.message}
        href={state.detail ? "/rechner/?mode=detail" : "/rechner/"}
        action="Angaben ergänzen"
      />
    );
  }

  const { form, result } = state;
  const isQuick = !!form.summary.quickEstimate;

  return (
    <div className="space-y-8 sm:space-y-10">
      <ErgebnisKorridor result={result} summary={describeInput(form)} />

      <div className="no-print flex flex-wrap gap-3">
        <PdfExportButton form={form} result={result} className={isQuick ? BUTTON_OUTLINE : BUTTON_PRIMARY} />
        <Link href={isQuick ? "/rechner/" : "/rechner/?mode=detail"} className={BUTTON_OUTLINE}>Angaben ändern</Link>
      </div>

      {isQuick && (
        <div className="flex flex-col items-start gap-5 rounded-2xl bg-soft p-6 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p className="leading-relaxed text-muted">
            <strong className="block text-lg text-ink">Etage, Möbel und Extras mit einrechnen?</strong>
            Mit der Möbelliste erfassen Sie Ihren Umzug vollständig und haben gleich eine Vorlage für Angebote.
          </p>
          <Link href="/rechner/?mode=detail" className={BUTTON_PRIMARY}>
            Möbelliste ausfüllen
          </Link>
        </div>
      )}

      <div className="grid gap-12 pt-4 lg:grid-cols-2 lg:gap-14">
        <OfferCheck mailto={buildMailtoLink(form, result)} />
        <SelfMove volume={result.meta.volumenM3Schaetzung} showCartons={isQuick} />
      </div>
      <ClearancePartners form={form} />
      <AffiliateProdukte />
    </div>
  );
}

const AFFILIATE_PRODUCTS = [
  {
    name: "Umzugskartons (25er Set)",
    desc: "Stabile Kartons in Standardgröße",
    href: "https://www.amazon.de/dp/B00PB03S5S?th=1&linkCode=ll2&tag=360ai07-21&linkId=daf33927954badc9c41f9b6f511f8880&ref_=as_li_ss_tl",
  },
  {
    name: "Packpapier / Einschlagpapier",
    desc: "Schützt Glas und Porzellan beim Transport",
    href: "https://www.amazon.de/dp/B00EZNLETE?th=1&linkCode=ll2&tag=360ai07-21&linkId=c6f0137dec88e55dad4d8d7cd4340dfe&ref_=as_li_ss_tl",
  },
  {
    name: "Tesaband-Abroller",
    desc: "Set mit Abroller, verschließt Kartons schnell",
    href: "https://www.amazon.de/dp/B000Z6F7IY?th=1&linkCode=ll2&tag=360ai07-21&linkId=f267f7b78cfc1ab09414ffdbda3816a5&ref_=as_li_ss_tl",
  },
  {
    name: "Umzugsdecke / Möbelschutz",
    desc: "Schützt Möbel vor Kratzern beim Transport",
    href: "https://www.amazon.de/dp/B01MRO5PDS?th=1&linkCode=ll2&tag=360ai07-21&linkId=2b97ce31d5c7d6ee19188b2c2040391f&ref_=as_li_ss_tl",
  },
  {
    name: "Matratzenhülle",
    desc: "Schützt die Matratze vor Schmutz und Feuchtigkeit",
    href: "https://www.amazon.de/dp/B0C4LJ1G2L?th=1&linkCode=ll2&tag=360ai07-21&linkId=8173093651701ca711fa75799aec885b&ref_=as_li_ss_tl",
  },
  {
    name: "Möbelroller / Möbelheber",
    desc: "Schwere Möbel einfach verschieben",
    href: "https://www.amazon.de/dp/B0B3XTLW16?th=1&linkCode=ll2&tag=360ai07-21&linkId=39f564236de8640276eac05f420c0dbb&ref_=as_li_ss_tl",
  },
];

function AffiliateProdukte() {
  return (
    <Card title="Material für den Umzug">
      <p className="text-sm">Anzeige</p>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {AFFILIATE_PRODUCTS.map((p) => (
          <li key={p.name}>
            <a
              href={p.href}
              data-umami-event="affiliate_click"
              data-umami-event-product={p.name}
              data-umami-event-place="ergebnis"
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="block h-full rounded-xl border border-line p-4 transition-colors hover:border-link"
            >
              <strong className="block text-ink">{p.name} *</strong>
              <span className="block text-sm">{p.desc}</span>
              <span className="mt-1 block text-sm font-bold text-link">Bei Amazon ansehen</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="text-sm">
        * Affiliate-Links: Als Amazon-Partner verdienen wir an qualifizierten Käufen. Für Sie ändert sich der Preis nicht.
      </p>
    </Card>
  );
}
