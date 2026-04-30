import { useState } from "react";
import { useInstallPrompt } from "@/hooks/useInstallPrompt";

type Props = {
  installHref: string;
  variant?: "hero" | "card";
};

export function InstallCta({ installHref, variant = "card" }: Props) {
  const {
    canPrompt,
    isStandalone,
    isIos,
    promptInstall,
    dismissLocal,
    locallyDismissed,
  } = useInstallPrompt();
  const [busy, setBusy] = useState(false);

  const standaloneClass =
    variant === "hero" ? "text-sm text-cream/70" : "text-sm text-ink/70";

  if (isStandalone) {
    return (
      <p className={standaloneClass}>
        You&apos;re playing in standalone mode — great. Jump back anytime from
        your home screen.
      </p>
    );
  }

  const wrap =
    variant === "hero"
      ? "rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-md sm:p-8"
      : "rounded-2xl border border-ink/10 bg-cream p-6 shadow-card sm:p-8";

  const titleClass =
    variant === "hero"
      ? "font-display text-2xl text-cream md:text-3xl"
      : "font-display text-2xl text-ink md:text-3xl";

  const subClass =
    variant === "hero" ? "mt-2 text-cream/70" : "mt-2 text-ink/70";

  async function handleInstall() {
    if (!canPrompt) return;
    setBusy(true);
    try {
      await promptInstall();
    } finally {
      setBusy(false);
    }
  }

  const showDismissTip = variant === "hero" && !locallyDismissed;

  return (
    <div className={wrap}>
      <p className={titleClass}>Play like an app — one tap.</p>
      <p className={subClass}>
        Add Draught to your app launcher for a full mobile game experience. The install prompt
        usually appears on the game page once PWA support is loaded there — tap Download below to jump
        there and finish install.
      </p>

      <div className="mt-6">
        {canPrompt ? (
          <button
            type="button"
            disabled={busy}
            onClick={() => void handleInstall()}
            className={`w-full rounded-full px-6 py-3 text-sm font-semibold transition disabled:opacity-60 sm:w-auto ${
              variant === "hero"
                ? "bg-amber-bright text-ink hover:bg-cream shadow-glow"
                : "bg-ink text-cream hover:bg-ink-soft"
            }`}
          >
            {busy ? "Opening install…" : "Download app"}
          </button>
        ) : (
          <a
            href={installHref}
            className={`inline-block w-full rounded-full px-6 py-3 text-center text-sm font-semibold transition sm:w-auto ${
              variant === "hero"
                ? "bg-amber-bright text-ink hover:bg-cream shadow-glow"
                : "bg-ink text-cream hover:bg-ink-soft"
            }`}
          >
            Download app
          </a>
        )}
      </div>

      <div className={`mt-4 flex flex-wrap items-center gap-2 text-xs ${variant === "hero" ? "text-cream/75" : "text-ink/70"}`}>
        <span className={`rounded-full px-3 py-1 ${variant === "hero" ? "bg-white/10" : "bg-sand"}`}>🤖 Android</span>
        <span className={`rounded-full px-3 py-1 ${variant === "hero" ? "bg-white/10" : "bg-sand"}`}>📱 iPhone</span>
        <span className={`rounded-full px-3 py-1 ${variant === "hero" ? "bg-white/10" : "bg-sand"}`}>💊 iPad</span>
        <span className={`rounded-full px-3 py-1 ${variant === "hero" ? "bg-white/10" : "bg-sand"}`}>🌐 Chrome</span>
        <span className={`rounded-full px-3 py-1 ${variant === "hero" ? "bg-white/10" : "bg-sand"}`}>🧭 Safari</span>
      </div>

      {!canPrompt && !isIos ? (
        <p className={`mt-4 text-xs ${variant === "hero" ? "text-cream/50" : "text-ink/50"}`}>
          On Android / desktop Chrome you&apos;ll typically use the ⋮ menu → Install app while viewing
          the live game. Download above opens the game and scrolls to the install strip.
        </p>
      ) : null}

      {!canPrompt && isIos ? (
        <p className={`mt-4 text-xs leading-relaxed ${variant === "hero" ? "text-cream/60" : "text-ink/60"}`}>
          iPhone/iPad doesn&apos;t offer the same Chrome-style Install sheet Android gets. Tap Download
          above; on the Draught tab use Safari&apos;s Share button →{" "}
          <span className="font-semibold">Add to Home Screen</span>, then launch from that icon so it opens
          without the Safari address bar.
        </p>
      ) : null}

      {variant === "hero" && showDismissTip ? (
        <button
          type="button"
          className="mt-6 text-xs text-cream/40 underline underline-offset-2 hover:text-cream/60"
          onClick={dismissLocal}
        >
          Don&apos;t show install tips this session
        </button>
      ) : null}
    </div>
  );
}
