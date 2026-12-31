import { useState, type ComponentProps, type ReactNode } from "react";
import type { IconType } from "react-icons";
import { LuEye, LuEyeOff, LuLock } from "react-icons/lu";
import { cn } from "@/lib/cn";

type Props = Omit<ComponentProps<"input">, "onChange"> & { onChange: (value: string) => void };

/** A large input with an icon in front. */
export default function AuthField({ icon: Icon, onChange, className, children, ...rest }: Props & { icon: IconType; children?: ReactNode }) {
  return (
    <label className="group relative block">
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 transition group-focus-within:text-violet-600">
        <Icon />
      </span>
      <input
        required
        {...rest}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "h-12 w-full rounded-2xl border border-zinc-200 bg-white pl-11 text-[15px] font-medium text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/15",
          children ? "pr-12" : "pr-4",
          className,
        )}
      />
      {children}
    </label>
  );
}

export function PasswordField(props: Props) {
  const [visible, setVisible] = useState(false);
  return (
    <AuthField {...props} icon={LuLock} type={visible ? "text" : "password"} placeholder="Password" minLength={6}>
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-zinc-400 hover:text-zinc-700"
        aria-label={visible ? "Hide password" : "Show password"}
      >
        {visible ? <LuEyeOff /> : <LuEye />}
      </button>
    </AuthField>
  );
}
