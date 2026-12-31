export default function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="flex items-center gap-3 rounded-2xl bg-white p-2.5 text-xs font-bold text-zinc-500 ring-1 ring-zinc-200">
      <input type="color" value={value} onChange={(e) => onChange(e.target.value)} className="h-9 w-11 cursor-pointer rounded-lg border-0 bg-transparent p-0" />
      <span>
        {label}
        <span className="block font-mono text-[11px] font-semibold uppercase text-zinc-400">{value}</span>
      </span>
    </label>
  );
}
