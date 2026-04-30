import { Link } from "react-router-dom";
import { playHref } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-ink text-cream/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <p className="font-display text-lg text-cream">Draught</p>
          <p className="mt-2 text-sm leading-relaxed text-cream/60">
            International draughts in your pocket — online, AI, and pass &
            play.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-amber">
            Product
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/features" className="hover:text-cream">
                Features
              </Link>
            </li>
            <li>
              <a href={playHref} className="hover:text-cream">
                Play now
              </a>
            </li>
            <li>
              <Link to="/faq" className="hover:text-cream">
                FAQ
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-amber">
            Legal
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/privacy" className="hover:text-cream">
                Privacy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-cream">
                Terms
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-amber">
            Content
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/blog" className="hover:text-cream">
                Blog
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 py-6 text-center text-xs text-cream/40">
        © {new Date().getFullYear()} Draught. All rights reserved.
      </div>
    </footer>
  );
}
