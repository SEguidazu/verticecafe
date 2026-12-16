import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { SITE } from "@/features/site/data/site.content";
import { contactSchema, type ContactValues } from "../contact.schema";

const fields = [
  ["name", "Nombre y apellido", "Ej. Juan Pérez", "text", "name"],
  ["business", "Establecimiento", "Ej. Café Central", "text", "organization"],
  ["city", "Localidad", "Ej. CABA", "text", "address-level2"],
  ["phone", "Teléfono", "+54 9 11 1234-5678", "tel", "tel"],
  ["email", "Correo electrónico", "Ej. hola@tucafe.com", "email", "email"],
] as const;

export function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });
  const [draft, setDraft] = useState("");
  function prepare(data: ContactValues) {
    const body = [...fields.map(([key, label]) => `${label}: ${data[key]}`), "", data.message].join(
      "\r\n",
    );
    setDraft(`mailto:${SITE.email}?subject=Consulta%20comercial&body=${encodeURIComponent(body)}`);
  }
  const labelStyle =
    "mb-1 block text-[11px] font-extrabold uppercase tracking-wider after:ml-1 after:text-[#99521c] after:content-['*']";
  return (
    <form
      method="dialog"
      noValidate
      onChange={() => setDraft("")}
      onSubmit={handleSubmit(prepare)}
      aria-labelledby="contacto-title"
      className="rounded-2xl border border-[#dfd4c5] bg-white/30 px-[7%] py-6 shadow-[0_7px_18px_#55351610]"
    >
      <h2
        id="contacto-title"
        className="font-sans text-[clamp(1.55rem,2.55vw,2.25rem)] font-extrabold leading-tight tracking-tight"
      >
        Hablemos de tu proyecto
      </h2>
      <p className="mt-1 mb-4 text-sm leading-snug">
        Completá tus datos para preparar la consulta y enviarla desde tu aplicación de correo.
      </p>
      <div className="grid gap-x-4 gap-y-3 sm:grid-cols-2">
        {fields.map(([key, label, placeholder, type, autoComplete]) => (
          <div key={key} className={key === "email" ? "col-span-full" : "min-w-0"}>
            <label className={labelStyle} htmlFor={`contact-${key}`}>
              {label}
            </label>
            <Input
              {...register(key)}
              id={`contact-${key}`}
              placeholder={placeholder}
              type={type}
              autoComplete={autoComplete}
              required
              aria-invalid={!!errors[key]}
              aria-describedby={errors[key] ? `contact-${key}-error` : undefined}
              className="h-11 bg-white/25 aria-invalid:border-red-800 md:h-9 md:text-xs"
            />
            {errors[key] && (
              <p id={`contact-${key}-error`} className="text-xs text-red-800">
                {errors[key].message}
              </p>
            )}
          </div>
        ))}
        <div className="col-span-full">
          <label htmlFor="contact-message" className={labelStyle}>
            Consulta
          </label>
          <Textarea
            {...register("message")}
            id="contact-message"
            required
            maxLength={500}
            rows={3}
            className="resize-y bg-white/25 aria-invalid:border-red-800 md:text-xs"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            placeholder="Contanos qué necesitás (volúmenes, productos, asesoramiento…)"
          />
          {errors.message && (
            <p id="contact-message-error" className="text-xs text-red-800">
              {errors.message.message}
            </p>
          )}
        </div>
      </div>
      <Button
        type="submit"
        className="mt-4 min-h-11 w-full bg-[#12382c] text-xs font-bold uppercase tracking-wider"
      >
        <Send aria-hidden />
        Preparar consulta
      </Button>
      <div role="status">
        {draft && (
          <p className="mt-3 break-words text-sm">
            <a href={draft} className="font-bold underline">
              Abrí el borrador en tu correo
            </a>{" "}
            para revisarlo y enviarlo a {SITE.email}.
          </p>
        )}
      </div>
      <noscript>Escribinos a {SITE.email}.</noscript>
    </form>
  );
}
