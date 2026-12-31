import { LuX } from "react-icons/lu";
import { cn } from "@/lib/cn";

export default function CloseButton({ onClick, className }: { onClick: () => void; className?: string }) {
  return (
    <button type="button" onClick={onClick} className={cn("rounded-full p-1.5 text-zinc-400 hover:bg-zinc-100", className)} aria-label="Close">
      <LuX />
    </button>
  );
}
