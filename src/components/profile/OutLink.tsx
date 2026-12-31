import type { ComponentProps } from "react";
import { safeHref } from "@/lib/url";

/** A link to an address the page's owner entered. In a preview it looks the same but goes nowhere. */
export default function OutLink({ url, preview, onClick, ...rest }: Omit<ComponentProps<"a">, "href" | "onClick"> & { url: string; preview: boolean; onClick?: () => void }) {
  return (
    <a
      {...rest}
      href={preview ? undefined : safeHref(url)}
      target="_blank"
      rel="noopener noreferrer nofollow"
      onClick={preview ? undefined : onClick}
    />
  );
}
