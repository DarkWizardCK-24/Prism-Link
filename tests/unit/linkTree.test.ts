import { describe, expect, it } from "vitest";
import { ROOT, buildTree, changedPositions, dropGroup, dropItem, groupKey, moveToList } from "@/features/links/linkTree";
import { LINK_DEFAULTS, type LinkItem } from "@/lib/types";

const item = (id: string, order: number, extra: Partial<LinkItem> = {}): LinkItem => ({ ...LINK_DEFAULTS, id, order, active: true, clicks: 0, createdAt: 0, ...extra });

// a, group g (x, y), b, group h (empty)
const items = [
  item("a", 0),
  item("g", 1, { kind: "group" }),
  item("b", 2),
  item("h", 3, { kind: "group" }),
  item("y", 1, { groupId: "g" }),
  item("x", 0, { groupId: "g" }),
];
const byId = new Map(items.map((i) => [i.id, i]));
const G = groupKey("g");
const H = groupKey("h");
const tree = buildTree(items);

describe("buildTree", () => {
  it("sorts items into the top level and their groups", () => {
    expect(tree).toEqual({ [ROOT]: ["a", "g", "b", "h"], [G]: ["x", "y"], [H]: [] });
  });

  it("keeps items of a deleted group at the top level", () => {
    expect(buildTree([item("a", 0, { groupId: "gone" })])).toEqual({ [ROOT]: ["a"] });
  });
});

describe("moveToList", () => {
  it("moves an item above or below the one it hovers", () => {
    expect(moveToList(tree, "a", "x", false)[G]).toEqual(["a", "x", "y"]);
    expect(moveToList(tree, "a", "x", true)).toEqual({ [ROOT]: ["g", "b", "h"], [G]: ["x", "a", "y"], [H]: [] });
  });

  it("appends when hovering a list itself, such as an empty group", () => {
    expect(moveToList(tree, "a", H, false)[H]).toEqual(["a"]);
    expect(moveToList(tree, "x", ROOT, false)[ROOT]).toEqual(["a", "g", "b", "h", "x"]);
  });

  it("changes nothing within one list or for unknown targets", () => {
    expect(moveToList(tree, "a", "b", true)).toBe(tree);
    expect(moveToList(tree, "a", "nope", true)).toBe(tree);
  });
});

describe("dropItem", () => {
  it("reorders within a list", () => {
    expect(dropItem(tree, "a", "b")[ROOT]).toEqual(["g", "b", "a", "h"]);
    expect(dropItem(tree, "x", G)[G]).toEqual(["y", "x"]);
  });

  it("changes nothing when dropped on itself", () => {
    expect(dropItem(tree, "a", "a")).toBe(tree);
  });
});

describe("dropGroup", () => {
  it("moves among the top-level items, also when dropped on something inside a group", () => {
    expect(dropGroup(tree, "h", "a")[ROOT]).toEqual(["h", "a", "g", "b"]);
    expect(dropGroup(tree, "h", "x")[ROOT]).toEqual(["a", "h", "g", "b"]);
    expect(dropGroup(tree, "g", ROOT)[ROOT]).toEqual(["a", "b", "h", "g"]);
  });
});

describe("changedPositions", () => {
  it("is empty for an unchanged page", () => {
    expect(changedPositions(tree, byId)).toEqual([]);
  });

  it("lists only the items that moved, with their new parent", () => {
    expect(changedPositions(moveToList(tree, "b", "y", true), byId)).toEqual([
      { id: "h", order: 2, groupId: null },
      { id: "b", order: 2, groupId: "g" },
    ]);
  });
});
