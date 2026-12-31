import { useIsPresent } from "framer-motion";
import { useEffect, useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import Button from "@/components/ui/Button";
import CloseButton from "@/components/ui/CloseButton";
import { EMPTY_FIELDS, type ItemFields, type ItemKind, type LinkItem } from "@/lib/types";
import ItemForm from "./ItemForm";
import { previewNewItem, validateFields } from "./itemFields";

/** Creates an item. The live preview shows it while the form is being filled in. */
export default function NewItemForm({
  kind,
  groupId,
  groupTitle,
  onDraft,
  onCreate,
  onClose,
}: {
  kind: ItemKind;
  groupId: string | null;
  groupTitle?: string;
  onDraft: (item: LinkItem | null) => void;
  onCreate: (fields: ItemFields) => Promise<void>;
  onClose: () => void;
}) {
  const [fields, setFields] = useState(EMPTY_FIELDS);
  const [busy, setBusy] = useState(false);
  const isOpen = useIsPresent(); // false while the closing animation runs

  useEffect(() => {
    if (!isOpen) return;
    onDraft(previewNewItem(kind, groupId, fields));
    return () => onDraft(null);
  }, [isOpen, kind, groupId, fields, onDraft]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const problem = validateFields(kind, fields);
    if (problem) return toast.error(problem);
    setBusy(true);
    await onCreate(fields);
    setBusy(false);
  }

  return (
    <form onSubmit={submit} className="rounded-3xl border border-violet-100 bg-white p-4 shadow-lg shadow-violet-500/10 sm:p-5">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-display text-base font-bold capitalize">
          New {kind}
          {groupTitle && <span className="font-semibold normal-case text-zinc-400"> in “{groupTitle}”</span>}
        </h3>
        <CloseButton onClick={onClose} />
      </div>
      <ItemForm kind={kind} value={fields} onChange={(patch) => setFields((f) => ({ ...f, ...patch }))} />
      <Button type="submit" loading={busy} className="mt-3 w-full">
        Add {kind}
      </Button>
    </form>
  );
}
