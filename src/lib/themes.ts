import type { CSSProperties } from "react";
import { averageLuminance, isHex, luminance } from "./color";
import type { ButtonShape, ButtonStyle, Profile } from "./types";

/** The colours that change when text has to stay readable on a custom background. */
type Ink = Pick<Theme, "text" | "subtext" | "solid" | "solidText" | "glass" | "line">;

export interface Theme {
  id: string;
  name: string;
  bg: string;
  text: string;
  subtext: string;
  solid: string;
  solidText: string;
  glass: string;
  line: string;
}

export const THEMES: Theme[] = [
  {
    id: "aurora",
    name: "Aurora",
    bg: "radial-gradient(circle at 20% 0%, #7c3aed55, transparent 50%), radial-gradient(circle at 90% 90%, #ec489955, transparent 50%), linear-gradient(160deg,#0f0c29,#302b63 55%,#24243e)",
    text: "#ffffff",
    subtext: "rgba(255,255,255,.72)",
    solid: "linear-gradient(90deg,#a78bfa,#f472b6)",
    solidText: "#ffffff",
    glass: "rgba(255,255,255,.10)",
    line: "rgba(255,255,255,.28)",
  },
  {
    id: "sunset",
    name: "Sunset",
    bg: "linear-gradient(160deg,#ff9a56,#ff4d79 50%,#7b2ff7)",
    text: "#ffffff",
    subtext: "rgba(255,255,255,.85)",
    solid: "#ffffff",
    solidText: "#be123c",
    glass: "rgba(255,255,255,.18)",
    line: "rgba(255,255,255,.55)",
  },
  {
    id: "ocean",
    name: "Ocean",
    bg: "linear-gradient(160deg,#22d3ee,#2563eb 60%,#4338ca)",
    text: "#ffffff",
    subtext: "rgba(255,255,255,.85)",
    solid: "#ffffff",
    solidText: "#1d4ed8",
    glass: "rgba(255,255,255,.18)",
    line: "rgba(255,255,255,.55)",
  },
  {
    id: "mint",
    name: "Mint",
    bg: "linear-gradient(160deg,#ecfdf5,#a7f3d0 55%,#6ee7b7)",
    text: "#064e3b",
    subtext: "rgba(6,78,59,.75)",
    solid: "#065f46",
    solidText: "#ffffff",
    glass: "rgba(255,255,255,.55)",
    line: "rgba(6,95,70,.35)",
  },
  {
    id: "candy",
    name: "Candy",
    bg: "linear-gradient(160deg,#fbc2eb,#c4b5fd 60%,#a6c1ee)",
    text: "#3b0764",
    subtext: "rgba(59,7,100,.72)",
    solid: "linear-gradient(90deg,#7c3aed,#db2777)",
    solidText: "#ffffff",
    glass: "rgba(255,255,255,.5)",
    line: "rgba(59,7,100,.3)",
  },
  {
    id: "midnight",
    name: "Midnight",
    bg: "radial-gradient(circle at 80% 0%, #22d3ee33, transparent 45%), linear-gradient(160deg,#05050c,#14102b 60%,#1e1b4b)",
    text: "#f5f3ff",
    subtext: "rgba(245,243,255,.65)",
    solid: "linear-gradient(90deg,#22d3ee,#6366f1)",
    solidText: "#ffffff",
    glass: "rgba(255,255,255,.07)",
    line: "rgba(165,180,252,.4)",
  },
  {
    id: "forest",
    name: "Forest",
    bg: "linear-gradient(160deg,#134e4a,#064e3b 55%,#022c22)",
    text: "#ecfdf5",
    subtext: "rgba(236,253,245,.7)",
    solid: "#34d399",
    solidText: "#022c22",
    glass: "rgba(255,255,255,.08)",
    line: "rgba(110,231,183,.4)",
  },
  {
    id: "paper",
    name: "Paper",
    bg: "linear-gradient(160deg,#ffffff,#f4f4f5)",
    text: "#18181b",
    subtext: "rgba(24,24,27,.62)",
    solid: "#18181b",
    solidText: "#ffffff",
    glass: "#ffffff",
    line: "rgba(24,24,27,.2)",
  },
];

