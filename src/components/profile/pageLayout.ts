import { isLive, type LinkItem, type Profile } from "@/lib/types";

/** The parts of a profile a page needs; the rest falls back to the theme. */
export type PageProfile = Pick<Profile, "username" | "displayName" | "bio" | "avatarUrl" | "theme" | "buttonStyle" | "buttonShape"> &
  Partial<Pick<Profile, "socials" | "bgType" | "bgColor" | "bgColor2" | "bgImage" | "bgOverlay" | "cardFrom" | "cardTo">>;

export type PageItem = Pick<LinkItem, "id" | "title" | "url" | "active"> & Partial<LinkItem>;

export interface PageEntry {
  item: PageItem;
  /** The visible links of a group; empty for everything else. */
  children: PageItem[];
}

/** What a visitor sees at `now`, in order. Hidden and out-of-schedule items and empty groups are left out. */
export function layOutPage(items: PageItem[], now: number): PageEntry[] {
  const sorted = [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const groupIds = new Set(sorted.filter((item) => item.kind === "group").map((item) => item.id));
  const parentOf = (item: PageItem) => (item.kind !== "group" && item.groupId && groupIds.has(item.groupId) ? item.groupId : null);

  return sorted
    .filter((item) => isLive(item, now) && parentOf(item) === null)
    .map((item) => ({ item, children: item.kind === "group" ? sorted.filter((child) => parentOf(child) === item.id && isLive(child, now)) : [] }))
    .filter(({ item, children }) => item.kind !== "group" || children.length > 0);
}

/** Headings and dividers alone don't make a page. */
export const hasContent = (entries: PageEntry[]) => entries.some(({ item }) => item.kind !== "header" && item.kind !== "divider");

/** The card colour that applies to a link: its own, then its group's, then the page's. Empty means the theme's. */
export function cardColours(profile: PageProfile, link: PageItem, group?: PageItem): { from?: string; to?: string } {
  const owner = [link, group].find((item) => item?.gradFrom);
  return owner ? { from: owner.gradFrom, to: owner.gradTo } : { from: profile.cardFrom, to: profile.cardTo };
}
