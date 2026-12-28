import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { useHolidaySeason } from "@/hooks/useHolidaySeason";

/**
 * Seasonal extra: turns the hero triangle into a Christmas tree. Shows from 1 December to 6 January, once per visit,
 * and leaves by itself (20 seconds after it is first seen) or with its button. Purely decorative: clicks pass through to the diagram.
 * To remove it for good, delete this file, its use in SystemsDiagram.tsx, and useHolidaySeason with its use in Home.tsx.
 */
const VISIBLE_MS = 20_000;
const FADE_MS = 700;
const KEY = "holidayOverlaySeen";

/* Browsers that block site data throw on access; the overlay then simply shows again. */
const seen = () => { try { return sessionStorage.getItem(KEY) === "1"; } catch { return false; } };
const markSeen = () => { try { sessionStorage.setItem(KEY, "1"); } catch { /* shows again next time */ } };

const COLOURS = ["#EA3E3A", "#FCC00C", "#2F8F5B", "#F4A42C"];
/* Garlands hang between the two sides of the triangle: apex 182,44 and base 46-318,350. */
const side = (y: number) => (136 * (y - 44)) / 306;
const GARLANDS = [100, 137, 174].map((y) => {
  const r = side(y);
  const sag = 8 + r * 0.16;
  const n = Math.round(r / 11) + 2;
  return {
    path: `M${182 - r} ${y} Q182 ${y + sag * 2} ${182 + r} ${y}`,
    bulbs: Array.from({ length: n }, (_, i) => {
      const t = (i + 0.5) / n;
      return { x: 182 - r + 2 * r * t, y: y + 4 * sag * t * (1 - t) + 4 };
    }),
  };
});
/* Lights along the two sides, clear of the tagline outside them. */
const SIDE_BULBS = [-1, 1].flatMap((s) => [225, 255, 285, 315].map((y) => ({ x: 182 + s * side(y), y })));
const BULBS = [...GARLANDS.flatMap((g) => g.bulbs), ...SIDE_BULBS];
const FLAKES = Array.from({ length: 22 }, (_, i) => ({
  x: (i * 83) % 356 + 4, r: 1.4 + (i % 3) * 0.7, delay: -((i * 1.7) % 11), time: 8 + (i % 5) * 1.3,
}));
const star = (r: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const d = i % 2 ? r * 0.58 : r;
    return `${182 + d * Math.cos(a)},${44 + d * Math.sin(a)}`;
  }).join(" ");

const Gift = ({ x, w, h, fill, ribbon }: { x: number; w: number; h: number; fill: string; ribbon: string }) => (
  <g transform={`translate(${x} ${349 - h})`}>
    <path d={`M${w / 2} 0 q-9 -10 -10 -3 q1 4 10 3 q9 -10 10 -3 q-1 4 -10 3`} stroke={ribbon} strokeWidth="1.75" />
    <rect width={w} height={h} rx="1.5" fill={fill} />
    <path d={`M${w / 2} 0V${h} M0 ${h * 0.4}H${w}`} stroke={ribbon} strokeWidth="2.5" />
  </g>
);

const CSS = `
.holiday{animation:holiday-in .7s ease-out both}
.holiday[data-leaving]{opacity:0;transition:opacity ${FADE_MS}ms ease-in;animation:none}
.holiday-bulb{animation:holiday-glow 2.8s ease-in-out infinite}
.holiday-flake{animation:holiday-fall linear infinite}
@keyframes holiday-in{from{opacity:0}}
@keyframes holiday-glow{50%{opacity:.55}}
@keyframes holiday-fall{0%{transform:translate(0,-10px);opacity:0}12%{opacity:1}50%{transform:translate(9px,195px)}85%{opacity:1}100%{transform:translate(0,400px);opacity:0}}
@media (prefers-reduced-motion:reduce){.holiday,.holiday-bulb{animation:none}.holiday[data-leaving]{transition:none}.holiday-flake{display:none}}
`;

export const HolidayOverlay = () => {
  const [state, setState] = useState<"off" | "on" | "leaving">("off");

  const season = useHolidaySeason();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (season && !seen()) setState("on");
  }, [season]);

  /* On phones the tree sits below the first screen, so the countdown waits until it has been seen. */
  useEffect(() => {
    if (state !== "on" || !ref.current) return;
    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      timer = window.setTimeout(() => setState("leaving"), VISIBLE_MS);
    }, { threshold: 0.4 });
    observer.observe(ref.current);
    return () => { observer.disconnect(); window.clearTimeout(timer); };
  }, [state]);

  useEffect(() => {
    if (state !== "leaving") return;
    markSeen();
    const timer = window.setTimeout(() => setState("off"), FADE_MS);
    return () => window.clearTimeout(timer);
  }, [state]);

  if (state === "off") return null;
  return (
    <div ref={ref} className="holiday pointer-events-none absolute inset-0" data-leaving={state === "leaving" ? "" : undefined}>
      <style>{CSS}</style>
      <svg viewBox="0 0 364 396" className="block h-auto w-full" fill="none" aria-hidden="true">
        {FLAKES.map((f, i) => (
          <circle key={i} className="holiday-flake" cx={f.x} cy="0" r={f.r} fill="#A9BCCD" style={{ animationDuration: `${f.time}s`, animationDelay: `${f.delay}s` }} />
        ))}
        {GARLANDS.map((g) => <path key={g.path} d={g.path} stroke="#2F8F5B" strokeWidth="2" strokeLinecap="round" />)}
        {BULBS.map((b, i) => (
          <circle key={i} className="holiday-bulb" cx={b.x} cy={b.y} r="4" fill={COLOURS[i % COLOURS.length]} style={{ animationDelay: `${-(i % 4) * 0.7}s` }} />
        ))}
        <Gift x={112} w={24} h={20} fill="#D02E2A" ribbon="#FCC00C" />
        <Gift x={140} w={18} h={14} fill="#2F8F5B" ribbon="#FAFAF7" />
        <Gift x={222} w={26} h={17} fill="#F4A42C" ribbon="#D02E2A" />
        <polygon points={star(20)} fill="#FCC00C" stroke="#F4A42C" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <button
        type="button"
        onClick={() => setState("leaving")}
        aria-label="Happy holidays! Remove the decoration"
        className="pointer-events-auto absolute -top-9 left-1/2 inline-flex -translate-x-1/2 whitespace-nowrap lg:left-auto lg:right-0 lg:top-0 lg:translate-x-0 items-center gap-1.5 rounded-full border border-[#E5E5E5] bg-white px-3 py-1.5 font-manrope text-xs font-semibold text-[#404040] hover:border-brand-red hover:text-brand-action focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A1A]"
      >
        Happy holidays
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
};
