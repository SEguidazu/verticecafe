import { ArrowRight } from "lucide-react";
import { CommercialLink } from "@/features/contact/components/CommercialLink";
export function Professionals() {
  return (
    <section id="gastronomia" className="relative isolate overflow-hidden bg-primary text-white">
      <div aria-hidden className="beans absolute inset-y-0 left-0 -z-10 hidden md:block" />
      <div className="mx-auto flex max-w-[1500px] flex-col items-center gap-5 px-[4%] py-3 text-center md:pl-[17%] lg:flex-row lg:justify-between lg:text-left">
        <h2 className="font-sans text-lg font-bold uppercase leading-tight tracking-[.2em] lg:w-56">
          <a
            href="/gastronomia"
            className="inline-flex items-center min-h-11 hover:underline underline-offset-4"
          >
            Para gastronomía <ArrowRight className="ml-1 size-5 shrink-0" aria-hidden />
          </a>
        </h2>
        <p className="max-w-lg font-display text-lg font-semibold leading-tight lg:border-l lg:border-gold-light lg:pl-7">
          Café de especialidad para tu negocio, con calidad consistente, rendimiento y
          abastecimiento confiable.
        </p>
        <div className="shrink-0">
          <CommercialLink />
        </div>
      </div>
    </section>
  );
}
