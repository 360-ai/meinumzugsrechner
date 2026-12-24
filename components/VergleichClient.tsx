"use client";
import Link from "next/link";
import { useState } from "react";
import { parseBudgetAmount, sumBudget } from "@/lib/comparison-budget";
const FIELDS = [
  { key: "rental", label: "Fahrzeugmiete gesamt", hint: "Alle Miettage, Kilometerpakete, Mehrkilometer und vereinbarte Zusatzkosten." },
  { key: "fuel", label: "Kraftstoff oder Ladekosten", hint: "Alle Fahrten einschließlich Leerfahrten und Fahrzeugrückgabe." },
  { key: "material", label: "Verpackung und Hilfsmittel", hint: "Kartons, Schutzmaterial und gegebenenfalls gemietete Tragehilfen." },
  { key: "helpers", label: "Helfer und Verpflegung", hint: "Vereinbarte Vergütung, Auslagen und Verpflegung." },
  { key: "other", label: "Weitere Kosten", hint: "Zum Beispiel Halteverbot, Versicherung oder zusätzliche Übernachtung." },
];
export function VergleichClient(){
 const [values,setValues]=useState<Record<string,string>>({});
 const [offer,setOffer]=useState("");
 const total=sumBudget(FIELDS.map(field=>values[field.key]??""));
 const offerCents=parseBudgetAmount(offer);
 const money=(n:number)=>n.toLocaleString("de-DE",{style:"currency",currency:"EUR"});
 return <div className="space-y-8">
 <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
 <h2 className="text-lg font-bold text-[#0D2137]">Mit Ihren eigenen Preisen vergleichen</h2>
 <p className="mt-2 text-sm leading-relaxed text-[#5A7A8A]">Tragen Sie die Gesamtkosten inklusive Umsatzsteuer aus Ihren Angeboten oder Ihrer Planung ein. Keine automatisch angenommenen Marktpreise. Wenn ein Posten entfällt, geben Sie bewusst 0 ein.</p>
 <div className="mt-6 space-y-5">{FIELDS.map(field=><div key={field.key}>
 <label htmlFor={'budget-'+field.key} className="block text-sm font-bold text-[#0D2137]">{field.label} (Euro)</label>
 <p id={'hint-'+field.key} className="mt-1 text-xs text-[#5A7A8A]">{field.hint}</p>
 <input id={'budget-'+field.key} aria-describedby={'hint-'+field.key} inputMode="decimal" value={values[field.key]??""} onChange={e=>setValues({...values,[field.key]:e.target.value})} className="mt-2 w-full rounded-lg border border-slate-300 p-3" placeholder="Betrag eingeben" />
 {values[field.key] && parseBudgetAmount(values[field.key])===null && <p className="mt-1 text-sm text-red-700">Bitte einen Betrag von 0 bis 1.000.000 Euro mit höchstens zwei Nachkommastellen eingeben.</p>}
 </div>)}</div>
 <div className="mt-6 border-t border-slate-200 pt-5"><label htmlFor="company-offer" className="block text-sm font-bold text-[#0D2137]">Firmenangebot gesamt (Euro, optional)</label>
 <p id="offer-hint" className="mt-1 text-xs text-[#5A7A8A]">Für denselben Leistungsumfang, inklusive Umsatzsteuer und vereinbarter Zuschläge.</p>
 <input id="company-offer" aria-describedby="offer-hint" inputMode="decimal" value={offer} onChange={e=>setOffer(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-300 p-3" placeholder="Angebotsbetrag eingeben" />
 {offer && offerCents===null && <p className="mt-1 text-sm text-red-700">Bitte einen gültigen Betrag mit höchstens zwei Nachkommastellen eingeben.</p>}</div>
 </section>
 <section aria-live="polite" className="rounded-2xl bg-[#EBF6FD] p-6">
 <h2 className="text-lg font-bold text-[#0D2137]">Ihr Kostenvergleich</h2>
 {total===null ? <p className="mt-3 text-sm text-[#5A7A8A]">Ergänzen Sie alle fünf Kostenposten. Erst dann wird eine Summe angezeigt.</p> : <>
 <p className="mt-3 text-[#0D2137]">Eingetragene Selbstumzugskosten: <strong>{money(total)}</strong></p>
 {offerCents!==null && <><p className="mt-2 text-[#0D2137]">Eingetragenes Firmenangebot: <strong>{money(offerCents/100)}</strong></p><p className="mt-3 text-sm text-[#5A7A8A]">{offerCents===Math.round(total*100) ? "Die eingetragenen Geldbeträge sind gleich." : "Der eingetragene Betrag für "+(total<offerCents/100 ? "den Selbstumzug" : "die Firma")+" liegt um "+money(Math.abs(total-offerCents/100))+" niedriger."}</p></>}
 <p className="mt-3 text-sm text-[#5A7A8A]">Die Summe umfasst nur Ihre Einträge. Eigene Arbeitszeit, Ausfallrisiken und mögliche steuerliche Auswirkungen sind nicht eingerechnet. Ob der Leistungsumfang vergleichbar ist, müssen Sie anhand der Angebote prüfen.</p>
 </>}
 </section>
 <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"><h2 className="mb-3 text-lg font-bold text-[#0D2137]">Neben dem Geldbetrag prüfen</h2>
 <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#5A7A8A]"><li>Reichen Fahrzeugvolumen und Nutzlast für die geplanten Fahrten?</li><li>Sind Helfer, Zugänge und Zeitfenster verbindlich geklärt?</li><li>Welche Schäden sind abgesichert, welche Selbstbeteiligung bleibt?</li><li>Welche Arbeiten übernehmen Sie selbst, welche enthält das Firmenangebot?</li></ul>
 <Link href="/lkw-rechner/" className="mt-4 inline-block text-sm text-[#0088CC] hover:underline">Fahrzeugbedarf überschlagen</Link></section>
 <section className="rounded-2xl bg-[#EBF6FD] p-6"><h2 className="font-bold text-[#0D2137]">Noch kein Firmenangebot?</h2><p className="mt-2 text-sm text-[#5A7A8A]">Der Umzugsrechner liefert eine vorläufige Modellschätzung und hilft bei der Vorbereitung Ihrer Anfrage.</p><Link href="/rechner/" className="mt-4 inline-flex rounded-full bg-[#FFCC00] px-8 py-3 font-bold text-[#0D2137]">Zum Umzugskosten-Rechner</Link></section>
 </div>;
}
