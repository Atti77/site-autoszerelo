/** Decorative drawing for the hero: a car on a workshop lift. Colors come from the theme. */
export function CarLift() {
  return (
    <svg viewBox="0 0 560 400" aria-hidden="true" className="w-full" fill="none">
      <defs>
        <radialGradient id="lift-glow">
          <stop offset="0" stopColor="var(--site-accent)" stopOpacity=".38" />
          <stop offset="1" stopColor="var(--site-accent)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="280" cy="250" rx="275" ry="150" fill="url(#lift-glow)" />

      {/* Lift */}
      <g className="fill-surface stroke-line-strong" strokeWidth="2">
        <rect x="52" y="60" width="22" height="300" rx="4" />
        <rect x="486" y="60" width="22" height="300" rx="4" />
        <rect x="34" y="352" width="58" height="12" rx="3" />
        <rect x="468" y="352" width="58" height="12" rx="3" />
        <rect x="44" y="232" width="38" height="44" rx="5" />
        <rect x="478" y="232" width="38" height="44" rx="5" />
      </g>
      <rect x="82" y="250" width="396" height="12" rx="3" className="fill-accent" />
      <path d="M10 365h540" className="stroke-line-strong" strokeWidth="2" strokeLinecap="round" />

      {/* Car */}
      <path
        d="M96 208c-4-20 0-36 16-42l60-12c26-34 54-54 92-56h74c34 0 60 20 84 54l38 8c18 5 24 20 22 44l-4 12h-36a40 40 0 0 0-80 0H212a40 40 0 0 0-80 0h-30z"
        className="fill-surface-muted stroke-primary"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M194 154c20-26 42-40 72-42h26v42zM306 112h30c26 0 46 16 64 42h-94z"
        className="fill-line stroke-primary"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M299 154v60M318 172h18" className="stroke-line-strong" strokeWidth="2" strokeLinecap="round" />
      <path d="M100 180h18M462 180h18" className="stroke-accent-strong" strokeWidth="6" strokeLinecap="round" />
      {[172, 402].map((x) => (
        <g key={x} className="stroke-primary" strokeWidth="3">
          <circle cx={x} cy="218" r="31" className="fill-background" />
          <circle cx={x} cy="218" r="16" className="fill-surface" />
          <path d={`M${x} 202v32M${x - 16} 218h32`} strokeWidth="2" />
        </g>
      ))}

      {/* Toolbox */}
      <g className="stroke-line-strong" strokeWidth="2">
        <path d="M262 322v-10h36v10" />
        <rect x="236" y="322" width="88" height="42" rx="4" className="fill-surface" />
        <path d="M236 338h88" />
        <path d="M272 338h16v8h-16z" className="fill-accent stroke-accent" />
      </g>
    </svg>
  );
}
