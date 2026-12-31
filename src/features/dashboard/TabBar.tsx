import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { TABS, type TabNavProps } from "./tabs";

/** Mobile navigation, fixed to the bottom of the screen. */
export default function TabBar({ tab, onTab }: TabNavProps) {
  return (
    <nav className="safe-bottom glass fixed inset-x-0 bottom-0 z-40 border-x-0 border-b-0 lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-4 px-2 pb-1 pt-1.5">
        {TABS.map(({ id, label, Icon }) => (
          <button key={id} onClick={() => onTab(id)} className="relative flex flex-col items-center gap-0.5 py-1.5 text-[11px] font-bold" aria-current={tab === id}>
            {tab === id && (
              <motion.span layoutId="tab-pill" className="bg-brand-soft absolute inset-x-3 inset-y-0.5 rounded-2xl" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
            )}
            <Icon className={cn("relative h-5 w-5 transition-colors", tab === id ? "text-violet-600" : "text-zinc-400")} />
            <span className={cn("relative", tab === id ? "text-violet-700" : "text-zinc-400")}>{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
