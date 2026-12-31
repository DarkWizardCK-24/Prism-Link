import {
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  closestCenter,
  pointerWithin,
  useSensor,
  useSensors,
  type CollisionDetection,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { useCallback, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { moveItems } from "@/lib/db/links";
import type { LinkItem } from "@/lib/types";
import { ROOT, buildTree, changedPositions, dropGroup, dropItem, moveToList, type LinkTree } from "./linkTree";

/** The page's items as a tree, with everything <DndContext> needs to rearrange and save it. */
export function useLinkTree(uid: string, links: LinkItem[]) {
  const [draggedId, setDraggedId] = useState<string | null>(null);
  // The rearranged tree while dragging and until Firestore echoes it back (ignored once `links` changes).
  const [moved, setMoved] = useState<{ tree: LinkTree; base: LinkItem[] } | null>(null);

  const byId = useMemo(() => new Map(links.map((link) => [link.id, link])), [links]);
  const saved = useMemo(() => buildTree(links), [links]);
  const tree = moved?.base === links ? moved.tree : saved;
  const isGroup = (id: string) => byId.get(id)?.kind === "group";

  const collisionDetection = useCallback<CollisionDetection>(
    (args) => {
      if (byId.get(String(args.active.id))?.kind === "group") {
        const topLevel = new Set([ROOT, ...tree[ROOT]]);
        return closestCenter({ ...args, droppableContainers: args.droppableContainers.filter((c) => topLevel.has(String(c.id))) });
      }
      const hits = pointerWithin(args);
      return hits.length ? hits : closestCenter(args);
    },
    [byId, tree],
  );

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  function onDragStart({ active }: DragStartEvent) {
    setDraggedId(String(active.id));
    setMoved(null);
  }

  function onDragOver({ active, over }: DragOverEvent) {
    const id = String(active.id);
    if (!over || active.id === over.id || isGroup(id)) return;
    const top = active.rect.current.translated?.top;
    const below = top !== undefined && top > over.rect.top + over.rect.height / 2;
    setMoved((current) => {
      const before = current?.base === links ? current.tree : saved;
      const after = moveToList(before, id, String(over.id), below);
      return after === before ? current : { tree: after, base: links };
    });
  }

  function onDragEnd({ active, over }: DragEndEvent) {
    setDraggedId(null);
    if (!over) return setMoved(null);
    const id = String(active.id);
    const next = (isGroup(id) ? dropGroup : dropItem)(tree, id, String(over.id));
    const positions = changedPositions(next, byId);
    if (positions.length === 0) return setMoved(null);
    setMoved({ tree: next, base: links });
    moveItems(uid, positions).catch(() => {
      toast.error("Couldn't save the new order.");
      setMoved(null);
    });
  }

  function onDragCancel() {
    setDraggedId(null);
    setMoved(null);
  }

  return {
    tree,
    byId,
    dragged: draggedId ? byId.get(draggedId) : undefined,
    dndProps: { sensors, collisionDetection, onDragStart, onDragOver, onDragEnd, onDragCancel },
  };
}