const LIGHT_INK: Ink = {
  text: "#ffffff",
  subtext: "rgba(255,255,255,.8)",
  solid: "#ffffff",
  solidText: "#18181b",
  glass: "rgba(255,255,255,.16)",
  line: "rgba(255,255,255,.45)",
};
const DARK_INK: Ink = {
  text: "#18181b",
  subtext: "rgba(24,24,27,.66)",
  solid: "#18181b",
  solidText: "#ffffff",
  glass: "rgba(255,255,255,.65)",
  line: "rgba(24,24,27,.22)",
};

const RADIUS: Record<ButtonShape, string> = { pill: "9999px", rounded: "18px", square: "6px" };

export function getTheme(id: string) {
  return THEMES.find((t) => t.id === id) ?? THEMES[0];
}

export function radiusFor(shape: ButtonShape) {
  return RADIUS[shape];
}

/** A button in the theme's own colours. */
export function buttonCss(theme: Theme, style: ButtonStyle, shape: ButtonShape): CSSProperties {
  const borderRadius = radiusFor(shape);
  switch (style) {
    case "solid":
      return { borderRadius, background: theme.solid, color: theme.solidText, boxShadow: "0 8px 24px -10px rgba(0,0,0,.45)" };
    case "outline":
      return { borderRadius, background: "transparent", color: theme.text, border: `2px solid ${theme.line}` };
    default:
      return {
        borderRadius,
        background: theme.glass,
        color: theme.text,
        border: `1px solid ${theme.line}`,
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
      };
  }
}

/** A filled card in a custom colour or gradient, with black or white text for contrast. */
export function gradientCss(shape: ButtonShape, from: string, to?: string): CSSProperties {
  const end = isHex(to) ? to : from;
  return {
    borderRadius: radiusFor(shape),
    background: end === from ? from : `linear-gradient(90deg, ${from}, ${end})`,
    color: averageLuminance(from, end) > 0.5 ? "#18181b" : "#ffffff",
    boxShadow: "0 10px 26px -12px rgba(0,0,0,.55)",
    border: "none",
  };
}

/** A link card: its custom colour when it has one, otherwise the theme's button style. */
export function linkCss(theme: Theme, style: ButtonStyle, shape: ButtonShape, from?: string, to?: string): CSSProperties {
  return isHex(from) ? gradientCss(shape, from, to) : buttonCss(theme, style, shape);
}

type Background = Pick<Profile, "theme"> & Partial<Pick<Profile, "bgType" | "bgColor" | "bgColor2" | "bgImage" | "bgOverlay">>;

const inkFor = (lum: number) => (lum > 0.45 ? DARK_INK : LIGHT_INK);

/** The theme with the page's custom background on top, keeping text readable. `overlay` is null without a photo. */
export function resolveTheme(page: Background): { theme: Theme; overlay: number | null } {
  const base = getTheme(page.theme);
  const { bgType, bgColor, bgColor2, bgImage, bgOverlay = 30 } = page;

  if (bgType === "color" && bgColor) {
    return { theme: { ...base, ...inkFor(luminance(bgColor)), bg: bgColor }, overlay: null };
  }
  if (bgType === "gradient" && bgColor && bgColor2) {
    const bg = `linear-gradient(160deg, ${bgColor}, ${bgColor2})`;
    return { theme: { ...base, ...inkFor(averageLuminance(bgColor, bgColor2)), bg }, overlay: null };
  }
  // The strict pattern keeps the address from breaking out of url("…").
  if (bgType === "image" && bgImage && /^(https:\/\/|data:image\/)[^"'()\s]+$/.test(bgImage)) {
    return {
      theme: { ...base, ...LIGHT_INK, bg: `#18181b url("${bgImage}") center / cover no-repeat` },
      overlay: Math.min(80, Math.max(0, bgOverlay)) / 100,
    };
  }
  return { theme: base, overlay: null };
}
