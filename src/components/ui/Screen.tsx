import type { ReactNode } from "react";
import SetupNotice from "./SetupNotice";

/** A full page with one centred message: loading, not found, errors. */
export default function Screen({ children }: { children: ReactNode }) {
  return <div className="aurora-bg flex min-h-dvh flex-col items-center justify-center gap-4 p-5 text-center">{children}</div>;
}

/** A problem or dead end, with what to do about it. */
export function MessageScreen({ code, title, text, children }: { code?: string; title: ReactNode; text?: ReactNode; children: ReactNode }) {
  return (
    <Screen>
      {code && <p className="text-gradient font-display text-7xl font-extrabold">{code}</p>}
      <h1 className="font-display text-2xl font-bold">{title}</h1>
      {text && <p className="max-w-sm text-zinc-500">{text}</p>}
      <div className="flex gap-2.5">{children}</div>
    </Screen>
  );
}

export function SetupScreen() {
  return (
    <div className="aurora-bg flex min-h-dvh items-center justify-center p-5">
      <SetupNotice />
    </div>
  );
}
