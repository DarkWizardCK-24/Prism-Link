"use client";

import { useEffect, useState } from "react";
import ProfileView from "@/components/profile/ProfileView";
import Button, { ButtonLink } from "@/components/ui/Button";
import { MessageScreen, SetupScreen } from "@/components/ui/Screen";
import Spinner from "@/components/ui/Spinner";
import { trackClick, trackView } from "@/lib/db/events";
import { getPublicPage } from "@/lib/db/profiles";
import { isFirebaseConfigured } from "@/lib/firebase";
import type { LinkItem, Profile } from "@/lib/types";

type State = { status: "loading" | "missing" | "failed" } | { status: "ready"; profile: Profile; links: LinkItem[] };

/** Counts one view per browser session. */
function countView(uid: string) {
  const key = `pl-view-${uid}`;
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
  } catch {
    return; // storage unavailable: better no count than one per reload
  }
  void trackView(uid);
}

/** Loads and shows the page of a valid username. */
export default function PublicPage({ username }: { username: string }) {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    if (!isFirebaseConfigured) return;
    let cancelled = false;
    getPublicPage(username)
      .then((page) => {
        if (cancelled) return;
        if (!page) return setState({ status: "missing" });
        setState({ status: "ready", ...page });
        document.title = `${page.profile.displayName || page.profile.username} | PrismLink`;
        countView(page.profile.uid);
      })
      .catch(() => !cancelled && setState({ status: "failed" }));
    return () => {
      cancelled = true;
    };
  }, [username]);

  if (!isFirebaseConfigured) return <SetupScreen />;

  switch (state.status) {
    case "loading":
      return (
        <div className="flex min-h-dvh items-center justify-center bg-[#120d2b]">
          <Spinner className="h-8 w-8 text-white/70" />
        </div>
      );
    case "missing":
      return (
        <MessageScreen
          code="404"
          title="This page doesn't exist (yet)"
          text={
            <>
              <span className="font-bold text-zinc-700">@{username}</span> is available. Claim it before someone else does.
            </>
          }
        >
          <ButtonLink href="/signup" size="lg">
            Claim this username
          </ButtonLink>
        </MessageScreen>
      );
    case "failed":
      return (
        <MessageScreen title="This page couldn't be loaded" text="Check your connection and try again.">
          <Button size="lg" onClick={() => window.location.reload()}>
            Try again
          </Button>
        </MessageScreen>
      );
    case "ready": {
      const { profile, links } = state;
      return <ProfileView profile={profile} links={links} className="min-h-dvh" onLinkClick={(id) => trackClick(profile.uid, id)} />;
    }
  }
}
