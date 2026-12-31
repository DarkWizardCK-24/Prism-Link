import type { ReactNode } from "react";
import { LuFolder, LuHeading, LuMinus, LuPlay } from "react-icons/lu";
import { cn } from "@/lib/cn";
import { isHex } from "@/lib/color";
import { parseEmbed } from "@/lib/embeds";
import { plural } from "@/lib/format";
import { getPlatform } from "@/lib/platforms";
import { gradientCss } from "@/lib/themes";
import type { LinkItem } from "@/lib/types";
import { withoutScheme } from "@/lib/url";

/** What an item is called in the list, which for some kinds isn't its own title. */
export function itemTitle(item: LinkItem) {
  if (item.kind === "divider") return "Divider";
  if (item.kind === "embed") return item.title || `${embedName(item)} player`;
  return item.title;
}

const embedName = (item: LinkItem) => parseEmbed(item.url)?.provider ?? "Embed";

function itemSubtitle(item: LinkItem, childCount: number) {
  switch (item.kind) {
    case "group":
      return `${plural(childCount, "link")}${item.collapsible ? " · collapsible" : ""}`;
    case "header":
      return "Heading";
    case "divider":
      return "Separator line";
    case "embed":
      return `${embedName(item)} · inline player`;
    default:
      return `${getPlatform(item.url).name} · ${withoutScheme(item.url)}`;
  }
}

const KIND_ICONS = { group: LuFolder, header: LuHeading, divider: LuMinus, embed: LuPlay };

function itemIcon(item: LinkItem): ReactNode {
  if (item.kind === "link") {
    if (item.iconType === "emoji" && item.emoji) return <span className="text-xl">{item.emoji}</span>;
    // eslint-disable-next-line @next/next/no-img-element -- any address the owner pasted, or an inline image
    if (item.iconType === "image" && item.thumbnail) return <img src={item.thumbnail} alt="" className="h-full w-full object-cover" />;
  }
  const Icon = item.kind === "link" ? getPlatform(item.url).Icon : KIND_ICONS[item.kind];
  return <Icon className="h-5 w-5" />;
}

/** Icon tile, title and description of an item, shared by its card and the copy that follows a drag. */
export default function ItemSummary({ item, childCount = 0 }: { item: LinkItem; childCount?: number }) {
  const coloured = isHex(item.gradFrom);
  return (
    <>
      <div
        className={cn("flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl", !coloured && "bg-brand-soft text-violet-600")}
        style={coloured ? { ...gradientCss("rounded", item.gradFrom, item.gradTo), boxShadow: "none" } : undefined}
      >
        {itemIcon(item)}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-bold text-zinc-900">{itemTitle(item)}</p>
        <p className="truncate text-xs font-medium text-zinc-400">{itemSubtitle(item, childCount)}</p>
      </div>
    </>
  );
}
