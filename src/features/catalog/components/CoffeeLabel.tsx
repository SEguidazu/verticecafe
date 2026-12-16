import type { CoffeeProduct } from "../data/types";

export function CoffeeLabel({ coffee }: { coffee: CoffeeProduct }) {
  // El marco conserva la proporción de Catuaí (1198 × 1313) aun si cambia el ancho del panel.
  return (
    <span className="grid size-full place-items-center [container-type:size]">
      <span className="block aspect-[1198/1313] w-[min(100cqw,91.24cqh)] overflow-hidden">
        <img
          src={coffee.label}
          alt={`Etiqueta de ${coffee.country} · ${coffee.name}, ${coffee.supplierScore} puntos informados`}
          className={
            coffee.hasWideLabelMargin
              ? "size-full object-cover scale-[1.39]"
              : "size-full object-contain"
          }
        />
      </span>
    </span>
  );
}
