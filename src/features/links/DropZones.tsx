import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { AnimatePresence } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ROOT, groupKey } from "./linkTree";

/** Drop target and sortable list for the links inside one group. */
export function GroupBody({ groupId, ids, children }: { groupId: string; ids: string[]; children: ReactNode }) {
  const { setNodeRef, isOver } = useDroppable({ id: groupKey(groupId) });
  return (
    <SortableContext items={ids} strategy={verticalListSortingStrategy}>
      <div
        ref={setNodeRef}
        data-group-body={groupId}
        className={cn(
          "mt-3 min-h-16 space-y-3 rounded-2xl border-2 border-dashed p-2.5 transition-colors",
          isOver ? "border-violet-400 bg-violet-50" : "border-zinc-200 bg-zinc-50/60",
        )}
      >
        <AnimatePresence initial={false}>{children}</AnimatePresence>
        {ids.length === 0 && <p className="py-3 text-center text-xs font-semibold text-zinc-400">Drag links here, or press “Add link”</p>}
      </div>
    </SortableContext>
  );
}

/** Drop target below the list; it only shows while a link is being dragged. */
export function TopLevelEnd({ show }: { show: boolean }) {
  const { setNodeRef, isOver } = useDroppable({ id: ROOT });
  const look = isOver ? "border-violet-400 bg-violet-50 text-violet-600" : "border-zinc-200 text-zinc-400";
  return (
    <div
      ref={setNodeRef}
      className={cn(
        "rounded-2xl border-2 border-dashed text-center text-xs font-semibold transition-all",
        show ? cn("mt-3 flex h-14 items-center justify-center", look) : "h-1 border-transparent",
      )}
    >
      {show && "Drop here to place at the top level"}
    </div>
  );
}
