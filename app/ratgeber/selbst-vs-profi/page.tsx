import type { Metadata } from "next";
import Link from "next/link";
import { GuideLayout } from "@/components/GuideLayout";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { pageCanonical } from "@/lib/site";
import { webPageAndFaqSchema } from "@/lib/schema";
import { SELBST_VS_PROFI_FAQS } from "@/lib/tool-faq";
import type { GuideSection } from "@/lib/generateGuidePdf";
const TITLE="Selbst umziehen oder Umzugsfirma beauftragen?";
const DESC="Eigenregie und Umzugsfirma vergleichen: eigene Kosten erfassen, Leistungsumfang abstimmen und Zeit, Haftung sowie Organisation getrennt beurteilen.";
const PATH="/ratgeber/selbst-vs-profi/";
export const metadata:Metadata={title:TITLE+' | meinumzugsrechner.de',description:DESC,...pageCanonical(PATH),openGraph:{title:TITLE,description:DESC,url:PATH,type:'article'}};
const sections:GuideSection[]=[
  {
    "heading": "Was Sie miteinander vergleichen sollten",
    "items": [
      {
        "label": "Gleicher Umfang",
        "text": "Listen Sie auf, welche Möbel und Kartons transportiert werden und wer packt, trägt und montiert. Vergleichen Sie Angebote nur für denselben Leistungsumfang."
      },
      {
        "label": "Geld und Zeit getrennt",
        "text": "Erfassen Sie bezahlte Leistungen als Geldbeträge. Planen Sie Ihre eigene Arbeitszeit und die Verfügbarkeit Ihrer Helfer daneben. Ein freier Tag ist kein automatisch anfallender Rechnungsbetrag."
      }
    ]
  },
  {
    "heading": "Kosten für den Selbstumzug erfassen",
    "items": [
      {
        "label": "Fahrzeug",
        "text": "Rechnen Sie mit dem konkreten Mietangebot: alle Miettage, Kilometerpakete, Mehrkilometer und vereinbarte Zusatzkosten. Kraftstoff oder Ladekosten für alle Fahrten ergänzen."
      },
      {
        "label": "Material und Hilfe",
        "text": "Notieren Sie Verpackung, gemietete Hilfsmittel, vereinbarte Helfervergütung und Verpflegung. Prüfen Sie außerdem Parkorganisation, Versicherung und mögliche Übernachtungen."
      },
      {
        "label": "Keine Pauschalpreise",
        "text": "Holen Sie die Preise für Ihren Termin und Ihre Strecke ein. Der Kostenvergleich auf dieser Website summiert Ihre eigenen Einträge und vergleicht sie auf Wunsch mit einem Firmenangebot."
      }
    ]
  },
  {
    "heading": "Wann welche Organisation passt",
    "items": [
      {
        "label": "Eigenregie prüfen",
        "text": "Sind Fahrzeug, geeignete Helfer, Hilfsmittel und ausreichend Zeit verfügbar? Prüfen Sie Zugänge, schwere Gegenstände sowie zulässige Fahrzeugbeladung vor der Buchung."
      },
      {
        "label": "Firma anfragen",
        "text": "Wenn Tragewege, Zeitfenster oder sperrige Gegenstände die eigene Planung erschweren, lassen Sie den konkreten Auftrag von einer Firma einschätzen. Eine feste Zimmerzahl oder Kilometergrenze entscheidet das nicht."
      },
      {
        "label": "Leistungen aufteilen",
        "text": "Sie können etwa selbst packen und den Transport beauftragen. Lassen Sie sich beide Varianten anbieten und schriftlich festhalten, wer welche Arbeiten übernimmt."
      }
    ]
  },
  {
    "heading": "Haftung und Versicherung unterscheiden",
    "items": [
      {
        "label": "Gesetzliche Grenzen",
        "text": "Eine Firma ersetzt nicht automatisch jeden Schaden vollständig. § 451e HGB begrenzt die Haftung bei Verlust oder Beschädigung grundsätzlich auf 620 Euro je benötigtem Kubikmeter Laderaum. Ausnahmen und die Umstände des Einzelfalls sind zu prüfen."
      },
      {
        "label": "Eigene Arbeiten",
        "text": "Selbst verpackte oder selbst verladene Gegenstände können besondere Haftungsfragen auslösen. § 451d HGB nennt unter anderem ungenügende Verpackung und Verladen durch den Absender als mögliche Ausschlussgründe. Das bedeutet keinen pauschalen Haftungsausschluss für jeden selbst gepackten Karton."
      },
      {
        "label": "Vor Auftrag klären",
        "text": "Fragen Sie nach Haftungsumfang, Ausschlüssen und möglicher zusätzlicher Transportversicherung. Bei Hilfe durch Freunde klären Sie den Schutz mit dem jeweiligen Versicherer; setzen Sie ihn nicht voraus."
      }
    ]
  },
  {
    "heading": "Vor der Entscheidung abhaken",
    "items": [
      {
        "label": "Angebote",
        "text": "Gesamtpreis inklusive Umsatzsteuer, Zuschläge, Leistungsumfang und Termin schriftlich festhalten."
      },
      {
        "label": "Durchführung",
        "text": "Zuständigkeiten, verfügbare Helfer, Fahrzeug, Zugänge und Zeitreserve planen. Bei schwierigen Gegenständen vorab fachkundige Hilfe einholen."
      },
      {
        "label": "Vergleich",
        "text": "Geldbetrag, eigene Arbeitszeit und organisatorische Belastung nebeneinander betrachten. Der niedrigere Geldbetrag allein entscheidet nicht, welche Lösung zu Ihnen passt."
      }
    ]
  },
  {
    "heading": "Quellen und Prüfstand",
    "items": [
      {
        "label": "Geprüft am 15.10.2026",
        "text": "Haftungshöchstbetrag: https://www.gesetze-im-internet.de/hgb/__451e.html"
      },
      {
        "label": "Besondere Ausschlussgründe",
        "text": "https://www.gesetze-im-internet.de/hgb/__451d.html"
      }
    ]
  }
];
export default function Page(){return <>
<JsonLd id="ld-selbst-vs-profi-faq" data={webPageAndFaqSchema({path:PATH,title:TITLE,description:DESC,faqs:SELBST_VS_PROFI_FAQS})} />
<GuideLayout title={TITLE} category="ratgeber" categoryLabel="Ratgeber" sections={sections} articleSeo={{path:PATH,description:DESC}}>
<p className="text-sm leading-relaxed text-[#5A7A8A]">{DESC}</p><p><Link href="/vergleich/" className="font-medium text-[#0088CC] hover:underline">Eigene Kosten und Firmenangebot vergleichen →</Link></p>
{sections.filter(s=>!s.heading.startsWith('Quelle')).map(section=><section key={section.heading} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm" style={{borderLeft:'4px solid #0088CC'}}>
<h2 className="mb-3 text-lg font-bold text-[#0D2137]">{section.heading}</h2>
<ul className="space-y-3 text-sm leading-relaxed text-[#5A7A8A]">{section.items.map(item=><li key={item.label}><strong className="text-[#0D2137]">{item.label}: </strong>{item.text}</li>)}</ul>
</section>)}
<section className="rounded-2xl bg-[#EBF6FD] p-6 text-sm text-[#5A7A8A]"><h2 className="mb-3 font-bold text-[#0D2137]">Quellen und Prüfstand</h2><p>Inhaltlich geprüft am 15.10.2026. Änderungen des Anbieters oder der Rechtslage sind möglich.</p><ul className="mt-3 space-y-2"><li><a className="text-[#0088CC] hover:underline" href="https://www.gesetze-im-internet.de/hgb/__451e.html">§ 451e HGB: Haftungshöchstbetrag</a></li><li><a className="text-[#0088CC] hover:underline" href="https://www.gesetze-im-internet.de/hgb/__451d.html">§ 451d HGB: Besondere Ausschlussgründe</a></li></ul></section>
<section className="rounded-2xl border border-slate-100 bg-white p-6"><h2 className="mb-4 text-lg font-bold text-[#0D2137]">Häufige Fragen</h2><FaqAccordion items={SELBST_VS_PROFI_FAQS} /></section>
<div className="rounded-2xl bg-[#EBF6FD] p-6 text-center"><p className="mb-4 font-bold text-[#0D2137]">Den eigenen Umzug vorbereiten</p><Link href="/rechner/" className="inline-flex rounded-full bg-[#FFCC00] px-8 py-3 font-bold text-[#0D2137]">Zum Umzugskosten-Rechner</Link></div>
</GuideLayout></>}
