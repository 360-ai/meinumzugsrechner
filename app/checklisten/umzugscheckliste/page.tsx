import { FaqAccordion } from "@/components/FaqAccordion";
import { GuideLayout } from "@/components/GuideLayout";
import { JsonLd } from "@/components/JsonLd";
import { UmzugschecklisteClient } from "@/components/UmzugschecklisteClient";
import { webPageAndFaqSchema } from "@/lib/schema";
import { pageCanonical } from "@/lib/site";
import type { Metadata } from "next";
import { Suspense } from "react";

const PAGE_TITLE = "Vollständige Umzugscheckliste 2027: 50 Aufgaben von A bis Z";
const PAGE_DESC =
  "Die komplette Umzugscheckliste mit 50 Aufgaben in 7 Phasen, von der Kündigung bis zur Ummeldung. Zum Abhaken, Ihr Fortschritt wird gespeichert.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  keywords: ["Umzugscheckliste", "Umzug Checkliste PDF", "Umzug planen Liste"],
  ...pageCanonical("/checklisten/umzugscheckliste/"),
  openGraph: {
    title: "Vollständige Umzugscheckliste 2027: 50 Aufgaben von A bis Z",
    description: PAGE_DESC,
    url: "/checklisten/umzugscheckliste/",
    type: "article",
    publishedTime: "2026-05-02T00:00:00Z",
  },
};

const FAQS = [
  {
    question: "Wann muss ich mich nach einem Umzug ummelden?",
    answer:
      "Die Ummeldung beim Einwohnermeldeamt ist gesetzlich vorgeschrieben und muss in den meisten Bundesländern innerhalb von 14 Tagen nach dem Einzug erfolgen, in einigen bereits innerhalb einer Woche. Mitbringen: Personalausweis oder Reisepass sowie die Wohnungsgeberbestätigung vom Vermieter. Wer die Frist versäumt, riskiert ein Bußgeld.",
  },
  {
    question: "Was ist ein Nachsendeauftrag und wie lange dauert er?",
    answer:
      "Der Nachsendeauftrag der Deutschen Post leitet Post von der alten an die neue Adresse weiter. Die reguläre Laufzeit beträgt sechs Monate. Aktuelle Preise und Leistungsgrenzen nennt die Deutsche Post. Spätestens fünf Werktage vor dem gewünschten Beginn bestellen. Online buchbar unter deutschepost.de. Er überbrückt die Zeit, bis alle Adressänderungen wirksam sind.",
  },
  {
    question: "Welche Stellen müssen bei einem Umzug unbedingt informiert werden?",
    answer:
      "Pflichtmäßig: Einwohnermeldeamt (gesetzlich), Finanzamt, KFZ-Zulassungsstelle bei Landkreiswechsel. Dringend empfohlen: Arbeitgeber, alle Banken und Kreditkartenunternehmen, Kranken- und Hausratversicherung, Rentenversicherung, Beitragsservice, Deutsche Post (Nachsendeauftrag), Internet- und Telefonanbieter sowie Strom- und Gasanbieter.",
  },
  {
    question: "Wie lange hat der alte Vermieter Zeit, die Kaution zurückzuzahlen?",
    answer:
      "Gesetzlich gibt es keine starre Frist, aber die Rechtsprechung akzeptiert üblicherweise bis zu 6 Monate nach Mietende. Innerhalb dieser Zeit darf der Vermieter berechtigte Forderungen (Schäden, Betriebskostenabrechnung) verrechnen. Schriftliche Anforderung der Kaution nach dem Auszug empfohlen, bei unberechtigten Abzügen kann man schriftlich widersprechen.",
  },
  {
    question: "Muss ich das KFZ nach einem Umzug ummelden?",
    answer:
      "Ja, wenn man in einen anderen Landkreis zieht. Das Fahrzeug muss bei der neuen Zulassungsstelle umgemeldet werden, und es gibt in der Regel ein neues Kennzeichen. Mitbringen: Fahrzeugschein, Personalausweis, eVB-Nummer der KFZ-Versicherung. Die Versicherung muss zudem über den neuen Wohnort informiert werden, da sich die Regionalklasse ändern kann.",
  },
  {
    question: "Was tun, wenn man vergisst, eine Adresse zu ändern?",
    answer:
      "Dafür ist der Nachsendeauftrag der Deutschen Post die erste Absicherung. Zusätzlich hilft es, eine Liste aller Stellen zu führen, die eine Adresse haben. Besonders häufig vergessen werden: Online-Shops, Streamingdienste mit Rechnungsadresse, Abonnements, ADAC, Bibliotheksausweise, Vereinsmitgliedschaften und Behörden wie die Rentenversicherung.",
  },
];

