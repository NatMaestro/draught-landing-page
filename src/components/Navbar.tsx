import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { playHref } from "@/lib/site";

const nav = [
  { to: "/", label: "Home" },
  { to: "/features", label: "Features" },
  { to: "/blog", label: "Blog" },
  { to: "/faq", label: "FAQ" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-ink/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="group flex items-center gap-2 font-display text-xl font-normal tracking-tight text-cream"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-amber to-amber-bright text-ink shadow-glow">
            ♟
          </span>
          Draught
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                [
                  "rounded-lg px-3 py-2 text-sm font-medium transition",
                  isActive
                    ? "bg-white/10 text-amber-bright"
                    : "text-cream/70 hover:bg-white/5 hover:text-cream",
                ].join(" ")
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={playHref}
            className="rounded-full bg-cream px-4 py-2 text-sm font-semibold text-ink shadow-card transition hover:bg-amber-bright"
          >
            Play in browser
          </a>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-cream md:hidden"
          aria-expanded={open}
          aria-label="Menu"
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="24" height="24" fill="none" stroke="currentColor">
            {open ? (
              <path d="M6 18L18 6M6 6l12 12" strokeWidth="2" />
            ) : (
              <path d="M4 8h16M4 16h16" strokeWidth="2" />
            )}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-white/5 bg-ink md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {nav.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-cream/90"
                >
                  {label}
                </NavLink>
              ))}
              <a
                href={playHref}
                className="mt-2 rounded-full bg-cream py-3 text-center text-sm font-semibold text-ink"
              >
                Play in browser
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
