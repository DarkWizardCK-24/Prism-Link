export type ButtonStyle = "solid" | "glass" | "outline";
export type ButtonShape = "pill" | "rounded" | "square";
export type BgType = "theme" | "color" | "gradient" | "image";
export type ItemKind = "link" | "group" | "header" | "divider" | "embed";
export type IconKind = "auto" | "emoji" | "image";

export interface SocialLink {
  id: string;
  url: string;
}

export interface Profile {
  uid: string;
  username: string;
  displayName: string;
  bio: string;
  avatarUrl: string;
  theme: string;
  buttonStyle: ButtonStyle;
  buttonShape: ButtonShape;
  socials: SocialLink[];
  bgType: BgType;
  bgColor: string;
  bgColor2: string;
  bgImage: string;
  bgOverlay: number;
  cardFrom: string;
  cardTo: string;
  views: number;
  createdAt: number;
}

export interface LinkItem {
  id: string;
  kind: ItemKind;
  title: string;
  url: string;
  active: boolean;
  order: number;
  clicks: number;
  createdAt: number;
  iconType: IconKind;
  emoji: string;
  thumbnail: string;
  startAt: number | null;
  endAt: number | null;
  collapsible: boolean;
  /** Id of the parent group, or null for top-level items. */
  groupId: string | null;
  /** Optional custom card gradient (hex). Empty = inherit from group / profile / theme. */
  gradFrom: string;
  gradTo: string;
}

export interface AnalyticsEvent {
  type: "view" | "click";
  linkId?: string;
  ts: number;
  day: string;
  ref: string;
  device: "mobile" | "tablet" | "desktop";
  country: string;
}

/** What the owner can edit in the item forms. */
export type ItemFields = Pick<
  LinkItem,
  "title" | "url" | "iconType" | "emoji" | "thumbnail" | "startAt" | "endAt" | "collapsible" | "gradFrom" | "gradTo"
>;

/** What the owner can edit in the Appearance tab. */
export type ProfileEdit = Partial<Omit<Profile, "uid" | "username" | "views" | "createdAt">>;

/** Values for fields that documents written by older versions don't have. */
export const PROFILE_DEFAULTS = {
  socials: [],
  bgType: "theme",
  bgColor: "#e11d48",
  bgColor2: "#7c3aed",
  bgImage: "",
  bgOverlay: 30,
  cardFrom: "",
  cardTo: "",
} satisfies Partial<Profile>;

export const EMPTY_FIELDS: ItemFields = {
  title: "",
  url: "",
  iconType: "auto",
  emoji: "",
  thumbnail: "",
  startAt: null,
  endAt: null,
  collapsible: false,
  gradFrom: "",
  gradTo: "",
};

export const LINK_DEFAULTS = {
  ...EMPTY_FIELDS,
  kind: "link",
  groupId: null,
} satisfies Partial<LinkItem>;

/** A link is visible when active and inside its optional schedule window. */
export function isLive(item: Pick<LinkItem, "active"> & Partial<Pick<LinkItem, "startAt" | "endAt">>, now: number) {
  return item.active && (!item.startAt || now >= item.startAt) && (!item.endAt || now < item.endAt);
}
