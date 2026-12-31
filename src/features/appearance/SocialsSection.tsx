import { motion } from "framer-motion";
import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { LuPlus, LuX } from "react-icons/lu";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import { randomId } from "@/lib/avatar";
import { getPlatform } from "@/lib/platforms";
import { normalizeUrl, withoutScheme } from "@/lib/url";
import type { SectionProps } from "./AppearancePanel";

const MAX_SOCIALS = 10;

const QUICK_STARTS = [
  "instagram.com/",
  "x.com/",
  "youtube.com/@",
  "tiktok.com/@",
  "github.com/",
  "linkedin.com/in/",
  "facebook.com/",
  "t.me/",
  "discord.gg/",
  "mailto:",
].map((start) => ({
  start,
  // A bare "mailto:" isn't a valid address yet, so it needs an example to get its icon.
  Icon: getPlatform(start === "mailto:" ? "mailto:a@b.co" : start).Icon,
}));

export default function SocialsSection({ value: { socials }, onChange }: SectionProps) {
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  function add() {
    const url = normalizeUrl(text);
    if (!url) return toast.error("Enter a valid profile URL or mailto: address.");
    if (socials.length >= MAX_SOCIALS) return toast.error(`You can add up to ${MAX_SOCIALS} social icons.`);
    onChange({ socials: [...socials, { id: randomId(), url }] });
    setText("");
  }

  return (
    <Card title="Social icons" hint="Shown as a row of round icons under your bio.">
      {socials.length > 0 && (
        <ul className="mb-3 space-y-2">
          {socials.map(({ id, url }) => {
            const { Icon, name } = getPlatform(url);
            return (
              <motion.li layout key={id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3 rounded-2xl bg-zinc-50 p-2 pr-3">
                <span className="bg-brand-soft flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-violet-600">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold">{name}</span>
                  <span className="block truncate text-xs text-zinc-400">{withoutScheme(url)}</span>
                </span>
                <button
                  onClick={() => onChange({ socials: socials.filter((social) => social.id !== id) })}
                  className="rounded-full p-1.5 text-zinc-400 hover:bg-rose-50 hover:text-rose-600"
                  aria-label={`Remove ${name}`}
                >
                  <LuX />
                </button>
              </motion.li>
            );
          })}
        </ul>
      )}

      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          add();
        }}
      >
        <Input ref={inputRef} className="flex-1" placeholder="instagram.com/yourname" value={text} onChange={(e) => setText(e.target.value)} />
        <Button type="submit" aria-label="Add social icon">
          <LuPlus />
        </Button>
      </form>

      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {QUICK_STARTS.map(({ start, Icon }) => (
          <button
            key={start}
            onClick={() => {
              setText(start);
              inputRef.current?.focus();
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-2.5 py-1 text-[11px] font-bold text-zinc-600 transition hover:bg-violet-100 hover:text-violet-700"
          >
            <Icon className="h-3 w-3" /> {start}
          </button>
        ))}
      </div>
    </Card>
  );
}
