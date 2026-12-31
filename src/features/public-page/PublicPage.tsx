"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import ProfileView from "@/components/profile/ProfileView";
import Button, { ButtonLink } from "@/components/ui/Button";
import Screen, { SetupScreen } from "@/components/ui/Screen";
import Spinner from "@/components/ui/Spinner";
import { trackClick, trackView } from "@/lib/db/events";
import { getPublicPage } from "@/lib/db/profiles";
import { isFirebaseConfigured } from "@/lib/firebase";
import type { LinkItem, Profile } from "@/lib/types";
import { validateUsername } from "@/lib/username";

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

export default function PublicPage() {
  const username = decodeURIComponent(useParams<{ username: string }>().username);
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
      return <MissingPage username={username} />;
    case "failed":
      return (
        <Screen>
          <h1 className="font-display text-2xl font-bold">This page couldn&apos;t be loaded</h1>
          <p className="max-w-sm text-zinc-500">Check your connection and try again.</p>
          <Button size="lg" onClick={() => window.location.reload()}>
            Try again
          </Button>
        </Screen>
      );
    case "ready": {
      const { profile, links } = state;
      return <ProfileView profile={profile} links={links} className="min-h-dvh" onLinkClick={(id) => trackClick(profile.uid, id)} />;
    }
  }
}

function MissingPage({ username }: { username: string }) {
  const claimable = validateUsername(username.toLowerCase()) === null;
  return (
    <Screen>
      <p className="text-gradient font-display text-7xl font-extrabold">404</p>
      <h1 className="font-display text-2xl font-bold">This page doesn&apos;t exist{claimable && " (yet)"}</h1>
      {claimable && (
        <p className="max-w-sm text-zinc-500">
          <span className="font-bold text-zinc-700">@{username}</span> is available. Claim it before someone else does.
        </p>
      )}
      <ButtonLink href="/signup" size="lg">
        {claimable ? "Claim this username" : "Create your own page"}
      </ButtonLink>
    </Screen>
  );
}
