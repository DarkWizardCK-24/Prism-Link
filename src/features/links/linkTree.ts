import { arrayMove } from "@dnd-kit/sortable";
import type { Position } from "@/lib/db/links";
import type { LinkItem } from "@/lib/types";

/**
 * The page as lists of item ids: one for the top level and one per group.
 * Drag and drop only ever moves ids between these lists.
 */
export type LinkTree = Record<string, string[]>;

export const ROOT = "c:root";
export const groupKey = (groupId: string) => `c:${groupId}`;
const isList = (key: string) => key.startsWith("c:");
const groupIdOf = (key: string) => (key === ROOT ? null : key.slice(2));

export function buildTree(links: LinkItem[]): LinkTree {
  const tree: LinkTree = { [ROOT]: [] };
  for (const link of links) if (link.kind === "group") tree[groupKey(link.id)] = [];
  for (const link of [...links].sort((a, b) => a.order - b.order)) {
    const parent = link.kind !== "group" && link.groupId ? tree[groupKey(link.groupId)] : undefined;
    (parent ?? tree[ROOT]).push(link.id);
  }
  return tree;
}

/** The list a drag target belongs to; the target is either a list itself or an item in one. */
function listOf(tree: LinkTree, target: string) {
  return isList(target) ? (target in tree ? target : undefined) : Object.keys(tree).find((key) => tree[key].includes(target));
}

function reorder(tree: LinkTree, key: string, from: number, to: number): LinkTree {
  if (from < 0 || to < 0 || from === to) return tree;
  return { ...tree, [key]: arrayMove(tree[key], from, to) };
}

/** While dragging: moves an item into the list it hovers, next to `target`. */
export function moveToList(tree: LinkTree, id: string, target: string, below: boolean): LinkTree {
  const from = listOf(tree, id);
  const to = listOf(tree, target);
  if (!from || !to || from === to) return tree;
  const index = isList(target) ? tree[to].length : tree[to].indexOf(target) + (below ? 1 : 0);
  return {
    ...tree,
    [from]: tree[from].filter((x) => x !== id),
    [to]: [...tree[to].slice(0, index), id, ...tree[to].slice(index)],
  };
}

/** On drop: puts an item in its final place within the list it is in. */
export function dropItem(tree: LinkTree, id: string, target: string): LinkTree {
  const key = listOf(tree, id);
  if (!key || listOf(tree, target) !== key) return tree;
  const list = tree[key];
  return reorder(tree, key, list.indexOf(id), isList(target) ? list.length - 1 : list.indexOf(target));
}

/** On drop: groups only move among the top-level items, whatever they were dropped on. */
export function dropGroup(tree: LinkTree, id: string, target: string): LinkTree {
  const root = tree[ROOT];
  const list = listOf(tree, target);
  const neighbour = !list || (list === ROOT && !isList(target)) ? target : groupIdOf(list);
  return reorder(tree, ROOT, root.indexOf(id), neighbour === null ? root.length - 1 : root.indexOf(neighbour));
}

/** The items whose saved position differs from the tree. */
export function changedPositions(tree: LinkTree, byId: Map<string, LinkItem>): Position[] {
  return Object.entries(tree).flatMap(([key, ids]) => {
    const groupId = groupIdOf(key);
    return ids.flatMap((id, order) => {
      const item = byId.get(id);
      return item && (item.order !== order || item.groupId !== groupId) ? [{ id, order, groupId }] : [];
    });
  });
}
