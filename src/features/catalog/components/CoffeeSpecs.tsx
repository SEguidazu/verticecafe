import { Pack } from "./Pack";
import { Coffee, Mountain, Sprout, Settings, X, ZoomIn } from "lucide-react";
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
  const rows = [
    [Coffee, "Notas de cata", coffee.sensoryProfile],
    [Mountain, "Altitud", coffee.altitude],
    [Sprout, "Variedad", coffee.variety],
    [Settings, "Proceso", coffee.process],
  ] as const;
  return (
    <aside
      aria-label="Ficha del café"
      className="relative flex h-full items-center gap-3 rounded-lg border bg-white/55 p-3 shadow-sm max-sm:flex-col"
    >
      <button
        type="button"
        aria-label="Cerrar ficha"
        onClick={onClose}
        className="absolute right-0 top-0 grid size-11 cursor-pointer place-items-center"
      >
        <X size={18} />
      </button>
      <Dialog>
        <DialogTrigger className="group flex w-32 shrink-0 cursor-zoom-in flex-col items-center sm:w-[34%]">
          <Pack coffee={coffee} />
          <span className="inline-flex min-h-11 items-center gap-1 text-xs font-bold underline underline-offset-4">
            <ZoomIn size={15} />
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
      <div className="w-full min-w-0">
        <p className="eyebrow text-gold-ink">{coffee.country}</p>
        <h3 className="mb-1 pr-4 font-sans text-lg font-extrabold uppercase leading-tight">
          {coffee.name}
        </h3>
        <p className="text-xs text-muted-foreground">
          {coffee.supplierScore} puntos informados · Tueste medio
        </p>
        <dl className="my-2 divide-y border-y">
          {rows.map(([Icon, label, value]) => (
            <div key={label} className="relative py-1 pl-9 text-xs leading-tight">
              <dt className="text-[10px] font-extrabold uppercase tracking-wide">
                <Icon
                  aria-hidden
                  strokeWidth={1.4}
                  className="absolute left-0 top-1/2 size-6 -translate-y-1/2 text-[#583b20]"
                />
                {label}
              </dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <CommercialLink coffee={coffee} />
      </div>
    </aside>
  );
}
