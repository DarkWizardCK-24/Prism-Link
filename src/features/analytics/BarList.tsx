import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface BarRow {
  key: string;
  label: ReactNode;
  count: number;
}

/** A ranked list with a bar under each row, sized relative to the largest. */
export default function BarList({ rows, empty, color = "bg-brand" }: { rows: BarRow[]; empty: string; color?: string }) {
  if (rows.length === 0) return <p className="py-6 text-center text-sm text-zinc-400">{empty}</p>;
  const max = Math.max(1, ...rows.map((row) => row.count));
  return (
    <ul className="space-y-3.5">
      {rows.map(({ key, label, count }, i) => (
        <li key={key}>
          <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
            <span className="flex min-w-0 items-center gap-2 font-semibold">{label}</span>
            <span className="shrink-0 font-bold text-zinc-500">{count}</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-zinc-100">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(count / max) * 100}%` }}
              transition={{ delay: i * 0.05, duration: 0.6, ease: "easeOut" }}
              className={cn("h-full rounded-full", color)}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
