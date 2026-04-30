import type { BlogPost } from "@/types/blog";

export const blogPosts: BlogPost[] = [
  {
    slug: "why-international-draughts",
    title: "Why international draughts hooks you (and stays with you)",
    date: "2026-03-02",
    readTime: "5 min read",
    excerpt:
      "Quiet depth, tense endgames, and one clean rule-set — here is why polished draught apps keep players coming back.",
    featured: true,
    paragraphs: [
      "International draughts strips away noise. The board looks simple, yet every diagonal opens long-term stakes: tempo, structures, and the threat of crowned pieces sliding both ways.",
      "What keeps matches exciting is how quickly the mood flips. A calm opening can collapse into a forced sequence; a single slip hands your opponent a tempo that never comes back. That emotional arc is why short sessions feel satisfying — and why rematches feel fair.",
      "When the experience is smooth — instant moves, respectful timers, readable pieces — your brain spends energy on tactics, not on fighting the UI. That is the bar we chase with Draught: play first, friction never.",
      "If you are new, start with pass & play or a gentle AI level. Patterns stick faster when you can experiment without queue anxiety. When you are ready, online games add the human unpredictability that makes every match a story.",
    ],
  },
  {
    slug: "install-on-your-phone",
    title: "Installing Draught on Android (PWAs Chrome gives you)",
    date: "2026-03-18",
    readTime: "3 min read",
    excerpt:
      "Where Chrome exposes a proper Install sheet and what that means versus loading the site in Safari on iPhones.",
    featured: false,
    paragraphs: [
      "Draught is built as a PWA — the same packaging model many games use outside the big app stores. On Android phones with Chromium-based browsers that support installs, Chrome will surface an Install or Add-to launcher flow backed by manifest + offline shell. That behaves like grabbing an app listing: confirmation dialog, launcher icon, and the app separated from tabs.",
      "Exactly when the banner or menu entry appears is up to Chrome’s installability signals (HTTPS, icons, manifest, service worker lifecycle). Keeping the stable game URL pinned in bookmarks is OK while you wait; the install UX is additive once the browser is happy.",
      "On iPhones, Safari historically does not offer that same programmatic install banner for arbitrary sites—we don’t bury you in workaround steps anymore. Playing in Safari works; a future native build would be where iOS gets parity with Chrome’s install sheet.",
      "Bottom line for players: Android users should expect a familiar Install flow once they open the hosted game on Chrome. Everyone else taps through to play in-browser until we publish store packages if demand says we should.",
    ],
  },
  {
    slug: "three-habits-better-draught",
    title: "Three habits that sharpen your draught instincts",
    date: "2026-04-08",
    readTime: "4 min read",
    excerpt:
      "Small drills that transfer from puzzles to live games — structure, forcing moves, and clock discipline.",
    featured: false,
    paragraphs: [
      "First: treat the long diagonal as scaffolding, not decoration. Pieces that grip the longest lanes trade more favors over time — especially once kings enter and slide through both colors.",
      "Second: scan for forcing replies before you fall in love with a quiet move. In draughts, sequences often appear as chains; if you spot the start of a compulsion, you either clinch material or steer it somewhere safe.",
      "Third: respect the clock even in casual games. Ten-second decisions build pattern recognition; longer thinks are for when the position truly branches. Carry that mindset online and panic blunders quietly disappear.",
      "Bonus habit: replay one messy loss without engine help. Narrate where the tension peaked; you learn faster than burning through fresh openings alone.",
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
