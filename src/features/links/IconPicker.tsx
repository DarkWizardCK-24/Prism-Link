import { LuImagePlus } from "react-icons/lu";
import Input, { FieldBox, ImageUrlInput } from "@/components/ui/Input";
import Segmented from "@/components/ui/Segmented";
import Spinner from "@/components/ui/Spinner";
import { useImageUpload } from "@/hooks/useImageUpload";
import { cn } from "@/lib/cn";
import type { IconKind, ItemFields } from "@/lib/types";

const ICON_KINDS: Array<{ id: IconKind; label: string }> = [
  { id: "auto", label: "Auto" },
  { id: "emoji", label: "Emoji" },
  { id: "image", label: "Image" },
];

const EMOJIS = ["🔥", "✨", "🎵", "🎬", "📸", "🛍️", "💼", "📚", "🎮", "💌", "🌍", "🎧", "🍕", "☕", "💡", "🚀", "❤️", "⭐", "🎨", "📱", "💻", "🎁", "📍", "🏆", "🧠", "🌈", "📝", "🎤"];

const firstEmoji = (text: string) => [...new Intl.Segmenter().segment(text)][0]?.segment ?? "";

type Props = { value: ItemFields; onChange: (patch: Partial<ItemFields>) => void };

export default function IconPicker({ value, onChange }: Props) {
  return (
    <FieldBox label="Icon" action={<Segmented value={value.iconType} onChange={(iconType) => onChange({ iconType })} options={ICON_KINDS} />}>
      {value.iconType === "auto" && (
        <p className="text-xs text-zinc-500">The icon is picked automatically from the link (Instagram, YouTube, GitHub…).</p>
      )}
      {value.iconType === "emoji" && <EmojiChoice value={value} onChange={onChange} />}
      {value.iconType === "image" && <ImageChoice value={value} onChange={onChange} />}
    </FieldBox>
  );
}

function EmojiChoice({ value, onChange }: Props) {
  return (
    <>
      <div className="flex flex-wrap gap-1">
        {EMOJIS.map((emoji) => (
          <button
            key={emoji}
            type="button"
            onClick={() => onChange({ emoji })}
            className={cn("flex h-9 w-9 items-center justify-center rounded-xl text-lg transition hover:bg-white", value.emoji === emoji && "bg-white ring-2 ring-violet-500")}
          >
            {emoji}
          </button>
        ))}
      </div>
      <Input className="mt-2.5" placeholder="…or type / paste any emoji" value={value.emoji} onChange={(e) => onChange({ emoji: firstEmoji(e.target.value) })} />
    </>
  );
}

function ImageChoice({ value, onChange }: Props) {
  const upload = useImageUpload("thumb", (thumbnail) => onChange({ thumbnail, iconType: "image" }));
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white ring-1 ring-zinc-200">
        {value.thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element -- any address the owner pasted, or an inline image
          <img src={value.thumbnail} alt="" className="h-full w-full object-cover" />
        ) : (
          <LuImagePlus className="h-5 w-5 text-zinc-300" />
        )}
      </div>
      <div className="min-w-0 flex-1 space-y-2">
        {upload.input}
        <button
          type="button"
          onClick={upload.pick}
          disabled={upload.busy}
          className="inline-flex h-9 items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 text-xs font-bold text-zinc-700 hover:bg-zinc-50"
        >
          {upload.busy ? <Spinner /> : <LuImagePlus />} Upload image
        </button>
        <ImageUrlInput size="sm" placeholder="or paste an image URL" value={value.thumbnail} onChange={(thumbnail) => onChange({ thumbnail })} />
      </div>
    </div>
  );
}
