import { motion } from "framer-motion";
import { LuPlus } from "react-icons/lu";
import { cn } from "@/lib/cn";
import type { ItemKind } from "@/lib/types";
import { ITEM_KINDS } from "./itemKinds";

const LOOKS = {
  selected: "border-violet-400 text-violet-700 ring-4 ring-violet-500/10",
  // "Link" stands out until a form is open.
  main: "bg-brand border-transparent !text-white shadow-lg shadow-fuchsia-500/25",
  plain: "border-zinc-100 text-zinc-600 hover:border-violet-200 hover:text-violet-700",
};

export default function AddItemBar({ formOpen, selected, onAdd }: { formOpen: boolean; selected?: ItemKind; onAdd: (kind: ItemKind) => void }) {
  const lookOf = (kind: ItemKind) => (selected === kind ? "selected" : kind === "link" && !formOpen ? "main" : "plain");
  return (
    <div className="grid grid-cols-5 gap-2">
      {ITEM_KINDS.map(({ kind, label, Icon }) => (
        <motion.button
          key={kind}
          whileTap={{ scale: 0.95 }}
          onClick={() => onAdd(kind)}
          className={cn("flex flex-col items-center gap-1.5 rounded-2xl border bg-white py-3 text-[11px] font-bold shadow-sm transition sm:text-xs", LOOKS[lookOf(kind)])}
        >
          <span className="relative flex items-center">
            <Icon className="h-5 w-5" />
            <LuPlus className="absolute -right-2.5 -top-2 h-3 w-3" />
          </span>
          {label}
        </motion.button>
      ))}
    </div>
  );
}
