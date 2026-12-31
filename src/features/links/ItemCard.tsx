import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { AnimatePresence, motion } from "framer-motion";
import { useState, type ReactNode } from "react";
import toast from "react-hot-toast";
import { LuChevronDown, LuGripVertical, LuPlus } from "react-icons/lu";
import Button from "@/components/ui/Button";
import Toggle from "@/components/ui/Toggle";
import { cn } from "@/lib/cn";
import { updateLink } from "@/lib/db/links";
import type { ItemKind, LinkItem } from "@/lib/types";
import ItemActions from "./ItemActions";
import ItemEditor, { type OnDraft } from "./ItemEditor";
import ItemStatus from "./ItemStatus";
import ItemSummary, { itemTitle } from "./ItemSummary";

const DASHED = "border-dashed border-zinc-200 bg-white/70";
const LOOKS: Record<ItemKind, string> = {
  link: "border-zinc-100 bg-white",
  embed: "border-zinc-100 bg-white",
  group: "border-violet-100 bg-white/80",
  header: DASHED,
  divider: DASHED,
};

export default function ItemCard({
  uid,
  item,
  now,
  onDraft,
  onDelete,
  group,
}: {
  uid: string;
  item: LinkItem;
  now: number;
  onDraft: OnDraft;
  onDelete: (item: LinkItem) => Promise<void>;
  /** Only for groups: the links inside and how to add one. */
  group?: { childCount: number; onAddLink: () => void; body: ReactNode };
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: item.id });
  const [editing, setEditing] = useState(false);
  const [open, setOpen] = useState(true);
  const expired = !!item.endAt && now >= item.endAt;

  function setActive(active: boolean) {
    updateLink(uid, item.id, { active }).catch(() => toast.error("Couldn't update."));
  }

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition, opacity: isDragging ? 0.35 : 1, position: "relative", zIndex: isDragging ? 20 : undefined }}
      data-item-id={item.id}
      data-kind={item.kind}
    >
      <motion.div
        initial={{ opacity: 0, y: -12, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, x: -40, scale: 0.95 }}
        className={cn("rounded-3xl border p-3.5 shadow-sm sm:p-4", LOOKS[item.kind], (!item.active || expired) && "opacity-70")}
      >
        <div className="flex items-center gap-3">
          <button
            {...attributes}
            {...listeners}
            className="touch-none cursor-grab rounded-lg p-1.5 text-zinc-300 hover:bg-zinc-50 hover:text-zinc-500 active:cursor-grabbing"
            aria-label={`Drag ${itemTitle(item)}`}
            data-drag-handle
          >
            <LuGripVertical className="h-5 w-5" />
          </button>
          <ItemSummary item={item} childCount={group?.childCount} />
          {group && (
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Collapse group" : "Expand group"}
              aria-expanded={open}
              className="rounded-full p-1.5 text-zinc-400 hover:bg-zinc-100"
            >
              <LuChevronDown className={cn("h-5 w-5 transition-transform", !open && "-rotate-90")} />
            </button>
          )}
          <Toggle checked={item.active} onChange={setActive} label={`Show ${itemTitle(item)}`} />
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {group && (
              <Button size="sm" variant="secondary" onClick={group.onAddLink}>
                <LuPlus /> Add link
              </Button>
            )}
            <ItemStatus item={item} now={now} />
          </div>
          <div className="flex items-center gap-1">
            <ItemActions item={item} editing={editing} onEdit={() => setEditing((e) => !e)} onDelete={() => onDelete(item)} />
          </div>
        </div>

        <AnimatePresence initial={false}>
          {editing && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <ItemEditor uid={uid} item={item} onDraft={onDraft} onSaved={() => setEditing(false)} />
            </motion.div>
          )}
        </AnimatePresence>

        {open && group?.body}
      </motion.div>
    </div>
  );
}
