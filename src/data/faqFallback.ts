/** FAQ fallback when CMS API is offline or unset. Synced initially with Django seed migration. */

export type FaqItem = { q: string; a: string };

export const faqFallbackItems: FaqItem[] = [
  {
    q: "Is Draught free to play?",
    a: "We aim for a generous free tier so anyone can compete and practice. Monetization experiments (never pay-to-win) may arrive later.",
  },
  {
    q: "Do I need an account?",
    a: "You can jump in quickly for many flows. Persistent identity and certain online features may ask you to register over time.",
  },
  {
    q: "How do installs work on phones?",
    a: "On Android (Chrome and most Chromium browsers) you get a native-style Install sheet when conditions are met—same install flow browsers use for other PWAs. Apple’s Safari doesn’t expose that sheet for websites; staying in the browser or a future App Store build are the options there.",
  },
  {
    q: "What ruleset is this?",
    a: "International draughts (10×10) — crowned pieces slide both ways.",
  },
  {
    q: "Can I play offline?",
    a: "AI and pass & play can work offline once caching is fully wired in the game’s PWA. Online modes need a connection.",
  },
  {
    q: "Ads on this site?",
    a: "The blog supports optional Google AdSense slots. You can manage consent and learn more on our Privacy page.",
  },
];
