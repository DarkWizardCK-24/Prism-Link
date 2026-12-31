import Card from "@/components/ui/Card";
import { FieldLabel } from "@/components/ui/Input";
import { cn } from "@/lib/cn";
import { buttonCss, getTheme, radiusFor } from "@/lib/themes";
import type { ButtonShape, ButtonStyle } from "@/lib/types";
import type { SectionProps } from "./AppearancePanel";

const STYLES: ButtonStyle[] = ["solid", "glass", "outline"];
const SHAPES: ButtonShape[] = ["pill", "rounded", "square"];

export default function ButtonsSection({ value: { theme: themeId, buttonStyle, buttonShape }, onChange }: SectionProps) {
  const theme = getTheme(themeId);
  return (
    <Card title="Buttons">
      <FieldLabel className="mb-2">Style</FieldLabel>
      <div className="grid grid-cols-3 gap-2.5">
        {STYLES.map((style) => (
          <button
            key={style}
            onClick={() => onChange({ buttonStyle: style })}
            aria-pressed={buttonStyle === style}
            className={cn("rounded-2xl p-2 ring-2 transition", buttonStyle === style ? "ring-violet-500" : "ring-zinc-100 hover:ring-zinc-200")}
          >
            <div className="flex h-14 items-center justify-center rounded-xl px-2" style={{ background: theme.bg }}>
              <span className="w-full py-1.5 text-center text-[11px] font-bold" style={buttonCss(theme, style, buttonShape)}>
                Link
              </span>
            </div>
            <p className="mt-1.5 text-xs font-bold capitalize text-zinc-600">{style}</p>
          </button>
        ))}
      </div>

      <FieldLabel className="mb-2 mt-4">Shape</FieldLabel>
      <div className="grid grid-cols-3 gap-2.5">
        {SHAPES.map((shape) => (
          <button
            key={shape}
            onClick={() => onChange({ buttonShape: shape })}
            aria-pressed={buttonShape === shape}
            className={cn(
              "flex h-12 items-center justify-center border-2 text-xs font-bold capitalize transition",
              buttonShape === shape ? "border-violet-500 bg-violet-50 text-violet-700" : "border-zinc-100 text-zinc-500 hover:border-zinc-200",
            )}
            style={{ borderRadius: radiusFor(shape) }}
          >
            {shape}
          </button>
        ))}
      </div>
    </Card>
  );
}
