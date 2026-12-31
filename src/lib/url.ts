/** Returns a safe absolute URL (http/https/mailto/tel only) or "" when invalid. */
export function normalizeUrl(input: string): string {
  const v = input.trim();
  if (!v) return "";
  if (/^(mailto:|tel:)/i.test(v)) return v.length > 7 ? v : "";
  if (/^https?:\/\//i.test(v)) return isValidHttp(v) ? v : "";
  if (/^[a-z][a-z0-9+.-]*:(?!\d)/i.test(v) || v.includes("://")) return "";
  const withScheme = `https://${v}`;
  return isValidHttp(withScheme) ? withScheme : "";
}

function isValidHttp(v: string) {
  try {
    const u = new URL(v);
    return u.hostname.includes(".") || u.hostname === "localhost";
  } catch {
    return false;
  }
}

export function safeHref(url: string) {
  return normalizeUrl(url) || "#";
}

/** "https://github.com/mia" -> "github.com/mia" */
export function withoutScheme(url: string) {
  return url.replace(/^https?:\/\//, "");
}

/** The address of a public page, on whichever domain the app is running. */
export function profileUrl(username: string) {
  return typeof window === "undefined" ? `/${username}` : `${window.location.origin}/${username}`;
}
