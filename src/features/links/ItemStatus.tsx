import { LuClock, LuMousePointerClick } from "react-icons/lu";
import Badge from "@/components/ui/Badge";
import { plural } from "@/lib/format";
import { shortDate } from "@/lib/time";
import type { LinkItem } from "@/lib/types";

/** Click count and schedule state of an item. */
export default function ItemStatus({ item, now }: { item: LinkItem; now: number }) {
  return (
    <>
      {item.kind === "link" && (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-50 px-3 py-1 text-xs font-bold text-zinc-500">
          <LuMousePointerClick className="h-3.5 w-3.5" /> {plural(item.clicks, "click")}
        </span>
      )}
      <ScheduleBadge item={item} now={now} />
    </>
  );
}

function ScheduleBadge({ item: { startAt, endAt }, now }: { item: LinkItem; now: number }) {
  if (endAt && now >= endAt) return <Badge tone="rose">Expired</Badge>;
  if (startAt && now < startAt) {
    return (
      <Badge tone="amber">
        <LuClock /> Starts {shortDate(startAt)}
      </Badge>
    );
  }
  if (!endAt) return null;
  return (
    <Badge tone="emerald">
      <LuClock /> Ends {shortDate(endAt)}
    </Badge>
  );
}
