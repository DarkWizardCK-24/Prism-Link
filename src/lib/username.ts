// Keep in step with pl_validUsername() in firestore.rules, which enforces the same limits.
const USERNAME_RE = /^[a-z0-9_.]{3,24}$/;
// Addresses the app uses itself.
const RESERVED_USERNAMES = new Set([
  "login",
  "signup",
  "forgot",
  "dashboard",
  "api",
  "admin",
  "settings",
  "about",
  "help",
  "support",
  "prism",
  "prismlink",
  "_next",
  "robots.txt",
  "sitemap.xml",
  "favicon.ico",
  "icon.svg",
]);

export const USERNAME_MIN = 3;
export const USERNAME_MAX = 24;

/** Drops the characters a username can't contain, for use while typing. */
export function sanitizeUsername(input: string) {
  return input.toLowerCase().replace(/[^a-z0-9_.]/g, "");
}

/** Returns the reason a username can't be used, or null when it is fine. */
export function validateUsername(username: string): string | null {
  if (!USERNAME_RE.test(username)) return "Use 3–24 letters, numbers, dots or underscores.";
  if (RESERVED_USERNAMES.has(username)) return "That username is reserved.";
  return null;
}
