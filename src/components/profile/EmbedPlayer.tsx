import { cn } from "@/lib/cn";
import { parseEmbed } from "@/lib/embeds";
import { radiusFor } from "@/lib/themes";
import PageBlock from "./PageBlock";
import type { BlockProps } from "./PageItemBlock";

/** An inline YouTube, Spotify or SoundCloud player. */
export default function EmbedPlayer({ item, index, page: { theme, profile } }: BlockProps) {
  const embed = parseEmbed(item.url);
  if (!embed) return null;
  return (
    <PageBlock index={index}>
      {item.title && (
        <p className="mb-1.5 px-1 text-center text-sm font-bold" style={{ color: theme.text }}>
          {item.title}
        </p>
      )}
      <div className="overflow-hidden shadow-xl shadow-black/20" style={{ borderRadius: radiusFor(profile.buttonShape === "square" ? "square" : "rounded") }}>
        <iframe
          src={embed.src}
          title={item.title || `${embed.provider} player`}
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          sandbox="allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox"
          referrerPolicy="strict-origin-when-cross-origin"
          className={cn("block w-full border-0", embed.height === null && "aspect-video")}
          style={embed.height ? { height: embed.height } : undefined}
        />
      </div>
    </PageBlock>
  );
}
