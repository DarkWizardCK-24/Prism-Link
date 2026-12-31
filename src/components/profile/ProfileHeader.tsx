import { motion } from "framer-motion";
import Avatar from "@/components/ui/Avatar";
import { getPlatform } from "@/lib/platforms";
import type { Theme } from "@/lib/themes";
import OutLink from "./OutLink";
import type { PageProfile } from "./pageLayout";

/** Photo, name, bio and the row of social icons. */
export default function ProfileHeader({ profile, theme, preview }: { profile: PageProfile; theme: Theme; preview: boolean }) {
  const { username, displayName, bio, avatarUrl } = profile;
  const socials = (profile.socials ?? []).filter((social) => social.url);

  return (
    <>
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 18 }}
        className="rounded-full p-1"
        style={{ background: theme.solid }}
      >
        <Avatar url={avatarUrl} name={displayName || username} className="h-24 w-24 border-4 border-white/70 text-3xl" />
      </motion.div>

      <motion.h1 initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="mt-4 text-center font-display text-2xl font-bold tracking-tight">
        {displayName || `@${username}`}
      </motion.h1>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="mt-0.5 text-sm font-medium" style={{ color: theme.subtext }}>
        @{username}
      </motion.p>
      {bio && (
        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-3 max-w-sm whitespace-pre-line text-center text-[15px] leading-relaxed"
          style={{ color: theme.subtext }}
        >
          {bio}
        </motion.p>
      )}

      {socials.length > 0 && (
        <ul className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          {socials.map(({ id, url }, i) => {
            const { Icon, name } = getPlatform(url);
            return (
              <motion.li
                key={id}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.25 + i * 0.05, type: "spring", stiffness: 300, damping: 18 }}
                whileHover={{ y: -3, scale: 1.1 }}
                whileTap={{ scale: 0.92 }}
              >
                <OutLink
                  url={url}
                  preview={preview}
                  aria-label={name}
                  className="flex h-11 w-11 items-center justify-center rounded-full"
                  style={{ background: theme.glass, color: theme.text, border: `1px solid ${theme.line}`, backdropFilter: "blur(10px)" }}
                >
                  <Icon className="h-5 w-5" />
                </OutLink>
              </motion.li>
            );
          })}
        </ul>
      )}
    </>
  );
}
