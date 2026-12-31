import { LuBan, LuCheck } from "react-icons/lu";
import { cn } from "@/lib/cn";
import { isHex } from "@/lib/color";
import { gradientCss } from "@/lib/themes";
import ColorField from "./ColorField";
import { FieldBox, TextButton } from "./Input";

const GRADIENT_PRESETS: Array<{ name: string; from: string; to: string }> = [
  { name: "Sunset", from: "#ff9a56", to: "#ff4d79" },
  { name: "Ocean", from: "#22d3ee", to: "#2563eb" },
  { name: "Aurora", from: "#a78bfa", to: "#f472b6" },
  { name: "Mint", from: "#34d399", to: "#059669" },
  { name: "Berry", from: "#db2777", to: "#7c3aed" },
  { name: "Gold", from: "#fbbf24", to: "#f97316" },
  { name: "Rose", from: "#fb7185", to: "#e11d48" },
  { name: "Midnight", from: "#1e1b4b", to: "#6366f1" },
  { name: "Lime", from: "#a3e635", to: "#16a34a" },
  { name: "Peach", from: "#fed7aa", to: "#fda4af" },
  { name: "Sky", from: "#bae6fd", to: "#c4b5fd" },
  { name: "Slate", from: "#475569", to: "#0f172a" },
];

/** Picks a two-colour gradient. Empty strings mean "use the default". */
export default function GradientPicker({
  from,
  to,
  onChange,
  label = "Card colour",
  hint,
}: {
  from: string;
  to: string;
  onChange: (from: string, to: string) => void;
  label?: string;
  hint?: string;
}) {
  const custom = isHex(from);
  const start = custom ? from : "#7c3aed";
  const end = isHex(to) ? to : custom ? from : "#db2777";
  const reset = () => onChange("", "");

  return (
    <FieldBox label={label} action={custom && <TextButton onClick={reset}>Reset</TextButton>}>
      {hint && <p className="mb-2.5 text-xs text-zinc-500">{hint}</p>}

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={reset}
          aria-label="Use theme default"
          title="Theme default"
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-full border-2 bg-white transition hover:scale-105",
            custom ? "border-zinc-200 text-zinc-400" : "border-violet-500 text-violet-600",
          )}
        >
          <LuBan className="h-4 w-4" />
        </button>
        {GRADIENT_PRESETS.map((preset) => {
          const active = custom && from.toLowerCase() === preset.from && to.toLowerCase() === preset.to;
          return (
            <button
              key={preset.name}
              type="button"
              title={preset.name}
              aria-label={preset.name}
              aria-pressed={active}
              onClick={() => onChange(preset.from, preset.to)}
              className={cn(
                "relative flex h-9 w-9 items-center justify-center rounded-full ring-2 ring-offset-2 ring-offset-zinc-50 transition hover:scale-110",
                active ? "ring-violet-500" : "ring-transparent",
              )}
              style={{ background: `linear-gradient(135deg, ${preset.from}, ${preset.to})` }}
            >
              {active && <LuCheck className="h-4 w-4 text-white drop-shadow" />}
            </button>
          );
        })}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <ColorField label="From" value={start} onChange={(v) => onChange(v, end)} />
        <ColorField label="To" value={end} onChange={(v) => onChange(start, v)} />
      </div>

      <div
        className="mt-3 flex h-12 items-center justify-center text-sm font-bold"
        style={custom ? gradientCss("pill", from, to) : { borderRadius: 9999, background: "#e4e4e7", color: "#71717a" }}
      >
        {custom ? "Sample link card" : "Using the theme's button style"}
      </div>
    </FieldBox>
  );
}
