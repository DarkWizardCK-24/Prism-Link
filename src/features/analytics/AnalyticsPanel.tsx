import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import type { IconType } from "react-icons";
import { LuEye, LuGlobe, LuMonitor, LuMousePointerClick, LuPercent, LuSmartphone, LuTablet, LuTrophy } from "react-icons/lu";
import Card from "@/components/ui/Card";
import Segmented from "@/components/ui/Segmented";
import Spinner from "@/components/ui/Spinner";
import { useNow } from "@/hooks/useNow";
import { cn } from "@/lib/cn";
import { compact } from "@/lib/format";
import { getPlatform } from "@/lib/platforms";
import { startOfDay } from "@/lib/time";
import type { AnalyticsEvent, LinkItem, Profile } from "@/lib/types";
import BarList from "./BarList";
import TrendChart from "./TrendChart";
import { countryName, summarize } from "./summarize";
import { useEvents } from "./useEvents";

const RANGES = [
  { id: 7, label: "7 days" },
  { id: 30, label: "30 days" },
];

const DEVICE_ICONS: Record<AnalyticsEvent["device"], IconType> = { mobile: LuSmartphone, tablet: LuTablet, desktop: LuMonitor };

const NO_VISITS = "No visits yet.";

export default function AnalyticsPanel({ profile, links }: { profile: Profile; links: LinkItem[] }) {
  const [range, setRange] = useState(7);
  const { events, failed } = useEvents(profile.uid, range);
  const today = startOfDay(useNow());
  const stats = useMemo(() => summarize(events ?? [], range, today), [events, range, today]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-zinc-500">All-time: {compact(profile.views)} views</p>
        <Segmented look="brand" value={range} options={RANGES} onChange={setRange} />
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Stat icon={LuEye} label="Views" value={compact(stats.totalViews)} tint="from-violet-500 to-fuchsia-500" />
        <Stat icon={LuMousePointerClick} label="Clicks" value={compact(stats.totalClicks)} tint="from-pink-500 to-orange-400" />
        <Stat icon={LuPercent} label="Click rate" value={`${stats.clickRate}%`} tint="from-sky-500 to-indigo-500" />
      </div>

      <Card title="Traffic over time">
        <div className="mb-2 flex gap-4 text-xs font-bold text-zinc-500">
          <Legend color="bg-violet-600" label="Views" />
          <Legend color="bg-rose-500" label="Clicks" />
        </div>
        {events ? (
          <TrendChart days={stats.days} views={stats.views} clicks={stats.clicks} />
        ) : (
          <div className="flex h-52 items-center justify-center text-sm text-zinc-400">
            {failed ? "Couldn't load your analytics. Try again later." : <Spinner className="text-violet-500" />}
          </div>
        )}
        {events && stats.totalViews + stats.totalClicks === 0 && (
          <p className="mt-2 text-center text-xs font-medium text-zinc-400">No activity in this period yet. Share your link to get started.</p>
        )}
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card title="Top referrers" icon={<LuGlobe className="text-violet-500" />}>
          <BarList empty={NO_VISITS} rows={stats.referrers.map(({ label, count }) => ({ key: label, label: <span className="truncate">{label}</span>, count }))} />
        </Card>
        <Card title="Countries" icon={<span>🌍</span>}>
          <BarList
            empty={NO_VISITS}
            color="bg-gradient-to-r from-sky-500 to-indigo-500"
            rows={stats.countries.map(({ label: code, count }) => ({
              key: code || "?",
              label: (
                <>
                  <span className="rounded-md bg-sky-50 px-1.5 py-0.5 text-[10px] font-extrabold text-sky-600">{code || "—"}</span>
                  <span className="truncate">{countryName(code)}</span>
                </>
              ),
              count,
            }))}
          />
          {stats.countries.length > 0 && stats.countries.every(({ label }) => !label) && (
            <p className="mt-3 text-xs text-zinc-400">Country data appears once the site is hosted on Vercel or Cloudflare.</p>
          )}
        </Card>
      </div>

      <Card title="Devices" icon={<LuSmartphone className="text-pink-500" />}>
        <BarList
          empty={NO_VISITS}
          color="bg-gradient-to-r from-pink-500 to-orange-400"
          rows={stats.devices.map(({ label: device, count }) => {
            const Icon = DEVICE_ICONS[device as AnalyticsEvent["device"]] ?? LuMonitor;
            return {
              key: device,
              label: (
                <>
                  <Icon className="h-4 w-4 text-pink-500" />
                  <span className="capitalize">{device}</span>
                </>
              ),
              count,
            };
          })}
        />
      </Card>

      <TopLinks links={links} />
    </div>
  );
}

function TopLinks({ links }: { links: LinkItem[] }) {
  const ranked = links
    .filter((link) => link.kind === "link")
    .sort((a, b) => b.clicks - a.clicks)
    .slice(0, 8);
  return (
    <Card title="Top links (all time)" icon={<LuTrophy className="text-amber-500" />}>
      <BarList
        empty="Add links to start collecting stats."
        rows={ranked.map(({ id, url, title, clicks }) => {
          const { Icon } = getPlatform(url);
          return {
            key: id,
            label: (
              <>
                <Icon className="h-4 w-4 shrink-0 text-violet-500" />
                <span className="truncate">{title}</span>
              </>
            ),
            count: clicks,
          };
        })}
      />
    </Card>
  );
}

function Stat({ icon: Icon, label, value, tint }: { icon: IconType; label: string; value: string; tint: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-zinc-100 bg-white p-4 shadow-sm">
      <div className={cn("flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br text-white", tint)}>
        <Icon className="h-5 w-5" />
      </div>
      <p className="mt-3 font-display text-2xl font-extrabold tracking-tight">{value}</p>
      <p className="text-xs font-semibold text-zinc-400">{label}</p>
    </motion.div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={cn("h-2.5 w-2.5 rounded-full", color)} />
      {label}
    </span>
  );
}
