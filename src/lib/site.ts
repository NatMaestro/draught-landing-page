/** Base URL for the playable web app (e.g. production game host or localhost). */
export const playAppUrl = (
  import.meta.env.VITE_PLAY_APP_URL ?? "http://localhost:5173"
).replace(/\/$/, "");

export const playHref = `${playAppUrl}/play`;
export const homeHref = `${playAppUrl}/home`;

/** Opens the web game with a cue to scroll to Install on that page (marketing “Download”). */
export const downloadAppHref = `${playAppUrl}/home?install=1`;

export const adsenseClient = import.meta.env.VITE_ADSENSE_CLIENT ?? "";
export const adsenseSlots = {
  blogSidebar: import.meta.env.VITE_ADSENSE_BLOG_SIDEBAR ?? "",
  blogInArticle: import.meta.env.VITE_ADSENSE_BLOG_IN_ARTICLE ?? "",
};

/** Django marketing CMS base, e.g. http://127.0.0.1:8000/api/cms (no trailing slash). */
export function cmsApiBaseUrl(): string {
  const raw = import.meta.env.VITE_CMS_API_URL?.trim();
  return raw ? raw.replace(/\/$/, "") : "";
}

/** Canonical site origin for JSON-LD, e.g. https://your-landing.pages.dev */
export function publicSiteOrigin(): string {
  const raw = import.meta.env.VITE_PUBLIC_SITE_URL?.trim();
  return raw ? raw.replace(/\/$/, "") : "";
}
