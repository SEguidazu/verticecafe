import { z } from "zod";
import { contactSchema } from "./contact.schema";
import { commercialHref, commercialNumber } from "./commercial";

const requiredText = z
  .string()
  .trim()
  .min(1, "Completá este campo.")
  .max(100, "Usá hasta 100 caracteres.");
export const proposalSchema = z.object({
  name: contactSchema.shape.name,
  business: requiredText,
  city: requiredText,
  phone: z
    .string()
    .trim()
    .max(30, "Revisá el teléfono.")
    .regex(/^\+?[\d ()-]+$/, "Ingresá un teléfono válido.")
    .refine(
      (value) => /^\d{7,15}$/.test(value.replace(/\D/g, "")),
      "Ingresá entre 7 y 15 dígitos.",
    ),
  email: contactSchema.shape.email,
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
