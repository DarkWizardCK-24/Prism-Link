import { LuArrowUpRight } from "react-icons/lu";
import { getPlatform } from "@/lib/platforms";
import { linkCss } from "@/lib/themes";
import { countdown } from "@/lib/time";
import OutLink from "./OutLink";
import PageBlock from "./PageBlock";
import type { BlockProps } from "./PageItemBlock";
import { cardColours, type PageItem } from "./pageLayout";

const WEEK = 7 * 24 * 60 * 60 * 1000;

export default function LinkCard({ item, group, index, page }: BlockProps) {
  const { profile, theme, now, preview, onLinkClick } = page;
  const { from, to } = cardColours(profile, item, group);
  const endsIn = item.endAt ? item.endAt - now : 0;

  return (
    <PageBlock index={index} whileHover={{ scale: 1.025, y: -2 }} whileTap={{ scale: 0.97 }}>
      <OutLink
        url={item.url}
        preview={preview}
        onClick={() => onLinkClick?.(item.id)}
        style={linkCss(theme, profile.buttonStyle, profile.buttonShape, from, to)}
        className="relative flex min-h-14 items-center gap-3 px-3.5 py-2.5 text-[15px] font-semibold transition-shadow"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center">
          <LinkIcon item={item} />
        </span>
        <span className="min-w-0 flex-1 text-center">
          <span className="block truncate">{item.title}</span>
          {endsIn > 0 && endsIn < WEEK && <span className="mt-0.5 block text-[11px] font-bold opacity-75">⏳ Ends in {countdown(endsIn)}</span>}
        </span>
        <LuArrowUpRight className="h-4 w-4 shrink-0 opacity-60" />
      </OutLink>
    </PageBlock>
  );
}

function LinkIcon({ item }: { item: PageItem }) {
  if (item.iconType === "emoji" && item.emoji) return <span className="text-[22px] leading-none">{item.emoji}</span>;
  if (item.iconType === "image" && item.thumbnail) {
    // eslint-disable-next-line @next/next/no-img-element -- any address the owner pasted, or an inline image
    return <img src={item.thumbnail} alt="" referrerPolicy="no-referrer" className="h-9 w-9 rounded-lg object-cover" />;
  }
  const { Icon } = getPlatform(item.url);
  return <Icon className="h-5 w-5" />;
}
