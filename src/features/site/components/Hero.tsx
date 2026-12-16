import { ArrowRight, Award, Bean, Coffee, Mountain, Truck } from "lucide-react";

const highlights = [
  [Bean, "Especialidad", "Café en grano"],
  [Mountain, "Orígenes", "América y África"],
  [Award, "Calidad", "Y consistencia"],
  [Coffee, "Rendimiento", "Para tu negocio"],
  [Truck, "Abastecimiento", "Confiable"],
] as const;

export function Hero() {
  return (
    <>
      <section id="inicio" className="relative isolate overflow-hidden bg-[#100d09] text-white">
        <div className="latte absolute inset-y-0 right-0 -z-10" aria-hidden />
        <div className="mx-auto max-w-[1440px] px-[6%] py-7 md:py-[1.1vw]">
          <p className="text-[11px] font-semibold uppercase tracking-[.34em] text-[#f5e1c6]">
            Café de especialidad
          </p>
          <h1 className="mt-2 font-sans text-[clamp(1.35rem,3vw,3.2rem)] font-extrabold uppercase leading-[1.07] tracking-[.065em]">
            Grandes orígenes.
            <span className="block text-[.88em] font-normal tracking-[.14em] text-[#e2d3c3]">
              Una misma pasión.
            </span>
          </h1>
          <p className="my-2 max-w-[23rem] text-sm leading-snug before:mb-2 before:block before:h-px before:w-14 before:bg-gold-light md:w-[40%]">
            Cafés seleccionados en Latinoamérica y Etiopía por su calidad de especialidad, su perfil
            en taza y su consistencia.
          </p>
          <a
            href="#cafes"
            className="inline-flex min-h-11 items-center gap-5 rounded border border-[#f5e1c6] px-6 text-xs font-bold uppercase tracking-wider hover:bg-white/15"
          >
            Conocé nuestros cafés <ArrowRight aria-hidden size={18} />
          </a>
        </div>
      </section>
      <ul className="grid grid-cols-2 gap-y-3 bg-[#f3e7d8] px-[4%] py-2.5 text-primary sm:flex sm:justify-center sm:divide-x sm:divide-[#987959]">
        {highlights.map(([Icon, title, detail]) => (
          <li
            key={title}
            className="flex items-center justify-center gap-2 last:col-span-2 sm:w-1/5 sm:flex-col lg:flex-row lg:gap-4"
          >
            <Icon
              aria-hidden
              strokeWidth={1.3}
              className="size-7 shrink-0 text-[#53361e] lg:size-9"
            />
            <span className="w-28 text-[10px] uppercase sm:w-auto sm:text-center lg:text-left xl:text-xs">
              <strong className="block font-extrabold tracking-wider">{title}</strong>
              {detail}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
