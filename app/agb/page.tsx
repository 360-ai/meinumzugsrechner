import { pageCanonical } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AGB",
  description:
    "Allgemeine Geschäftsbedingungen für die Nutzung des Umzugskosten-Rechners und zugehöriger Dienste.",
  ...pageCanonical("/agb/"),
  robots: { index: true, follow: true },
};

function Section({ num, title, children }: { num: string; title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line pt-6">
      <div className="mb-2 flex items-baseline gap-3">
        <span className="text-lg font-bold text-link">
          {num}
        </span>
        <h2 className="text-lg font-bold text-ink">{title}</h2>
      </div>
      <div className="leading-relaxed text-muted">{children}</div>
    </section>
  );
}

export default function AgbPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 pb-16 pt-10 sm:px-6">
      <h1 className="mb-1 text-3xl font-bold text-ink">Allgemeine Geschäftsbedingungen</h1>
      <p className="mb-8 text-sm text-muted">Stand: Dezember 2026</p>

      <div className="space-y-8">
        <Section num="1" title="Leistungsgegenstand">
          <p>
            meinumzugsrechner.de bietet eine <strong className="text-ink">kostenlose, unverbindliche
            Kostenschätzung</strong> (Preiskorridor) auf Basis Ihrer Angaben und einer internen Preismatrix.
            Es wird kein Umzug und kein Festpreis angeboten.
          </p>
        </Section>

        <Section num="2" title="Keine Datenweitergabe an Umzugsfirmen">
          <p>
            Eine Weitergabe Ihrer Umzugsdaten an Umzugsunternehmen zum Zweck der Kontaktaufnahme erfolgt
            nicht automatisch. Werbliche Partnerlinks können getrennt von Ihren Umzugseingaben angezeigt
            werden.
          </p>
        </Section>

        <Section num="3" title="Haftungsausschluss für Schätzungen">
          <p>
            Die Berechnung stellt einen <strong className="text-ink">Richtwert</strong> dar. Tatsächliche
            Marktpreise können abweichen (z. B. Saison, Verfügbarkeit, Zusatzleistungen vor Ort). Für Schäden
            aus der Nutzung der Schätzung haften wir nur bei Vorsatz und grober Fahrlässigkeit; im Übrigen
            nach gesetzlichen Vorschriften.
          </p>
        </Section>

        <Section num="4" title="Kostenlosigkeit / Finanzierung">
          <p>
            Die Nutzung des Rechners ist für Sie kostenlos. Die Website finanziert sich durch
            Affiliate-Links (Amazon Partnerprogramm) und gekennzeichnete Partnerlinks. Durch die
            Nutzung entstehen Ihnen keine Kosten.
          </p>
        </Section>

        <Section num="5" title="Nutzungsbedingungen">
          <p>
            Die Nutzung des Rechners ist für die Planung des eigenen Umzugs gestattet, privat oder für den eigenen Betrieb.
            Eine automatisierte Abfrage (Scraping, Bots) sowie ein Weiterverkauf der Ergebnisse sind
            untersagt.
          </p>
        </Section>

        <Section num="6" title="Affiliate / Werbung">
          <p>
            Partnerlinks können Provisionen generieren. Regionale Hinweise richten sich nach Bundesland und
            gewünschter Leistung; es liegt kein Vermittlungsvertrag mit Festpreischarakter vor.
          </p>
        </Section>
      </div>
    </div>
  );
}

