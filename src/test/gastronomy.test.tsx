import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { render, screen, fireEvent, within } from "@testing-library/react";
import { it, expect } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { SiteHeader } from "@/features/site/components/SiteHeader";
import { Gastronomy } from "@/features/site/components/Gastronomy";
import { proposalHref, proposalSchema } from "@/features/contact/proposal";

it("conecta la ruta comercial con la portada y el formulario", () => {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
  expect(router.matchRoutes("/gastronomia").at(-1)?.routeId).toBe("/gastronomia");
  render(
    <>
      <SiteHeader gastronomy />
      <Gastronomy />
    </>,
  );
  const nav = within(screen.getByRole("navigation", { name: "Principal" }));
  expect(nav.getByRole("link", { name: "Para gastronomía" })).toHaveAttribute(
    "href",
    "/gastronomia",
  );
  expect(nav.getByRole("link", { name: "Nuestros cafés" })).toHaveAttribute("href", "/#cafes");
  expect(nav.getByRole("link", { name: "Contacto" })).toHaveAttribute("href", "/#contacto");
  expect(screen.getByRole("link", { name: /Solicitá una propuesta/ })).toHaveAttribute(
    "href",
    "#solicitar-propuesta",
  );
  expect(screen.getByRole("form")).toHaveAttribute("id", "solicitar-propuesta");
  expect(
    within(screen.getByRole("list", { name: "Beneficios para gastronomía" })).getAllByRole(
      "listitem",
    ),
  ).toHaveLength(5);
});

it("valida los cinco datos obligatorios antes de abrir WhatsApp", async () => {
  render(<Gastronomy />);
  fireEvent.click(screen.getByRole("button", { name: "Solicitar propuesta" }));
  expect(await screen.findByText("Ingresá tu nombre.")).toBeVisible();
  expect(
    screen.getAllByRole("textbox").filter((el) => el.getAttribute("aria-invalid") === "true"),
  ).toHaveLength(5);
});

it("prepara la consulta sin perder acentos, números ni caracteres especiales", () => {
  const data = {
    name: "José Díaz",
    business: "Café & Bar",
    phone: "+54 9 11 0000 0000",
    city: "Córdoba",
    email: "prueba@example.org",
    message: "Quisiera conocer los cafés.",
  };
  expect(proposalSchema.safeParse({ ...data, phone: "abc" }).success).toBe(false);
  expect(proposalSchema.safeParse({ ...data, message: "" }).success).toBe(true);
  const url = new URL(proposalHref(proposalSchema.parse(data)));
  expect(url.origin + url.pathname).toBe("https://wa.me/5491133541466");
  for (const value of Object.values(data)) expect(url.searchParams.get("text")).toContain(value);
});
