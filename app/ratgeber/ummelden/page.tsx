import type { Metadata } from "next";
import Link from "next/link";
import { GuideLayout } from "@/components/GuideLayout";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { pageCanonical } from "@/lib/site";
import { webPageAndFaqSchema } from "@/lib/schema";
import { UMMELDEN_FAQS } from "@/lib/tool-faq";
import type { GuideSection } from "@/lib/generateGuidePdf";
const TITLE="Ummelden nach dem Umzug: Unterlagen, Frist, Ablauf";
const DESC="Was brauchen Sie zum Ummelden? Ausweis und Wohnungsgeberbestätigung, dazu zwei Wochen Frist. Mit Ablauf, Online-Anmeldung und Fahrzeugadresse.";
const PATH="/ratgeber/ummelden/";
export const metadata:Metadata={title:TITLE+'',description:DESC,...pageCanonical(PATH),openGraph:{title:TITLE,description:DESC,url:PATH,type:'article'}};
const sections:GuideSection[]=[
  {
    "heading": "Was Sie zum Ummelden brauchen",
    "items": [
      {
        "label": "Ausweis",
        "text": "Personalausweis oder Reisepass von allen Personen, die umgemeldet werden (§ 23 BMG)."
      },
      {
        "label": "Wohnungsgeberbestätigung",
        "text": "Sie kommt vom Vermieter oder von der Person, die Ihnen die Wohnung überlässt. Der Mietvertrag ersetzt sie nicht. Ziehen Sie in Ihr eigenes Haus oder Ihre eigene Wohnung, fragen Sie die Behörde nach dem Formular für Eigentümer."
      },
      {
        "label": "Meldeschein",
        "text": "Viele Behörden füllen ihn mit Ihnen vor Ort aus, andere bieten ihn vorab als Formular an."
      },
      {
        "label": "Je nach Fall",
        "text": "Bei Familien oder Zuzug aus dem Ausland können Urkunden nötig sein, etwa Geburts- oder Heiratsurkunde. Die genaue Liste nennt Ihre Meldebehörde."
      }
    ]
  },
  {
    "heading": "Wohnsitz fristgerecht anmelden",
    "items": [
      {
        "label": "Reguläre Frist",
        "text": "Nach § 17 Absatz 1 Bundesmeldegesetz melden Sie sich innerhalb von zwei Wochen nach dem Einzug bei der Meldebehörde an. Diese Regel gilt bundesweit. Besondere Fälle wie weitere Wohnungen oder ein Zuzug aus dem Ausland mit der Behörde klären."
      },
      {
        "label": "Bestätigung fehlt",
        "text": "Verweigert der Wohnungsgeber die Bestätigung oder erhalten Sie diese nicht rechtzeitig, müssen Sie dies der Meldebehörde unverzüglich mitteilen (§ 19 Absatz 2 BMG). Warten Sie deshalb nicht einfach auf das Dokument."
      }
    ]
  },
  {
    "heading": "Online-Anmeldung prüfen",
    "items": [
      {
        "label": "Offizieller Dienst",
        "text": "Auf wohnsitzanmeldung.gov.de prüfen Sie die Verfügbarkeit für Ihren neuen Wohnort und die Voraussetzungen. Der Dienst ermöglicht die Anmeldung einer Haupt- oder alleinigen Wohnung nach einem Umzug innerhalb Deutschlands."
      },
      {
        "label": "Technik und Identität",
        "text": "Für den Online-Dienst benötigen Sie ein unterstütztes Nutzerkonto, etwa BundID, sowie einen geeigneten Ausweis mit aktivierter Online-Ausweisfunktion und PIN. Beachten Sie die aktuellen Hinweise zur AusweisApp und zum Lesegerät bzw. Smartphone."
      },
      {
        "label": "Wenn online nicht möglich",
        "text": "Klären Sie das Verfahren und einen Termin mit der zuständigen Meldebehörde. Bei Schwierigkeiten mit der Frist nehmen Sie frühzeitig Kontakt auf; eine Terminbuchung ist nicht mit der erledigten Anmeldung gleichzusetzen."
      }
    ]
  },
  {
    "heading": "Fahrzeugadresse aktualisieren",
    "items": [
      {
        "label": "Auch im selben Bezirk",
        "text": "Eine geänderte Halteranschrift muss bei einem zugelassenen Fahrzeug unverzüglich mitgeteilt werden. Das betrifft auch Umzüge innerhalb desselben Zulassungsbezirks (§ 15 FZV). Fragen Sie, ob Ihre Meldebehörde die Änderung mit erledigen kann."
      },
      {
        "label": "Kennzeichen behalten",
        "text": "Bei einem Wechsel des Zulassungsbezirks können Sie das bisherige Kennzeichen weiterführen. Die neue Zulassungsbehörde muss trotzdem informiert und die Zulassungsbescheinigung Teil I geändert werden."
      },
      {
        "label": "Unterlagen abgleichen",
        "text": "Prüfen Sie die Unterlagenliste der zuständigen Zulassungsbehörde für Ihren Fall. Reine Adressänderung, Kennzeichenwechsel und Halterwechsel sind unterschiedliche Vorgänge. Informieren Sie auch Ihre Fahrzeugversicherung."
      }
    ]
  },
  {
    "heading": "Weitere Adressänderungen organisieren",
    "items": [
      {
        "label": "Eigene Liste",
        "text": "Prüfen Sie Arbeitgeber, Banken, Versicherungen, Versorger, Beitragsservice, Abonnements und die für Sie zuständigen Leistungsstellen. Verlassen Sie sich nicht darauf, dass die Wohnsitzanmeldung alle Vertragspartner informiert."
      },
      {
        "label": "Nachsendung",
        "text": "Ein Nachsendeauftrag ersetzt weder die Wohnsitzanmeldung noch die Adressänderung bei Absendern. Prüfen Sie aktuelle Konditionen und ausgeschlossene Sendungen direkt bei der Deutschen Post."
      }
    ]
  },
  {
    "heading": "Quellen und Prüfstand",
    "items": [
      {
        "label": "Geprüft am 16.10.2026",
        "text": "Meldepflicht: https://www.gesetze-im-internet.de/bmg/__17.html"
      },
      {
        "label": "Unterlagen, geprüft am 25.12.2026",
        "text": "https://www.gesetze-im-internet.de/bmg/__23.html"
      },
      {
        "label": "Wohnungsgeber",
        "text": "https://www.gesetze-im-internet.de/bmg/__19.html"
      },
      {
        "label": "Online-Dienst",
        "text": "https://wohnsitzanmeldung.gov.de/"
      },
      {
        "label": "Fahrzeugdaten",
        "text": "https://www.gesetze-im-internet.de/fzv_2023/__15.html"
      }
    ]
  }
];
export default function Page(){return <>
<JsonLd id="ld-ummelden-faq" data={webPageAndFaqSchema({path:PATH,title:TITLE,description:DESC,faqs:UMMELDEN_FAQS})} />
<GuideLayout title={TITLE} category="ratgeber" categoryLabel="Ratgeber" sections={sections} articleSeo={{path:PATH,description:DESC}}>
<p className="leading-relaxed text-muted">{DESC}</p>
{sections.filter(s=>!s.heading.startsWith('Quelle')).map(section=><section key={section.heading} className="border-t border-line pt-8">
<h2 className="mb-4 text-xl font-bold text-ink sm:text-2xl">{section.heading}</h2>
<ul className="space-y-3 leading-relaxed text-muted">{section.items.map(item=><li key={item.label}><strong className="text-ink">{item.label}: </strong>{item.text}</li>)}</ul>
</section>)}
<section className="rounded-2xl bg-soft p-6 text-sm text-muted"><h2 className="mb-3 font-bold text-ink">Quellen und Prüfstand</h2><p>Inhaltlich geprüft am 16.10.2026, die Unterlagen am 25.12.2026. Änderungen des Verfahrens oder der Rechtslage sind möglich.</p><ul className="mt-3 space-y-2"><li><a href="https://www.gesetze-im-internet.de/bmg/__17.html" className="text-link hover:underline">§ 17 BMG: Meldefrist</a></li><li><a href="https://www.gesetze-im-internet.de/bmg/__23.html" className="text-link hover:underline">§ 23 BMG: Unterlagen und Meldeschein</a></li><li><a href="https://www.gesetze-im-internet.de/bmg/__19.html" className="text-link hover:underline">§ 19 BMG: Wohnungsgeberbestätigung</a></li><li><a href="https://wohnsitzanmeldung.gov.de/" className="text-link hover:underline">Offizielle elektronische Wohnsitzanmeldung</a></li><li><a href="https://www.gesetze-im-internet.de/fzv_2023/__15.html" className="text-link hover:underline">§ 15 FZV: Fahrzeugdaten ändern</a></li></ul></section>
<section className="border-t border-line pt-8"><h2 className="mb-4 text-xl font-bold text-ink sm:text-2xl">Häufige Fragen</h2><FaqAccordion items={UMMELDEN_FAQS} /></section>
<div className="rounded-2xl bg-soft p-6 text-center"><p className="mb-4 font-bold text-ink">Den eigenen Umzug vorbereiten</p><Link href="/rechner/" className="inline-flex rounded-full bg-yellow px-8 py-3 font-bold text-ink transition-colors hover:bg-[#F2C200]">Zum Umzugskosten-Rechner</Link></div>
</GuideLayout></>}
