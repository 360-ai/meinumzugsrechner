type FaqItem = { question: string; answer: string };

/** Native Aufklapper: Antworten stehen immer im HTML und sind ohne JavaScript lesbar. */
export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="space-y-2">
      {items.map((item) => (
        <details
          key={item.question}
          className="group overflow-hidden rounded-2xl border border-slate-100 bg-[#FAFCFE] shadow-sm"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between px-6 py-4 text-sm font-bold text-[#0D2137] sm:text-base [&::-webkit-details-marker]:hidden">
            {item.question}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="ml-4 h-4 w-4 flex-shrink-0 text-[#0088CC] transition-transform duration-200 group-open:rotate-180"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </summary>
          <p className="border-t border-slate-100 px-6 pb-5 pt-3 text-sm leading-relaxed text-[#5A7A8A]">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
