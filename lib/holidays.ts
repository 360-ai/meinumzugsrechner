/** Ostersonntag nach der Gaußschen Osterformel (gregorianischer Kalender). */
function easterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const g = Math.floor((8 * b + 13) / 25);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(year, month - 1, day));
}

/** Nur bundesweite Feiertage. Regionale Feiertage werden im Rechner nicht berücksichtigt. */
export function isNationwideHoliday(isoDate: string): boolean {
  if (["01-01", "05-01", "10-03", "12-25", "12-26"].includes(isoDate.slice(5))) return true;
  const year = Number(isoDate.slice(0, 4));
  if (!Number.isInteger(year)) return false;
  const easter = easterSunday(year).getTime();
  // Karfreitag, Ostermontag, Christi Himmelfahrt, Pfingstmontag
  return [-2, 1, 39, 50].some(
    (offset) => new Date(easter + offset * 86_400_000).toISOString().slice(0, 10) === isoDate,
  );
}
