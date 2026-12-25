import { EinfacherRechnerForm } from "@/components/EinfacherRechnerForm";

const PROMISES = ["Ohne Anmeldung", "Keine Telefonnummer, keine E-Mail", "Ihre Angaben gehen an keine Firma"];

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden" style={{ backgroundColor: "#0D2137" }}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: "url('/herohintergrund.webp')", backgroundSize: "cover", backgroundPosition: "center 30%", opacity: 0.35 }}
      />
      <div className="relative z-10 mx-auto grid max-w-5xl items-center gap-8 px-4 py-8 sm:px-6 md:grid-cols-2 md:gap-12 md:py-16">
        <div>
          <h1
            className="font-black uppercase leading-[0.95] tracking-tight text-white"
            style={{ fontFamily: '"Arial Black", Impact, sans-serif', fontSize: "clamp(1.75rem, 4.6vw, 3.1rem)" }}
          >
            <span className="block">Umzugskosten</span>
            <span className="block">berechnen.</span>
            <span className="block" style={{ color: "#FFCC00" }}>Ohne Spam.</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/90 md:text-lg">
            Fünf Angaben, und Sie sehen, womit Sie bei einer Umzugsfirma rechnen können. Ganz ohne Anfrage und kostenlos.
          </p>
          <ul className="mt-5 hidden space-y-2 text-sm text-white/90 md:block">
            {PROMISES.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <svg viewBox="0 0 24 24" fill="none" stroke="#FFCC00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 flex-shrink-0" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <EinfacherRechnerForm />
      </div>
    </section>
  );
}
