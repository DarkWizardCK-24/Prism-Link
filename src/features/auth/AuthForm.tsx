"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { LuAtSign, LuMail, LuUser } from "react-icons/lu";
import Button from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import SetupNotice from "@/components/ui/SetupNotice";
import { useAuth } from "@/context/AuthContext";
import { createAccount } from "@/lib/db/accounts";
import { errorMessage } from "@/lib/errors";
import { isFirebaseConfigured } from "@/lib/firebase";
import { profileUrl, withoutScheme } from "@/lib/url";
import { USERNAME_MAX, USERNAME_MIN, sanitizeUsername } from "@/lib/username";
import AuthField, { PasswordField } from "./AuthField";
import BrandPanel from "./BrandPanel";

type Mode = "login" | "signup" | "forgot";

const COPY: Record<Mode, { title: string; sub: string; cta: string }> = {
  login: { title: "Welcome back", sub: "Log in to manage your links.", cta: "Log in" },
  signup: { title: "Create your page", sub: "Claim your link in under a minute.", cta: "Create account" },
  forgot: { title: "Reset password", sub: "We'll email you a reset link.", cta: "Send reset link" },
};

const LINK = "font-bold text-violet-600 hover:underline";

export default function AuthForm({ mode }: { mode: Mode }) {
  const { title, sub } = COPY[mode];
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <BrandPanel />
      <div className="aurora-bg flex flex-col px-5 py-6 sm:px-10">
        <div className="lg:hidden">
          <Logo />
        </div>
        <div className="flex flex-1 items-center justify-center py-8">
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 22 }}
            className="glass w-full max-w-md rounded-[2rem] p-6 shadow-xl shadow-violet-500/10 sm:p-9"
          >
            <h1 className="font-display text-3xl font-extrabold tracking-tight">{title}</h1>
            <p className="mt-1.5 text-[15px] text-zinc-500">{sub}</p>
            {isFirebaseConfigured ? <Fields mode={mode} /> : <SetupNotice />}
            <p className="mt-6 text-center text-sm text-zinc-500">
              {mode === "login" ? "New here?" : "Already have an account?"}{" "}
              {mode === "login" ? (
                <Link href="/signup" className={LINK}>
                  Create an account
                </Link>
              ) : (
                <Link href="/login" className={LINK}>
                  Log in
                </Link>
              )}
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function Fields({ mode }: { mode: Mode }) {
  const router = useRouter();
  const { user, loading, login, resetPassword } = useAuth();
  const [displayName, setDisplayName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    // Not while busy: signing up logs the user in before their page exists.
    if (user && !loading && !busy) router.replace("/dashboard");
  }, [user, loading, busy, router]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (mode === "login") {
        await login(email.trim(), password);
      } else if (mode === "signup") {
        await createAccount({ email: email.trim(), password, username, displayName });
        toast.success("Welcome to PrismLink!");
      } else {
        await resetPassword(email.trim());
        toast.success("Reset link sent. Check your inbox.");
      }
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-7 space-y-3.5">
      {mode === "signup" && (
        <>
          <AuthField icon={LuUser} placeholder="Your name" value={displayName} onChange={setDisplayName} maxLength={50} autoComplete="name" />
          <AuthField
            icon={LuAtSign}
            placeholder="username"
            value={username}
            onChange={(v) => setUsername(sanitizeUsername(v))}
            minLength={USERNAME_MIN}
            maxLength={USERNAME_MAX}
            autoComplete="username"
          />
        </>
      )}
      <AuthField icon={LuMail} type="email" placeholder="Email address" value={email} onChange={setEmail} autoComplete="email" />
      {mode !== "forgot" && <PasswordField value={password} onChange={setPassword} autoComplete={mode === "login" ? "current-password" : "new-password"} />}

      {mode === "signup" && username && (
        <p className="px-1 text-xs font-medium text-zinc-500">
          Your page: <span className="font-bold text-violet-600">{withoutScheme(profileUrl(username))}</span>
        </p>
      )}
      {mode === "login" && (
        <div className="text-right">
          <Link href="/forgot" className="text-sm font-semibold text-violet-600 hover:underline">
            Forgot password?
          </Link>
        </div>
      )}
      {error && (
        <motion.p role="alert" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl bg-rose-50 px-4 py-2.5 text-sm font-medium text-rose-600">
          {error}
        </motion.p>
      )}

      <Button type="submit" size="lg" loading={busy} className="w-full">
        {COPY[mode].cta}
      </Button>
    </form>
  );
}
