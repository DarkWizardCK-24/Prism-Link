import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { errorMessage } from "@/lib/errors";
import { prepareImage, type ImageKind } from "@/lib/image";

/** Picks an image and shrinks it. Render `input` anywhere and call `pick` from a button. */
export function useImageUpload(kind: ImageKind, onImage: (dataUrl: string) => void) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  async function onFile(input: HTMLInputElement) {
    const file = input.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      onImage(await prepareImage(file, kind));
    } catch (err) {
      toast.error(errorMessage(err, "Upload failed."));
    } finally {
      setBusy(false);
      input.value = ""; // so choosing the same file again still counts as a change
    }
  }

  return {
    busy,
    pick: () => ref.current?.click(),
    input: <input ref={ref} type="file" accept="image/*" hidden onChange={(e) => onFile(e.currentTarget)} />,
  };
}
