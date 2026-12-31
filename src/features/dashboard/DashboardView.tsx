"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { LuEye } from "react-icons/lu";
import PhonePreview from "@/components/profile/PhonePreview";
import Button from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import Screen, { SetupScreen } from "@/components/ui/Screen";
import Spinner from "@/components/ui/Spinner";
import { useAuth } from "@/context/AuthContext";
import AnalyticsPanel from "@/features/analytics/AnalyticsPanel";
import AppearancePanel from "@/features/appearance/AppearancePanel";
import LinksPanel from "@/features/links/LinksPanel";
import SettingsPanel from "@/features/settings/SettingsPanel";
import { isFirebaseConfigured } from "@/lib/firebase";
import type { LinkItem, Profile } from "@/lib/types";
import MobilePreview from "./MobilePreview";
import ShareBar from "./ShareBar";
import Sidebar from "./Sidebar";
import TabBar from "./TabBar";
import { TABS, type Tab } from "./tabs";
import { useDashboardData } from "./useDashboardData";
import { usePreview } from "./usePreview";
import { useProfileDraft } from "./useProfileDraft";

/** Decides between signing in, loading, a problem and the dashboard itself. */
export default function DashboardView() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();
  const { profile, links, status } = useDashboardData(user?.uid);

  useEffect(() => {
    if (isFirebaseConfigured && !loading && !user) router.replace("/login");
  }, [loading, user, router]);

  if (!isFirebaseConfigured) return <SetupScreen />;
  if (user && (status === "failed" || status === "missing")) {
    return (
      <Screen>
        <h1 className="font-display text-2xl font-bold">{status === "failed" ? "Your page couldn't be loaded" : "This account has no page"}</h1>
        <p className="max-w-sm text-zinc-500">
          {status === "failed" ? "Check your connection and try again." : "Something went wrong while it was being created. Sign up again with another email address."}
        </p>
        <div className="flex gap-2.5">
          <Button onClick={() => window.location.reload()}>Try again</Button>
          <Button variant="secondary" onClick={logout}>
            Log out
          </Button>
        </div>
      </Screen>
    );
  }
  if (!user || !profile) {
    return (
      <Screen>
        <Spinner className="h-8 w-8 text-violet-600" />
        <p className="text-sm font-semibold text-zinc-500">Loading your prism…</p>
      </Screen>
    );
  }
  return <Dashboard profile={profile} links={links} onLogout={logout} />;
}

function Dashboard({ profile, links, onLogout }: { profile: Profile; links: LinkItem[]; onLogout: () => void }) {
  const [tab, setTab] = useState<Tab>("links");
  const [previewOpen, setPreviewOpen] = useState(false);
  const closePreview = useCallback(() => setPreviewOpen(false), []);
  const draft = useProfileDraft(profile);
  const edited = draft.edited ?? profile;
  const preview = usePreview(edited, links);
  const page = { profile: preview.profile ?? edited, links: preview.links };

  return (
    <div className="aurora-bg min-h-dvh lg:grid lg:grid-cols-[17rem_minmax(0,1fr)_25rem]">
      <Sidebar tab={tab} onTab={setTab} profile={edited} onLogout={onLogout} />

      <main className="min-w-0 px-4 pb-32 pt-4 sm:px-6 lg:px-8 lg:pb-10 lg:pt-8">
        <header className="mx-auto mb-5 flex max-w-2xl items-center justify-between lg:hidden">
          <Logo href="/dashboard" />
          <button
            onClick={() => setPreviewOpen(true)}
            className="bg-brand flex h-10 items-center gap-2 rounded-full px-4 text-sm font-bold text-white shadow-lg shadow-fuchsia-500/30 active:scale-95"
            aria-label="Preview page"
          >
            <LuEye /> Preview
          </button>
        </header>

        <div className="mx-auto max-w-2xl">
          <ShareBar username={profile.username} />
          <h1 className="mb-4 mt-7 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">{TABS.find(({ id }) => id === tab)?.title}</h1>

          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
              {tab === "links" && <LinksPanel uid={profile.uid} links={links} onLinkDraft={preview.setLinkDraft} onNewDraft={preview.setNewItem} />}
              {tab === "appearance" && (
                <AppearancePanel value={edited} onChange={draft.change} dirty={draft.dirty} saving={draft.saving} onSave={draft.save} onReset={draft.reset} />
              )}
              {tab === "analytics" && <AnalyticsPanel profile={profile} links={links} />}
              {tab === "settings" && <SettingsPanel profile={profile} onUsernameDraft={preview.setUsername} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <aside className="sticky top-0 hidden h-dvh flex-col items-center justify-center border-l border-white/60 bg-white/30 p-6 lg:flex">
        <p className="mb-4 text-xs font-bold uppercase tracking-widest text-zinc-400">Live preview</p>
        <PhonePreview {...page} />
      </aside>

      <TabBar tab={tab} onTab={setTab} />
      <AnimatePresence>{previewOpen && <MobilePreview {...page} onClose={closePreview} />}</AnimatePresence>
    </div>
  );
}
