import { isHex } from "@/lib/color";
import { parseEmbed } from "@/lib/embeds";
import { EMPTY_FIELDS, type ItemFields, type ItemKind, type LinkItem } from "@/lib/types";
import { normalizeUrl } from "@/lib/url";

export const fieldsOf = (link: LinkItem): ItemFields => {
  const { title, url, iconType, emoji, thumbnail, startAt, endAt, collapsible, gradFrom, gradTo } = link;
  return { title, url, iconType, emoji, thumbnail, startAt, endAt, collapsible, gradFrom, gradTo };
};

/** Returns an error message, or null when the fields are valid for the given kind. */
export function validateFields(kind: ItemKind, fields: ItemFields): string | null {
  if (kind === "divider") return null;
  if (!fields.title.trim() && kind !== "embed") return "Please enter a title.";
  if (fields.gradFrom && !isHex(fields.gradFrom)) return "Pick a valid card colour.";
  if (kind === "link" && !normalizeUrl(fields.url)) return "Enter a valid URL.";
  if (kind === "embed" && !parseEmbed(fields.url)) return "Paste a YouTube, Spotify or SoundCloud link.";
  if (fields.startAt && fields.endAt && fields.endAt <= fields.startAt) return "The end time must be after the start time.";
  return null;
}

/** Valid fields, tidied up for saving. */
export function cleanFields(kind: ItemKind, fields: ItemFields): ItemFields {
  return { ...fields, title: fields.title.trim(), url: kind === "link" ? normalizeUrl(fields.url) : fields.url.trim() };
}

/** Unsaved fields for the live preview, which has to cope with half-typed addresses. */
export function previewFields(kind: ItemKind, fields: ItemFields): ItemFields {
  return { ...fields, url: (kind === "link" && normalizeUrl(fields.url)) || fields.url };
}

/** The item being created, shown at the top of its group in the live preview. */
export function previewNewItem(kind: ItemKind, groupId: string | null, fields: ItemFields): LinkItem | null {
  if (!fields.title.trim() && !fields.url.trim()) return null;
  return { ...EMPTY_FIELDS, ...previewFields(kind, fields), id: "__new__", kind, groupId, active: true, order: -1e9, clicks: 0, createdAt: 0 };
}