const sections = FAQS.map((f) => ({ heading: f.question, items: [{ label: "", text: f.answer }] }));

export default function UmzugschecklistePage() {
  const faqLd = webPageAndFaqSchema({
    path: "/checklisten/umzugscheckliste/",
    title: PAGE_TITLE,
    description: PAGE_DESC,
    faqs: FAQS,
  });

  return (
    <>
      <JsonLd id="ld-umzugscheckliste-faq" data={faqLd} />
      <GuideLayout
        title="Vollständige Umzugscheckliste: 50 Aufgaben in 7 Phasen"
        category="checklisten"
        categoryLabel="Checklisten"
        sections={sections}
        articleSeo={{
          path: "/checklisten/umzugscheckliste/",
          description: PAGE_DESC,
        }}
      >
        <div className="space-y-10">

          {/* Intro */}
          <div className="border-t border-line pt-8">
            <h2 className="mb-4 text-xl font-bold text-ink sm:text-2xl">Die vollständige Liste, nicht die komprimierte</h2>
            <p className="leading-relaxed text-muted">
              Diese Checkliste deckt alle 7 Phasen eines Umzugs ab: von der Kündigung 8 Wochen vorher bis zur Ummeldung nach dem Einzug.
              Der Fortschritt wird automatisch im Browser gespeichert. Sie können jederzeit weitermachen.
              Drucken über den Button oben rechts.
            </p>
          </div>

          {/* Interaktive Checkliste */}
          <Suspense fallback={<p className="py-12 text-center text-muted">Lädt…</p>}>
            <UmzugschecklisteClient />
          </Suspense>

          {/* Häufig vergessene Punkte */}
          <div className="border-t border-line pt-8">
            <h2 className="mb-4 text-xl font-bold text-ink sm:text-2xl">Diese 6 Punkte werden am häufigsten vergessen</h2>
            <ul className="space-y-2">
              {[
                { label: "Nachsendeauftrag", text: "Muss mindestens 5 Werktage vor dem Umzug bestellt sein, nicht auf den letzten Tag warten." },
                { label: "Beitragsservice", text: "Wird oft erst Monate später bemerkt, wenn Mahnungen an die alte Adresse gehen." },
                { label: "Hausratversicherung anpassen", text: "Neue Fläche melden, sonst droht Unterversicherung im Schadensfall." },
                { label: "KFZ ummelden", text: "Bei Landkreiswechsel Pflicht. Versicherung informieren: Regionalklasse kann sich ändern." },
                { label: "Online-Shop-Adressen", text: "Amazon, Zalando, eBay & Co. die neue Standardadresse setzen, bevor das erste Paket weggeht." },
                { label: "Deutsche Rentenversicherung", text: "Wird von fast allen vergessen, obwohl relevant für spätere Rentenbescheide." },
              ].map((item) => (
                <li key={item.label} className="flex items-start gap-3 leading-relaxed text-muted">
                  <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-link" />
                  <span><strong className="text-ink">{item.label}:</strong> {item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* FAQ */}
          <section>
            <h2 className="mb-4 text-xl font-bold text-ink sm:text-2xl">Häufige Fragen</h2>
            <FaqAccordion items={FAQS} />
          </section>

          {/* CTA */}
          <div className="rounded-2xl bg-note p-5 text-sm text-ink">
            <strong>Umzugskosten noch nicht kalkuliert?</strong> Unser{" "}
            <a href="/rechner/" className="font-medium underline">kostenloser Rechner</a> zeigt, was ein Profi-Umzug in Ihrer Region realistisch kostet, ohne Datenweitergabe an Umzugsfirmen.
          </div>

        </div>
      </GuideLayout>
    </>
  );
}
