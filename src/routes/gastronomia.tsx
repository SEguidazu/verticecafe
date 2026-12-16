import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/features/site/components/SiteHeader";
import { SiteFooter } from "@/features/site/components/SiteFooter";
import { Gastronomy } from "@/features/site/components/Gastronomy";

export const Route = createFileRoute("/gastronomia")({
  head: () => ({
    meta: [
      { title: "Para gastronomía | VÉRTICE Café de especialidad" },
      {
        name: "description",
        content:
          "Conocé los cafés de especialidad de Vértice para cafeterías, restaurantes, bares y hoteles. Solicitá una propuesta comercial para tu negocio.",
      },
    ],
  }),
  component: GastronomyPage,
});

function GastronomyPage() {
  return (
    <>
      <a href="#contenido" className="sr-only z-50 bg-background p-3 focus:not-sr-only focus:fixed">
        Saltar al contenido
      </a>
      <SiteHeader gastronomy />
      <main id="contenido">
        <Gastronomy />
      </main>
      <SiteFooter gastronomy />
    </>
  );
}
