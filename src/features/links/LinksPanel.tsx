import { DndContext, DragOverlay } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { LuGripVertical, LuPlus } from "react-icons/lu";
import { useNow } from "@/hooks/useNow";
import { addLink, deleteGroup, deleteLink } from "@/lib/db/links";
import { EMPTY_FIELDS, type ItemFields, type ItemKind, type LinkItem } from "@/lib/types";
import AddItemBar from "./AddItemBar";
import { GroupBody, TopLevelEnd } from "./DropZones";
import ItemCard from "./ItemCard";
import type { OnDraft } from "./ItemEditor";
import ItemSummary from "./ItemSummary";
import NewItemForm from "./NewItemForm";
import { cleanFields } from "./itemFields";
import { ROOT, groupKey } from "./linkTree";
import { useLinkTree } from "./useLinkTree";

/** The Links tab: add, edit, delete and rearrange everything on the page. */
export default function LinksPanel({
  uid,
  links,
  onLinkDraft,
  onNewDraft,
}: {
  uid: string;
  links: LinkItem[];
  onLinkDraft: OnDraft;
  /** The item being created (or null), so the preview can show it while the form is open. */
  onNewDraft: (item: LinkItem | null) => void;
}) {
  const [form, setForm] = useState<{ kind: ItemKind; groupId: string | null } | null>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const now = useNow();
  const { tree, byId, dragged, dndProps } = useLinkTree(uid, links);
  const childrenOf = (groupId: string) => itemsIn(groupKey(groupId));
  const itemsIn = (key: string) => (tree[key] ?? []).flatMap((id) => byId.get(id) ?? []);

  useEffect(() => {
    if (form) formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [form]);

  /** New items go above everything else in their list. */
  async function create(kind: ItemKind, groupId: string | null, fields: ItemFields) {
    const siblings = groupId ? childrenOf(groupId) : itemsIn(ROOT);
    const order = Math.min(0, ...siblings.map((item) => item.order)) - 1;
    try {
      await addLink(uid, { ...cleanFields(kind, fields), kind, groupId, order });
      setForm(null);
      toast.success("Added");
    } catch {
      toast.error("Couldn't add. Check your Firestore rules.");
    }
  }

  function startAdding(kind: ItemKind, groupId: string | null = null) {
    if (kind === "divider") void create(kind, groupId, EMPTY_FIELDS);
    else setForm({ kind, groupId });
  }

  const remove = (item: LinkItem) => (item.kind === "group" ? deleteGroup(uid, item, childrenOf(item.id)) : deleteLink(uid, item.id));

  const cardProps = { uid, now, onDraft: onLinkDraft, onDelete: remove };

  return (
    <div>
      <AddItemBar formOpen={!!form} selected={form && !form.groupId ? form.kind : undefined} onAdd={startAdding} />

      <div ref={formRef}>
        <AnimatePresence initial={false}>
          {form && (
            <motion.div key="form" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-4 overflow-hidden">
              <NewItemForm
                key={`${form.kind}-${form.groupId}`}
                kind={form.kind}
                groupId={form.groupId}
                groupTitle={form.groupId ? byId.get(form.groupId)?.title : undefined}
                onDraft={onNewDraft}
                onCreate={(fields) => create(form.kind, form.groupId, fields)}
                onClose={() => setForm(null)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-5">
        <DndContext {...dndProps}>
          <SortableContext items={tree[ROOT]} strategy={verticalListSortingStrategy}>
            <div className="space-y-3">
              <AnimatePresence initial={false}>
                {itemsIn(ROOT).map((item) => {
                  if (item.kind !== "group") return <ItemCard key={item.id} item={item} {...cardProps} />;
                  const children = childrenOf(item.id);
                  const body = (
                    <GroupBody groupId={item.id} ids={children.map((child) => child.id)}>
                      {children.map((child) => (
                        <ItemCard key={child.id} item={child} {...cardProps} />
                      ))}
                    </GroupBody>
                  );
                  return <ItemCard key={item.id} item={item} {...cardProps} group={{ childCount: children.length, onAddLink: () => startAdding("link", item.id), body }} />;
                })}
              </AnimatePresence>
            </div>
          </SortableContext>
          <TopLevelEnd show={!!dragged && dragged.kind !== "group"} />
          <DragOverlay dropAnimation={{ duration: 180 }}>
            {dragged && (
              <div className="flex items-center gap-3 rounded-3xl border border-violet-300 bg-white p-3.5 shadow-2xl shadow-violet-500/30">
                <LuGripVertical className="h-5 w-5 text-violet-400" />
                <ItemSummary item={dragged} childCount={childrenOf(dragged.id).length} />
              </div>
            )}
          </DragOverlay>
        </DndContext>

        {links.length === 0 && <EmptyPage />}
      </div>
    </div>
  );
}

function EmptyPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-3xl border-2 border-dashed border-zinc-200 px-6 py-14 text-center">
      <div className="bg-brand-soft mx-auto flex h-16 w-16 items-center justify-center rounded-3xl text-violet-600">
        <LuPlus className="h-7 w-7" />
      </div>
      <p className="mt-4 font-display text-lg font-bold">Your page is empty</p>
      <p className="mt-1 text-sm text-zinc-500">Add your first link, group or embed to bring it to life.</p>
    </motion.div>
  );
}
