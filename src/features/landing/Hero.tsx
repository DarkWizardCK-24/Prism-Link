import { motion } from "framer-motion";
import { FaGithub, FaInstagram, FaSpotify, FaYoutube } from "react-icons/fa6";
import { LuArrowRight, LuSparkles } from "react-icons/lu";
import PhonePreview from "@/components/profile/PhonePreview";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { DEMO_LINKS, DEMO_PROFILE } from "./content";

const FLOATING_ICONS = [
  { Icon: FaInstagram, className: "animate-float-slow -left-8 top-24 text-pink-500" },
  { Icon: FaYoutube, className: "animate-float -right-8 top-44 text-red-500" },
  { Icon: FaSpotify, className: "animate-float -left-6 bottom-32 text-emerald-500" },
  { Icon: FaGithub, className: "animate-float-slow -right-6 bottom-16 text-zinc-800" },
];

const rise = (delay: number) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay } });

export default function Hero({ signedIn }: { signedIn: boolean }) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-8 lg:grid-cols-[1.1fr_1fr] lg:pt-16">
      <div className="text-center lg:text-left">
        <motion.span
          {...rise(0)}
          className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white px-4 py-1.5 text-xs font-bold text-violet-700 shadow-sm"
        >
          <LuSparkles /> Your link-in-bio, reimagined
        </motion.span>
        <motion.h1 {...rise(0.08)} className="mt-6 font-display text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl 2xl:text-7xl">
          One link.
          <br />
          <span className="text-gradient animate-shimmer">Every side of you.</span>
        </motion.h1>
        <motion.p {...rise(0.16)} className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-zinc-600 lg:mx-0">
          PrismLink puts your socials, music, store and projects on one page. Style it your way in minutes.
        </motion.p>
        <motion.div {...rise(0.24)} className="mt-9 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
          <ButtonLink href={signedIn ? "/dashboard" : "/signup"} size="lg" className="w-full sm:w-auto">
            Create your PrismLink <LuArrowRight />
          </ButtonLink>
          <ButtonLink href="/login" size="lg" variant="secondary" className="w-full sm:w-auto">
            I have an account
          </ButtonLink>
        </motion.div>
        <p className="mt-5 text-sm font-medium text-zinc-400">Free forever · No credit card</p>
      </div>

      <div className="relative mx-auto">
        <div className="animate-blob absolute -left-10 top-10 h-64 w-64 rounded-full bg-violet-400/40 blur-3xl" />
        <div className="animate-blob absolute -right-6 bottom-0 h-64 w-64 rounded-full bg-pink-400/40 blur-3xl [animation-delay:-7s]" />
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: 3 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 120, damping: 16 }}
          className="animate-float relative"
        >
          <PhonePreview profile={DEMO_PROFILE} links={DEMO_LINKS} />
        </motion.div>
        {FLOATING_ICONS.map(({ Icon, className }) => (
          <div key={className} className={cn("absolute hidden h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-xl shadow-violet-500/20 sm:flex", className)}>
            <Icon className="h-6 w-6" />
          </div>
        ))}
      </div>
    </section>
  );
}
