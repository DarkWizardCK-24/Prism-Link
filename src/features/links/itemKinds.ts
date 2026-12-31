import type { IconType } from "react-icons";
import { LuFolder, LuHeading, LuLink, LuMinus, LuPlay } from "react-icons/lu";
import type { ItemKind } from "@/lib/types";

/** The building blocks of a page, in the order they are offered. */
export const ITEM_KINDS: Array<{ kind: ItemKind; label: string; Icon: IconType }> = [
  { kind: "link", label: "Link", Icon: LuLink },
  { kind: "group", label: "Group", Icon: LuFolder },
  { kind: "embed", label: "Embed", Icon: LuPlay },
  { kind: "header", label: "Header", Icon: LuHeading },
  { kind: "divider", label: "Divider", Icon: LuMinus },
];
