import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { analyticsService } from "@/services/analyticsService";

export interface TabItem {
  key: string;
  label: string;
  content: ReactNode;
}

/* Progressive disclosure: one part at a time, as accessible tabs numbered {prefix}.1, .2, .3.
   Inactive panels stay in the page (hidden), so search engines and in-page search still find the text. */
export const NumberedTabs = ({
  id, label, prefix, items, page, event, panelClassName = "pt-6", prominent = false,
}: {
  id: string;
  label: string;
  prefix?: string;
  items: TabItem[];
  page: string;
  event: string;
  panelClassName?: string;
  /** Larger, bold labels, for tabs that carry the brand tagline. */
  prominent?: boolean;
}) => {
  const [active, setActive] = useState(items[0].key);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const tid = (k: string) => `${id}-${k}`;

  const select = (k: string) => {
    setActive(k);
    analyticsService.trackEvent(event, { group: id, tab: k, page });
  };
  const onKey = (e: KeyboardEvent, i: number) => {
    const last = items.length - 1;
    const next = e.key === "ArrowRight" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0 : e.key === "End" ? last : -1;
    if (next < 0) return;
    e.preventDefault();
    select(items[next].key);
    refs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label={label} className="grid border-b border-[#E5E5E5]" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
        {items.map((t, i) => {
          const on = active === t.key;
          return (
            <button
              key={t.key}
              ref={(el) => (refs.current[i] = el)}
              id={`${tid(t.key)}-tab`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`${tid(t.key)}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => select(t.key)}
              onKeyDown={(e) => onKey(e, i)}
              className={`relative -mb-px flex flex-col items-start gap-1 px-1 pb-3 pt-1 text-left font-manrope text-sm font-semibold transition-colors sm:flex-row sm:items-baseline sm:gap-2 sm:px-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A1A] ${on ? "text-[#1A1A1A]" : "text-[#525252] hover:text-[#1A1A1A]"}`}
            >
              <span className={`font-editorial text-base font-medium ${on ? "text-brand-action" : "text-[#6B6B6B]"}`}>{prefix ? `${prefix}.${i + 1}` : i + 1}</span>
              <span className={prominent ? `text-xl font-bold leading-tight tracking-tight sm:text-[1.75rem] ${on ? "text-brand-action" : ""}` : "leading-snug"}>{t.label}</span>
              <span className={`absolute inset-x-0 bottom-0 h-[3px] ${on ? "brand-gradient-bg" : "bg-transparent"}`} aria-hidden="true" />
            </button>
          );
        })}
      </div>
      {items.map((t) => (
        <div
          key={t.key}
          id={`${tid(t.key)}-panel`}
          role="tabpanel"
          aria-labelledby={`${tid(t.key)}-tab`}
          hidden={active !== t.key}
          tabIndex={0}
          className={`${panelClassName} focus:outline-none`}
        >
          {t.content}
        </div>
      ))}
    </div>
  );
};
