import { cn } from "@/lib/cn";

const LOOKS = {
  soft: { track: "bg-zinc-100", option: "px-3.5", active: "bg-white text-violet-700 shadow-sm" },
  brand: { track: "bg-white shadow-sm ring-1 ring-zinc-100", option: "px-4", active: "bg-brand text-white" },
};

/** Pick one of a few options. */
export default function Segmented<T extends string | number>({
  value,
  options,
  onChange,
  look = "soft",
}: {
  value: T;
  options: ReadonlyArray<{ id: T; label: string }>;
  onChange: (value: T) => void;
  look?: keyof typeof LOOKS;
}) {
  const { track, option, active } = LOOKS[look];
  return (
    <div className={cn("inline-flex rounded-full p-1", track)}>
      {options.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          aria-pressed={value === id}
          className={cn("rounded-full py-1.5 text-xs font-bold transition", option, value === id ? active : "text-zinc-500 hover:text-zinc-800")}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
