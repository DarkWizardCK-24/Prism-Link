import { LuChartColumn, LuGripVertical, LuPalette, LuQrCode, LuSmartphone, LuZap } from "react-icons/lu";
import type { PageItem, PageProfile } from "@/components/profile/pageLayout";

export const DEMO_PROFILE: PageProfile = {
  username: "mia",
  displayName: "Mia Rivera",
  bio: "Creator · Designer",
  avatarUrl: "https://api.dicebear.com/9.x/notionists/svg?seed=Mia&backgroundType=gradientLinear&backgroundColor=ffd5dc",
  theme: "aurora",
  buttonStyle: "glass",
  buttonShape: "pill",
};

export const DEMO_LINKS: PageItem[] = [
  { id: "1", title: "Watch my new video", url: "youtube.com/@mia", active: true },
  { id: "2", title: "Follow on Instagram", url: "instagram.com/mia", active: true },
  { id: "3", title: "Listen on Spotify", url: "open.spotify.com/mia", active: true },
  { id: "4", title: "My portfolio", url: "mia.design", active: true },
  { id: "5", title: "Open source on GitHub", url: "github.com/mia", active: true },
];

export const FEATURES = [
  { Icon: LuPalette, title: "Themes", text: "Eight gradient themes with glass, solid and outline buttons.", tint: "from-violet-500 to-fuchsia-500" },
  { Icon: LuGripVertical, title: "Drag & drop", text: "Reorder links by dragging. Switch any link on or off.", tint: "from-pink-500 to-orange-400" },
  { Icon: LuChartColumn, title: "Live analytics", text: "See page views, clicks and your top links.", tint: "from-sky-500 to-indigo-500" },
  { Icon: LuQrCode, title: "Share anywhere", text: "One short URL plus an instant QR code for print and events.", tint: "from-emerald-500 to-teal-500" },
  { Icon: LuSmartphone, title: "App-like on mobile", text: "Built mobile-first, with a full editor and live preview on desktop.", tint: "from-amber-500 to-rose-500" },
  { Icon: LuZap, title: "Fast pages", text: "Built on Next.js and Firebase, so public pages load quickly.", tint: "from-fuchsia-500 to-purple-600" },
];

export const STEPS = [
  { n: "01", title: "Claim your link", text: "Sign up and pick a username, like prismlink.app/you." },
  { n: "02", title: "Add & style", text: "Drop in your links, choose a theme and watch the preview update live." },
  { n: "03", title: "Share everywhere", text: "Put it in your bio, your videos, your business card." },
];
