import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Page, Container } from "../components/Layout";
import {
  Tag, Sticker, Reveal, Arrow, GitHubIcon, LinkedInIcon, MailIcon,
  XMark, SlashRule, CurveArrow, Splat, FunkHeader, GhostNum, Slab, tiltBy,
} from "../components/ui";
import { Marquee } from "../components/Marquee";
import { Magnetic } from "../components/Magnetic";
import { riseItem, staggerParent } from "../components/motion";
import {
  profile,
  toolbox,
  projects,
  startup,
  experience,
  accentBg,
} from "../lib/data";

const socials = [
  { label: "GitHub", href: profile.github, external: true, Icon: GitHubIcon, hover: "hover:bg-ink hover:text-cream" },
  { label: "LinkedIn", href: profile.linkedin, external: true, Icon: LinkedInIcon, hover: "hover:bg-sky" },
  { label: "Email", href: `mailto:${profile.email}`, external: false, Icon: MailIcon, hover: "hover:bg-coral hover:text-ink" },
] as const;

const channels = [
  { label: "EMAIL", value: profile.email, href: `mailto:${profile.email}`, Icon: MailIcon },
  { label: "GITHUB", value: profile.githubHandle, href: profile.github, Icon: GitHubIcon },
  { label: "LINKEDIN", value: profile.linkedinHandle, href: profile.linkedin, Icon: LinkedInIcon },
];

