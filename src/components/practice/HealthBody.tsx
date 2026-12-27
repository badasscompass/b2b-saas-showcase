import type { ReactNode } from "react";

/**
 * Line figure for the startup health check. Each metric lights up the body part it is compared to.
 * The metric cards beside it hold the same information and work with keyboard and screen readers,
 * so the drawing itself is hidden from assistive technology.
 */
interface BodyMetric { id: string; kpi: string; analogy: string }

const CX = 220;
const MIRROR = `matrix(-1 0 0 1 ${CX * 2} 0)`;

/* Right half of the outline, top of the head to the inner leg; mirrored for the left half. */
const HALF =
  "M220 24 C240 24 250 40 249 62 C248 80 239 91 234 97 C232 104 233 112 237 117 C245 126 262 128 276 133 C292 138 298 152 300 170 " +
  "C303 192 309 212 312 232 C317 256 324 280 329 302 C334 314 336 328 332 340 C329 348 321 347 319 338 C317 328 314 318 312 308 " +
  "C304 286 296 262 291 240 C286 222 280 204 276 188 C275 208 270 228 266 244 C264 262 270 280 274 298 C280 326 279 360 273 392 " +
  "C270 414 268 428 270 446 C274 474 268 504 260 532 C258 546 262 554 270 562 C276 570 270 576 258 576 L240 576 " +
  "C234 574 236 562 238 550 C238 524 234 500 236 474 C238 456 236 440 234 424 C231 394 227 360 220 322";
const both = (d: string) => (<><path d={d} /><path d={d} transform={MIRROR} /></>);

interface Part { x: number; y: number; side: "left" | "right"; shape: ReactNode }

const PARTS: Record<string, Part> = {
  ltv: { x: 220, y: 60, side: "right", shape: both("M220 34 C234 34 241 45 240 58 C239 68 231 72 220 72 Z") },
  margin: { x: 194, y: 164, side: "left", shape: both("M226 146 C238 142 252 156 256 176 C260 196 258 208 250 210 C240 211 230 206 227 198 C225 180 224 160 226 146 Z") },
  nrr: { x: 228, y: 188, side: "right", shape: <path d="M228 206 C214 196 209 188 212 180 C215 173 224 173 228 180 C232 173 241 173 244 180 C247 188 242 196 228 206 Z" /> },
  churn: { x: 150, y: 206, side: "left", shape: both("M286 160 C294 166 299 184 302 206 C304 220 300 226 295 218 C288 204 281 186 280 172 C280 164 282 158 286 160 Z") },
  cac: { x: 222, y: 238, side: "right", shape: <path d="M222 214 C225 226 240 232 239 247 C238 259 230 264 221 264 C211 264 203 258 204 246 C205 238 211 236 212 228 C216 231 218 234 219 237 C223 230 223 222 222 214 Z" /> },
  mrr: { x: 220, y: 292, side: "left", shape: both(HALF) },
  payback: { x: 252, y: 372, side: "right", shape: both("M250 326 C264 326 272 346 270 370 C268 392 262 412 253 414 C245 412 239 392 236 370 C234 346 238 326 250 326 Z") },
};
/* Body mass covers the whole figure, so it goes underneath the other parts. */
const ORDER = ["mrr", "margin", "nrr", "cac", "churn", "payback", "ltv"];
const EASE = "transition-all duration-300 motion-reduce:transition-none";

export const HealthBody = ({ metrics, active, onPreview, onSelect }: {
  metrics: BodyMetric[];
  active: string | null;
  onPreview: (id: string) => void;
  onSelect: (id: string) => void;
}) => (
  <svg viewBox="-14 8 498 584" className="block h-auto w-full select-none overflow-visible" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="health-brand" gradientUnits="userSpaceOnUse" x1="140" y1="24" x2="300" y2="576">
        <stop offset="0%" stopColor="#EA3E3A" />
        <stop offset="55%" stopColor="#F4A42C" />
        <stop offset="100%" stopColor="#FCC00C" />
      </linearGradient>
    </defs>

    <g fill="#FFFFFF" stroke="#111827" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">{both(HALF)}</g>

    {ORDER.map((id) => {
      const on = active === id;
      const whole = id === "mrr";
      return (
        <g
          key={id}
          fill={on ? "url(#health-brand)" : "#111827"}
          stroke={whole ? "none" : on ? "#111827" : "#6B7280"}
          strokeWidth={on ? 1.25 : 1}
          strokeLinejoin="round"
          className={EASE}
          style={{ fillOpacity: on ? (whole ? 0.55 : 0.9) : whole ? 0 : 0.04 }}
        >
          {PARTS[id].shape}
        </g>
      );
    })}

    {metrics.map(({ id, kpi, analogy }) => {
      const { x, y, side } = PARTS[id];
      const on = active === id;
      const right = side === "right";
      const edge = right ? 344 : 96;
      return (
        <g key={id} className="cursor-pointer" onPointerEnter={(e) => e.pointerType === "mouse" && onPreview(id)} onClick={() => onSelect(id)}>
          {/* generous target: from the body part out to its label */}
          <rect x={right ? x - 14 : -14} y={y - 17} width={right ? 484 - x + 14 : x + 28} height="34" fill="transparent" />
          <line x1={x} y1={y} x2={edge} y2={y} stroke="#111827" strokeWidth={on ? 1.5 : 1} className={EASE} style={{ strokeOpacity: on ? 0.9 : 0.25 }} />
          {on && <circle cx={x} cy={y} r="8" fill="#EA3E3A" className="origin-center opacity-40 [transform-box:fill-box] motion-safe:animate-ping motion-reduce:hidden" />}
          <circle cx={x} cy={y} r="5" fill={on ? "#D02E2A" : "#FFFFFF"} stroke={on ? "#D02E2A" : "#111827"} strokeWidth="1.5" className={EASE} style={{ r: on ? 7 : 5 }} />
          <text x={right ? edge + 6 : edge - 6} y={y + 1} textAnchor={right ? "start" : "end"} fontFamily="Manrope, sans-serif" fill="#111827" className={EASE} style={{ opacity: !active || on ? 1 : 0.7 }}>
            <tspan fontWeight="700" className="text-[18px] sm:text-[16px]">{kpi === "Payback Period" ? "Payback" : kpi}</tspan>
            <tspan x={right ? edge + 6 : edge - 6} dy="16" fontSize="12" className="hidden sm:inline" fill={on ? "#D02E2A" : "#4B5563"} fontWeight="600">{analogy}</tspan>
          </text>
        </g>
      );
    })}
  </svg>
);
