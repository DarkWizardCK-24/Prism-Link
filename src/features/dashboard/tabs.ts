import type { IconType } from "react-icons";
import { LuChartColumn, LuLink, LuPalette, LuSettings } from "react-icons/lu";

export type Tab = "links" | "appearance" | "analytics" | "settings";

export const TABS: Array<{ id: Tab; label: string; title: string; Icon: IconType }> = [
  { id: "links", label: "Links", title: "Your links", Icon: LuLink },
  { id: "appearance", label: "Appearance", title: "Appearance", Icon: LuPalette },
  { id: "analytics", label: "Analytics", title: "Analytics", Icon: LuChartColumn },
  { id: "settings", label: "Settings", title: "Settings", Icon: LuSettings },
];

export interface TabNavProps {
  tab: Tab;
  onTab: (tab: Tab) => void;
}
