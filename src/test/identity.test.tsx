import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { Essence } from "@/features/site/components/Essence";
import { SiteHeader } from "@/features/site/components/SiteHeader";

it("marca Vértice al pasar del catálogo a la sección de identidad", () => {
  render(
    <>
      <SiteHeader />
      <section id="cafes" aria-label="Catálogo" />
      <Essence />
    </>,
  );
  const identity = screen.getByRole("region", { name: "El origen nos define." });
  const link = within(screen.getByRole("navigation", { name: "Principal" })).getByRole("link", {
    name: "Vértice",
  });
  expect(link).toHaveAttribute("href", "#" + identity.id);
  expect(
    within(identity).getByRole("list", { name: "Del origen a la taza" }).children,
  ).toHaveLength(3);
  const rect = identity.getBoundingClientRect();
  const position = vi.spyOn(identity, "getBoundingClientRect");
  position.mockReturnValue({ ...rect, top: 400 });
  fireEvent.scroll(window);
  expect(link).not.toHaveAttribute("aria-current");
  position.mockReturnValue({ ...rect, top: 80 });
  vi.spyOn(
    screen.getByRole("region", { name: "Catálogo" }),
    "getBoundingClientRect",
  ).mockReturnValue({ ...rect, top: -200 });
  fireEvent.scroll(window);
  expect(link).toHaveAttribute("aria-current", "true");
});
