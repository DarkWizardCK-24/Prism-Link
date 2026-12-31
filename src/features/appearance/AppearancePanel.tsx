import { motion } from "framer-motion";
import { LuSave } from "react-icons/lu";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import GradientPicker from "@/components/ui/GradientPicker";
import type { Profile, ProfileEdit } from "@/lib/types";
import BackgroundSection from "./BackgroundSection";
import ButtonsSection from "./ButtonsSection";
import ProfileSection from "./ProfileSection";
import SocialsSection from "./SocialsSection";
import ThemeSection from "./ThemeSection";

export interface SectionProps {
  /** The profile with the unsaved changes applied. */
  value: Profile;
  onChange: (edit: ProfileEdit) => void;
}

/** The Appearance tab. Changes show in the live preview and are kept until saved or discarded. */
export default function AppearancePanel({
  dirty,
  saving,
  onSave,
  onReset,
  ...section
}: SectionProps & { dirty: boolean; saving: boolean; onSave: () => void; onReset: () => void }) {
  const { value, onChange } = section;
  return (
    <div className="space-y-4">
      <ProfileSection {...section} />
      <SocialsSection {...section} />
      <ThemeSection {...section} />
      <BackgroundSection {...section} />
      <Card title="Link card colour" hint="A default gradient for every link card. Groups and individual links can override it.">
        <GradientPicker label="All link cards" from={value.cardFrom} to={value.cardTo} onChange={(cardFrom, cardTo) => onChange({ cardFrom, cardTo })} />
      </Card>
      <ButtonsSection {...section} />

      <motion.div
        initial={false}
        animate={dirty ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
        inert={!dirty}
        className="sticky bottom-24 z-10 flex gap-2.5 rounded-full bg-white/90 p-2 shadow-xl shadow-violet-500/20 ring-1 ring-zinc-100 backdrop-blur lg:bottom-6"
      >
        <Button variant="ghost" className="flex-1" onClick={onReset}>
          Discard
        </Button>
        <Button className="flex-[2]" loading={saving} onClick={onSave}>
          <LuSave /> Save changes
        </Button>
      </motion.div>
    </div>
  );
}
