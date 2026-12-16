import { Coffee, Mountain, Sprout } from "lucide-react";
import identity from "@/assets/identidad.jpeg";

const highlights = [
  [Mountain, "Orígenes de", "Latinoamérica y Etiopía"],
  [Sprout, "Calidad", "de especialidad"],
  [Coffee, "Pensado para", "la gastronomía"],
] as const;

const scenes = [
  ["148 564 235 214", "Selección", "en origen"],
  ["554 564 214 214", "Tostado", "de precisión"],
  ["966 564 189 214", "Resultados", "consistentes", "en tu negocio"],
] as const;

// Los encuadres excluyen la navegación y los textos de la referencia original.
function IdentityImage({ viewBox, className }: { viewBox: string; className: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={viewBox}
      preserveAspectRatio="xMaxYMid slice"
      className={className}
    >
      <image href={identity} width="1156" height="779" />
    </svg>
  );
}

export function Essence() {
  return (
    <section id="vertice" aria-labelledby="vertice-title" className="bg-[#f8eee0] text-primary">
      <div className="relative isolate overflow-hidden bg-[#101b13] text-[#fff6e9]">
        <IdentityImage
          viewBox="401 112 440 203"
          className="absolute inset-0 -z-20 size-full scale-110 opacity-35 blur-md"
        />
        <IdentityImage
          viewBox="400 73 755 257"
          className="absolute inset-y-0 right-0 -z-10 h-full w-[65%] [mask-image:linear-gradient(to_right,transparent,black_26%)] max-md:top-auto max-md:h-[53vw] max-md:w-full max-md:[mask-image:linear-gradient(transparent,black_32%)]"
        />
        <div className="mx-auto max-w-[1500px] px-[7%] py-7 max-md:pb-[48vw] md:py-[2.2vw]">
          <p className="eyebrow after:mt-3 after:block after:h-0.5 after:w-16 after:bg-gold-light">
            Nuestra identidad
          </p>
          <h2
            id="vertice-title"
            className="my-3 font-sans text-[clamp(2.5rem,4.25vw,4.5rem)] font-extrabold leading-[.98] tracking-tight"
          >
            El origen
            <br />
            nos define.
          </h2>
          <p className="max-w-sm text-sm leading-snug md:w-[36%] xl:text-base">
            En Vértice seleccionamos cafés de especialidad de Latinoamérica y Etiopía para las
            barras y mesas de la gastronomía argentina.
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1500px] items-center gap-5 px-[7%] py-6 lg:py-3 sm:grid-cols-2 md:gap-8 lg:grid-cols-[1.25fr_1fr_1.05fr]">
        <div className="sm:col-span-2 lg:col-span-1 lg:border-r lg:border-accent lg:pr-[10%]">
          <p className="eyebrow flex items-center gap-4 text-[11px] before:h-px before:w-14 before:bg-accent">
            La marca
          </p>
          <h3 className="mb-2 mt-3 font-sans text-4xl font-semibold uppercase tracking-[.12em] xl:text-5xl">
            Vértice
          </h3>
          <p className="text-[15px] font-medium leading-snug xl:text-base">
            Cada café tiene una historia que empieza en su origen. Conocer la variedad, la altura y
            el proceso nos ayuda a elegir perfiles de taza distintos y a mantener la calidad en cada
            servicio.
          </p>
        </div>
        <IdentityImage
          viewBox="478 343 252 215"
          className="mx-auto aspect-[252/215] w-full max-w-[clamp(14rem,21vw,19rem)] [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent),linear-gradient(transparent,black_9%,black_91%,transparent)] [mask-composite:intersect]"
        />
        <ul className="divide-y divide-accent/60">
          {highlights.map(([Icon, title, detail]) => (
            <li key={title} className="flex items-center gap-5 px-2 py-3 first:pt-0 last:pb-0">
              <Icon
                aria-hidden="true"
                strokeWidth={1.2}
                className="size-11 shrink-0 text-[#553516] xl:size-12"
              />
              <span className="text-[11px] font-extrabold uppercase leading-snug tracking-[.14em] xl:text-xs">
                {title}
                <br />
                {detail}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <ul aria-label="Del origen a la taza" className="grid bg-[#180f09] text-white md:grid-cols-3">
        {scenes.map(([viewBox, ...lines]) => (
          <li
            key={viewBox}
            className="relative isolate flex aspect-[1.78] min-h-44 items-center overflow-hidden pl-[9%]"
          >
            <IdentityImage
              viewBox={viewBox}
              className="absolute inset-0 -z-20 size-full scale-110 opacity-40 blur-md"
            />
            <IdentityImage
              viewBox={viewBox}
              className="absolute inset-y-0 right-0 -z-10 h-full w-[62%] [mask-image:linear-gradient(to_right,transparent,black_28%)]"
            />
            <p className="mt-[6%] text-[clamp(.72rem,1.1vw,1.15rem)] font-semibold uppercase leading-[1.45] tracking-[.2em] drop-shadow-md after:mt-3 after:block after:h-0.5 after:w-9 after:bg-gold-light max-md:text-[clamp(.7rem,3.55vw,.95rem)]">
              {lines.map((line) => (
                <span className="block" key={line}>
                  {line}
                </span>
              ))}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
