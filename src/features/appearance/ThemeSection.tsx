import { motion } from "framer-motion";
import { LuCheck } from "react-icons/lu";
import Card from "@/components/ui/Card";
import { cn } from "@/lib/cn";
import { THEMES } from "@/lib/themes";
import type { SectionProps } from "./AppearancePanel";

export default function ThemeSection({ value, onChange }: SectionProps) {
  return (
    <Card title="Theme">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {THEMES.map((theme) => {
          const active = theme.id === value.theme;
          return (
            <motion.button
              key={theme.id}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onChange({ theme: theme.id })}
              className={cn("relative overflow-hidden rounded-2xl p-1.5 text-left ring-2 transition", active ? "ring-violet-500" : "ring-transparent hover:ring-zinc-200")}
              aria-pressed={active}
            >
              <div className="flex h-24 flex-col items-center justify-center gap-1.5 rounded-xl px-3" style={{ background: theme.bg }}>
                <span className="h-2 w-12 rounded-full" style={{ background: theme.solid }} />
                <span className="h-2 w-16 rounded-full" style={{ background: theme.glass, border: `1px solid ${theme.line}` }} />
              </div>
              <p className="px-1 pb-0.5 pt-1.5 text-xs font-bold text-zinc-700">{theme.name}</p>
              {active && (
                <span className="bg-brand absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full text-white">
                  <LuCheck className="h-3 w-3" />
                </span>
              )}
            </motion.button>
          );
        })}
      </div>
    </Card>
  );
}
