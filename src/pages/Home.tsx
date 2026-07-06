import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Page, Container } from "../components/Layout";
import { Tag, Sticker, Reveal, Arrow, GitHubIcon, LinkedInIcon, MailIcon } from "../components/ui";
import { Marquee } from "../components/Marquee";
import { Magnetic } from "../components/Magnetic";
import { riseItem, staggerParent } from "../components/motion";
import {
  profile,
  toolbox,
  capabilities,
  projects,
  quickStats,
  startup,
  accentBg,
} from "../lib/data";

const socials = [
  { label: "GitHub", href: profile.github, external: true, Icon: GitHubIcon, hover: "hover:bg-ink hover:text-cream" },
  { label: "LinkedIn", href: profile.linkedin, external: true, Icon: LinkedInIcon, hover: "hover:bg-sky" },
  { label: "Email", href: `mailto:${profile.email}`, external: false, Icon: MailIcon, hover: "hover:bg-coral hover:text-cream" },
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

            <motion.h1 variants={riseItem} className="glitch display mt-5 text-[13vw] leading-[0.86] sm:text-7xl lg:text-[5.4rem]">
              HELLO, I&apos;M
              <br />
              <span className="italic text-rust">ZORAIZ</span> ARSHAD
            </motion.h1>

            <motion.p variants={riseItem} className="mt-6 max-w-xl font-mono text-sm leading-relaxed text-ink/75">
              I&apos;m a Computer Engineering student at {profile.schoolShort} ({profile.semester}),
              drawn to where software meets physical and distributed systems. I build across
              three areas — distributed infrastructure, applied AI, and embedded hardware —
              and care about making systems that are reliable, fast, and genuinely useful.
            </motion.p>

            <motion.div variants={riseItem} className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <Link to="/projects" className="btn-coral">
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
          <motion.div variants={riseItem} className="panel noise overflow-hidden">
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
          </motion.div>

          {/* quick contact — reach me directly without the contact page */}
          <motion.div variants={riseItem} className="mt-4 grid grid-cols-3 gap-3">
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target={s.external ? "_blank" : undefined}
                rel={s.external ? "noreferrer" : undefined}
                aria-label={s.label}
                title={s.label}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.96 }}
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
        <Marquee items={["DISTRIBUTED SYSTEMS", "AI ENGINEERING", "EMBEDDED", "RUST", "PYTHON", "RESEARCH"]} className="bg-coral text-cream" />
      </div>

      {/* ── QUICK STATS STRIP ────────────────────────────── */}
      <Container className="mt-12">
        <Reveal>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {quickStats.map((s, i) => (
              <motion.div
                key={s.label}
                whileHover={{ y: -5 }}
                className={`panel p-5 text-center ${["bg-coral text-cream", "bg-mustard", "bg-sky", "bg-mint"][i % 4]}`}
              >
                <div className="display text-2xl sm:text-3xl">{s.value}</div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] opacity-80">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </Container>

      {/* ── ABOUT SNAPSHOT ───────────────────────────────── */}
      <Container className="mt-16">
        <Reveal>
          <Tag className="text-ink/50">WHO_I_AM // SNAPSHOT</Tag>
          <h2 className="glitch display mt-3 text-4xl sm:text-5xl">
            THE <span className="italic text-rust">STORY</span>
          </h2>
          <p className="mt-3 max-w-2xl font-display text-lg font-700 leading-snug text-ink/80 sm:text-xl">
            {profile.headline}
          </p>
        </Reveal>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.7fr_1fr]">
          {/* condensed bio */}
          <Reveal>
            <div className="panel space-y-5 p-7">
              {profile.bio.slice(0, 2).map((para, i) => (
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
                to="/about"
                className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-rust hover:underline"
              >
                Read the full story <Arrow className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          {/* education + languages side cards */}
          <Reveal delay={0.08}>
            <div className="flex h-full flex-col gap-5">
              <div className="panel bg-navy p-6 text-cream">
                <Tag className="text-mustard">EDUCATION</Tag>
                <h3 className="display mt-3 text-2xl leading-tight">Computer Engineering</h3>
                <p className="mt-2 font-mono text-sm text-cream/75">{profile.school}</p>
                <div className="dotted my-4 h-0.5 w-full opacity-20" />
                <div className="space-y-2 font-mono text-[12px]">
                  <Row k="STANDING" v={profile.semester} />
                  <Row k="DEGREE" v="B.Sc. CE" />
                  <Row k="BASED IN" v={profile.location} />
                </div>
              </div>
              <div className="panel bg-sky p-6 text-ink">
                <Tag className="text-ink/60">PHILOSOPHY</Tag>
                <p className="mt-3 font-display text-lg font-700 leading-snug">
                  Engineering as a blend of logic, performance, and scale.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>

      {/* ── TOOLBOX ──────────────────────────────────────── */}
      <Container className="mt-16">
        <Reveal>
          <div className="flex items-end justify-between">
            <h2 className="glitch display text-4xl sm:text-5xl">
              TOOL<span className="italic text-rust">BOX</span>
            </h2>
            <Tag className="hidden text-ink/50 sm:flex">DRAG ME →</Tag>
          </div>
        </Reveal>
        <Reveal className="mt-6">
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
                className={`sticker ${accentBg[tool.accent]} cursor-grab select-none text-ink`}
              >
                {tool.name}
              </motion.span>
            ))}
          </div>
        </Reveal>
      </Container>

      {/* ── CAPABILITIES ─────────────────────────────────── */}
      <Container className="mt-16">
        <Reveal>
          <Tag className="text-ink/50">WHAT I DO // CAPABILITIES</Tag>
          <h2 className="glitch display mt-3 text-4xl sm:text-5xl">
            CORE <span className="italic text-rust">SYSTEMS</span>
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {capabilities.map((cap, i) => (
            <Reveal key={cap.id} delay={i * 0.07}>
              <motion.article
                whileHover={{ y: -5 }}
                className={`panel h-full ${accentBg[cap.accent]} p-6 text-ink`}
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-9 w-9 place-items-center border-2 border-ink bg-cream font-mono text-sm font-bold shadow-brutal-sm">
                    0{i + 1}
                  </span>
                  <Tag className="text-ink/60">{cap.id}</Tag>
                </div>
                <h3 className="display mt-5 text-2xl">{cap.title}</h3>
                <p className="mt-2 font-mono text-[13px] leading-relaxed text-ink/80">{cap.body}</p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* ── PROJECT ARCHIVE — full grid ──────────────────── */}
      <Container className="mt-20">
        <Reveal>
          <div className="panel noise overflow-hidden bg-navy text-cream">
            <div className="grid gap-0 md:grid-cols-[1fr_1.1fr]">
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
                <Link to="/projects" className="btn-coral mt-7">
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
        </Reveal>

        {/* every project at a glance */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(1).map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.06}>
              <Link
                to={`/projects/${p.slug}`}
                className="group block h-full"
              >
                <motion.article whileHover={{ y: -6 }} className="panel flex h-full flex-col overflow-hidden">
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
                </motion.article>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* ── STARTUP IRIS FEATURE ─────────────────────────── */}
      <Container className="mt-20">
        <Reveal>
          <Tag className="text-ink/50">VENTURE // CO-FOUNDER</Tag>
          <h2 className="glitch display mt-3 text-4xl sm:text-5xl">
            THE <span className="italic text-rust">STARTUP</span>
          </h2>
        </Reveal>
        <Reveal className="mt-8">
          <div className="panel noise overflow-hidden">
            <div className="grid gap-0 lg:grid-cols-[1.1fr_1fr]">
              {/* image */}
              <div className="relative border-b-2 border-ink bg-steel lg:border-b-0 lg:border-r-2">
                <img
                  src={startup.image}
                  alt="IRIS founding team"
                  className="h-full max-h-[360px] w-full object-cover"
                />
                <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                  <Sticker className="bg-coral text-cream" rotate={-2}>★ {startup.title}</Sticker>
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
                      className={`border-2 border-ink p-3 text-center shadow-brutal-sm ${
                        ["bg-coral text-cream", "bg-mustard", "bg-sky", "bg-mint"][i % 4]
                      }`}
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

                <Link to="/startup" className="btn-coral mt-6">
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
          <div className="panel noise overflow-hidden bg-ink text-cream">
            <div className="grid gap-0 md:grid-cols-[1fr_1fr]">
              <div className="border-b-2 border-cream/20 p-8 md:border-b-0 md:border-r-2">
                <Tag dot="bg-mint" className="text-cream/60">{profile.status}</Tag>
                <h2 className="glitch display mt-4 text-4xl sm:text-5xl">
                  LET&apos;S <span className="italic text-coral">BUILD</span>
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
                <Link to="/contact" className="btn-coral mt-7">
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
              "radial-gradient(circle at 30% 20%, rgba(124,110,230,.45), transparent 55%), radial-gradient(circle at 80% 80%, rgba(90,140,230,.4), transparent 50%), linear-gradient(#1b1530, #1b1530)",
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

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between border-b border-cream/15 pb-1.5">
      <span className="uppercase tracking-[0.16em] text-cream/45">{k}</span>
      <span className="font-bold">{v}</span>
    </div>
  );
}
