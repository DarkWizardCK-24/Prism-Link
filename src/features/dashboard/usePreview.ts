import { useCallback, useMemo, useState } from "react";
import type { ItemFields, LinkItem, Profile } from "@/lib/types";

/** What the live preview shows: the saved page plus everything being typed right now. */
export function usePreview(profile: Profile | null, links: LinkItem[]) {
  const [linkDrafts, setLinkDrafts] = useState<Record<string, ItemFields>>({});
  const [newItem, setNewItem] = useState<LinkItem | null>(null);
  const [username, setUsername] = useState<string | null>(null);

  const setLinkDraft = useCallback((id: string, fields: ItemFields | null) => {
    setLinkDrafts((current) => {
      const next = { ...current };
      if (fields) next[id] = fields;
      else delete next[id];
      return next;
    });
  }, []);

  const previewProfile = useMemo(() => (profile && username ? { ...profile, username } : profile), [profile, username]);
  const previewLinks = useMemo(() => {
    const edited = links.map((link) => (linkDrafts[link.id] ? { ...link, ...linkDrafts[link.id] } : link));
    return newItem ? [...edited, newItem] : edited;
  }, [links, linkDrafts, newItem]);

  return { profile: previewProfile, links: previewLinks, setLinkDraft, setNewItem, setUsername };
}
