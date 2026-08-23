import { Link } from "react-router-dom";
import { profile, navLinks } from "../lib/data";
import { Marquee } from "./Marquee";
import { XMark, SlashRule } from "./ui";

const socials = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Email", href: `mailto:${profile.email}` },
];

export function Footer() {
  return (
    <footer className="mt-24">
      <Marquee
        items={["OPEN TO OPPORTUNITIES", "SYSTEMS ENGINEERING", "LET'S BUILD SOMETHING", "AI / ML", "DISTRIBUTED SYSTEMS"]}
        className="bg-sky"
        speed="animate-marquee-slow"
        tilt={-1.6}
      />
      <div className="grit relative overflow-hidden bg-navy text-cream">
        {/* oversized watermark — the name, cropped by the edge on purpose */}
        <span
          aria-hidden
          className="display pointer-events-none absolute -bottom-8 -right-6 select-none text-[7rem] leading-none text-stroke-cream opacity-[0.07] sm:text-[11rem]"
        >
          ZA
        </span>
        <div className="hatch-cream pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 -rotate-6 place-items-center border-2 border-cream bg-coral font-display text-lg font-900 text-ink shadow-brutal-cream">
                  Z
                </span>
                <span className="font-display text-lg font-900 uppercase tracking-tight">{profile.name}</span>
              </div>
              <p className="mt-4 max-w-xs font-mono text-sm leading-relaxed text-cream/70">
                Engineering things that hold up under load — and look good doing it.
              </p>
              <span className="sticker sticker-live mt-6 inline-flex -rotate-3 bg-mint text-ink shadow-brutal-cream">
                <span className="h-2 w-2 animate-blink bg-ink" />
                {profile.status}
              </span>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mustard">Sitemap</p>
              <SlashRule className="mt-2 w-20" color="#E5561F" />
              <ul className="mt-4 space-y-2">
                {navLinks.map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="inline-block font-mono text-sm uppercase tracking-wide text-cream/80 transition-all hover:translate-x-1 hover:text-coral"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mustard">Channels</p>
              <SlashRule className="mt-2 w-20" color="#E5561F" />
              <ul className="mt-4 space-y-2">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2 font-mono text-sm uppercase tracking-wide text-cream/80 transition-colors hover:text-coral"
                    >
                      <span className="text-coral transition-transform group-hover:translate-x-0.5">→</span>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="dotted mt-12 h-0.5 w-full opacity-20" />
          <div className="mt-6 flex flex-col items-start justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-cream/50 sm:flex-row sm:items-center">
            <span className="flex items-center gap-2.5">
              <XMark className="h-4 w-4 animate-swing" color="#C4922C" />
              © 2026 {profile.name} — Built for the chaos.
            </span>
            <span className="-rotate-2 border-2 border-cream/25 px-2 py-1">
              SYS_ID // {profile.systemId}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
