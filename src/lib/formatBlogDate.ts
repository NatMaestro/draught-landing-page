/** ISO date yyyy-mm-dd */
export function formatBlogDateShort(iso: string) {
  if (!iso) return "";
  return new Date(iso + "T12:00:00").toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/** ISO date yyyy-mm-dd — long-form for article masthead */
export function formatBlogDateLong(iso: string) {
  if (!iso) return "";
  return new Date(iso + "T12:00:00").toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
