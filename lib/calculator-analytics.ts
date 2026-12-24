type Mode = "quick" | "detail";
type Event = "calculator_start" | "calculator_step" | "calculator_validation_error" | "calculator_submit" | "calculator_result";
type TrackerWindow = Window & { umami?: { track: (name: string, data: Record<string, string | number>) => unknown } };

// Explicit opt-in after deployment configuration and privacy information are reviewed.
export function trackCalculatorEvent(event: Event, mode: Mode, step?: number): void {
  if (process.env.NEXT_PUBLIC_CALCULATOR_EVENTS !== "true" || typeof window === "undefined") return;
  if (!["meinumzugsrechner.de", "www.meinumzugsrechner.de"].includes(window.location.hostname)) return;
  if (!["calculator_start", "calculator_step", "calculator_validation_error", "calculator_submit", "calculator_result"].includes(event)) return;
  if (mode !== "quick" && mode !== "detail") return;
  const data: Record<string, string | number> = { mode };
  if (mode === "detail" && Number.isInteger(step) && step! >= 1 && step! <= 6) data.step = step!;
  try {
    // Never pass forms, field values, errors, prices or identifiers to the tracker.
    const pending = (window as TrackerWindow).umami?.track(event, data);
    if (pending && typeof (pending as Promise<unknown>).catch === "function") {
      void (pending as Promise<unknown>).catch(() => undefined);
    }
  } catch {
    // Analytics must never interrupt a calculation, even when blocked or unavailable.
  }
}
