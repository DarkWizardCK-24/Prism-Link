import { LuDices, LuUpload } from "react-icons/lu";
import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input, { ImageUrlInput, TextArea } from "@/components/ui/Input";
import Spinner from "@/components/ui/Spinner";
import { useImageUpload } from "@/hooks/useImageUpload";
import { randomAvatar } from "@/lib/avatar";
import type { SectionProps } from "./AppearancePanel";

const BIO_MAX = 160;

export default function ProfileSection({ value, onChange }: SectionProps) {
  const { username, displayName, bio, avatarUrl } = value;
  const setAvatar = (url: string) => onChange({ avatarUrl: url });
  const upload = useImageUpload("avatar", setAvatar);

  return (
    <Card title="Profile">
      <div className="flex items-center gap-4">
        <div className="relative shrink-0">
          <Avatar url={avatarUrl} name={displayName || username} className="h-20 w-20 text-2xl" />
          {upload.busy && (
            <span className="absolute inset-0 flex items-center justify-center rounded-full bg-white/70">
              <Spinner className="text-violet-600" />
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          {upload.input}
          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={upload.pick} disabled={upload.busy}>
              <LuUpload /> Upload photo
            </Button>
            <Button size="sm" variant="secondary" onClick={() => setAvatar(randomAvatar(username))}>
              <LuDices /> Random
            </Button>
            {avatarUrl && (
              <Button size="sm" variant="ghost" onClick={() => setAvatar("")}>
                Remove
              </Button>
            )}
          </div>
          <ImageUrlInput size="md" placeholder="…or paste an image URL" value={avatarUrl} onChange={setAvatar} />
        </div>
      </div>
      <div className="mt-4 space-y-2.5">
        <Input placeholder="Display name" value={displayName} maxLength={50} onChange={(e) => onChange({ displayName: e.target.value })} />
        <div>
          <TextArea placeholder="Short bio" value={bio} maxLength={BIO_MAX} onChange={(e) => onChange({ bio: e.target.value })} />
          <p className="mt-1 text-right text-xs font-medium text-zinc-400">
            {bio.length}/{BIO_MAX}
          </p>
        </div>
      </div>
    </Card>
  );
}
