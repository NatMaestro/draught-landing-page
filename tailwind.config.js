import typography from "@tailwindcss/typography";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      typography: {
        draught: {
          css: {
            "--tw-prose-body": "#1a1816",
            "--tw-prose-headings": "#0f0e0c",
            "--tw-prose-links": "#c75c4d",
            "--tw-prose-bold": "#0f0e0c",
            maxWidth: "none",
            fontSize: "1.0625rem",
            lineHeight: 1.78,
          },
        },
      },
      colors: {
        ink: "#0f0e0c",
        "ink-soft": "#1a1816",
        cream: "#f0eada",
        sand: "#e8dfd0",
        amber: "#d8a477",
        "amber-bright": "#efca83",
        coral: "#c75c4d",
      },
      fontFamily: {
        sans: ["DM Sans", "system-ui", "sans-serif"],
        display: ["Instrument Serif", "Georgia", "serif"],
      },
      backgroundImage: {
        "hero-mesh":
          "radial-gradient(ellipse 100% 80% at 50% -30%, rgba(216,164,119,0.25), transparent 55%), radial-gradient(ellipse 50% 50% at 90% 20%, rgba(199,92,77,0.08), transparent)",
        "grain":
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        glow: "0 0 60px -12px rgba(216,164,119,0.45)",
        card: "0 4px 32px rgba(15,14,12,0.08)",
      },
    },
  },
  plugins: [typography],
};
