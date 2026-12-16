import { Pack } from "./Pack";
import type { CoffeeProduct } from "../data/types";
import { cn } from "@/lib/utils";
interface Props {
  coffee: CoffeeProduct;
  active: boolean;
  onPreview: (coffee: CoffeeProduct | null) => void;
  onSelect: () => void;
}
export function CoffeeCard({ coffee, active, onPreview, onSelect }: Props) {
  return (
    <button
      type="button"
      aria-label={coffee.country + " · " + coffee.name}
      aria-pressed={active}
      onClick={onSelect}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") onPreview(coffee);
      }}
      onPointerLeave={() => onPreview(null)}
      onFocus={(event) => {
        if (event.currentTarget.matches(":focus-visible")) onPreview(coffee);
      }}
      onBlur={() => onPreview(null)}
      onKeyDown={(event) => {
        if (event.key === "Escape") onPreview(null);
      }}
      className={cn(
        "group relative aspect-[.76] w-[40%] max-w-44 shrink-0 cursor-pointer snap-start rounded-lg border-2 p-1 transition-colors sm:w-[24%] lg:w-full",
        active ? "border-[#af751d]" : "border-transparent hover:border-[#af751d]/50",
      )}
    >
      <Pack coffee={coffee} />
      <img
        alt=""
        src={coffee.label}
        className="pointer-events-none absolute inset-0 hidden size-full rounded-md bg-white object-contain max-lg:group-hover:block max-lg:group-focus-visible:block"
      />
    </button>
  );
}
