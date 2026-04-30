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
    title: "Install Draught on your phone (add to home screen)",
    date: "2026-03-18",
    readTime: "3 min read",
    excerpt:
      "Get the game one tap away: install prompts on Android/Chrome, and how to add to Home Screen on iPhone and iPad.",
    featured: false,
    paragraphs: [
      "You do not need an app store download to play like a native app. Modern browsers can pin Draught to your home screen so it opens full screen, feels fast, and stays a tap away.",
      "On many Android phones with Chrome, you will see an Install or Add to Home screen option after you open the game. Accept it once and the icon sits next to your other games.",
      "On iPhone or iPad, open the game in Safari, tap the Share button, then Add to Home Screen. Name it Draught and confirm. Launch from the icon for a standalone, distraction-light experience.",
      "Installing also helps if you jump between quick games during the day — the shortcut beats hunting through tabs. Pair it with notifications only if we add them later; until then, your home-screen icon is the clean signal to play one more crisp game.",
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
