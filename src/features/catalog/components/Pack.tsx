import { Logo } from "@/features/brand/Logo";
import type { CoffeeProduct } from "../data/types";

export function Pack({ coffee }: { coffee: CoffeeProduct }) {
  if (coffee.pack)
    return <img src={coffee.pack} alt="" className="size-full object-contain mix-blend-multiply" />;
  return (
    <span aria-hidden className="sample-pack">
      <Logo imgClassName="absolute top-[11%] left-1/2 h-[32%] -translate-x-1/2" />
      <span className="absolute inset-x-[6%] bottom-[6%] h-[47%] overflow-hidden rounded-sm">
        <img
          src={coffee.label}
          alt=""
          className={
            coffee.label.endsWith(".jpeg")
              ? "absolute top-[-26%] left-[-25%] w-[150%] max-w-none"
              : "w-full"
          }
        />
      </span>
    </span>
  );
}
