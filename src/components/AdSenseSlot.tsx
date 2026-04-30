import { useEffect } from "react";
import { adsenseClient } from "@/lib/site";

type Props = {
  slot: string;
  format?: "auto" | "fluid" | "rectangle" | "vertical" | "horizontal";
  containerClass?: string;
  /** Shown until AdSense is configured or ads load */
  placeholderLabel?: string;
};

/**
 * Renders an AdSense unit when VITE_ADSENSE_CLIENT + slot id are set.
 * Otherwise shows a discreet placeholder — swap env vars after AdSense approval.
 */
export function AdSenseSlot({
  slot,
  format = "auto",
  containerClass = "",
  placeholderLabel = "Advertisement",
}: Props) {
  const enabled = Boolean(adsenseClient && slot && adsenseClient !== "");

  useEffect(() => {
    if (!enabled) return;
    try {
      (
        window as Window & {
          adsbygoogle?: Record<string, unknown>[];
        }
      ).adsbygoogle = (window as Window & { adsbygoogle?: unknown[] })
        .adsbygoogle || [];
      (window as Window & { adsbygoogle: unknown[] }).adsbygoogle.push({});
    } catch {
      /* ignore — ad block / no script */
    }
  }, [enabled, slot]);

  if (!enabled) {
    return (
      <aside
        className={`rounded-2xl border border-ink/10 bg-sand/60 px-4 py-16 text-center text-sm text-ink/50 ${containerClass}`}
        aria-hidden
      >
        <p className="font-medium uppercase tracking-wider">{placeholderLabel}</p>
        <p className="mt-2 text-xs text-ink/40">
          Connect Google AdSense via .env — see README in this folder.
        </p>
      </aside>
    );
  }

  return (
    <aside className={`overflow-hidden rounded-2xl ${containerClass}`}>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={adsenseClient}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
