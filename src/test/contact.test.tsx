import { render, screen, fireEvent, within } from "@testing-library/react";
import { it, expect } from "vitest";
import { ContactSection } from "@/features/contact/components/ContactSection";
import { SITE } from "@/features/site/data/site.content";

it("ofrece los tres canales de contacto sin incluir los datos del formulario", () => {
  render(<ContactSection />);
  const section = within(screen.getByRole("region", { name: "Hablemos de tu proyecto" }));
  expect(section.getAllByRole("listitem")).toHaveLength(3);
  expect(section.getByRole("link", { name: "WhatsApp comercial" }).getAttribute("href")).toMatch(
    /^https:\/\/wa.me\/5491133541466\?text=/,
  );
  expect(section.getByRole("link", { name: "Instagram" })).toHaveAttribute(
    "href",
    SITE.instagramUrl,
  );
  expect(section.getByRole("link", { name: "Correo electrónico" })).toHaveAttribute(
    "href",
    "mailto:" + SITE.email,
  );
});

it("valida los seis campos y descarta el borrador al editar la consulta", async () => {
  render(<ContactSection />);
  const submit = screen.getByRole("button", { name: "Preparar consulta" });
  fireEvent.click(submit);
  expect(await screen.findByText("Escribí tu consulta.")).toBeVisible();
  expect(
    screen.getAllByRole("textbox").filter((input) => input.getAttribute("aria-invalid") === "true"),
  ).toHaveLength(6);
  const values = [
    "María Díaz",
    "Café & Bar",
    "Lanús",
    "+54 9 11 0000 0000",
    "prueba@example.org",
    "¿Qué cafés recomiendan?",
  ];
  screen
    .getAllByRole("textbox")
    .forEach((input, index) => fireEvent.change(input, { target: { value: values[index] } }));
  fireEvent.click(submit);
  const link = await screen.findByRole("link", { name: /Abrí el borrador/ });
  const url = new URL(link.getAttribute("href")!);
  expect(url.protocol).toBe("mailto:");
  expect(url.pathname).toBe(SITE.email);
  for (const value of values) expect(url.searchParams.get("body")).toContain(value);
  fireEvent.change(screen.getByRole("textbox", { name: /Consulta/ }), {
    target: { value: "otra consulta" },
  });
  expect(link).not.toBeInTheDocument();
});
