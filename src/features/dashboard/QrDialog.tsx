import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import CloseButton from "@/components/ui/CloseButton";
import { useEscape } from "@/hooks/useEscape";
import { withoutScheme } from "@/lib/url";

/** Render inside <AnimatePresence>. Closes on Escape, the backdrop and the close button. `onClose` must be stable. */
export default function QrDialog({ url, onClose }: { url: string; onClose: () => void }) {
  useEscape(true, onClose);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="QR code for your page"
        initial={{ scale: 0.85, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xs rounded-[2rem] bg-white p-7 text-center shadow-2xl"
      >
        <CloseButton onClick={onClose} className="absolute right-4 top-4" />
        <h3 className="font-display text-lg font-bold">Scan to visit</h3>
        <div className="bg-brand-soft mx-auto mt-4 w-fit rounded-3xl p-4">
          <QRCodeSVG value={url} size={190} fgColor="#4c1d95" bgColor="transparent" level="M" />
        </div>
        <p className="mt-3 truncate text-sm font-semibold text-zinc-500">{withoutScheme(url)}</p>
      </motion.div>
    </motion.div>
  );
}
