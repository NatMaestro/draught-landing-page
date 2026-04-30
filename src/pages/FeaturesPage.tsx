import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { playHref } from "@/lib/site";

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.45 },
};

const blocks = [
  {
    title: "Human vs human — online",
    body: "Matchmaking that keeps games moving. Stable connections and clocks you can trust so endings stay tense instead of clumsy.",
  },
  {
    title: "Solo ladders — AI",
    body: "Dial the challenge up or down. Learn structures without embarrassment; reset and run the line again.",
  },
  {
    title: "Pass & play — two on one glass",
    body: "The classic rivalry format. Hand the phone across the aisle, the sofa, or the café table.",
  },
  {
    title: "Visual clarity — first",
    body: "Pieces, squares, highlights — readable in sunlight and forgiving in dim rooms.",
  },
  {
    title: "Mobile-ready — tomorrow’s PWA",
    body: "This site already teaches install-friendly flows; the game picks up installs as manifest + service worker land.",
  },
  {
    title: "Responsible session design",
    body: "We bias toward fairness and focus — fewer interruptions, clearer states, exits that never trap you.",
  },
];

export function FeaturesPage() {
  return (
    <div className="bg-cream">
      <div className="border-b border-ink/10 bg-ink text-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-bright">
            Product tour
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl">
            Everything worth knowing before you castle — except you don&apos;t
            castle here.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-cream/70">
            Draught bundles the essentials serious players ask for — without
            turning the menu into a spreadsheet.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={playHref}
              className="rounded-full bg-amber-bright px-6 py-3 text-sm font-semibold text-ink"
            >
              Try the live board
            </a>
            <Link
              to="/faq"
              className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold hover:bg-white/10"
            >
              Questions? FAQ
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:py-20">
        {blocks.map((b) => (
          <motion.article
            key={b.title}
            {...fadeUp}
            className="rounded-2xl border border-ink/8 bg-cream p-6 shadow-card"
          >
            <h2 className="text-lg font-semibold text-ink">{b.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">{b.body}</p>
          </motion.article>
        ))}
      </div>

      <div className="border-t border-ink/10 bg-sand/50 py-16 text-center">
        <p className="text-sm text-ink/60">
          Want gritty strategy content? Catch fresh posts plus room for monetized placements on the{" "}
          <Link to="/blog" className="font-semibold text-coral hover:underline">
            blog
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
