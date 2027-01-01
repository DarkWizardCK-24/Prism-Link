import { initials } from "@/lib/avatar";
import { cn } from "@/lib/cn";
import UserImage from "./UserImage";

export default function Avatar({ url, name, className }: { url?: string; name: string; className?: string }) {
  if (url) return <UserImage src={url} alt={name} className={cn("rounded-full object-cover", className)} />;
  return (
    <div className={cn("bg-brand flex items-center justify-center rounded-full font-display font-bold text-white", className)}>{initials(name)}</div>
  );
}
