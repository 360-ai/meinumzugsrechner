import type { Metadata } from "next";
import Link from "next/link";
import { GuideLayout } from "@/components/GuideLayout";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { pageCanonical } from "@/lib/site";
import { webPageAndFaqSchema } from "@/lib/schema";
import { UMZUGSHELFER_FAQS } from "@/lib/tool-faq";
import type { GuideSection } from "@/lib/generateGuidePdf";
const TITLE="Umzugshelfer: Kosten, Mindestlohn und Organisation";
const DESC="Umzugshilfe planen: Beschäftigung und Firmenauftrag unterscheiden, Leistungsumfang vergleichen und Haftung vorab klären.";
const PATH="/ratgeber/umzugshelfer/";
export const metadata:Metadata={title:TITLE+' | meinumzugsrechner.de',description:DESC,...pageCanonical(PATH),openGraph:{title:TITLE,description:DESC,url:PATH,type:'article'}};
const sections:GuideSection[]=[
  {
    "heading": "Welche Hilfe passt zum Umzug?",
    "items": [
      {
        "label": "Freundschaftshilfe",
        "text": "Besprechen Sie Aufgaben, Verfügbarkeit und Grenzen vorab. Klären Sie auch, was bei Schäden oder Ausfällen passieren soll."
      },
      {
        "label": "Bezahlte Hilfe",
        "text": "Unterscheiden Sie ein Beschäftigungsverhältnis von einem Auftrag an ein selbstständiges Unternehmen. Der Name „studentischer Helfer“ sagt allein nichts über den rechtlichen Status oder den Gesamtpreis aus."
      },
      {
        "label": "Firmenangebot",
        "text": "Lassen Sie Helferzahl, Stundenansatz, Mindestdauer, Anfahrt, Material, Umsatzsteuer und Zusatzleistungen im Angebot getrennt ausweisen. Ein Endkundenpreis ist nicht dasselbe wie der Stundenlohn eines Beschäftigten."
      }
    ]
  },
  {
    "heading": "Mindestlohn und Preisvergleich",
    "items": [
      {
        "label": "2026",
        "text": "Der allgemeine gesetzliche Mindestlohn beträgt 13,90 Euro brutto je Zeitstunde für Arbeitnehmer, soweit keine gesetzliche Ausnahme greift."
      },
      {
        "label": "Ab 1. Januar 2027",
        "text": "Der allgemeine gesetzliche Mindestlohn steigt auf 14,60 Euro brutto je Zeitstunde."
      },
      {
        "label": "Angebote vergleichen",
        "text": "Ein Agentur- oder Firmenpreis kann weitere Kosten enthalten. Vereinbaren Sie den Leistungsumfang vorab; vergleichen Sie keine Nettolöhne mit vollständigen Dienstleistungspreisen."
      }
    ]
  },
  {
    "heading": "Haftung und Versicherung vorher klären",
    "items": [
      {
        "label": "Keine pauschale Zusage",
        "text": "Aus Freundschaftshilfe folgt weder automatisch Haftungsfreiheit noch Versicherungsschutz. Fragen Sie den jeweiligen Versicherer konkret nach Gefälligkeitsschäden, Ausschlüssen und Selbstbeteiligung."
      },
      {
        "label": "Bei Firmen",
        "text": "Lassen Sie sich erklären, welche Haftung und welcher zusätzliche Versicherungsschutz für den konkreten Auftrag gelten. „Versichert“ allein beschreibt den Umfang nicht."
      }
    ]
  },
  {
    "heading": "Den Umzugstag organisieren",
    "items": [
      {
        "label": "Aufgaben verteilen",
        "text": "Legen Sie fest, wer die Beladung koordiniert und wer an Auszugs- und Einzugsort ansprechbar ist. Planen Sie Erreichbarkeit und Pausen ein."
      },
      {
        "label": "Inventar vorbereiten",
        "text": "Kartons beschriften, Wege freihalten und Werkzeug sowie Schutzmaterial bereitlegen. Sperrige Gegenstände vorab mit den Helfern oder dem Unternehmen besprechen."
      },
      {
        "label": "Verpflegung",
        "text": "Wasser und Essen bereitstellen. Vereinbarte Auslagen und Vergütung vorab klären, damit am Umzugstag keine Missverständnisse entstehen."
      }
    ]
  },
  {
    "heading": "Quelle und Prüfstand",
    "items": [
      {
        "label": "BMAS, geprüft am 15.10.2026",
        "text": "https://www.bmas.de/DE/Arbeit/Arbeitsrecht/Mindestlohn/Informationen-zum-Mindestlohn/informationen-zum-mindestlohn-deutsch.html"
      }
    ]
  }
];
export default function Page(){return <>
<JsonLd id="ld-umzugshelfer-faq" data={webPageAndFaqSchema({path:PATH,title:TITLE,description:DESC,faqs:UMZUGSHELFER_FAQS})} />
<GuideLayout title={TITLE} category="ratgeber" categoryLabel="Ratgeber" sections={sections} articleSeo={{path:PATH,description:DESC}}>
<p className="text-sm leading-relaxed text-[#5A7A8A]">{DESC}</p>
{sections.filter(s=>!s.heading.startsWith('Quelle')).map(section=><section key={section.heading} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm" style={{borderLeft:'4px solid #0088CC'}}>
<h2 className="mb-3 text-lg font-bold text-[#0D2137]">{section.heading}</h2>
<ul className="space-y-3 text-sm leading-relaxed text-[#5A7A8A]">{section.items.map(item=><li key={item.label}><strong className="text-[#0D2137]">{item.label}: </strong>{item.text}</li>)}</ul>
</section>)}
<section className="rounded-2xl bg-[#EBF6FD] p-6 text-sm text-[#5A7A8A]"><h2 className="mb-3 font-bold text-[#0D2137]">Quellen und Prüfstand</h2><p>Inhaltlich geprüft am 15.10.2026. Änderungen des Anbieters oder der Rechtslage sind möglich.</p><ul className="mt-3 space-y-2"><li><a className="text-[#0088CC] hover:underline" href="https://www.bmas.de/DE/Arbeit/Arbeitsrecht/Mindestlohn/Informationen-zum-Mindestlohn/informationen-zum-mindestlohn-deutsch.html">BMAS: Gesetzlicher Mindestlohn</a></li></ul></section>
<section className="rounded-2xl border border-slate-100 bg-white p-6"><h2 className="mb-4 text-lg font-bold text-[#0D2137]">Häufige Fragen</h2><FaqAccordion items={UMZUGSHELFER_FAQS} /></section>
<div className="rounded-2xl bg-[#EBF6FD] p-6 text-center"><p className="mb-4 font-bold text-[#0D2137]">Den eigenen Umzug vorbereiten</p><Link href="/rechner/" className="inline-flex rounded-full bg-[#FFCC00] px-8 py-3 font-bold text-[#0D2137]">Zum Umzugskosten-Rechner</Link></div>
</GuideLayout></>}
