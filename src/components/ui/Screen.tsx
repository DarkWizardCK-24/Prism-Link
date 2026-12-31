import type { ReactNode } from "react";
import SetupNotice from "./SetupNotice";

/** A full page with one centred message: loading, not found, errors. */
export default function Screen({ children }: { children: ReactNode }) {
  return <div className="aurora-bg flex min-h-dvh flex-col items-center justify-center gap-4 p-5 text-center">{children}</div>;
}

export function SetupScreen() {
  return (
    <div className="aurora-bg flex min-h-dvh items-center justify-center p-5">
      <SetupNotice />
    </div>
  );
}
