"use client";

import Image from "next/image";
import Link from "next/link";

const ShieldCheckIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4 flex-shrink-0"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <polyline points="9 12 11 14 15 10" />
  </svg>
);

export function Hero() {
  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: "#0D2137" }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "url('/herohintergrund.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
          opacity: 0.35,
        }}
      />

      <style>{`
        .hero-float {
          animation: hero-float 5s ease-in-out infinite;
          transform: translate3d(0, 0, 0);
          will-change: transform;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-float {
            animation: none !important;
            transform: none !important;
          }
        }

        @keyframes hero-float {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -14px, 0); }
        }
      `}</style>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 pb-16 pt-14 sm:px-6 md:flex-row md:items-center md:gap-12 md:pb-24 md:pt-20">
        <div className="min-w-0 flex-1 text-center md:text-left">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#7ED0FF]">
            Umzugskosten realistisch einordnen
          </p>
          <h1
            className="mt-3 font-black uppercase leading-[0.92] tracking-tight text-white"
            style={{ fontFamily: '"Arial Black", Impact, sans-serif', fontSize: "clamp(2.4rem, 6.5vw, 80px)" }}
          >
            <span className="block">Dein Umzug.</span>
            <span className="block whitespace-nowrap">Deine Kosten.</span>
            <span className="block">Deine Daten.</span>
            <span className="mt-1 block" style={{ color: "#FFCC00" }}>
              Kostenlos berechnet.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base text-white/80 md:mx-0 md:text-lg">
            Berechnen Sie online einen nachvollziehbaren Preisrahmen für Ihren Umzug in Deutschland
            — ohne Registrierung und ohne Datenweitergabe an Dritte.
          </p>

          <div className="mt-8 flex flex-col items-center gap-4 md:flex-row md:items-center">
            <Link
              href="/rechner/"
              className="touch-target inline-flex items-center justify-center rounded-full px-8 py-3 text-lg font-bold text-[#0D2137] shadow-lg transition-transform hover:scale-105 active:scale-95"
              style={{ backgroundColor: "#FFCC00" }}
            >
              Jetzt kostenlos berechnen →
            </Link>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-white/60 md:justify-start">
            {[
              "Keine Datenweitergabe",
              "Ohne Anmeldung",
              "Sofort Ergebnis",
            ].map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <ShieldCheckIcon />
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="relative flex w-[220px] flex-shrink-0 items-center justify-center md:w-[300px] lg:w-[360px]">
          <div className="hero-float">
            <Image
              src="/logo.webp"
              alt="meinumzugsrechner.de - Umzugskosten-Rechner ohne Datenweitergabe"
              width={400}
              height={400}
              className="w-full object-contain drop-shadow-2xl"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
}
