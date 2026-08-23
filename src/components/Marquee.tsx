const GLYPHS = ["×", "//", "■", "»", "▮"];

export function Marquee({
  items,
  className = "",
  speed = "animate-marquee",
  /** Degrees of lean. Non-zero bands bleed past the viewport so the edges never show. */
  tilt = 0,
  glyph,
}: {
  items: string[];
  className?: string;
  speed?: string;
  tilt?: number;
  glyph?: string;
}) {
  const row = [...items, ...items];

  const band = (
    <div className={`group relative flex overflow-hidden border-y-2 border-ink ${className}`}>
      {[0, 1].map((dup) => (
        <div
          key={dup}
          className={`flex shrink-0 ${speed} group-hover:[animation-play-state:paused]`}
          aria-hidden={dup === 1}
        >
          {row.map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-3 whitespace-nowrap px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.2em]"
            >
              {item}
              <span className="opacity-70">{glyph ?? GLYPHS[i % GLYPHS.length]}</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );

  if (!tilt) return band;

  // Rotating a full-width band exposes its corners — overshoot the viewport to hide them.
  return (
    <div className="relative overflow-hidden py-3">
      <div className="-mx-[6vw] w-[112vw]" style={{ transform: `rotate(${tilt}deg)` }}>
        {band}
      </div>
    </div>
  );
}
