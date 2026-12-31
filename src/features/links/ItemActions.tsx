import { useState } from "react";
import toast from "react-hot-toast";
import { LuPencil, LuTrash2, LuX } from "react-icons/lu";
import Button from "@/components/ui/Button";
import type { LinkItem } from "@/lib/types";
import { itemTitle } from "./ItemSummary";

/** Edit and delete buttons; deleting asks once more in place. */
export default function ItemActions({ item, editing, onEdit, onDelete }: { item: LinkItem; editing: boolean; onEdit: () => void; onDelete: () => Promise<void> }) {
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const title = itemTitle(item);

  async function confirm() {
    setDeleting(true);
    try {
      await onDelete();
      toast.success("Deleted");
    } catch {
      toast.error("Couldn't delete.");
      setDeleting(false);
    }
  }

  if (confirming) {
    return (
      <>
        <span className="mr-1 text-xs font-semibold text-zinc-500">{item.kind === "group" ? "Delete group? Links are kept." : "Delete?"}</span>
        <Button size="sm" variant="danger" disabled={deleting} onClick={confirm}>
          Yes
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setConfirming(false)}>
          No
        </Button>
      </>
    );
  }
  return (
    <>
      {item.kind !== "divider" && (
        <Button size="sm" variant="ghost" onClick={onEdit} aria-label={`Edit ${title}`} aria-expanded={editing}>
          {editing ? <LuX /> : <LuPencil />}
        </Button>
      )}
      <Button size="sm" variant="ghost" className="hover:!bg-rose-50 hover:!text-rose-600" onClick={() => setConfirming(true)} aria-label={`Delete ${title}`}>
        <LuTrash2 />
      </Button>
    </>
  );
}
