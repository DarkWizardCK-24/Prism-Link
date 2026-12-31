import type { ReactNode } from "react";

/** The white panel every dashboard section sits in. */
export default function Card({ title, icon, hint, children }: { title: string; icon?: ReactNode; hint?: string; children: ReactNode }) {
  return (
    <section className="rounded-3xl border border-zinc-100 bg-white p-4 shadow-sm sm:p-5">
      <h3 className="flex items-center gap-2 font-display text-base font-bold">
        {icon} {title}
      </h3>
      {hint && <p className="mt-0.5 text-xs text-zinc-400">{hint}</p>}
      <div className="mt-3.5">{children}</div>
    </section>
  );
}
