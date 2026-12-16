import { z } from "zod";
const phoneSchema = z
  .string()
  .trim()
  .regex(/^[1-9]\d{6,14}$/);
export function commercialHref(phone: unknown, message: string) {
  const parsed = phoneSchema.safeParse(phone);
  return parsed.success
    ? `https://wa.me/${parsed.data}?text=${encodeURIComponent(message)}`
    : "#contacto";
}
