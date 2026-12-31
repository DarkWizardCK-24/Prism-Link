import GradientPicker from "@/components/ui/GradientPicker";
import Input, { FieldBox, TextButton } from "@/components/ui/Input";
import { fromLocalInput, toLocalInput } from "@/lib/time";
import type { ItemFields, ItemKind } from "@/lib/types";
import IconPicker from "./IconPicker";

const TITLE_HINTS: Record<Exclude<ItemKind, "divider">, string> = {
  group: "Group name, e.g. Latest work",
  header: "Heading, e.g. Find me online",
  embed: "Title (optional)",
  link: "Title, e.g. My Portfolio",
};

type Props = { value: ItemFields; onChange: (patch: Partial<ItemFields>) => void };

/** The fields for one kind of item, used both to create and to edit. */
export default function ItemForm({ kind, value, onChange }: Props & { kind: ItemKind }) {
  if (kind === "divider") return null; // nothing to fill in
  const isGroup = kind === "group";

  return (
    <div className="space-y-2.5">
      <Input placeholder={TITLE_HINTS[kind]} value={value.title} maxLength={80} onChange={(e) => onChange({ title: e.target.value })} />

      {(kind === "link" || kind === "embed") && (
        <Input
          placeholder={kind === "embed" ? "YouTube, Spotify or SoundCloud URL" : "URL, e.g. instagram.com/you"}
          value={value.url}
          inputMode="url"
          onChange={(e) => onChange({ url: e.target.value })}
        />
      )}

      {isGroup && (
        <label className="flex cursor-pointer items-center gap-3 rounded-2xl bg-zinc-50 p-3 text-sm font-semibold text-zinc-700">
          <input type="checkbox" className="h-4 w-4 accent-violet-600" checked={value.collapsible} onChange={(e) => onChange({ collapsible: e.target.checked })} />
          Collapsible: visitors can fold this group open and closed
        </label>
      )}

      {kind === "link" && <IconPicker value={value} onChange={onChange} />}

      {(kind === "link" || isGroup) && (
        <GradientPicker
          from={value.gradFrom}
          to={value.gradTo}
          onChange={(gradFrom, gradTo) => onChange({ gradFrom, gradTo })}
          label={isGroup ? "Card colour for links in this group" : "Card colour"}
          hint={isGroup ? "Links in the group use this unless they have their own colour." : undefined}
        />
      )}

      <ScheduleFields value={value} onChange={onChange} />
    </div>
  );
}

function ScheduleFields({ value, onChange }: Props) {
  return (
    <FieldBox label="Schedule (optional)">
      <div className="grid gap-2.5 sm:grid-cols-2">
        <DateTimeField label="Show from" value={value.startAt} onChange={(startAt) => onChange({ startAt })} />
        <DateTimeField label="Hide after" value={value.endAt} onChange={(endAt) => onChange({ endAt })} />
      </div>
      {(value.startAt || value.endAt) && (
        <TextButton className="mt-2" onClick={() => onChange({ startAt: null, endAt: null })}>
          Clear schedule
        </TextButton>
      )}
    </FieldBox>
  );
}

function DateTimeField({ label, value, onChange }: { label: string; value: number | null; onChange: (ms: number | null) => void }) {
  return (
    <label className="block text-xs font-semibold text-zinc-500">
      {label}
      <Input type="datetime-local" className="mt-1" value={toLocalInput(value)} onChange={(e) => onChange(fromLocalInput(e.target.value))} />
    </label>
  );
}
