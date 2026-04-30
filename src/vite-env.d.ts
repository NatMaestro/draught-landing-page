/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PLAY_APP_URL?: string;
  readonly VITE_CMS_API_URL?: string;
  readonly VITE_PUBLIC_SITE_URL?: string;
  readonly VITE_ADSENSE_CLIENT?: string;
  readonly VITE_ADSENSE_BLOG_SIDEBAR?: string;
  readonly VITE_ADSENSE_BLOG_IN_ARTICLE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare global {
  interface BeforeInstallPromptEvent extends Event {
    readonly platforms: string[];
    prompt(): Promise<void>;
    readonly userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
  }
}

export {};
