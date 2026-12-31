import { dayKey, startOfDay } from "@/lib/time";
import type { AnalyticsEvent } from "@/lib/types";

export interface Count {
  label: string;
  count: number;
}

/** How often each label occurs, most frequent first. */
export function countBy<T>(items: T[], labelOf: (item: T) => string): Count[] {
  const counts = new Map<string, number>();
  for (const item of items) counts.set(labelOf(item), (counts.get(labelOf(item)) ?? 0) + 1);
  return [...counts].map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count);
}

/** The first moment of a period of `days` days that ends today. */
export const periodStart = (days: number, now: number) => startOfDay(now, 1 - days);

/** Totals, daily series and breakdowns for the last `range` days, in the owner's time zone. */
export function summarize(events: AnalyticsEvent[], range: number, now: number) {
  const days = Array.from({ length: range }, (_, i) => dayKey(startOfDay(now, i - range + 1)));
  const indexOf = new Map(days.map((day, i) => [day, i]));
  const series = { view: days.map(() => 0), click: days.map(() => 0) };
  // The stored `day` is the visitor's; the moment itself decides the day for the owner.
  const inPeriod = events.filter((event) => indexOf.has(dayKey(event.ts)));
  for (const event of inPeriod) series[event.type][indexOf.get(dayKey(event.ts))!]++;

  const views = inPeriod.filter((event) => event.type === "view");
  const totalViews = views.length;
  const totalClicks = inPeriod.length - totalViews;
  return {
    days,
    views: series.view,
    clicks: series.click,
    totalViews,
    totalClicks,
    clickRate: totalViews > 0 ? Math.min(100, Math.round((totalClicks / totalViews) * 100)) : 0,
    referrers: countBy(views, (event) => event.ref || "Direct").slice(0, 6),
    devices: countBy(views, (event) => event.device),
    countries: countBy(views, (event) => event.country).slice(0, 6),
  };
}

const regionNames = new Intl.DisplayNames(["en"], { type: "region" });

export function countryName(code: string): string {
  if (!code) return "Unknown";
  try {
    return regionNames.of(code) ?? code;
  } catch {
    return code;
  }
}
