import { LuLoaderCircle } from "react-icons/lu";
import { cn } from "@/lib/cn";

export default function Spinner({ className }: { className?: string }) {
  return <LuLoaderCircle className={cn("animate-spin", className)} />;
}
