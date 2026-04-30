import { useEffect, useState, useCallback } from "react";

export function useInstallPrompt(): {
  canPrompt: boolean;
  isStandalone: boolean;
  isIos: boolean;
  promptInstall: () => Promise<boolean>;
  dismissLocal: () => void;
  locallyDismissed: boolean;
} {
  const [event, setEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [locallyDismissed, setLocallyDismissed] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("draught_install_dismiss") === "1") {
        setLocallyDismissed(true);
      }
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    const onBip = (e: Event) => {
      e.preventDefault();
      setEvent(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onBip);
    return () => window.removeEventListener("beforeinstallprompt", onBip);
  }, []);

  const isStandalone = useCallback(() => {
    return (
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone ===
        true
    );
  }, []);

  const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
  const isIos = /iphone|ipad|ipod/i.test(ua);

  const promptInstall = useCallback(async () => {
    if (!event) return false;
    await event.prompt();
    const choice = await event.userChoice;
    setEvent(null);
    return choice.outcome === "accepted";
  }, [event]);

  const dismissLocal = useCallback(() => {
    try {
      sessionStorage.setItem("draught_install_dismiss", "1");
    } catch {
      /* ignore */
    }
    setLocallyDismissed(true);
  }, []);

  return {
    canPrompt: Boolean(event) && !isStandalone(),
    isStandalone: isStandalone(),
    isIos,
    promptInstall,
    dismissLocal,
    locallyDismissed,
  };
}
