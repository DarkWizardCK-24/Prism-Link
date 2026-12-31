import { useEffect, useState } from "react";
import { subscribeLinks } from "@/lib/db/links";
import { subscribeProfile } from "@/lib/db/profiles";
import type { LinkItem, Profile } from "@/lib/types";

type Status = "loading" | "ready" | "missing" | "failed";

/** The signed-in user's profile and links, live. `missing` means the account has no page. */
export function useDashboardData(uid: string | undefined) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    if (!uid) return;
    const onError = () => setStatus("failed");
    const unsubscribeProfile = subscribeProfile(
      uid,
      (next) => {
        setProfile(next);
        setStatus(next ? "ready" : "missing");
      },
      onError,
    );
    const unsubscribeLinks = subscribeLinks(uid, setLinks, onError);
    return () => {
      unsubscribeProfile();
      unsubscribeLinks();
    };
  }, [uid]);

  return { profile, links, status };
}
