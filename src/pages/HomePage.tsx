import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { downloadAppHref, playHref } from "@/lib/site";
import { InstallCta } from "@/components/InstallCta";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55 },
};

export function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-cream hero-mesh grain">
        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 lg:pb-28 lg:pt-24">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-bright">
                International draughts
              </p>
              <h1 className="mt-4 font-display text-4xl leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                Play anywhere.
                <span className="block text-cream/90 italic">Sharpen every move.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/75">
                Online matches that respect your time, AI practice when you
                want solitude, and pass & play for the couch duel. Tap play — no
                store hunt required.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href={playHref}
                  className="inline-flex rounded-full bg-amber-bright px-8 py-3.5 text-sm font-semibold text-ink shadow-glow transition hover:bg-cream"
                >
                  Start playing free
                </a>
                <Link
                  to="/features"
                  className="inline-flex rounded-full border border-white/25 px-8 py-3.5 text-sm font-semibold text-cream transition hover:bg-white/10"
                >
                  See what&apos;s inside
                </Link>
              </div>
              <dl className="mt-14 grid gap-8 sm:grid-cols-3">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-coral">Online</dt>
                  <dd className="mt-1 text-sm text-cream/70">Queues & fair clocks</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-coral">AI</dt>
                  <dd className="mt-1 text-sm text-cream/70">Levels that scale with you</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-coral">Together</dt>
                  <dd className="mt-1 text-sm text-cream/70">One device — two brains</dd>
                </div>
              </dl>
            </div>
            <motion.div {...fadeUp}>
              <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.04] p-1 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] backdrop-blur-sm">
                <div className="rounded-[1.85rem] bg-ink-soft/80 p-6 sm:p-8">
                  <div className="flex aspect-square max-h-[340px] items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-ink-soft to-ink">
                    <div className="grid grid-cols-10 gap-px rounded-lg bg-cream/20 p-2 shadow-inner ring-2 ring-white/10">
                      {Array.from({ length: 100 }).map((_, i) => {
                        const row = Math.floor(i / 10);
                        const col = i % 10;
                        const dark = (row + col) % 2 === 1;
                        return (
                          <div
                            key={i}
                            className={`h-2.5 w-2.5 sm:h-3 sm:w-3 ${
                              dark ? "bg-amber/85" : "bg-cream/15"
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>
                  <p className="mt-6 font-display text-lg text-cream">
                    Serious board. Zero clutter.
                  </p>
                  <p className="mt-2 text-sm text-cream/60">
                    Pieces you can read at a glance, timers that feel fair, UX
                    that stays out of your way — so tactics stay loud.
                  </p>
                  <InstallCta installHref={downloadAppHref} variant="hero" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/5 bg-sand/40 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div {...fadeUp} className="max-w-2xl">
            <h2 className="font-display text-3xl text-ink sm:text-4xl">
              Built for bursts of brilliance
            </h2>
            <p className="mt-4 text-lg text-ink/70">
              Whether you have four minutes between meetings or an hour on the
              train, Draught matches the tempo you choose — without grinding
              your patience away.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Matchmaking",
                body: "Get paired fairly and play with timers that suit quick or deep games.",
              },
              {
                title: "Calm UX",
                body: "No noisy chrome — clarity so you spot forks, not banners.",
              },
              {
                title: "Practice loop",
                body: "AI that scales; replay-friendly flow so habits stick.",
              },
              {
                title: "Couch crown",
                body: "Pass & play lets you steal the crown from whoever’s hogging the remote.",
              },
            ].map((item) => (
              <motion.article
                key={item.title}
                {...fadeUp}
                className="rounded-2xl border border-ink/8 bg-cream p-6 shadow-card"
              >
                <h3 className="font-semibold text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">
                  {item.body}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div {...fadeUp}>
              <h2 className="font-display text-3xl text-ink sm:text-4xl">
                Why players stick around
              </h2>
              <ul className="mt-8 space-y-5 text-ink/75">
                <li className="flex gap-3">
                  <span className="mt-1.5 inline-block h-2 w-2 shrink-0 rounded-full bg-coral" />
                  <span>
                    Rules you already trust — polished presentation so reading
                    the board feels instant.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1.5 inline-block h-2 w-2 shrink-0 rounded-full bg-amber" />
                  <span>
                    Sessions that honor your attention: short loads, tactile
                    feedback, respectful pacing.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1.5 inline-block h-2 w-2 shrink-0 rounded-full bg-amber-bright" />
                  <span>
                    A roadmap shaped for mobile-first play — installing from
                    the browser keeps us nimble without store friction.
                  </span>
                </li>
              </ul>
              <Link
                to="/blog"
                className="mt-10 inline-flex text-sm font-semibold text-coral underline-offset-4 hover:underline"
              >
                Strategy notes on the blog →
              </Link>
            </motion.div>

            <motion.div
              {...fadeUp}
              className="rounded-3xl border border-ink/8 bg-gradient-to-br from-sand to-cream p-8 shadow-card lg:p-10"
            >
              <p className="font-display text-xl text-ink">Ready when you are</p>
              <p className="mt-3 text-sm text-ink/65">
                “I keep an icon next to Chess — faster games, sharper midgames,
                and fewer draws that drag.” — beta-style feedback we hear often.
              </p>
              <div className="mt-10">
                <InstallCta installHref={downloadAppHref} variant="card" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/5 bg-ink py-16 text-center text-cream">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="font-display text-3xl sm:text-4xl">
            Claim your next game
          </h2>
          <p className="mt-4 text-cream/65">
            No account wall for the vibe check — dive in and see if your
            instincts still bite.
          </p>
          <a
            href={playHref}
            className="mt-10 inline-flex rounded-full bg-cream px-10 py-4 text-sm font-semibold text-ink transition hover:bg-amber-bright"
          >
            Play Draught now
          </a>
        </div>
      </section>
    </>
  );
}
