"use client";

import { AnimatePresence } from "framer-motion";
import { LogoMark } from "@/components/ui/Logo";
import { useNow } from "@/hooks/useNow";
import { cn } from "@/lib/cn";
import { resolveTheme } from "@/lib/themes";
import PageGroup from "./PageGroup";
import PageItemBlock, { type PageContext } from "./PageItemBlock";
import ProfileHeader from "./ProfileHeader";
import { hasContent, layOutPage, type PageItem, type PageProfile } from "./pageLayout";

export interface ProfileViewProps {
  profile: PageProfile;
  links: PageItem[];
  /** Shows the page without working links, for the dashboard and the demos. */
  preview?: boolean;
  className?: string;
  onLinkClick?: (id: string) => void;
}

/** A public page, exactly as visitors see it. */
export default function ProfileView({ profile, links, preview = false, className, onLinkClick }: ProfileViewProps) {
  const now = useNow();
  const { theme, overlay } = resolveTheme(profile);
  const entries = layOutPage(links, now);
  const page: PageContext = { profile, theme, now, preview, onLinkClick };

  return (
    <div className={cn("relative w-full overflow-hidden", className)} style={{ background: theme.bg, color: theme.text }}>
      {overlay === null ? (
        <>
          <div className="animate-blob pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full opacity-30 blur-3xl" style={{ background: theme.solid }} />
          <div
            className="animate-blob pointer-events-none absolute -right-24 bottom-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
            style={{ background: theme.solid, animationDelay: "-6s" }}
          />
        </>
      ) : (
        <div className="pointer-events-none absolute inset-0" style={{ background: `rgba(0,0,0,${overlay})` }} />
      )}

      <div className="relative mx-auto flex w-full max-w-[520px] flex-col items-center px-5 pb-8 pt-14">
        <ProfileHeader profile={profile} theme={theme} preview={preview} />

        <ul className="mt-7 w-full">
          <AnimatePresence initial={false}>
            {entries.map(({ item, children }, i) =>
              item.kind === "group" ? (
                <PageGroup key={item.id} group={item} links={children} index={i} page={page} />
              ) : (
                <PageItemBlock key={item.id} item={item} index={i} page={page} />
              ),
            )}
          </AnimatePresence>
          {!hasContent(entries) && (
            <li className="rounded-2xl border border-dashed px-4 py-8 text-center text-sm" style={{ borderColor: theme.line, color: theme.subtext }}>
              {preview ? "No links yet. Add your first one!" : "No links here yet."}
            </li>
          )}
        </ul>

        <a
          href={preview ? undefined : "/"}
          className="mt-8 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold opacity-80 transition hover:opacity-100"
          style={{ background: theme.glass, color: theme.text }}
        >
          <LogoMark className="h-4 w-4" /> Made with PrismLink
        </a>
      </div>
    </div>
  );
}
