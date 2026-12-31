import { LuImagePlus } from "react-icons/lu";
import Card from "@/components/ui/Card";
import ColorField from "@/components/ui/ColorField";
import Segmented from "@/components/ui/Segmented";
import Spinner from "@/components/ui/Spinner";
import { useImageUpload } from "@/hooks/useImageUpload";
import { cn } from "@/lib/cn";
import type { BgType } from "@/lib/types";
import type { SectionProps } from "./AppearancePanel";

const BG_TYPES: Array<{ id: BgType; label: string }> = [
  { id: "theme", label: "Theme" },
  { id: "color", label: "Color" },
  { id: "gradient", label: "Gradient" },
  { id: "image", label: "Image" },
];

export default function BackgroundSection({ value, onChange }: SectionProps) {
  const { bgType, bgColor, bgColor2 } = value;
  return (
    <Card title="Background" hint="Override the theme with your own colour, gradient or photo.">
      <Segmented value={bgType} options={BG_TYPES} onChange={(type) => onChange({ bgType: type })} />

      {bgType === "color" && (
        <div className="mt-3.5">
          <ColorField label="Background colour" value={bgColor} onChange={(color) => onChange({ bgColor: color })} />
        </div>
      )}
      {bgType === "gradient" && (
        <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
          <ColorField label="From" value={bgColor} onChange={(color) => onChange({ bgColor: color })} />
          <ColorField label="To" value={bgColor2} onChange={(color) => onChange({ bgColor2: color })} />
          <div className="h-12 rounded-2xl sm:col-span-2" style={{ background: `linear-gradient(160deg, ${bgColor}, ${bgColor2})` }} />
        </div>
      )}
      {bgType === "image" && <ImageBackground value={value} onChange={onChange} />}
    </Card>
  );
}

function ImageBackground({ value: { bgImage, bgOverlay }, onChange }: SectionProps) {
  const upload = useImageUpload("background", (image) => onChange({ bgImage: image, bgType: "image" }));
  return (
    <div className="mt-3.5 space-y-3">
      {upload.input}
      <button
        onClick={upload.pick}
        disabled={upload.busy}
        className="group relative flex h-36 w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-zinc-200 bg-zinc-50 transition hover:border-violet-300"
        style={bgImage ? { background: `url("${bgImage}") center / cover` } : undefined}
      >
        <span className={cn("flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold", bgImage ? "bg-black/50 text-white" : "text-zinc-500")}>
          {upload.busy ? <Spinner /> : <LuImagePlus />} {bgImage ? "Change image" : "Upload background"}
        </span>
      </button>
      <label className="block text-xs font-bold text-zinc-500">
        Dark overlay · {bgOverlay}%
        <input type="range" min={0} max={80} value={bgOverlay} onChange={(e) => onChange({ bgOverlay: Number(e.target.value) })} className="mt-1.5 w-full accent-violet-600" />
      </label>
    </div>
  );
}
