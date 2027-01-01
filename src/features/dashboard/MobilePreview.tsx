import { motion } from "framer-motion";
import { LuX } from "react-icons/lu";
import ProfileView, { type ProfileViewProps } from "@/components/profile/ProfileView";
import { useEscape } from "@/hooks/useEscape";

/** Full-screen preview on phones. Render inside <AnimatePresence>; `onClose` must be stable. */
export default function MobilePreview({ profile, links, onClose }: Pick<ProfileViewProps, "profile" | "links"> & { onClose: () => void }) {
  useEscape(true, onClose);
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Page preview"
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", stiffness: 300, damping: 34 }}
      className="fixed inset-0 z-50 overflow-y-auto lg:hidden"
    >
      <ProfileView profile={profile} links={links} preview className="min-h-dvh" />
      <button
        onClick={onClose}
        className="fixed right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur"
        aria-label="Close preview"
      >
        <LuX className="h-5 w-5" />
      </button>
    </motion.div>
  );
}
