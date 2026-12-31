import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import Spinner from "./Spinner";

const VARIANTS = {
  primary: "bg-brand animate-shimmer text-white shadow-lg shadow-fuchsia-500/25 hover:shadow-fuchsia-500/40 hover:brightness-110",
  secondary: "bg-white text-zinc-800 border border-zinc-200 hover:bg-zinc-50 shadow-sm",
  ghost: "text-zinc-600 hover:bg-zinc-100",
  danger: "bg-rose-50 text-rose-600 hover:bg-rose-100 border border-rose-100",
};

const SIZES = {
  sm: "h-9 px-3.5 text-sm gap-1.5",
  md: "h-11 px-5 text-sm gap-2",
  lg: "h-13 px-7 text-base gap-2.5",
};

interface Look {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  className?: string;
}

const buttonClass = ({ variant = "primary", size = "md", className }: Look) =>
  cn(
    "inline-flex items-center justify-center rounded-full font-semibold transition-all duration-200 active:scale-[.97] disabled:cursor-not-allowed disabled:opacity-60",
    VARIANTS[variant],
    SIZES[size],
    className,
  );

export default function Button({ variant, size, loading, className, children, disabled, ...rest }: ComponentProps<"button"> & Look & { loading?: boolean }) {
  return (
    <button {...rest} disabled={disabled || loading} className={buttonClass({ variant, size, className })}>
      {loading && <Spinner className="h-4 w-4" />}
      {children}
    </button>
  );
}

/** A link that looks like a button. */
export function ButtonLink({ variant, size, className, ...rest }: ComponentProps<typeof Link> & Look) {
  return <Link {...rest} className={buttonClass({ variant, size, className })} />;
}
