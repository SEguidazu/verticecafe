import { WhatsAppIcon } from "./WhatsAppIcon";
import { commercialHref, commercialNumber } from "../commercial";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CoffeeProduct } from "@/features/catalog/data/types";

export function CommercialLink({
  coffee,
  header = false,
  proposal = false,
  onClick,
}: {
  coffee?: CoffeeProduct;
  header?: boolean;
  proposal?: boolean;
  onClick?: () => void;
}) {
  const message = coffee
    ? `Hola, quisiera consultar por el café Vértice ${coffee.name} (${coffee.country}${coffee.region ? ", " + coffee.region : ""}).`
    : proposal
      ? "Hola, quisiera solicitar una propuesta comercial de Vértice para mi negocio."
      : "Hola, quisiera hablar con un asesor comercial de Vértice para gastronomía.";
  const href = commercialHref(commercialNumber, message);
  const label = coffee
    ? "Consultar este café"
    : header
      ? proposal
        ? "Propuesta comercial"
        : "Contacto comercial"
      : "Hablá con un asesor comercial";
  return (
    <a
      href={proposal && href === "#contacto" ? "/#contacto" : href}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 text-center text-[11px] font-extrabold uppercase transition hover:brightness-110",
        coffee ? "w-full bg-[#0c352b] text-white" : "bg-[#f5e1c6] text-primary",
      )}
    >
      <WhatsAppIcon />
      {label}
      {!header && <ArrowRight aria-hidden className="size-4 shrink-0" />}
    </a>
  );
}
