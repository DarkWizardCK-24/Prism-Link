import type { Theme } from "@/lib/themes";
import EmbedPlayer from "./EmbedPlayer";
import LinkCard from "./LinkCard";
import PageBlock from "./PageBlock";
import type { PageItem, PageProfile } from "./pageLayout";

/** What every block on the page needs to know about the page it is on. */
export interface PageContext {
  profile: PageProfile;
  theme: Theme;
  now: number;
  preview: boolean;
  onLinkClick?: (id: string) => void;
}

export interface BlockProps {
  item: PageItem;
  /** The group the item is in, if any. */
  group?: PageItem;
  index: number;
  page: PageContext;
}

/** Any single item except a group. */
export default function PageItemBlock(props: BlockProps) {
  const { item, index, page } = props;
  switch (item.kind) {
    case "divider":
      return (
        <PageBlock index={index} className="py-2">
          <div className="h-px w-full" style={{ background: `linear-gradient(90deg, transparent, ${page.theme.line}, transparent)` }} />
        </PageBlock>
      );
    case "header":
      return (
        <PageBlock index={index} className="mb-3 mt-5 text-center">
          <span className="text-xs font-extrabold uppercase tracking-[0.18em]" style={{ color: page.theme.subtext }}>
            {item.title}
          </span>
        </PageBlock>
      );
    case "embed":
      return <EmbedPlayer {...props} />;
    default:
      return <LinkCard {...props} />;
  }
}
