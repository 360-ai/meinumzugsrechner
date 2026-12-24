"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { EinfacherRechnerForm } from "./EinfacherRechnerForm";
import { RechnerForm } from "./RechnerForm";

const MODES = [
  { id: "einfach", title: "Schnell", text: "5 Angaben, 1 Minute" },
  { id: "detail", title: "Mit Möbelliste", text: "6 Schritte, genauer erfasst" },
] as const;

export function RechnerModeTabs() {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const mode = sp.get("mode") === "detail" ? "detail" : "einfach";

  return (
    <div className="space-y-5">
      <div role="group" aria-label="Rechenmodus" className="grid grid-cols-2 gap-2 rounded-2xl bg-[#EBF6FD] p-2">
        {MODES.map((m) => {
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              aria-pressed={active}
              onClick={() => router.push(`${pathname}?mode=${m.id}`, { scroll: false })}
              className={`rounded-xl px-3 py-3 text-left transition-colors ${active ? "bg-white shadow-sm" : "hover:bg-white/60"}`}
            >
              <span className={`block text-base font-bold ${active ? "text-[#0088CC]" : "text-[#0D2137]"}`}>{m.title}</span>
              <span className="block text-xs text-[#5A7A8A]">{m.text}</span>
            </button>
          );
        })}
      </div>
      {mode === "einfach" ? <EinfacherRechnerForm /> : <RechnerForm />}
    </div>
  );
}
