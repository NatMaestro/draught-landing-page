import { useState } from "react";
import { useInstallPrompt } from "@/hooks/useInstallPrompt";

type Props = {
  installHref: string;
  variant?: "hero" | "card";
};

export function InstallCta({ installHref, variant = "card" }: Props) {
  const { canPrompt, isStandalone, promptInstall } = useInstallPrompt();
  const [busy, setBusy] = useState(false);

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

  if (isStandalone) {
    return (
      <div className={wrap}>
        <p className={titleClass}>Playing in app mode.</p>
        <p className={subClass}>
          You&apos;re already in an installed-style window—the game link below is handy if you
          want another tab open.
        </p>
        <div className="mt-6">
          <a
            href={installHref}
            className={`inline-block w-full rounded-full px-6 py-3 text-center text-sm font-semibold transition sm:w-auto ${
              variant === "hero"
                ? "bg-amber-bright text-ink hover:bg-cream shadow-glow"
                : "bg-ink text-cream hover:bg-ink-soft"
            }`}
          >
            Open Draught
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={wrap}>
      <p className={titleClass}>Play on mobile</p>
      <p className={subClass}>
        Opens the Draught web app — on phones with Chrome-style install support you get a real Install
        sheet, same idea as downloading from an app store.
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <a
          href={installHref}
          className={`inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-center text-sm font-semibold transition sm:w-auto ${
            variant === "hero"
              ? "bg-amber-bright text-ink hover:bg-cream shadow-glow"
              : "bg-ink text-cream hover:bg-ink-soft"
          }`}
        >
          Open Draught
        </a>
        {canPrompt ? (
          <button
            type="button"
            disabled={busy}
            onClick={() => void handleInstall()}
            className={`inline-flex w-full items-center justify-center rounded-full border px-6 py-3 text-sm font-semibold transition disabled:opacity-60 sm:w-auto ${
              variant === "hero"
                ? "border-cream/50 text-cream hover:bg-white/10"
                : "border-ink/20 text-ink hover:bg-ink/5"
            }`}
          >
            {busy ? "Working…" : "Install"}
          </button>
        ) : null}
      </div>
    </div>
  );
}
