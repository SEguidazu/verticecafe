import { z } from "zod";
const requiredText = z
  .string()
  .trim()
  .min(1, "Completá este campo.")
  .max(100, "Usá hasta 100 caracteres.");
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Ingresá tu nombre.").max(100, "Usá hasta 100 caracteres."),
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
  email: z
    .string()
    .trim()
    .min(1, "Ingresá tu email.")
    .email("Ingresá un email válido.")
    .max(255, "El email es demasiado largo."),
  message: z.string().trim().min(1, "Escribí tu consulta.").max(500, "Usá hasta 500 caracteres."),
});
export type ContactValues = z.infer<typeof contactSchema>;
