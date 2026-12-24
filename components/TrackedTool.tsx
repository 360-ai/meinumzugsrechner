"use client";

import { trackToolUse, type Tool } from "@/lib/calculator-analytics";
import { useRef, type ReactNode } from "react";

/** Meldet einmal je Seitenaufruf, dass ein Werkzeug benutzt wurde. Werte werden nie übertragen. */
export function TrackedTool({ tool, children }: { tool: Tool; children: ReactNode }) {
  const used = useRef(false);
  const report = () => {
    if (used.current) return;
    used.current = true;
    trackToolUse(tool);
  };
  return (
    <div
      className="contents"
      onChangeCapture={report}
      onClickCapture={(event) => {
        if ((event.target as Element).closest("button")) report();
      }}
    >
      {children}
    </div>
  );
}
