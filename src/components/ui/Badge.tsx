import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const TONES = {
  amber: "bg-amber-50 text-amber-700",
  rose: "bg-rose-50 text-rose-600",
  emerald: "bg-emerald-50 text-emerald-700",
};

export default function Badge({ tone, children }: { tone: keyof typeof TONES; children: ReactNode }) {
  return <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold", TONES[tone])}>{children}</span>;
}
