import ProfileView from "@/components/profile/ProfileView";
import type { PageItem, PageProfile } from "@/components/profile/pageLayout";
import Logo from "@/components/ui/Logo";

const DEMO_PROFILE: PageProfile = {
  username: "luna",
  displayName: "Luna Park",
  bio: "Designer • Creator • Coffee lover ☕",
  avatarUrl: "https://api.dicebear.com/9.x/notionists/svg?seed=Luna&backgroundColor=ffd5dc",
  theme: "sunset",
  buttonStyle: "glass",
  buttonShape: "pill",
};

const DEMO_LINKS: PageItem[] = [
  { id: "1", title: "My latest video", url: "youtube.com/luna", active: true },
  { id: "2", title: "Portfolio", url: "luna.design", active: true },
  { id: "3", title: "Follow on Instagram", url: "instagram.com/luna", active: true },
];

/** The dark half of the sign-in pages, shown on desktop only. */
export default function BrandPanel() {
  return (
    <div className="relative hidden overflow-hidden bg-[#120d2b] lg:flex lg:flex-col lg:items-center lg:justify-center">
      <div className="animate-blob absolute -left-20 top-10 h-96 w-96 rounded-full bg-violet-600/40 blur-3xl" />
      <div className="animate-blob absolute -right-10 bottom-0 h-96 w-96 rounded-full bg-pink-500/40 blur-3xl [animation-delay:-8s]" />
      <div className="absolute left-10 top-10">
        <Logo light />
      </div>
      <div className="animate-float relative z-10 h-[560px] w-[290px] overflow-hidden rounded-[2.8rem] border-[10px] border-zinc-900 shadow-2xl">
        <ProfileView preview className="min-h-full" profile={DEMO_PROFILE} links={DEMO_LINKS} />
      </div>
      <p className="relative z-10 mt-10 max-w-sm text-center font-display text-2xl font-bold leading-snug text-white">
        One link.
        <br />
        <span className="bg-gradient-to-r from-violet-300 via-pink-300 to-orange-300 bg-clip-text text-transparent">Every side of you.</span>
      </p>
    </div>
  );
}
