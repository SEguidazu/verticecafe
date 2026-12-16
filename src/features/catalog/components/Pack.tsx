import type { CoffeeProduct } from "../data/types";

export function Pack({ coffee }: { coffee: CoffeeProduct }) {
  return (
    <img
      src={coffee.pack}
      alt=""
      width={70}
      height={100}
      className="mx-auto aspect-[.7] h-auto w-full rounded-md object-contain"
    />
  );
}
