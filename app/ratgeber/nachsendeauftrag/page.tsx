import type { Metadata } from "next";
import Link from "next/link";
import { GuideLayout } from "@/components/GuideLayout";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { pageCanonical } from "@/lib/site";
import { webPageAndFaqSchema } from "@/lib/schema";
import { NACHSENDEAUFTRAG_FAQS } from "@/lib/tool-faq";
import type { GuideSection } from "@/lib/generateGuidePdf";
const TITLE="Nachsendeauftrag: Kosten, Laufzeit und Grenzen";
const DESC="Nachsendung beim Umzug vorbereiten: aktuelle Konditionen der Deutschen Post, ausgeschlossene Sendungen und die nächsten Schritte.";
const PATH="/ratgeber/nachsendeauftrag/";
export const metadata:Metadata={title:TITLE+' | meinumzugsrechner.de',description:DESC,...pageCanonical(PATH),openGraph:{title:TITLE,description:DESC,url:PATH,type:'article'}};
const sections:GuideSection[]=[
  {
    "heading": "Leistung und Grenzen",
    "items": [
      {
        "label": "Briefpost",
        "text": "Der Nachsendeservice leitet geeignete Briefsendungen an Ihre neue Adresse weiter. Er ersetzt keine Adressänderung bei Absendern."
      },
      {
        "label": "Keine Paketnachsendung",
        "text": "DHL-Pakete und Päckchen werden nicht nachgesendet. Die frühere Zusatzleistung entfiel am 1. Juli 2024. Lieferadressen in Shops separat ändern."
      },
      {
        "label": "Weitere Ausnahmen",
        "text": "Pressepost und Sendungen mit dem Vermerk „Nicht nachsenden“ sind grundsätzlich ausgenommen. Für Zeitungen in adressierten, frankierten Hüllen gelten Ausnahmen. Einzelheiten nennt die Deutsche Post."
      }
    ]
  },
  {
    "heading": "Preise und Laufzeit",
    "items": [
      {
        "label": "Privat, sechs Monate",
        "text": "31,90 Euro online, 34,90 Euro in der Filiale oder an der Poststation, jeweils inklusive Umsatzsteuer."
      },
      {
        "label": "Geschäftlich, sechs Monate",
        "text": "51,90 Euro online, 54,90 Euro an der Poststation. Laut Produktübersicht keine Bestellung in der Filiale."
      },
      {
        "label": "Vorbereitung",
        "text": "Den regulären Auftrag spätestens fünf Werktage vor dem gewünschten Beginn bestellen. Vor einem Folgeauftrag die dann geltenden Bedingungen prüfen."
      }
    ]
  },
  {
    "heading": "Auftrag vorbereiten",
    "items": [
      {
        "label": "Offiziellen Anbieter öffnen",
        "text": "Über die unten verlinkte Produktseite der Deutschen Post zum Bestellshop wechseln. Anbieter und Gesamtpreis vor dem Abschluss kontrollieren."
      },
      {
        "label": "Angaben bereithalten",
        "text": "Alte und neue Adresse, gewünschter Beginn sowie vollständige Namen aller einzubeziehenden Personen bereithalten. Die im Shop angebotenen Bestell- und Zahlungsverfahren beachten."
      },
      {
        "label": "Parallel erledigen",
        "text": "Banken, Versicherungen, Arbeitgeber und weitere wichtige Absender direkt informieren. Den neuen Briefkasten gut lesbar beschriften und eine eigene Liste der erledigten Adressänderungen führen."
      }
    ]
  },
  {
    "heading": "Quellen und Prüfstand",
    "items": [
      {
        "label": "Geprüft am 15.10.2026",
        "text": "https://www.deutschepost.de/de/n/nachsendeservice.html"
      },
      {
        "label": "Leistungen und Ausnahmen",
        "text": "https://www.deutschepost.de/de/n/nachsendeservice/haeufige-fragen.html"
      }
    ]
  }
];
export default function Page(){return <>
<JsonLd id="ld-nachsendeauftrag-faq" data={webPageAndFaqSchema({path:PATH,title:TITLE,description:DESC,faqs:NACHSENDEAUFTRAG_FAQS})} />
<GuideLayout title={TITLE} category="ratgeber" categoryLabel="Ratgeber" sections={sections} articleSeo={{path:PATH,description:DESC}}>
<p className="text-sm leading-relaxed text-[#5A7A8A]">{DESC}</p>
{sections.filter(s=>!s.heading.startsWith('Quelle')).map(section=><section key={section.heading} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm" style={{borderLeft:'4px solid #0088CC'}}>
<h2 className="mb-3 text-lg font-bold text-[#0D2137]">{section.heading}</h2>
<ul className="space-y-3 text-sm leading-relaxed text-[#5A7A8A]">{section.items.map(item=><li key={item.label}><strong className="text-[#0D2137]">{item.label}: </strong>{item.text}</li>)}</ul>
</section>)}
<section className="rounded-2xl bg-[#EBF6FD] p-6 text-sm text-[#5A7A8A]"><h2 className="mb-3 font-bold text-[#0D2137]">Quellen und Prüfstand</h2><p>Inhaltlich geprüft am 15.10.2026. Änderungen des Anbieters oder der Rechtslage sind möglich.</p><ul className="mt-3 space-y-2"><li><a className="text-[#0088CC] hover:underline" href="https://www.deutschepost.de/de/n/nachsendeservice.html">Deutsche Post: Produkt und Preise</a></li><li><a className="text-[#0088CC] hover:underline" href="https://www.deutschepost.de/de/n/nachsendeservice/haeufige-fragen.html">Deutsche Post: Fragen und Ausnahmen</a></li></ul></section>
<section className="rounded-2xl border border-slate-100 bg-white p-6"><h2 className="mb-4 text-lg font-bold text-[#0D2137]">Häufige Fragen</h2><FaqAccordion items={NACHSENDEAUFTRAG_FAQS} /></section>
<div className="rounded-2xl bg-[#EBF6FD] p-6 text-center"><p className="mb-4 font-bold text-[#0D2137]">Den eigenen Umzug vorbereiten</p><Link href="/rechner/" className="inline-flex rounded-full bg-[#FFCC00] px-8 py-3 font-bold text-[#0D2137]">Zum Umzugskosten-Rechner</Link></div>
</GuideLayout></>}
