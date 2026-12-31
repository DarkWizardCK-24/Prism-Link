import { motion } from "framer-motion";
import { LuLogOut } from "react-icons/lu";
import Avatar from "@/components/ui/Avatar";
import Logo from "@/components/ui/Logo";
import { cn } from "@/lib/cn";
import type { Profile } from "@/lib/types";
import { TABS, type TabNavProps } from "./tabs";

/** Desktop navigation. */
export default function Sidebar({ tab, onTab, profile, onLogout }: TabNavProps & { profile: Profile; onLogout: () => void }) {
  return (
    <aside className="sticky top-0 hidden h-dvh flex-col border-r border-white/60 bg-white/50 p-5 backdrop-blur-xl lg:flex">
      <Logo href="/dashboard" />
      <nav className="mt-9 space-y-1.5">
        {TABS.map(({ id, label, Icon }) => (
          <button
            key={id}
            onClick={() => onTab(id)}
            aria-current={tab === id}
            className={cn(
              "relative flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition-colors",
              tab === id ? "text-white" : "text-zinc-500 hover:bg-white hover:text-zinc-800",
            )}
          >
            {tab === id && (
              <motion.span
                layoutId="side-pill"
                className="bg-brand absolute inset-0 rounded-2xl shadow-lg shadow-fuchsia-500/30"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <Icon className="relative h-5 w-5" />
            <span className="relative">{label}</span>
          </button>
        ))}
      </nav>
      <div className="mt-auto rounded-3xl border border-white bg-white/80 p-3.5 shadow-sm">
        <div className="flex items-center gap-3">
          <Avatar url={profile.avatarUrl} name={profile.displayName || profile.username} className="h-10 w-10 text-sm" />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold">{profile.displayName}</p>
            <p className="truncate text-xs font-medium text-zinc-400">@{profile.username}</p>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl py-2 text-sm font-semibold text-zinc-500 transition hover:bg-rose-50 hover:text-rose-600"
        >
          <LuLogOut /> Log out
        </button>
      </div>
    </aside>
  );
}
