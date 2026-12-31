import { useIsPresent } from "framer-motion";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { LuCheck } from "react-icons/lu";
import Button from "@/components/ui/Button";
import { updateLink } from "@/lib/db/links";
import type { ItemFields, LinkItem } from "@/lib/types";
import ItemForm from "./ItemForm";
import { cleanFields, fieldsOf, previewFields, validateFields } from "./itemFields";

export type OnDraft = (id: string, fields: ItemFields | null) => void;

/** Edits an existing item. Unsaved changes are reported to the live preview as you type. */
export default function ItemEditor({ uid, item, onDraft, onSaved }: { uid: string; item: LinkItem; onDraft: OnDraft; onSaved: () => void }) {
  const [fields, setFields] = useState(() => fieldsOf(item));
  const [saving, setSaving] = useState(false);
  const isOpen = useIsPresent(); // false while the closing animation runs
  const { id, kind } = item;

  useEffect(() => {
    if (!isOpen) return;
    onDraft(id, previewFields(kind, fields));
    return () => onDraft(id, null);
  }, [isOpen, id, kind, fields, onDraft]);

  async function save() {
    const problem = validateFields(kind, fields);
    if (problem) return toast.error(problem);
    setSaving(true);
    try {
      await updateLink(uid, id, cleanFields(kind, fields));
      toast.success("Updated");
      onSaved();
    } catch {
      toast.error("Couldn't save changes.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-3 pt-3">
      <ItemForm kind={kind} value={fields} onChange={(patch) => setFields((f) => ({ ...f, ...patch }))} />
      <Button size="sm" loading={saving} onClick={save}>
        <LuCheck /> Save changes
      </Button>
    </div>
  );
}
