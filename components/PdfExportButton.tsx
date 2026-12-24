"use client";

import { trackAction } from "@/lib/calculator-analytics";
import { getExportSections } from "@/lib/export-summary";
import { describeVolume } from "@/lib/move-logistics";
import type { CalculateResult, UmzugFormData } from "@/lib/types";
import { useState } from "react";

type Props = {
  form: UmzugFormData;
  result: CalculateResult;
};

function pdfFilename(form: UmzugFormData): string {
  const city = (form.buildingA.stadtOrt || "umzug")
    .toLowerCase()
    .replace(/[^a-z0-9äöüß-]+/gi, "-")
    .replace(/^-|-$/g, "");
  const date = form.summary.quickEstimate ? "schnellschaetzung" : form.distance.umzugsdatum || "termin-offen";
  return `meinumzugsrechner-${date}-${city || "umzug"}.pdf`;
}

export function PdfExportButton({ form, result }: Props) {
  const [failed, setFailed] = useState(false);

  const download = async () => {
    setFailed(false);
    // Erst beim Klick laden: die PDF-Bibliothek ist groß.
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 48;
    const maxWidth = pageWidth - margin * 2;
    let y = margin;

    const ensureSpace = (height = 18) => {
      if (y + height <= pageHeight - margin) return;
      doc.addPage();
      y = margin;
    };

    const addText = (text: string, options: { size?: number; bold?: boolean; gap?: number } = {}) => {
      const size = options.size ?? 10;
      const lineHeight = size + 5;
      doc.setFont("helvetica", options.bold ? "bold" : "normal");
      doc.setFontSize(size);
      const wrapped = doc.splitTextToSize(text, maxWidth) as string[];
      ensureSpace(wrapped.length * lineHeight);
      doc.text(wrapped, margin, y);
      y += wrapped.length * lineHeight + (options.gap ?? 0);
    };

    const addSection = (title: string) => {
      y += 16;
      // Keep the heading with the first lines of its section.
      ensureSpace(85);
      doc.setDrawColor(0, 136, 204);
      doc.line(margin, y - 16, pageWidth - margin, y - 16);
      addText(title, { size: 13, bold: true, gap: 4 });
    };

    const money = (value: number) => `${value.toLocaleString("de-DE")} EUR`;
    const volume = describeVolume(result.meta.volumenM3Schaetzung);

    addText("meinumzugsrechner.de: Ihr Umzug im Überblick", { size: 16, bold: true, gap: 8 });
    addText("Unverbindlicher Richtwert, kein Angebot. Dieses PDF wurde in Ihrem Browser erzeugt.", {
      size: 10,
      gap: 8,
    });

    addSection("Preisrahmen und Rechengrößen");
    addText(`Preisrahmen: ${money(result.korridorUnten)} bis ${money(result.korridorOben)}`, { bold: true });
    if (result.modelNotice) addText(result.modelNotice, { size: 10, gap: 8 });
    addText(`Region: ${result.regionName}`);
    addText(`Volumen: rund ${Math.round(result.meta.volumenM3Schaetzung)} m³`);
    if (form.summary.quickEstimate) addText(`Karton-Richtwert: ${volume.cartonRange}`);
    addText(`Fahrzeug-Richtwert: ${volume.vehicleLabel}`);
    addText(`Team: ${result.meta.helfer} Personen, Be- und Entladen rund ${result.meta.zeitStunden.toLocaleString("de-DE")} Stunden`);

    if (result.meta.fahrzeitStunden !== undefined) addText(`Fahrzeit hin und zurück: rund ${result.meta.fahrzeitStunden.toLocaleString("de-DE")} Stunden`);

    for (const section of getExportSections(form)) {
      addSection(section.title);
      section.lines.forEach((line) => addText(line));
    }

    addSection("Hinweis für Angebotsanfragen");
    addText("Fragen Sie zwei bis drei Umzugsunternehmen mit denselben Angaben an. Verbindlich ist erst deren schriftliches Angebot.");

    doc.save(pdfFilename(form));
    trackAction("result_pdf");
  };

  return (
    <span className="inline-flex flex-col items-center">
      <button
        type="button"
        onClick={() => void download().catch(() => setFailed(true))}
        className="touch-target rounded-full bg-[#FFCC00] px-6 py-2.5 text-sm font-bold text-[#0D2137]"
      >
        Als PDF speichern
      </button>
      {failed && <span role="alert" className="mt-2 text-xs text-red-700">PDF konnte nicht erstellt werden. Bitte erneut versuchen.</span>}
    </span>
  );
}
