"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { ButtonLink } from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/cn";
import Hero from "./Hero";
import { FEATURES, STEPS } from "./content";

const HEADING = "font-display text-3xl font-extrabold tracking-tight";

export default function LandingPage() {
  const signedIn = !!useAuth().user;
  return (
    <div className="aurora-bg overflow-x-clip">
      <SiteHeader signedIn={signedIn} />
      <Hero signedIn={signedIn} />
      <Features />
      <Steps />
      <CallToAction />
      <footer className="border-t border-white/70 py-8 text-center text-sm font-medium text-zinc-400">
        © {new Date().getFullYear()} PrismLink · Built with Next.js &amp; Firebase
      </footer>
    </div>
  );
}

function SiteHeader({ signedIn }: { signedIn: boolean }) {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
      <Logo />
      <div className="flex items-center gap-2">
        {signedIn ? (
          <ButtonLink href="/dashboard" size="sm">
            Dashboard
          </ButtonLink>
        ) : (
          <>
            <Link href="/login" className="rounded-full px-4 py-2 text-sm font-bold text-zinc-600 hover:bg-white/70">
              Log in
            </Link>
            <ButtonLink href="/signup" size="sm">
              Get started
            </ButtonLink>
          </>
        )}
      </div>
    </header>
  );
}

function Features() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className={cn(HEADING, "sm:text-4xl")}>
          Everything you need, <span className="text-gradient">nothing you don&apos;t</span>
        </h2>
        <p className="mt-3 text-zinc-500">Simple to start. Delightful to use. Beautiful to share.</p>
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map(({ Icon, title, text, tint }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.07 }}
            whileHover={{ y: -6 }}
            className="glass rounded-3xl p-6 shadow-lg shadow-violet-500/5"
          >
            <div className={cn("flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg", tint)}>
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 font-display text-lg font-bold">{title}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-zinc-500">{text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Steps() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <h2 className={cn(HEADING, "text-center sm:text-4xl")}>Live in three steps</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {STEPS.map(({ n, title, text }, i) => (
          <motion.div
            key={n}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="relative rounded-3xl bg-white p-7 shadow-sm ring-1 ring-zinc-100"
          >
            <span className="text-gradient font-display text-5xl font-extrabold">{n}</span>
            <h3 className="mt-3 font-display text-xl font-bold">{title}</h3>
            <p className="mt-1.5 text-zinc-500">{text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function CallToAction() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 pt-10">
      <div className="bg-brand animate-shimmer relative overflow-hidden rounded-[2.5rem] px-6 py-16 text-center text-white shadow-2xl shadow-fuchsia-500/30">
        <div className="animate-blob absolute -left-10 -top-10 h-56 w-56 rounded-full bg-white/20 blur-3xl" />
        <h2 className={cn(HEADING, "relative sm:text-5xl")}>Ready to light up your link?</h2>
        <p className="relative mx-auto mt-3 max-w-md text-white/85">Join in seconds. Your first page is on us.</p>
        <ButtonLink href="/signup" size="lg" variant="secondary" className="relative mt-8 !text-violet-700">
          Get started free <LuArrowRight />
        </ButtonLink>
      </div>
    </section>
  );
}
