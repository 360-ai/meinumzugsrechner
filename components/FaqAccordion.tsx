type FaqItem = { question: string; answer: string };

/** Native Aufklapper: Antworten stehen immer im HTML und sind ohne JavaScript lesbar. */
export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details
          key={item.question}
          className="group"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-base font-semibold text-ink hover:text-link [&::-webkit-details-marker]:hidden">
            {item.question}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="ml-4 h-4 w-4 flex-shrink-0 text-link transition-transform duration-200 group-open:rotate-180"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </summary>
          <p className="max-w-[65ch] pb-5 pr-8 leading-relaxed text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
