import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { LuAtSign, LuKeyRound, LuLogOut, LuMail } from "react-icons/lu";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import { useAuth } from "@/context/AuthContext";
import { changeUsername } from "@/lib/db/accounts";
import { errorMessage } from "@/lib/errors";
import type { Profile } from "@/lib/types";
import { USERNAME_MAX, USERNAME_MIN, sanitizeUsername } from "@/lib/username";

export default function SettingsPanel({ profile, onUsernameDraft }: { profile: Profile; onUsernameDraft: (name: string | null) => void }) {
  return (
    <div className="space-y-4">
      <UsernameCard profile={profile} onDraft={onUsernameDraft} />
      <AccountCard />
    </div>
  );
}

function UsernameCard({ profile, onDraft }: { profile: Profile; onDraft: (name: string | null) => void }) {
  const [name, setName] = useState(profile.username);
  const [busy, setBusy] = useState(false);
  const canSave = name !== profile.username && name.length >= USERNAME_MIN;

  // Show the typed username in the live preview before it is saved.
  useEffect(() => {
    onDraft(canSave ? name : null);
    return () => onDraft(null);
  }, [canSave, name, onDraft]);

  async function save() {
    setBusy(true);
    try {
      await changeUsername(profile.uid, profile.username, name);
      toast.success("Username updated");
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card title="Username">
      <div className="relative">
        <LuAtSign className="absolute left-3.5 top-1/2 z-10 -translate-y-1/2 text-zinc-400" />
        <Input aria-label="Username" value={name} onChange={(e) => setName(sanitizeUsername(e.target.value))} maxLength={USERNAME_MAX} className="!pl-9" />
      </div>
      <p className="mt-2 text-xs text-zinc-400">Changing it breaks old links you&apos;ve shared.</p>
      <Button size="sm" className="mt-3" loading={busy} disabled={!canSave} onClick={save}>
        Update username
      </Button>
    </Card>
  );
}

function AccountCard() {
  const { user, logout, resetPassword } = useAuth();

  async function sendReset() {
    if (!user?.email) return;
    try {
      await resetPassword(user.email);
      toast.success("Reset email sent");
    } catch (err) {
      toast.error(errorMessage(err));
    }
  }

  return (
    <Card title="Account">
      <p className="flex items-center gap-2 text-sm font-medium text-zinc-600">
        <LuMail className="text-zinc-400" /> {user?.email}
      </p>
      <div className="mt-4 flex flex-wrap gap-2.5">
        <Button size="sm" variant="secondary" onClick={sendReset}>
          <LuKeyRound /> Change password
        </Button>
        <Button size="sm" variant="danger" onClick={logout}>
          <LuLogOut /> Log out
        </Button>
      </div>
    </Card>
  );
}
