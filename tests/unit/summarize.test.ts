import { describe, expect, it } from "vitest";
import { countryName, periodStart, summarize } from "@/features/analytics/summarize";
import type { AnalyticsEvent } from "@/lib/types";

const at = (text: string) => new Date(text).getTime();
const now = at("2026-03-10T15:00");
const event = (when: string, extra: Partial<AnalyticsEvent> = {}): AnalyticsEvent => ({ type: "view", ts: at(when), day: "", ref: "Direct", device: "mobile", country: "", ...extra });

describe("summarize", () => {
  it("counts per local day, ignoring the visitor's own day", () => {
    const stats = summarize(
      [event("2026-03-10T00:00", { day: "2026-03-09" }), event("2026-03-09T23:59", { type: "click" }), event("2026-03-04T00:00"), event("2026-03-03T23:59")],
      7,
      now,
    );
    expect(stats.days[0]).toBe("2026-03-04");
    expect(stats.views).toEqual([1, 0, 0, 0, 0, 0, 1]);
    expect(stats.clicks).toEqual([0, 0, 0, 0, 0, 1, 0]);
    expect(stats.clickRate).toBe(50);
  });

  it("has every day once across a clock change (8 March 2026)", () => {
    const { days } = summarize([], 30, now);
    expect(new Set(days).size).toBe(30);
    expect(days.at(-1)).toBe("2026-03-10");
  });

  it("ranks where visitors come from, using views only", () => {
    const stats = summarize([event("2026-03-10T01:00", { ref: "x.com" }), event("2026-03-10T02:00", { ref: "x.com" }), event("2026-03-10T03:00", { ref: "" }), event("2026-03-10T03:00", { type: "click", ref: "a.com" })], 7, now);
    expect(stats.referrers).toEqual([
      { label: "x.com", count: 2 },
      { label: "Direct", count: 1 },
    ]);
  });

  it("copes with no events and caps the click rate", () => {
    expect(summarize([], 7, now).clickRate).toBe(0);
    const clicks = Array.from({ length: 3 }, () => event("2026-03-10T01:00", { type: "click" }));
    expect(summarize([event("2026-03-10T01:00"), ...clicks], 7, now).clickRate).toBe(100);
  });
});

it("starts the period at midnight of its first day", () => {
  expect(periodStart(7, now)).toBe(at("2026-03-04T00:00"));
});

it("names countries and survives bad codes", () => {
  expect([countryName("IN"), countryName(""), countryName("?")]).toEqual(["India", "Unknown", "?"]);
});
