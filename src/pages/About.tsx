import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Page, Container } from "../components/Layout";
import { Tag, Sticker, Reveal, XMark, SlashRule, Splat, FunkHeader, tiltBy } from "../components/ui";
import { riseItem, staggerParent } from "../components/motion";
import { profile, quickStats, capabilities, languages, accentBg } from "../lib/data";

export function About() {
  return (
    <Page>
      <Container className="py-12 sm:py-16">
        {/* ── HERO ──────────────────────────────────────── */}
        <motion.div variants={staggerParent} initial="hidden" animate="show">
          <motion.div variants={riseItem}>
            <Tag dot="bg-coral" className="text-ink/60">
              FILE_01 // PROFILE
            </Tag>
            <h1 className="glitch display relative mt-4 text-5xl sm:text-7xl">
              ABOUT <span className="italic text-rust">ME</span>
              <XMark className="absolute -top-2 left-[10.5rem] hidden h-9 w-9 animate-drift sm:block" color="#C7C1B2" />
            </h1>
            <SlashRule className="mt-4 w-40" color="#E5561F" />
            <p className="mt-5 max-w-2xl font-display text-xl font-700 leading-snug text-ink/80 sm:text-2xl">
              {profile.headline}
            </p>
          </motion.div>

          {/* identity + quick stats */}
          <div className="mt-10 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
            <motion.article variants={riseItem} className="taped tilt-l-sm">
              <div className="panel noise overflow-hidden shadow-stacked-sky">
              <div className="flex items-center justify-between border-b-2 border-ink bg-ink px-4 py-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream">
                  identity_card.dat
                </span>
                <span className="font-mono text-[10px] text-mint">● VERIFIED</span>
              </div>
              <div className="grid gap-6 p-6 sm:grid-cols-[auto_1fr]">
                <div className="relative grid h-40 w-40 shrink-0 -rotate-2 place-items-center overflow-hidden border-2 border-ink bg-steel shadow-brutal-sm">
                  <img
                    src={profile.photoSquare}
                    alt="Zoraiz Arshad"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <span className="absolute bottom-1.5 left-1.5 bg-ink/70 px-1 font-mono text-[9px] uppercase tracking-widest text-cream/90">
                    IMG_001
                  </span>
                </div>
                <div>
                  <Sticker className="sticker-live bg-coral text-ink" rotate={-4}>
                    ENGINEER
                  </Sticker>
                  <h2 className="display mt-3 text-3xl">{profile.name}</h2>
                  <p className="mt-2 font-mono text-sm leading-relaxed text-ink/75">
                    Computer Engineering student at {profile.school}, fascinated by the messy
                    space where hardware, distributed software, and human interfaces collide.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {["Researcher", "Builder", "Tinkerer"].map((r, i) => (
                      <Sticker
                        key={r}
                        className={`sticker-live ${["bg-mustard", "bg-sky", "bg-mint"][i]} text-ink`}
                        rotate={[-3, 2, -1.5][i]}
                      >
                        {r}
                      </Sticker>
                    ))}
                  </div>
                </div>
              </div>
              </div>
            </motion.article>

            <motion.aside variants={riseItem} className="panel halftone tilt-r-sm relative overflow-hidden bg-bubble p-6 text-ink shadow-brutal-coral">
              <Splat className="absolute -right-5 -top-5 h-20 w-20 animate-swing opacity-30" color="#E5561F" />
              <Tag className="relative text-ink/60">QUICK_STATS</Tag>
              <ul className="relative mt-5 space-y-4">
                {quickStats.map((s) => (
                  <li key={s.label} className="flex items-center justify-between border-b border-ink/20 pb-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/60">
                      {s.label}
                    </span>
                    <span className="font-display text-lg font-800">{s.value}</span>
                  </li>
                ))}
              </ul>
            </motion.aside>
          </div>
        </motion.div>

        {/* ── NARRATIVE / BIO ───────────────────────────── */}
        <Reveal className="mt-20">
          <FunkHeader label="BIO // THE_LONG_VERSION" title="THE" accentWord="STORY" ghost="02" />
        </Reveal>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.7fr_1fr]">
          {/* paragraphs */}
          <Reveal>
            <div className="panel tilt-l-sm space-y-5 p-7 shadow-brutal-mustard">
              {profile.bio.map((para, i) => (
                <p
                  key={i}
                  className={`font-mono text-sm leading-relaxed text-ink/80 ${
                    i === 0 ? "border-l-4 border-coral pl-4" : ""
                  }`}
                >
                  {para}
                </p>
              ))}
              <Link
                to="/experience"
                className="slash-link font-mono text-xs font-bold uppercase tracking-[0.16em] text-rust"
              >
                See where I have worked →
              </Link>
            </div>
          </Reveal>

          {/* education + facts side card */}
          <Reveal delay={0.08}>
            <div className="flex h-full flex-col gap-5">
              <div className="panel tilt-r-sm relative overflow-hidden bg-navy p-6 text-cream shadow-brutal-mint">
                <div className="hatch-cream pointer-events-none absolute inset-0 opacity-40" />
                <Tag className="relative text-mustard">EDUCATION</Tag>
                <h3 className="display mt-3 text-2xl leading-tight">
                  Computer Engineering
                </h3>
                <p className="mt-2 font-mono text-sm text-cream/75">{profile.school}</p>
                <div className="dotted my-5 h-0.5 w-full opacity-20" />
                <div className="space-y-2.5 font-mono text-[12px]">
                  <Row k="STANDING" v={profile.semester} />
                  <Row k="DEGREE" v="B.Sc. CE" />
                  <Row k="BASED IN" v={profile.location} />
                </div>
              </div>
              <div className="panel halftone tilt-l-sm relative overflow-hidden bg-sky p-6 text-ink shadow-brutal-bubble">
                <XMark className="absolute -right-3 -top-3 h-12 w-12 animate-swing" color="#C4922C" />
                <Tag className="relative text-ink/60">PHILOSOPHY</Tag>
                <p className="relative mt-3 font-display text-lg font-700 leading-snug">
                  Engineering as a blend of logic, performance, and scale.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* ── ENGINEERING PILLARS ───────────────────────── */}
        <Reveal className="mt-20">
          <FunkHeader label="CAPABILITY_MATRIX // 03 PILLARS" title="WHAT I" accentWord="BRING" ghost="03" />
          <p className="mt-4 max-w-xl font-mono text-sm text-ink/65">
            Three core pillars — each one wired to the projects that prove it out.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {capabilities.slice(0, 3).map((cap, i) => (
            <Reveal key={cap.id} delay={i * 0.08} className={i === 1 ? "md:mt-8" : ""}>
              <article
                className={`panel halftone flex h-full flex-col ${accentBg[cap.accent]} p-6 ${tiltBy(i, true)}`}
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 -rotate-6 place-items-center border-2 border-ink bg-cream font-mono text-sm font-bold shadow-brutal-sm">
                    0{i + 1}
                  </span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink/55">
                    {cap.hashtag}
                  </span>
                </div>
                <h3 className="display mt-5 text-2xl">{cap.title}</h3>
                <p className="mt-2 font-mono text-[13px] leading-relaxed text-ink/80">{cap.body}</p>

                {cap.related.length > 0 && (
                  <div className="mt-auto pt-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/45">
                      Proven in →
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {cap.related.map((r) => (
                        <Link
                          key={r.to}
                          to={r.to}
                          className="border-2 border-ink bg-cream px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wide shadow-brutal-sm transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-ink hover:text-cream"
                        >
                          {r.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        {/* ── COMMUNICATION PROTOCOLS ───────────────────── */}
        <Reveal className="mt-20">
          <div className="panel tilt-r-sm overflow-hidden shadow-brutal-sky">
            <div className="flex items-center justify-between border-b-2 border-ink bg-navy px-5 py-3">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-cream">
                Communication Protocols
              </span>
              <span className="font-mono text-[10px] text-mint">{languages.length} ACTIVE</span>
            </div>
            <div className="grid gap-6 p-6 sm:grid-cols-3">
              {languages.map((lang) => (
                <div key={lang.name}>
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-lg font-800">{lang.name}</span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-ink/55">
                      {lang.note}
                    </span>
                  </div>
                  <div className="mt-3 h-3 w-full border-2 border-ink bg-cream">
                    <motion.div
                      className="h-full bg-coral"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.level}%` }}
                      viewport={{ once: false }}
                      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </Page>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between border-b border-cream/15 pb-1.5">
      <span className="uppercase tracking-[0.16em] text-cream/45">{k}</span>
      <span className="font-bold">{v}</span>
    </div>
  );
}
