import { ArrowRight, Award, Bean, Coffee, Truck, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProposalForm } from "@/features/contact/components/ProposalForm";
import { WhatsAppIcon } from "@/features/contact/components/WhatsAppIcon";
import photo from "@/assets/gastronomia.jpeg";

const benefits = [
  [Award, "Calidad consistente", "Cafés de especialidad seleccionados en origen."],
  [Coffee, "Rendimiento en taza", "Cuerpo, equilibrio y sabor en cada servicio."],
  [Bean, "Variedad de perfiles", "10 variedades con identidad propia."],
  [Truck, "Abastecimiento confiable", "Consultá por volúmenes y entregas."],
  [UsersRound, "Atención comercial", "Asesoramiento para tu negocio."],
] as const;

// Encuadres de las fotografías y la ilustración originales, sin el texto de la maqueta.
function Scene({ viewBox, className }: { viewBox: string; className: string }) {
  return (
    <svg
      viewBox={viewBox}
      className={className}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <image href={photo} width="1176" height="769" />
    </svg>
  );
}

export function Gastronomy() {
  return (
    <>
      <section
        aria-labelledby="gastronomia-title"
        className="relative isolate overflow-hidden bg-[#150e09] text-[#fff6ea]"
      >
        <Scene
          viewBox="508 70 640 274"
          className="absolute inset-0 -z-20 size-full scale-110 opacity-35 blur-md"
        />
        <Scene
          viewBox="493 69 665 276"
          className="absolute inset-y-0 right-0 -z-10 h-full w-[59%] [mask-image:linear-gradient(to_right,transparent,black_13%)] max-md:top-auto max-md:h-[52vw] max-md:w-full max-md:[mask-image:linear-gradient(transparent,black_21%)]"
        />
        <div className="mx-auto max-w-[1540px] px-[6%] py-7 max-md:pb-[54vw] lg:py-[2vw]">
          <p className="eyebrow text-[#f5e1c6] after:mt-3 after:block after:h-0.5 after:w-12 after:bg-gold-light">
            Para gastronomía
          </p>
          <h1
            id="gastronomia-title"
            className="my-4 font-sans text-[clamp(1.65rem,3vw,3rem)] font-medium leading-[1.05] tracking-tight"
          >
            El café de especialidad
            <br />
            que <strong className="font-extrabold text-[#efbd78]">impulsa tu negocio.</strong>
          </h1>
          <p className="mb-5 max-w-sm text-sm leading-snug md:w-[41%] xl:text-base">
            Cafés de especialidad para cafeterías, restaurantes, bares y hoteles, con atención
            comercial a través de MayoristaNet.
          </p>
          <Button
            asChild
            className="h-auto min-h-11 max-w-full gap-3 whitespace-normal bg-[#f3c783] px-4 py-2 text-center text-xs font-extrabold uppercase text-primary hover:bg-[#f5e1c6] sm:px-6"
          >
            <a href="#solicitar-propuesta">
              <WhatsAppIcon />
              Solicitá una propuesta comercial
              <ArrowRight aria-hidden />
            </a>
          </Button>
        </div>
      </section>
      <div className="bg-[#f8ecda] text-primary">
        <ul
          aria-label="Beneficios para gastronomía"
          className="mx-auto grid max-w-[1550px] gap-y-4 px-[4%] py-4 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-[#c79c63]"
        >
          {benefits.map(([Icon, title, detail]) => (
            <li key={title} className="flex gap-3 px-3 xl:px-5">
              <Icon
                className="size-9 shrink-0 text-[#4e321b] xl:size-11"
                aria-hidden
                strokeWidth={1.35}
              />
              <div>
                <h2 className="max-w-32 text-balance font-sans text-xs font-extrabold uppercase leading-snug tracking-wide xl:text-sm">
                  {title}
                </h2>
                <p className="mt-1.5 text-xs leading-snug">{detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <section
        aria-labelledby="propuesta"
        className="bg-[radial-gradient(ellipse_at_top,#154538,#06261e_75%)] text-white"
      >
        <div className="mx-auto grid max-w-[1550px] items-stretch sm:grid-cols-[.85fr_1.15fr] lg:grid-cols-[27%_36%_37%]">
          <div className="relative overflow-hidden bg-gradient-to-b from-[#180f09] via-[#51351d] to-[#3b1f0d] max-sm:aspect-[1.16]">
            <Scene
              viewBox="6 450 312 318"
              className="absolute inset-0 m-auto size-full sm:max-h-[35vw] sm:[mask-image:linear-gradient(transparent,black_12%,black_85%,transparent)] lg:max-h-[28vw]"
            />
          </div>
          <div className="relative isolate overflow-hidden px-[11%] pb-28 pt-9 lg:pt-8">
            <p className="eyebrow flex items-center gap-3 text-[10px] before:h-0.5 before:w-10 before:bg-gold-light">
              Nuestra propuesta
            </p>
            <h2
              id="propuesta"
              className="my-4 font-sans text-[clamp(1.65rem,2.4vw,2.6rem)] font-bold leading-[1.1]"
            >
              Un socio estratégico para tu cafetería, restaurante, bar u hotel.
            </h2>
            <p className="text-sm leading-snug xl:text-base">
              Te ayudamos a elegir el café según el perfil de taza que buscás, tu método de
              preparación y el volumen de tu negocio.
            </p>
            <Scene
              viewBox="320 670 416 99"
              className="absolute inset-x-0 bottom-0 -z-10 aspect-[416/99] w-full [mask-image:linear-gradient(transparent,black_16%)]"
            />
          </div>
          <div className="self-center px-[5%] py-4 sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-2xl lg:col-span-1 lg:pl-0 lg:pr-[8%]">
            <ProposalForm />
          </div>
        </div>
      </section>
    </>
  );
}
