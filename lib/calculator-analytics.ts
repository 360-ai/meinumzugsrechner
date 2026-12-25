type Mode = "quick" | "detail";
type Event = "calculator_start" | "calculator_step" | "calculator_validation_error" | "calculator_submit" | "calculator_result";
export const ACTIONS = ["result_pdf", "guide_pdf", "offer_mail", "guide_calculator"] as const;
export const TOOLS = ["carton", "truck", "clearance", "compare", "moving_day"] as const;
export type Action = (typeof ACTIONS)[number];
export type Tool = (typeof TOOLS)[number];
type TrackerWindow = Window & { umami?: { track: (name: string, data: Record<string, string | number>) => unknown } };

/** Sendet nur feste Kategorien. Abschaltbar mit NEXT_PUBLIC_CALCULATOR_EVENTS=false. */
function send(name: string, data: Record<string, string | number>): void {
  if (process.env.NEXT_PUBLIC_CALCULATOR_EVENTS === "false" || typeof window === "undefined") return;
  if (!["meinumzugsrechner.de", "www.meinumzugsrechner.de"].includes(window.location.hostname)) return;
  try {
    // Never pass forms, field values, errors, prices or identifiers to the tracker.
    const pending = (window as TrackerWindow).umami?.track(name, data);
    if (pending && typeof (pending as Promise<unknown>).catch === "function") {
      void (pending as Promise<unknown>).catch(() => undefined);
    }
  } catch {
    // Analytics must never interrupt the page, even when blocked or unavailable.
  }
}

export function trackAction(action: Action): void {
  if (ACTIONS.includes(action)) send(action, {});
}

export function trackToolUse(tool: Tool): void {
  if (TOOLS.includes(tool)) send("tool_use", { tool });
}

export function trackCalculatorEvent(event: Event, mode: Mode, step?: number): void {
  if (!["calculator_start", "calculator_step", "calculator_validation_error", "calculator_submit", "calculator_result"].includes(event)) return;
  if (mode !== "quick" && mode !== "detail") return;
  const data: Record<string, string | number> = { mode };
  if (mode === "detail" && Number.isInteger(step) && step! >= 1 && step! <= 6) data.step = step!;
  send(event, data);
}
