/**
 * Line diagram: product at the centre of strategy, organisation and technology.
 * Pure SVG, no animation. Decorative text is repeated in the page copy, so the
 * figure carries a short accessible description.
 */
export const SystemsDiagram = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 400 360"
    role="img"
    aria-labelledby="systems-title"
    className={className}
    fill="none"
  >
    <title id="systems-title">Product sits where business strategy, organisation and technology connect</title>
    {/* outer connections */}
    <path d="M200 50 L60 290 L340 290 Z" stroke="#111827" strokeOpacity="0.18" strokeWidth="1.25" />
    {/* spokes to the centre */}
    <path d="M200 50 L200 200 M60 290 L200 200 M340 290 L200 200" stroke="#111827" strokeOpacity="0.45" strokeWidth="1.25" strokeDasharray="3 5" />
    {/* secondary nodes along the edges suggest complexity */}
    {[
      [130, 170], [270, 170], [200, 290], [95, 230], [305, 230], [165, 110], [235, 110], [130, 290], [270, 290],
    ].map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#111827" fillOpacity="0.35" />
    ))}
    {/* main nodes */}
    <circle cx="200" cy="50" r="9" fill="#FAFAF7" stroke="#111827" strokeWidth="1.5" />
    <circle cx="60" cy="290" r="9" fill="#FAFAF7" stroke="#111827" strokeWidth="1.5" />
    <circle cx="340" cy="290" r="9" fill="#FAFAF7" stroke="#111827" strokeWidth="1.5" />
    <circle cx="200" cy="200" r="34" fill="#FAFAF7" />
    <image href="/lovable-uploads/logo-mark-128.webp" x="168" y="168" width="64" height="64" />
    <g fontFamily="Manrope, sans-serif" fontSize="13" fontWeight="600" fill="#111827" textAnchor="middle">
      <text x="200" y="26">Strategy</text>
      <text x="60" y="322">Organisation</text>
      <text x="340" y="322">Technology</text>
      <text x="200" y="256">Product</text>
    </g>
  </svg>
);
