import { AnimatePresence } from "framer-motion";
import { useCallback, useState } from "react";
import toast from "react-hot-toast";
import { LuCopy, LuExternalLink, LuQrCode } from "react-icons/lu";
import Button from "@/components/ui/Button";
import { profileUrl, withoutScheme } from "@/lib/url";
import QrDialog from "./QrDialog";

/** The address of the page, with copy, open and QR code. */
export default function ShareBar({ username }: { username: string }) {
  const [showQr, setShowQr] = useState(false);
  const closeQr = useCallback(() => setShowQr(false), []);
  const url = profileUrl(username);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied!");
    } catch {
      toast.error("Couldn't copy. Select it manually.");
    }
  }

  return (
    <>
      <div className="flex items-center gap-2 rounded-full border border-violet-100 bg-white p-1.5 pl-4 shadow-sm">
        <span className="min-w-0 flex-1 truncate text-sm font-semibold text-zinc-600">
          <span className="text-zinc-400">{withoutScheme(profileUrl(""))}</span>
          <span className="text-gradient font-bold">{username}</span>
        </span>
        <Button size="sm" variant="ghost" onClick={() => setShowQr(true)} aria-label="Show QR code">
          <LuQrCode />
        </Button>
        <a
          href={`/${username}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Open page"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-zinc-600 hover:bg-zinc-100"
        >
          <LuExternalLink />
        </a>
        <Button size="sm" onClick={copy}>
          <LuCopy /> Copy
        </Button>
      </div>
      <AnimatePresence>{showQr && <QrDialog url={url} onClose={closeQr} />}</AnimatePresence>
    </>
  );
}
