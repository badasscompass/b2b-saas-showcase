import { useState } from "react";
import { diagram, site, type DiagramKey } from "@/content/site";
import { HolidayOverlay } from "@/components/practice/HolidayOverlay";

/**
 * Hero diagram: product at the centre of strategy, organisation and technology.
 * Pointing at, focusing or tapping a point highlights its connections and explains it below.
 * The drawing is decorative SVG; real buttons sit on top of it, so it works with keyboard and touch.
 */
const W = 364;
const H = 396;
const CENTRE = { x: 182, y: 236 };
const OUTER: { key: DiagramKey; x: number; y: number; labelY: number }[] = [
  { key: "strategy", x: 182, y: 44, labelY: 20 },
  { key: "organisation", x: 46, y: 350, labelY: 382 },
  { key: "technology", x: 318, y: 350, labelY: 382 },
];
/* Small points along the outer edges suggest complexity. */
const EDGE_POINTS = OUTER.flatMap((a, i) => {
  const b = OUTER[(i + 1) % OUTER.length];
  return [0.25, 0.5, 0.75].map((t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }));
});
/* The tagline, in order: Emerge links organisation and technology, Engage links organisation
   and strategy, Evolve links strategy and technology. It runs clockwise from the base. */
const SIDE_ANGLE = (Math.atan2(306, 136) * 180) / Math.PI;
const SIDES = [
  { x: 182, y: 371, rotate: 0 },
  { x: 104, y: 192.5, rotate: -SIDE_ANGLE },
  { x: 260, y: 192.5, rotate: SIDE_ANGLE },
];
const HIT = [
  ...OUTER.map((n) => ({ key: n.key, x: n.x, y: (n.y + n.labelY) / 2, w: 104, h: 64 })),
  { key: "product" as DiagramKey, x: CENTRE.x, y: CENTRE.y + 14, w: 96, h: 112 },
];
const EASE = "transition-all duration-300 motion-reduce:transition-none";

export const SystemsDiagram = ({ className = "" }: { className?: string }) => {
  const [hovered, setHovered] = useState<DiagramKey | null>(null);
  const [selected, setSelected] = useState<DiagramKey | null>(null);
  const active = hovered ?? selected;
  const lit = (key: DiagramKey) => active === key || active === "product";
  const labelOpacity = (key: DiagramKey) => (!active || lit(key) || key === "product" ? 1 : 0.45);

  return (
    <div className={className} role="group" aria-label={diagram.label}>
      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="diagram-brand" gradientUnits="userSpaceOnUse" x1="46" y1="44" x2="318" y2="350">
              <stop offset="0%" stopColor="#EA3E3A" />
              <stop offset="55%" stopColor="#F4A42C" />
              <stop offset="100%" stopColor="#FCC00C" />
            </linearGradient>
          </defs>
          <path d={`M${OUTER.map((n) => `${n.x} ${n.y}`).join(" L")} Z`} stroke="#1A1A1A" strokeOpacity="0.18" strokeWidth="1.25" />
          {EDGE_POINTS.map((p) => <circle key={`${p.x}-${p.y}`} cx={p.x} cy={p.y} r="3" fill="#1A1A1A" fillOpacity="0.35" />)}
          <g fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="600" letterSpacing="0.04em" fill="#D02E2A" textAnchor="middle">
            {SIDES.map((side, i) => <text key={site.tagline[i]} transform={`translate(${side.x} ${side.y}) rotate(${side.rotate})`}>{site.tagline[i]}</text>)}
          </g>
          {OUTER.map((n) => (
            <g key={n.key}>
              <path d={`M${n.x} ${n.y} L${CENTRE.x} ${CENTRE.y}`} stroke="#1A1A1A" strokeOpacity="0.45" strokeWidth="1.25" strokeDasharray="3 5" />
              <path d={`M${n.x} ${n.y} L${CENTRE.x} ${CENTRE.y}`} stroke="url(#diagram-brand)" strokeWidth="3" strokeLinecap="round" className={EASE} style={{ opacity: lit(n.key) ? 1 : 0 }} />
              <circle cx={n.x} cy={n.y} fill={lit(n.key) ? "#D02E2A" : "#FAFAF7"} stroke={lit(n.key) ? "#D02E2A" : "#1A1A1A"} strokeWidth="1.5" className={EASE} style={{ r: active === n.key ? 12 : 9 }} r="9" />
            </g>
          ))}
          <circle cx={CENTRE.x} cy={CENTRE.y} r="42" fill="#FAFAF7" />
          <image
            href="/lovable-uploads/logo-mark-128.webp" x={CENTRE.x - 38} y={CENTRE.y - 38} width="76" height="76"
            className="transition-transform duration-500 ease-out motion-reduce:transition-none"
            style={{ transformOrigin: `${CENTRE.x}px ${CENTRE.y}px`, transform: active === "product" ? "scale(1.12)" : undefined }}
          />
          <g fontFamily="Manrope, sans-serif" fontSize="13" fontWeight="700" fill="#1A1A1A" textAnchor="middle">
            {OUTER.map((n) => <text key={n.key} x={n.x} y={n.labelY} className={EASE} style={{ opacity: labelOpacity(n.key) }}>{diagram.points[n.key].name}</text>)}
            <text x={CENTRE.x} y={CENTRE.y + 62}>{diagram.points.product.name}</text>
          </g>
        </svg>
        {HIT.map((h) => (
          <button
            key={h.key}
            type="button"
            aria-label={diagram.points[h.key].name}
            onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(h.key)}
            onPointerLeave={() => setHovered(null)}
            onFocus={() => setSelected(h.key)}
            onBlur={() => setSelected(null)}
            onClick={() => setSelected(h.key)}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1A1A1A]"
            style={{ left: `${(h.x / W) * 100}%`, top: `${(h.y / H) * 100}%`, width: `${(h.w / W) * 100}%`, height: `${(h.h / H) * 100}%` }}
          />
        ))}
        <HolidayOverlay />
      </div>
      {/* Fixed height, so the page doesn't move as the text changes. */}
      <p aria-live="polite" className="mx-auto mt-6 min-h-[4.5rem] max-w-sm text-center font-manrope text-sm leading-relaxed text-[#404040]">
        {active ? (
          <><span className="font-bold text-[#1A1A1A]">{diagram.points[active].name}.</span> {diagram.points[active].text}</>
        ) : diagram.intro}
      </p>
    </div>
  );
};
