import logo from "@/assets/logo-vertice.svg";
import { cn } from "@/lib/utils";

export function Logo({ imgClassName }: { imgClassName?: string }) {
  return (
    <img
      src={logo}
      width="160"
      height="196"
      alt="Vértice"
      className={cn("h-14 w-auto", imgClassName)}
    />
  );
}