export function Home() {
  const featured = projects[0];

  return (
    <Page>
      {/* ── HERO ─────────────────────────────────────────── */}
      <Container className="pt-12 pb-6 sm:pt-16">
        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate="show"
          className="grid items-start gap-6 lg:grid-cols-[1.55fr_1fr]"
        >
          {/* left */}
          <div>
            <motion.div variants={riseItem}>
              <Tag dot="bg-coral" className="text-ink/60">
                SYSTEM ONLINE // {profile.systemId}
              </Tag>
            </motion.div>

            <motion.h1
              variants={riseItem}
              className="glitch display relative mt-5 text-[13vw] leading-[0.86] sm:text-7xl lg:text-[5.4rem]"
            >
              HELLO, I&apos;M
              <XMark className="absolute -right-2 top-1 h-7 w-7 animate-drift sm:-right-8 sm:h-10 sm:w-10" color="#C4922C" />
              <br />
              <span className="italic text-rust">ZORAIZ</span>{" "}
              <span className="text-stroke">ARSHAD</span>
            </motion.h1>
            <motion.div variants={riseItem} className="mt-4 flex flex-wrap items-center gap-3">
              <Sticker className="sticker-live bg-mint text-ink" rotate={-3}>
                <span className="h-2 w-2 animate-blink bg-ink" />
                {profile.status}
              </Sticker>
              <Sticker className="sticker-live bg-bubble text-ink" rotate={2}>
                {profile.schoolShort} · {profile.semester}
              </Sticker>
            </motion.div>

            <motion.p variants={riseItem} className="mt-6 max-w-xl font-mono text-sm leading-relaxed text-ink/75">
              I&apos;m a Computer Engineering student at {profile.schoolShort} ({profile.semester}),
              drawn to where software meets physical and distributed systems. I build across
              three areas — distributed infrastructure, applied AI, and embedded hardware —
              and care about making systems that are reliable, fast, and genuinely useful.
            </motion.p>

            <motion.div variants={riseItem} className="relative mt-8 flex flex-wrap items-center gap-3">
              <CurveArrow className="absolute -left-14 -top-8 hidden -scale-x-100 animate-drift-slow lg:block" color="#D63A00" />
              <Magnetic>
                <Link to="/projects" className="btn-slab">
                  View Projects <Arrow />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link to="/contact" className="btn-ghost">
                  Get In Touch
                </Link>
              </Magnetic>
            </motion.div>
          </div>

          {/* right — profile / status card + quick contact */}
          <div>
          <motion.div variants={riseItem} className="taped tilt-r">
            <div className="panel noise overflow-hidden shadow-stacked-sky">
            <div className="flex items-center justify-between border-b-2 border-ink bg-ink px-3 py-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream">
                profile.sys
              </span>
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 border border-cream bg-coral" />
                <span className="h-2.5 w-2.5 border border-cream bg-mustard" />
                <span className="h-2.5 w-2.5 border border-cream bg-mint" />
              </div>
            </div>
            <div className="relative grid h-52 place-items-center overflow-hidden border-b-2 border-ink bg-steel">
              <img
                src={profile.photoSquare}
                alt="Zoraiz Arshad"
                className="absolute inset-0 h-full w-full object-cover"
                loading="eager"
              />
              <div
                className="absolute inset-0 opacity-25 mix-blend-overlay"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(244,241,232,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(244,241,232,.5) 1px,transparent 1px)",
                  backgroundSize: "22px 22px",
                }}
              />
              <motion.div
                className="pointer-events-none absolute inset-x-0 h-16 bg-gradient-to-b from-mint/40 to-transparent mix-blend-screen"
                animate={{ y: ["-100%", "320%"] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
              />
              <span className="absolute bottom-2 left-2 font-mono text-[9px] uppercase tracking-widest text-cream/80">
                IMG_001 // OPERATOR
              </span>
            </div>
            <div className="space-y-2.5 p-4">
              {[
                ["NODE", profile.role],
                ["LOC", profile.location],
                ["UPTIME", "21 years"],
                ["STATUS", "● ONLINE"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between font-mono text-[11px]">
                  <span className="uppercase tracking-[0.16em] text-ink/45">{k}</span>
                  <span className="font-bold uppercase tracking-wide">{v}</span>
                </div>
              ))}
            </div>
            </div>
          </motion.div>

          {/* quick contact — reach me directly without the contact page */}
          <motion.div variants={riseItem} className="mt-4 grid grid-cols-3 gap-3">
            {socials.map((s, i) => (
              <motion.a
                key={s.label}
                href={s.href}
                target={s.external ? "_blank" : undefined}
                rel={s.external ? "noreferrer" : undefined}
                aria-label={s.label}
                title={s.label}
                whileHover={{ y: -5, rotate: 0 }}
                whileTap={{ scale: 0.96 }}
                style={{ rotate: [-3, 2, -1.5][i % 3] }}
                className={`group flex flex-col items-center gap-2 border-2 border-ink bg-paper py-4 text-ink shadow-brutal-sm transition-colors ${s.hover}`}
              >
                <s.Icon className="h-5 w-5" />
                <span className="font-mono text-[9px] font-bold uppercase tracking-[0.16em]">
                  {s.label}
                </span>
              </motion.a>
            ))}
          </motion.div>
          </div>
        </motion.div>
      </Container>

      {/* ── MARQUEE ──────────────────────────────────────── */}
      <div className="mt-10">
        <Marquee
          items={["DISTRIBUTED SYSTEMS", "AI ENGINEERING", "EMBEDDED", "RUST", "PYTHON", "RESEARCH"]}
          className="bg-ink text-cream"
          tilt={-1.8}
        />
      </div>

      {/* ── EXPERIENCE ───────────────────────────────────── */}
      <Container className="mt-12">
        <Reveal>
          <FunkHeader
            label="WHERE_I_WORKED // LOG"
            title="WORK"
            accentWord="LOG"
            ghost="01"
            right={
              <Link
                to="/experience"
                className="slash-link font-mono text-xs font-bold uppercase tracking-[0.16em] text-rust"
              >
                Full log <Arrow className="h-3.5 w-3.5" />
              </Link>
            }
          />
        </Reveal>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {experience.map((job, i) => (
            <Reveal key={job.id} delay={i * 0.08} className={["md:mt-0", "md:mt-8", "md:mt-3"][i % 3]}>
              <Link to="/experience" className={`block h-full ${tiltBy(i, true)}`}>
                <article
                  className={`panel flex h-full flex-col overflow-hidden ${
                    ["shadow-brutal-coral", "shadow-brutal-mustard", "shadow-brutal-sky"][i % 3]
                  }`}
                >
                  <div
                    className={`flex items-center justify-between border-b-2 border-ink ${
                      accentBg[job.accent]
                    } px-4 py-2.5 text-ink`}
                  >
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
                      {job.period}
                    </span>
                    <span className="border-2 border-ink bg-cream px-1.5 font-mono text-[10px] font-bold">
                      {job.current ? "● ACTIVE" : job.index}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="display text-xl leading-tight">{job.role}</h3>
                    <p className="mt-2 font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink/60">
                      {job.company}
                      {job.location ? ` · ${job.location}` : ""}
                    </p>
                    <p className="mt-4 font-mono text-[13px] leading-relaxed text-ink/75">
                      {job.summary}
                    </p>
                    <div className="mt-auto flex flex-wrap gap-2 pt-5">
                      {job.stack.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="border-2 border-ink bg-cream px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wide shadow-brutal-sm"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* ── TOOLBOX ──────────────────────────────────────── */}
      <Container className="mt-24">
        <Slab tone="cement" flip className="py-10">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="relative">
              <h2 className="glitch display text-4xl sm:text-5xl">
                TOOL<span className="italic text-rust">BOX</span>
              </h2>
              <SlashRule className="mt-2" color="#0C0C0C" />
            </div>
            <span className="sticker sticker-live rotate-3 bg-ink text-cream">DRAG ME →</span>
          </div>
        </Reveal>
        <Reveal className="mt-7">
          <div className="flex flex-wrap gap-3">
            {toolbox.map((tool, i) => (
              <motion.span
                key={tool.name}
                drag
                dragSnapToOrigin
                dragElastic={0.35}
                dragTransition={{ bounceStiffness: 460, bounceDamping: 16 }}
                whileHover={{ y: -4, rotate: i % 2 ? 2 : -2 }}
                whileDrag={{ scale: 1.18, rotate: i % 2 ? 8 : -8, zIndex: 30, cursor: "grabbing" }}
                className={`sticker ${accentBg[tool.accent]} cursor-grab select-none px-3 py-1.5 text-[11px] text-ink shadow-brutal-sm`}
              >
                {tool.name}
              </motion.span>
            ))}
          </div>
        </Reveal>
        </Slab>
      </Container>

      {/* ── PROJECT ARCHIVE — full grid ──────────────────── */}
      <Container className="mt-20">
        <Reveal>
          <div className="taped taped-r tilt-l-sm">
          <div className="panel noise relative overflow-hidden bg-navy text-cream shadow-stacked">
            <GhostNum cream className="absolute -bottom-6 left-4 z-0 opacity-10">
              {String(projects.length).padStart(2, "0")}
            </GhostNum>
            <div className="relative grid gap-0 md:grid-cols-[1fr_1.1fr]">
              <div className="border-b-2 border-cream/20 p-8 md:border-b-0 md:border-r-2">
                <Tag className="text-mustard">PROJECT_ARCHIVE // {projects.length} ENTRIES</Tag>
                <h2 className="glitch display mt-4 text-4xl sm:text-5xl">
                  ENTER THE
                  <br />
                  <span className="italic text-coral">VAULT</span>
                </h2>
                <p className="mt-4 max-w-sm font-mono text-sm leading-relaxed text-cream/70">
                  A curated archive of systems built, broken, and rebuilt — from
                  distributed storage engines to autonomous field robotics.
                </p>
                <Link to="/projects" className="btn-slab mt-7">
                  Browse Archive <Arrow />
                </Link>
              </div>

              {/* featured project preview */}
              <Link to={`/projects/${featured.slug}`} className="group relative block">
                <ProjectThumb p={featured} className="h-44" />
                <div className="p-8">
                  <h3 className="display text-3xl transition-colors group-hover:text-coral">
                    {featured.title}
                  </h3>
                  <p className="mt-3 font-mono text-sm leading-relaxed text-cream/70">{featured.subtitle}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {featured.tags.map((t) => (
                      <span key={t} className="border border-cream/30 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-cream/60">
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-coral">
                    Open File <Arrow className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </div>
          </div>
          </div>
        </Reveal>

        {/* every project at a glance */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(1).map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.06} className={i % 2 ? "lg:mt-8" : ""}>
              <Link
                to={`/projects/${p.slug}`}
                className={`group block h-full ${tiltBy(i, true)}`}
              >
                <article
                  className={`panel flex h-full flex-col overflow-hidden ${
                    ["shadow-brutal-coral", "shadow-brutal-mint", "shadow-brutal-sky", "shadow-brutal-mustard", "shadow-brutal-bubble"][i % 5]
                  }`}
                >
                  <ProjectThumb p={p} className="h-36" />
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="display text-2xl transition-colors group-hover:text-rust">
                      {p.title}
                    </h3>
                    <p className="mt-2 font-mono text-[12.5px] leading-relaxed text-ink/75">{p.subtitle}</p>
                    <div className="mt-auto pt-5 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="border-2 border-ink px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-ink/60"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* ── STARTUP IRIS FEATURE ─────────────────────────── */}
      <Container className="mt-20">
        <Reveal>
          <FunkHeader
            label="VENTURE // CO-FOUNDER"
            title="THE"
            accentWord="STARTUP"
            ghost="S1"
            right={
              <Splat className="hidden animate-swing sm:block" color="#7A8752" />
            }
          />
        </Reveal>
        <Reveal className="mt-8">
          <div className="panel noise tilt-r-sm overflow-hidden shadow-stacked-mustard">
            <div className="grid gap-0 lg:grid-cols-[1.1fr_1fr]">
              {/* image */}
              <div className="relative border-b-2 border-ink bg-steel lg:border-b-0 lg:border-r-2">
                <img
                  src={startup.image}
                  alt="IRIS founding team"
                  className="h-full max-h-[360px] w-full object-cover"
                />
                <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                  <Sticker className="bg-coral text-ink" rotate={-2}>▪ {startup.title}</Sticker>
                  <Sticker className={`${accentBg[startup.accent]} text-ink`}>{startup.status}</Sticker>
                </div>
              </div>

              {/* copy */}
              <div className="p-8">
                <h3 className="display text-3xl">
                  PROJECT <span className="italic text-rust">IRIS</span>
                </h3>
                <p className="mt-3 font-mono text-sm leading-relaxed text-ink/75">{startup.subtitle}</p>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {startup.traction.map((m, i) => (
                    <div
                      key={m.label}
                      className={`border-2 border-ink p-3 text-center shadow-brutal-sm transition-transform hover:rotate-0 ${
                        ["bg-coral text-ink", "bg-mustard", "bg-sky", "bg-mint"][i % 4]
                      } ${i % 2 ? "rotate-1" : "-rotate-1"}`}
                    >
                      <div className="display text-base">{m.value}</div>
                      <div className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.12em] opacity-80">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/50">
                  My role:{" "}
                  <span className="font-bold text-ink">
                    {startup.founders.find((f) => f.isMe)?.role ?? "Co-Founder"}
                  </span>
                </p>

                <Link to="/startup" className="btn-slab mt-6">
                  See the Venture <Arrow />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>

      {/* ── CONTACT / LET'S TALK ─────────────────────────── */}
      <Container className="mt-20 pb-8">
        <Reveal>
          <div className="panel noise grit relative overflow-hidden bg-ink text-cream shadow-brutal-coral">
            <div className="hatch-cream pointer-events-none absolute inset-0 opacity-50" />
            <div className="relative grid gap-0 md:grid-cols-[1fr_1fr]">
              <div className="border-b-2 border-cream/20 p-8 md:border-b-0 md:border-r-2">
                <Tag dot="bg-mint" className="text-cream/60">{profile.status}</Tag>
                <h2 className="glitch display mt-4 text-4xl sm:text-5xl">
                  LET&apos;S <span className="italic text-coral">BUILD</span>
                  <br />
                  <span className="text-stroke-cream">SOMETHING</span>
                </h2>
                <p className="mt-4 max-w-sm font-mono text-sm leading-relaxed text-cream/70">
                  Open to internships, research, and collaboration. Reach me directly below,
                  or send a message through the contact terminal.
                </p>
                <div className="mt-6 flex flex-wrap gap-4 font-mono text-[11px] text-cream/70">
                  <span><span className="text-cream/40">LOC //</span> {profile.location}</span>
                  <span><span className="text-cream/40">TZ //</span> GMT+5 (PKT)</span>
                  <span><span className="text-cream/40">REPLY //</span> &lt; 48 HRS</span>
                </div>
                <Link to="/contact" className="btn-slab mt-7 shadow-brutal-cream">
                  Open Contact Terminal <Arrow />
                </Link>
              </div>

              {/* direct channels */}
              <div className="p-8">
                <Tag className="text-cream/50">DIRECT_CHANNELS</Tag>
                <ul className="mt-4 space-y-3">
                  {channels.map((c) => (
                    <li key={c.label}>
                      <a
                        href={c.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center gap-3 border-2 border-cream/30 bg-cream/5 px-4 py-3 transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-cream hover:bg-cream hover:text-ink"
                      >
                        <c.Icon className="h-5 w-5 shrink-0" />
                        <span className="min-w-0">
                          <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.16em] opacity-60">
                            {c.label}
                          </span>
                          <span className="block truncate font-mono text-sm font-bold">{c.value}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Page>
  );
}

function ProjectThumb({ p, className = "" }: { p: (typeof projects)[number]; className?: string }) {
  return (
    <div className={`relative overflow-hidden border-b-2 border-ink bg-navy ${className}`}>
      {p.image && p.mobile ? (
        <div
          className="absolute inset-0 flex items-center justify-center gap-3"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 20%, rgba(255,77,0,.30), transparent 55%), radial-gradient(circle at 80% 80%, rgba(159,176,189,.25), transparent 50%), linear-gradient(#1A1C1D, #101112)",
          }}
        >
          {(p.gallery ?? [p.image]).slice(0, 2).map((src) => (
            <img
              key={src}
              src={src}
              alt={p.title}
              className="h-[86%] w-auto rounded-xl border-2 border-ink/70 object-contain shadow-brutal-sm transition-transform duration-500 group-hover:-translate-y-1"
            />
          ))}
        </div>
      ) : p.image ? (
        <>
          <img
            src={p.image}
            alt={p.title}
            className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
        </>
      ) : (
        <div className="absolute inset-0 grid place-items-center">
          <span className="font-display text-6xl font-900 text-cream/15">{p.index}</span>
        </div>
      )}
      <span className={`sticker absolute right-3 top-3 ${accentBg[p.accent]} text-ink`}>{p.status}</span>
      <span className="absolute bottom-2 left-3 font-mono text-[10px] uppercase tracking-widest text-cream/70">
        FILE_{p.index}
      </span>
    </div>
  );
}
