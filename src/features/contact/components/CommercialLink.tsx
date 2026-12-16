import { commercialHref } from "../commercial";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CoffeeProduct } from "@/features/catalog/data/types";

export function CommercialLink({
  coffee,
  header = false,
  onClick,
}: {
  coffee?: CoffeeProduct;
  header?: boolean;
  onClick?: () => void;
}) {
  const message = coffee
    ? `Hola, quisiera consultar por el café Vértice ${coffee.name} (${coffee.country}).`
    : "Hola, quisiera hablar con un asesor comercial de Vértice para gastronomía.";
  const href = commercialHref(import.meta.env["VITE_WHATSAPP_NUMBER"] ?? "5491133541466", message);
  const label = coffee
    ? "Consultar este café"
    : header
      ? "Contacto comercial"
      : "Hablá con un asesor comercial";
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 text-center text-[11px] font-extrabold uppercase transition hover:brightness-110",
        coffee ? "w-full bg-primary text-white" : "bg-[#f5e1c6] text-primary",
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-5 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M4 17.5a10 10 0 1 1 3 3L2 22z" />
        <path
          fill="currentColor"
          stroke="none"
          d="M8 6.5q-2 1-1.2 3.8 2 5 7 6.7 3 .8 3.8-2l-3.4-1.8-1.4 1.4q-2.6-1.3-3.6-3.6l1.2-1.5L9 6.5Z"
        />
      </svg>
      {label}
      {!header && <ArrowRight aria-hidden className="size-4 shrink-0" />}
    </a>
  );
}
