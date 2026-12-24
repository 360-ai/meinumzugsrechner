"use client";

import { getExportSections } from "@/lib/export-summary";
import { describeVolume } from "@/lib/move-logistics";
import type { CalculateResult, UmzugFormData } from "@/lib/types";
import { jsPDF } from "jspdf";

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
  const download = () => {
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

    addText("meinumzugsrechner.de - Angebotsvorlage / Richtwert", { size: 16, bold: true, gap: 8 });
    addText("Unverbindlicher Orientierungswert. Diese PDF wurde lokal im Browser erzeugt; es werden keine Umzugsdaten auf unseren Servern gespeichert.", {
      size: 10,
      gap: 8,
    });

    addSection("Preisrahmen und technische Schätzgrößen");
    addText(`Preiskorridor: ${money(result.korridorUnten)} bis ${money(result.korridorOben)}`, { bold: true });
    if (result.modelNotice) addText(`Modellhinweis: ${result.modelNotice}`, { size: 10, gap: 8 });
    addText(`Region: ${result.regionName} | Mindestauftrag ab ${money(result.mindestauftrag)}`);
    addText(`Volumen: ca. ${result.meta.volumenM3Schaetzung.toLocaleString("de-DE")} m³`);
    if (form.summary.quickEstimate) addText(`Karton-Richtwert: ${volume.cartonRange}`);
    addText(`Fahrzeug-Richtwert: ${volume.vehicleLabel}`);
    addText(`Geschätzte Personenminuten: ${result.meta.gesamtMinuten} | Helfer: ${result.meta.helfer} | Teamzeit ohne Fahrzeit: ca. ${result.meta.zeitStunden} h`);

    if (result.meta.kalkulationsStunden !== undefined) addText(`Für den Preis angesetzte Teamzeit: ${result.meta.kalkulationsStunden} h (Mindestansatz: ${result.meta.mindestzeitStunden} h)`);

    for (const section of getExportSections(form)) {
      addSection(section.title);
      section.lines.forEach((line) => addText(line));
    }

    addSection("Hinweis für Angebotsanfragen");
    addText("Diese Zusammenfassung ist als strukturierte Vorbereitung für Umzugsunternehmen gedacht. Verbindlich ist erst das individuelle Angebot nach Prüfung durch das Unternehmen.");

    doc.save(pdfFilename(form));
  };

  return (
    <button
      type="button"
      onClick={download}
      className="touch-target rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-primary hover:bg-slate-50"
    >
      PDF herunterladen
    </button>
  );
}
