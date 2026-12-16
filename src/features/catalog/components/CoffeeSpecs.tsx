import { Pack } from "./Pack";
import {
  Coffee,
  Mountain,
  Sprout,
  Settings,
  X,
  ZoomIn,
  MapPin,
  Flame,
  type LucideIcon,
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { CommercialLink } from "@/features/contact/components/CommercialLink";
import type { CoffeeProduct } from "../data/types";

export function Label({ coffee }: { coffee: CoffeeProduct }) {
  return (
    <img
      src={coffee.label}
      alt={`Etiqueta de ${coffee.country} · ${coffee.name}, ${coffee.supplierScore} puntos informados`}
      className={
        coffee.label.endsWith(".jpeg")
          ? "size-full object-contain scale-[1.42]"
          : "size-full object-contain"
      }
    />
  );
}

export function CoffeeSpecs({ coffee, onClose }: { coffee: CoffeeProduct; onClose: () => void }) {
  const rows: [LucideIcon, string, string][] = [
    [Sprout, "Variedad", coffee.variety],
    [Settings, "Proceso", coffee.process],
    [Mountain, "Altitud", coffee.altitude],
    [Coffee, "Notas de cata", coffee.sensoryProfile],
  ];
  if (coffee.region) rows.unshift([MapPin, "Región", coffee.region]);
  else rows.unshift([Flame, "Tueste", "Medio"]);

  return (
    <aside
      aria-label="Ficha del café"
      className="relative grid h-full grid-cols-[34%_minmax(0,1fr)] items-center gap-x-4 gap-y-3 rounded-xl border border-[#d7c3aa] bg-gradient-to-br from-[#fff7eb] via-[#f8ebd9] to-[#f3e2ca] p-4 text-[#102d25] shadow-[0_4px_14px_#67451e0c] sm:grid-cols-[40%_minmax(0,1fr)] sm:gap-y-2 xl:gap-x-6 xl:p-5"
    >
      <button
        type="button"
        aria-label="Cerrar ficha"
        onClick={onClose}
        className="absolute left-0 top-0 z-10 grid size-11 cursor-pointer place-items-center text-[#654323] hover:text-primary"
      >
        <X className="rounded-full bg-[#fcf1e1] p-1" size={24} />
      </button>
      <Dialog>
        <DialogTrigger className="group flex w-full cursor-zoom-in flex-col items-center pt-2 sm:row-span-3">
          <span className="block w-full max-w-56 drop-shadow-[0_6px_5px_#53311726] [&>img]:[clip-path:polygon(4%_1%,96%_1%,96%_21%,91%_74%,91%_96%,88%_98%,68%_99%,32%_99%,12%_98%,9%_96%,9%_74%,4%_21%)]">
            <Pack coffee={coffee} />
          </span>
          <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#644525] underline underline-offset-4 sm:text-xs">
            <ZoomIn size={15} aria-hidden />
            Ver etiqueta
          </span>
        </DialogTrigger>
        <DialogContent
          aria-describedby={undefined}
          className="max-h-[94dvh] w-[95vw] max-w-2xl overflow-auto bg-white p-3"
        >
          <DialogTitle className="pr-9 font-sans text-base">
            {coffee.country} · {coffee.name}
          </DialogTitle>
          <div className="h-[76dvh] overflow-hidden">
            <Label coffee={coffee} />
          </div>
        </DialogContent>
      </Dialog>
      <div className="min-w-0 sm:self-end">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1">
          <div className="contents">
            <p className="text-[10px] font-extrabold uppercase tracking-[.06em] sm:text-[11px] sm:tracking-[.18em] text-[#8b5416]">
              {coffee.country}
            </p>
            <h3 className="col-span-full row-start-2 font-sans text-lg sm:text-xl sm:col-span-1 font-extrabold uppercase leading-[1.08] tracking-tight xl:text-2xl">
              {coffee.name}
            </h3>
          </div>
          <p
            title="Puntaje informado en la etiqueta del café"
            className="col-start-2 row-start-1 sm:row-span-2 sm:row-start-1 rounded-lg border border-[#aa8543] bg-[#0c352b] px-2 py-1 text-center text-[#ffda90] shadow-sm"
          >
            <span className="block text-[8px] sm:text-[9px] font-bold uppercase tracking-wide">
              Puntaje SCA
            </span>
            <strong className="block text-xl sm:text-2xl font-extrabold leading-none">
              {coffee.supplierScore}
            </strong>
            <span className="sr-only"> informado en la etiqueta</span>
          </p>
        </div>
        <p className="mt-2 text-[13px] font-medium leading-snug">{coffee.description}</p>
      </div>
      <dl className="col-span-full grid self-stretch divide-y divide-[#d9c5ac] border-t border-[#d9c5ac] sm:col-span-1">
        {rows.map(([Icon, label, value]) => (
          <div
            key={label}
            className="relative flex flex-col justify-center py-1 pl-10 text-xs leading-tight xl:py-1.5 xl:pl-12"
          >
            <dt className="text-[10px] font-extrabold uppercase tracking-wider xl:text-[11px]">
              <Icon
                aria-hidden
                strokeWidth={1.4}
                className="absolute left-1 top-1/2 size-6 -translate-y-1/2 text-[#62421f] xl:size-7"
              />
              {label}
            </dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="col-span-full self-start sm:col-span-1">
        <CommercialLink coffee={coffee} />
      </div>
    </aside>
  );
}
