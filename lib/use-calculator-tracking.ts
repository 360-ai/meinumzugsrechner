"use client";

import { useRef } from "react";
import { trackCalculatorEvent } from "./calculator-analytics";

export function useCalculatorTracking(mode: "quick" | "detail") {
  const started = useRef(false);
  const steps = useRef(new Set<number>());
  return (step?: number) => {
    if (!started.current) {
      started.current = true;
      trackCalculatorEvent("calculator_start", mode);
    }
    if (step && !steps.current.has(step)) {
      steps.current.add(step);
      trackCalculatorEvent("calculator_step", mode, step);
    }
  };
}
