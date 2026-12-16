import { z } from "zod";
import { contactSchema } from "./contact.schema";
import { commercialHref, commercialNumber } from "./commercial";

export const proposalSchema = contactSchema.extend({
  message: z.string().trim().max(500, "Usá hasta 500 caracteres."),
});
export type Proposal = z.infer<typeof proposalSchema>;

export function proposalHref(data: Proposal) {
  return commercialHref(
    commercialNumber,
    [
      "Hola, quisiera solicitar una propuesta comercial de Vértice.",
      `Nombre: ${data.name}`,
      `Establecimiento: ${data.business}`,
      `Localidad: ${data.city}`,
      `Teléfono: ${data.phone}`,
      `Email: ${data.email}`,
      data.message,
    ]
      .filter(Boolean)
      .join("\n"),
  );
}
