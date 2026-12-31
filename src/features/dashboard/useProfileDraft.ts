import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { updateProfile } from "@/lib/db/profiles";
import type { Profile, ProfileEdit } from "@/lib/types";

/** `draft` without the fields that were saved, keeping any that changed again in the meantime. */
export function unsavedFields(draft: ProfileEdit, saved: ProfileEdit): ProfileEdit {
  const isSaved = (key: string) => key in saved && draft[key as keyof ProfileEdit] === saved[key as keyof ProfileEdit];
  return Object.fromEntries(Object.entries(draft).filter(([key]) => !isSaved(key)));
}

/** Unsaved appearance changes on top of the saved profile. */
export function useProfileDraft(profile: Profile | null) {
  const [draft, setDraft] = useState<ProfileEdit>({});
  const [saving, setSaving] = useState(false);
  const edited = useMemo(() => profile && { ...profile, ...draft }, [profile, draft]);

  async function save() {
    if (!profile) return;
    setSaving(true);
    try {
      await updateProfile(profile.uid, draft);
      setDraft((current) => unsavedFields(current, draft));
      toast.success("Saved!");
    } catch {
      toast.error("Couldn't save. Check your Firestore rules.");
    } finally {
      setSaving(false);
    }
  }

  return {
    edited,
    dirty: Object.keys(draft).length > 0,
    saving,
    change: (edit: ProfileEdit) => setDraft((current) => ({ ...current, ...edit })),
    reset: () => setDraft({}),
    save,
  };
}
