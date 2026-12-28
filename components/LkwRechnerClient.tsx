"use client";

import {
  MAX_ROOM_SELECTION,
  describeRoomSelection,
  describeVolume,
  estimateTruckTrips,
} from "@/lib/move-logistics";
import Link from "next/link";
import { useState } from "react";
import { AmazonProducts } from "./AmazonProducts";

type InputMode = "zimmer" | "m3";

export function LkwRechnerClient() {
  const [mode, setMode] = useState<InputMode>("zimmer");
  const [zimmer, setZimmer] = useState(3);
  const [m3, setM3] = useState(28);

  const roomDescription = describeRoomSelection(zimmer);
  const volumen = mode === "zimmer" ? roomDescription.volumeM3 : m3;
  const vol = Math.max(1, volumen);
  const volumeDescription = describeVolume(vol);
  const truckTrips = estimateTruckTrips(vol);
  const roomMarks = [1, 3, 6, 9, 12, MAX_ROOM_SELECTION];

  return (
    <div className="space-y-8">
      <div
        className="border-t border-line pt-8"
      >
        <h2 className="mb-4 text-lg font-bold text-ink">Wie groß ist Ihr Umzug?</h2>

        <div className="mb-5 flex w-fit overflow-hidden rounded-xl border border-line">
          {(["zimmer", "m3"] as InputMode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className="px-4 py-2 text-sm font-medium transition-colors"
              style={{
                backgroundColor: mode === m ? "#0076B3" : "white",
                color: mode === m ? "white" : "#4A6572",
              }}
              type="button"
            >
              {m === "zimmer" ? "Nach Zimmern" : "Nach m³"}
            </button>
          ))}
        </div>

        {mode === "zimmer" ? (
          <div>
            <label className="mb-2 block text-sm font-medium text-ink">
              Anzahl Zimmer: <strong>{zimmer}</strong>
            </label>
            <input
              type="range"
              min={1}
              max={MAX_ROOM_SELECTION}
              step={1}
              value={zimmer}
              onChange={(e) => setZimmer(Number(e.target.value))}
              className="w-full accent-link"
            />
            <div className="mt-1 flex justify-between text-xs text-muted">
              {roomMarks.map((mark) => (
                <span key={mark}>{mark === 1 ? "1 Zi." : mark}</span>
              ))}
            </div>
            <p className="mt-3 text-sm text-muted">
              Geschätztes Volumen:{" "}
              <strong className="text-ink">ca. {roomDescription.volumeM3} m³</strong>
            </p>
            <div className="mt-3 rounded-xl bg-soft p-4 text-sm">
              <p className="font-semibold text-ink">Typisch für: {roomDescription.example}</p>
              <p className="mt-1 text-muted">{roomDescription.details}</p>
            </div>
          </div>
        ) : (
          <div>
            <label className="mb-2 block text-sm font-medium text-ink">
              Volumen in m³: <strong>{m3}</strong>
            </label>
            <input
              type="range"
              min={5}
              max={80}
              step={1}
              value={m3}
              onChange={(e) => setM3(Number(e.target.value))}
              className="w-full accent-link"
            />
            <div className="mt-1 flex justify-between text-xs text-muted">
              <span>5 m³</span>
              <span>80 m³</span>
            </div>
          </div>
        )}

        <div className="mt-5 grid gap-3 text-sm sm:grid-cols-3">
          <div className="rounded-xl bg-soft p-3">
            <span className="block text-xs font-bold uppercase tracking-wide text-muted">Kartons</span>
            <span className="mt-1 block text-ink">{volumeDescription.cartonRange}</span>
          </div>
          <div className="rounded-xl bg-soft p-3">
            <span className="block text-xs font-bold uppercase tracking-wide text-muted">Wohnung</span>
            <span className="mt-1 block text-ink">{volumeDescription.bandLabel}</span>
          </div>
          <div className="rounded-xl bg-white p-3 ring-1 ring-line">
            <span className="block text-xs font-bold uppercase tracking-wide text-muted">Fahrzeug</span>
            <span className="mt-1 block text-ink">{volumeDescription.vehicleLabel}</span>
          </div>
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-lg font-bold text-ink">Wie viele Fahrten?</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {truckTrips.map(({ truck, fahrten, fitsOneTrip }) => {
            return (
              <div
                key={truck.name}
                className="rounded-2xl border p-5"
                style={{
                  borderColor: fitsOneTrip ? "#22c55e" : "#D3E3EC",
                  backgroundColor: fitsOneTrip ? "#f0fdf4" : "white",
                }}
              >
                <div className="mb-3 flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-ink">{truck.name}</h3>
                    <p className="text-xs text-muted">
                      {truck.label} · max. {truck.m3} m³
                    </p>
                    <p className="text-xs text-muted">{truck.example}</p>
                  </div>
                  <span
                    className="flex-shrink-0 rounded-full px-2 py-0.5 text-xs font-bold text-white"
                    style={{ backgroundColor: truck.fsk === "B" ? "#15803D" : "#B45309" }}
                  >
                    FS {truck.fsk}
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black" style={{ color: fitsOneTrip ? "#15803D" : "#0076B3" }}>
                    {fahrten}x
                  </span>
                  <span className="text-sm text-muted">
                    {fahrten === 1 ? "Fahrt reicht aus" : "Fahrten nötig"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-bold text-ink">Ladung sichern und Möbel schützen</h2>
        <p className="mb-4 text-sm leading-relaxed text-muted">
          Fragen Sie beim Vermieter nach, ob Gurte und Decken dabei sind. Falls nicht, planen Sie beides vor der Fahrt ein.
        </p>
        <AmazonProducts products={["spanngurte", "decken", "roller"]} place="lkw-rechner" />
      </div>

      <div
        className="border-t border-line pt-8"
      >
        <h2 className="mb-3 text-lg font-bold text-ink">Führerschein-Klassen</h2>
        <div className="space-y-2 text-sm text-muted">
          <p>
            <strong className="text-ink">Klasse B (PKW-Führerschein):</strong> Fahrzeuge bis
            3,5t, also Sprinter und kleine Transporter. Ausreichend für die meisten privaten Umzüge.
          </p>
          <p>
            <strong className="text-ink">Klasse C1:</strong> Fahrzeuge von 3,5t bis 7,5t.
            Auch der alte Führerschein Klasse 3 reicht dafür.
          </p>
          <p>
            <strong className="text-ink">Klasse C:</strong> Fahrzeuge über 7,5t.
            Nötig für den 12-Tonner. Den übernimmt meist eine Umzugsfirma.
          </p>
        </div>
        <p className="mt-3 text-xs text-muted">
          Tipp: Ohne C1 mehrere Fahrten mit einem Transporter bis 3,5t einplanen. Bei kurzer Strecke ist
          das oft die einfachste Lösung.
        </p>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-2xl bg-note p-5 sm:flex-row sm:items-center">
        <div>
          <p className="font-bold text-ink">Lieber Profis beauftragen?</p>
          <p className="text-sm text-muted">
            Berechnen Sie Ihren Preisrahmen, kostenlos und ohne Datenweitergabe.
          </p>
        </div>
        <Link
          href="/rechner/"
          className="inline-flex flex-shrink-0 items-center justify-center rounded-full px-6 py-2.5 font-bold text-ink transition-colors bg-yellow hover:bg-[#F2C200]"
        >
          Jetzt berechnen →
        </Link>
      </div>
    </div>
  );
}
