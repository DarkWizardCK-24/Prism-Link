import type { ComponentProps } from "react";

/** An image the page's owner chose: any address they pasted, or one stored inline. */
export default function UserImage({ alt = "", ...rest }: ComponentProps<"img">) {
  // eslint-disable-next-line @next/next/no-img-element -- next/image only accepts hosts known in advance
  return <img {...rest} alt={alt} referrerPolicy="no-referrer" />;
}
