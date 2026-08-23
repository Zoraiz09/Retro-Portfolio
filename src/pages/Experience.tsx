import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Page, Container } from "../components/Layout";
import { Tag, Sticker, Reveal, Arrow } from "../components/ui";
import { riseItem, staggerParent } from "../components/motion";
import { experience, accentBg } from "../lib/data";

export function Experience() {
  return (
    <Page>
      <Container className="py-12 sm:py-16">
        {/* ── HERO ──────────────────────────────────────── */}
        <motion.div variants={staggerParent} initial="hidden" animate="show">
          <motion.div variants={riseItem}>
            <Tag dot="bg-mustard" className="text-ink/60">
              FILE_02 // EXPERIENCE
            </Tag>
            <h1 className="glitch display mt-4 text-5xl sm:text-7xl">
              WORK <span className="italic text-rust">LOG</span>
            </h1>
            <p className="mt-5 max-w-2xl font-display text-xl font-700 leading-snug text-ink/80 sm:text-2xl">
              Where the engineering left the lab and met a production floor.
            </p>
          </motion.div>
        </motion.div>

        {/* ── TIMELINE ──────────────────────────────────── */}
        <div className="relative mt-12 space-y-8">
          {/* vertical spine (desktop) */}
          <div className="absolute left-[19px] top-3 hidden h-[calc(100%-1.5rem)] w-0.5 bg-ink/15 lg:block" />

          {experience.map((job, i) => (
            <Reveal key={job.id} delay={i * 0.08}>
              <div className="relative lg:pl-16">
                {/* spine node */}
                <span
                  className={`absolute left-0 top-6 hidden h-10 w-10 place-items-center border-2 border-ink ${
                    accentBg[job.accent]
                  } font-mono text-sm font-bold shadow-brutal-sm lg:grid`}
                >
                  {job.index}
                </span>

                <motion.article whileHover={{ y: -4 }} className="panel overflow-hidden">
                  {/* card header */}
                  <div
                    className={`flex flex-wrap items-start justify-between gap-3 border-b-2 border-ink ${
                      accentBg[job.accent]
                    } px-5 py-4 text-ink`}
                  >
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="grid h-7 w-7 place-items-center border-2 border-ink bg-cream font-mono text-[11px] font-bold shadow-brutal-sm lg:hidden">
                          {job.index}
                        </span>
                        <h2 className="display text-2xl leading-tight sm:text-3xl">{job.role}</h2>
                      </div>
                      <p className="mt-2 font-mono text-sm font-bold uppercase tracking-[0.12em] text-ink/75">
                        {job.company}
                      </p>
                      {job.location && (
                        <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55">
                          {job.location}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {job.current && (
                        <Sticker className="bg-ink text-cream" rotate={i % 2 ? -2 : 2}>
                          ● Active
                        </Sticker>
                      )}
                      <Sticker className="bg-cream text-ink" rotate={i % 2 ? 2 : -2}>
                        {job.period}
                      </Sticker>
                    </div>
                  </div>

                  {/* card body */}
                  <div className="p-6 sm:p-7">
                    <p className="border-l-4 border-coral pl-4 font-mono text-sm leading-relaxed text-ink/80">
                      {job.summary}
                    </p>

                    <ul className="mt-6 space-y-5">
                      {job.bullets.map((b, bi) => (
                        <li key={b.label} className="grid gap-2 sm:grid-cols-[auto_1fr] sm:gap-4">
                          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-ink/40 sm:pt-0.5">
                            {String(bi + 1).padStart(2, "0")}
                          </span>
                          <div>
                            <h3 className="font-display text-base font-800 leading-snug">
                              {b.label}
                            </h3>
                            <p className="mt-1.5 font-mono text-[13px] leading-relaxed text-ink/75">
                              {b.body}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>

                    <div className="dotted my-6 h-0.5 w-full opacity-20" />

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/45">
                        Worked with →
                      </span>
                      {job.stack.map((s) => (
                        <span
                          key={s}
                          className="border-2 border-ink bg-cream px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wide shadow-brutal-sm"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              </div>
            </Reveal>
          ))}
        </div>

        {/* ── OUTRO / CTA ───────────────────────────────── */}
        <Reveal className="mt-14">
          <div className="panel grid gap-6 bg-navy p-7 text-cream sm:grid-cols-[1.6fr_1fr] sm:items-center">
            <div>
              <Tag className="text-mustard">NEXT_DEPLOYMENT</Tag>
              <h2 className="display mt-3 text-3xl leading-tight sm:text-4xl">
                Open to the <span className="italic text-mustard">next one</span>.
              </h2>
              <p className="mt-3 max-w-lg font-mono text-sm leading-relaxed text-cream/70">
                Internships and roles across applied AI, distributed systems, and embedded
                engineering. The build log is on the projects page.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 sm:justify-end">
              <Link to="/projects" className="btn-ghost">
                Projects <Arrow />
              </Link>
              <Link to="/contact" className="btn-coral">
                Get In Touch
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </Page>
  );
}
