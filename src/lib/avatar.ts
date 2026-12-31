const AVATAR_API = "https://api.dicebear.com/9.x/notionists/svg";

/** A new generated avatar on every call. */
export function randomAvatar(username: string) {
  const seed = `${username}-${randomId()}`;
  return `${AVATAR_API}?backgroundType=gradientLinear&backgroundColor=c0aede,ffd5dc,ffdfbf,d1d4f9&seed=${encodeURIComponent(seed)}`;
}

/** Short id for list items inside a document. */
export function randomId() {
  return Math.random().toString(36).slice(2, 9);
}

export function initials(name: string) {
  const letters = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
  return letters || "?";
}
