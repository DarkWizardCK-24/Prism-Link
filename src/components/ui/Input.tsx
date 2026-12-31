import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

const FIELD =
  "w-full rounded-xl border border-zinc-200 bg-white px-3.5 font-medium outline-none transition placeholder:text-zinc-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/15";

const SIZES = {
  sm: "h-9 text-xs",
  md: "h-10 text-sm",
  lg: "h-11 text-sm",
};

export default function Input({ size = "lg", className, ...rest }: Omit<ComponentProps<"input">, "size"> & { size?: keyof typeof SIZES }) {
  return <input {...rest} className={cn(FIELD, SIZES[size], className)} />;
}

export function TextArea({ className, ...rest }: ComponentProps<"textarea">) {
  return <textarea {...rest} className={cn(FIELD, "min-h-24 resize-none py-3 text-sm", className)} />;
}

/** An address box for an image that may also be an uploaded one, which has no address worth showing. */
export function ImageUrlInput({ value, onChange, ...rest }: { value: string; onChange: (url: string) => void; placeholder: string; size?: keyof typeof SIZES }) {
  return <Input {...rest} value={value.startsWith("data:") ? "" : value} onChange={(e) => onChange(e.target.value)} />;
}

/** A labelled grey box that groups related fields inside a form. */
export function FieldBox({ label, action, children }: { label: string; action?: ReactNode; children: ReactNode }) {
  return (
    <div className="rounded-2xl bg-zinc-50 p-3">
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <FieldLabel>{label}</FieldLabel>
        {action}
      </div>
      {children}
    </div>
  );
}

export function FieldLabel({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("text-xs font-bold uppercase tracking-wider text-zinc-400", className)}>{children}</p>;
}

/** Small text action, such as "Reset", inside a form. */
export function TextButton({ className, ...rest }: ComponentProps<"button">) {
  return <button type="button" {...rest} className={cn("text-xs font-bold text-violet-600 hover:underline", className)} />;
}
