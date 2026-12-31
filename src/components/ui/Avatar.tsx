import { initials } from "@/lib/avatar";
import { cn } from "@/lib/cn";

export default function Avatar({ url, name, className }: { url?: string; name: string; className?: string }) {
  if (url) {
    // eslint-disable-next-line @next/next/no-img-element -- any address the owner pasted, or an inline image
    return <img src={url} alt={name} referrerPolicy="no-referrer" className={cn("rounded-full object-cover", className)} />;
  }
  return (
    <div className={cn("bg-brand flex items-center justify-center rounded-full font-display font-bold text-white", className)}>{initials(name)}</div>
  );
}
