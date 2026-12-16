import {
  ArrowRight,
  ConciergeBell,
  Handshake,
  Instagram,
  Mail,
  Store,
  Utensils,
} from "lucide-react";
import illustration from "@/assets/contacto.jpeg";
import { SITE } from "@/features/site/data/site.content";
import { cn } from "@/lib/utils";
import { commercialHref, commercialNumber } from "../commercial";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { ContactForm } from "./ContactForm";

const audiences = [
  [Store, "Para", "cafeterías"],
  [Utensils, "Restaurantes", "y bares"],
  [ConciergeBell, "Hoteles", "y catering"],
] as const;
const channels = [
  [
    WhatsAppIcon,
    "WhatsApp comercial",
    commercialHref(
      commercialNumber,
      "Hola, quisiera consultar por los cafés de Vértice para mi negocio.",
    ),
  ],
  [Instagram, "Instagram", SITE.instagramUrl],
  [Mail, "Correo electrónico", `mailto:${SITE.email}`],
] as const;

function Audiences() {
  return (
    <div className="relative isolate flex items-center overflow-hidden lg:block lg:overflow-visible">
      <ul className="grid w-[68%] gap-4 py-3 sm:w-full sm:grid-cols-3 lg:grid-cols-1 lg:gap-0 lg:pb-40">
        {audiences.map(([Icon, line1, line2]) => (
          <li
            key={line1}
            className="flex items-center gap-3 lg:relative lg:py-4 lg:not-last:after:absolute lg:not-last:after:bottom-0 lg:not-last:after:right-0 lg:not-last:after:w-[60%] lg:not-last:after:border-b lg:not-last:after:border-accent"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#f2e4ce] text-[#492e11] lg:size-14 xl:size-16">
              <Icon aria-hidden strokeWidth={1.35} className="size-7 lg:size-8 xl:size-9" />
            </span>
            <span className="text-xs font-extrabold uppercase leading-snug tracking-wide min-[1120px]:text-sm">
              {line1}
              <br />
              {line2}
            </span>
          </li>
        ))}
      </ul>
      <svg
        aria-hidden="true"
        viewBox="0 571 240 204"
        className="absolute bottom-0 right-0 -z-10 w-[45%] max-sm:-scale-x-100 mix-blend-multiply [mask-image:linear-gradient(transparent,black_12%)] sm:hidden lg:-bottom-6 lg:right-auto lg:-left-[26%] lg:block lg:w-[126%] lg:max-h-[45%]"
        preserveAspectRatio="xMinYMax meet"
      >
        <image href={illustration} width="1164" height="788" />
      </svg>
    </div>
  );
}

function ContactChannels() {
  return (
    <div className="self-center border-t border-accent pt-6 lg:border-t-0 lg:border-l lg:py-2 lg:pl-[10%]">
      <h3 className="mb-5 font-sans text-sm font-extrabold uppercase tracking-[.16em]">
        También podés
        <br /> contactarnos por
      </h3>
      <address className="grid gap-3 not-italic">
        {channels.map(([Icon, label, href]) => (
          <a
            key={label}
            href={href}
            className={cn(
              "flex min-h-11 items-center gap-3 rounded-md border px-3 text-sm font-semibold transition-colors",
              Icon === WhatsAppIcon
                ? "border-[#10362a] bg-[#10362a] text-white hover:bg-primary"
                : "border-gold-ink hover:bg-[#f2e4ce]",
            )}
          >
            <Icon aria-hidden="true" className="size-6 shrink-0" strokeWidth={1.6} />
            {label}
            <ArrowRight aria-hidden className="ml-auto size-4 shrink-0" />
          </a>
        ))}
      </address>
      <div className="mt-8 flex items-center justify-center gap-4 text-[#94601f] before:h-px before:w-12 before:bg-accent after:h-px after:w-12 after:bg-accent">
        <Handshake size={48} aria-hidden strokeWidth={1.2} />
      </div>
      <p className="mx-auto mt-3 max-w-60 text-balance text-center text-lg font-extrabold uppercase leading-tight tracking-[.09em] after:mx-auto after:mt-5 after:block after:h-0.5 after:w-32 after:bg-accent xl:text-xl">
        Sumá Vértice a tu propuesta gastronómica
      </p>
    </div>
  );
}

export function ContactSection() {
  return (
    <section
      id="contacto"
      aria-labelledby="contacto-title"
      className="overflow-hidden bg-[#faf1e6] text-[#102920]"
    >
      <div className="mx-auto grid max-w-[1480px] gap-6 px-[4%] py-6 lg:grid-cols-[.73fr_2.1fr_1.05fr] lg:gap-[2.5%]">
        <Audiences />
        <div className="max-lg:row-start-1">
          <ContactForm />
        </div>
        <ContactChannels />
      </div>
    </section>
  );
}
