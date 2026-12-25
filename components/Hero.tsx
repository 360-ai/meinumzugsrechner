import { EinfacherRechnerForm } from "@/components/EinfacherRechnerForm";
import Image from "next/image";

const PROMISES = ["Ohne Anmeldung", "Keine Telefonnummer, keine E-Mail", "Ihre Angaben gehen an keine Firma"];

export function Hero() {
  return (
    <section className="bg-soft">
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-6 sm:px-6 md:grid-cols-2 md:gap-14 md:py-14 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h1 className="font-extrabold leading-[1.02] tracking-[-0.03em] text-ink" style={{ fontSize: "clamp(2rem, 5.2vw, 4rem)" }}>
              <span className="block">Umzugskosten</span>
              <span className="block">berechnen.</span>
              <span className="block text-link">Ohne Spam.</span>
            </h1>
            <Image src="/maskottchen.webp" alt="" width={760} height={713} priority className="-mr-1 w-28 flex-shrink-0 sm:w-40 md:hidden" />
          </div>
          <p className="mt-4 max-w-[30rem] text-lg leading-relaxed text-muted md:mt-5 md:text-xl">
            Fünf Angaben, und Sie sehen, womit Sie bei einer Umzugsfirma rechnen können. Ganz ohne Anfrage und kostenlos.
          </p>
          <div className="mt-5 hidden items-start gap-4 md:flex">
            <ul className="flex-1 space-y-3 pt-3 text-ink">
              {PROMISES.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mt-1 h-4 w-4 flex-shrink-0 text-link" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <Image src="/maskottchen.webp" alt="" width={760} height={713} priority className="w-44 flex-shrink-0 lg:w-64" />
          </div>
        </div>
        <EinfacherRechnerForm />
      </div>
    </section>
  );
}
