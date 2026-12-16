import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getCoffees } from "../data/catalog.repository";
import type { CoffeeProduct } from "../data/types";
import { CoffeeCard } from "./CoffeeCard";
import { CoffeeLabel } from "./CoffeeLabel";
import { CoffeeSpecs } from "./CoffeeSpecs";

export function CatalogSection() {
  const coffees = getCoffees();
  const [selected, setSelected] = useState<CoffeeProduct | null>(coffees[0] ?? null);
  const [preview, setPreview] = useState<CoffeeProduct | null>(null);
  const list = useRef<HTMLDivElement>(null);
  function move(direction: number) {
    const el = list.current;
    if (el)
      el.scrollBy({
        left: direction * el.clientWidth * 0.8,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
  }
  return (
    <section id="cafes" aria-labelledby="cafes-title" className="bg-[#f9f1e7] text-primary">
      <div className="mx-auto max-w-[1480px] px-[4%] py-8 lg:py-12">
        <div className="mb-4 flex flex-wrap items-center gap-x-10 gap-y-2">
          <h2
            id="cafes-title"
            className="flex items-center gap-3 font-sans text-xl font-extrabold uppercase tracking-[.11em] before:h-px before:w-10 before:bg-accent sm:text-2xl"
          >
            Nuestros cafés
          </h2>
          <p className="font-display text-xl font-semibold">
            10 variedades con identidad propia, pensadas para la gastronomía.
          </p>
        </div>
        <div className="grid items-center gap-4 lg:grid-cols-[1.15fr_1fr]">
          <div className="min-w-0">
            <div
              ref={list}
              className="flex snap-x snap-mandatory gap-2 overflow-x-auto p-1.5 lg:grid lg:grid-cols-5 lg:overflow-visible"
            >
              {coffees.map((coffee) => (
                <CoffeeCard
                  key={coffee.slug}
                  coffee={coffee}
                  active={selected === coffee}
                  onPreview={setPreview}
                  onSelect={() => {
                    setSelected(coffee);
                    setPreview(null);
                  }}
                />
              ))}
            </div>
            <div className="flex items-center justify-between lg:hidden">
              <button
                aria-label="Cafés anteriores"
                className="grid size-11 place-items-center"
                onClick={() => move(-1)}
              >
                <ChevronLeft />
              </button>
              <span className="text-xs">Deslizá y elegí un café</span>
              <button
                aria-label="Cafés siguientes"
                className="grid size-11 place-items-center"
                onClick={() => move(1)}
              >
                <ChevronRight />
              </button>
            </div>
          </div>
          <div className="relative self-stretch" aria-live="polite">
            {selected && (
              <CoffeeSpecs
                coffee={selected}
                onClose={() => {
                  list.current?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus();
                  setSelected(null);
                  setPreview(null);
                }}
              />
            )}
            {preview && (
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl border border-[#dbc9b4] bg-[#fbf2e5] p-2 shadow-sm max-lg:hidden"
              >
                <CoffeeLabel coffee={preview} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
