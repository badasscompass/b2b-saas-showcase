import { ChevronDown } from "lucide-react";

/** Questions that open on click. Answers are always in the page, so search engines and in-page search can read them. */
export const Faq = ({ items }: { items: { q: string; a: string }[] }) => (
  <div>
    {items.map((f) => (
      <details key={f.q} className="group border-b border-[#E5E5E5]">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm py-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A1A] [&::-webkit-details-marker]:hidden">
          <h3 className="font-manrope text-base font-semibold">{f.q}</h3>
          <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
        </summary>
        <p className="pb-4 font-manrope leading-relaxed text-[#404040]">{f.a}</p>
      </details>
    ))}
  </div>
);
