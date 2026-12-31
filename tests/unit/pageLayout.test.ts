import { describe, expect, it } from "vitest";
import { cardColours, hasContent, layOutPage, type PageItem, type PageProfile } from "@/components/profile/pageLayout";

const item = (id: string, extra: Partial<PageItem> = {}): PageItem => ({ id, title: id, url: "", active: true, ...extra });
const idsAt = (items: PageItem[], now = 100) => layOutPage(items, now).map(({ item, children }) => [item.id, ...children.map((c) => c.id)].join(">"));

describe("layOutPage", () => {
  it("orders items and nests links in their group", () => {
    expect(idsAt([item("b", { order: 2 }), item("x", { groupId: "g" }), item("g", { kind: "group", order: 1 }), item("a", { order: 0 })])).toEqual(["a", "g>x", "b"]);
  });

  it("leaves out hidden items, empty groups and everything in a hidden group", () => {
    expect(idsAt([item("a", { active: false }), item("g", { kind: "group" }), item("h", { kind: "group", active: false }), item("x", { groupId: "h" })])).toEqual([]);
  });

  it("follows the schedule, including the exact start and end", () => {
    const scheduled = [item("a", { startAt: 100, endAt: 200 })];
    expect([99, 100, 199, 200].map((now) => idsAt(scheduled, now).length)).toEqual([0, 1, 1, 0]);
  });
});

it("doesn't count headings and dividers as content", () => {
  const entries = layOutPage([item("a", { kind: "header" }), item("b", { kind: "divider" })], 0);
  expect(hasContent(entries)).toBe(false);
});

it("takes card colours from the link, then the group, then the page", () => {
  const profile = { cardFrom: "#000001", cardTo: "" } as PageProfile;
  const group = item("g", { gradFrom: "#000002", gradTo: "#000003" });
  expect(cardColours(profile, item("a", { gradFrom: "#000004" }), group).from).toBe("#000004");
  expect(cardColours(profile, item("a"), group)).toEqual({ from: "#000002", to: "#000003" });
  expect(cardColours(profile, item("a")).from).toBe("#000001");
});
