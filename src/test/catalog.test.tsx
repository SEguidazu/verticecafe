import { render, screen, fireEvent } from "@testing-library/react";
import { it, expect } from "vitest";
import { CatalogSection } from "@/features/catalog/components/CatalogSection";
import { commercialHref } from "@/features/contact/commercial";
import { getCoffees } from "@/features/catalog/data/catalog.repository";

it("permite previsualizar sin cambiar la consulta, seleccionar cada café y ampliar su etiqueta", () => {
  render(<CatalogSection />);
  const coffees = getCoffees();
  expect(coffees).toHaveLength(10);
  const link = () => screen.getByRole("link", { name: "Consultar este café" }) as HTMLAnchorElement;
  const initial = link().href;
  for (const coffee of coffees) {
    const card = screen.getByRole("button", { name: coffee.country + " · " + coffee.name });
    expect(card.querySelector("img")).toHaveAttribute("src", `/cafes/${coffee.slug}.webp`);
    const before = link().href;
    fireEvent.focus(card);
    expect(link().href).toBe(before);
    fireEvent.click(card);
    expect(screen.getByRole("complementary").querySelector("img")).toHaveAttribute(
      "src",
      coffee.pack,
    );
    const panel = screen.getByRole("complementary");
    expect(panel).toHaveTextContent("Puntaje SCA" + coffee.supplierScore);
    expect(panel).toHaveTextContent(coffee.description);
    expect(panel).toHaveTextContent(coffee.sensoryProfile);
    expect(panel).toHaveTextContent(coffee.region ?? "TuesteMedio");
    expect(panel.querySelectorAll("dt")).toHaveLength(5);
    const url = new URL(link().href);
    expect(url.origin + url.pathname).toBe("https://wa.me/5491133541466");
    expect(url.searchParams.get("text")).toContain(coffee.name);
    expect(url.searchParams.get("text")).toContain(coffee.country);
  }
  expect(link().href).not.toBe(initial);
  fireEvent.click(screen.getByRole("button", { name: "Ver etiqueta" }));
  expect(screen.getByRole("dialog")).toBeVisible();
  expect(screen.getByRole("img", { name: /Etiqueta de Perú/ })).toHaveAttribute(
    "src",
    "/cafes/peru-etiqueta.png",
  );
});
it("admite cerrar y reabrir el detalle", () => {
  render(<CatalogSection />);
  fireEvent.click(screen.getByLabelText("Cerrar ficha"));
  expect(screen.queryByRole("complementary")).toBeNull();
  fireEvent.click(screen.getByLabelText(/Brasil · Pedra Azul/));
  expect(screen.getByRole("complementary")).toHaveTextContent("Pedra Azul");
  expect(commercialHref("inválido", "prueba")).toBe("#contacto");
});
