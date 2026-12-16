import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { SITE } from "@/features/site/data/site.content";
import { proposalSchema, proposalHref, type Proposal } from "../proposal";
import { WhatsAppIcon } from "./WhatsAppIcon";

const fields = [
  ["name", "Nombre y apellido", "text", "name"],
  ["business", "Establecimiento", "text", "organization"],
  ["city", "Localidad", "text", "address-level2"],
  ["phone", "Teléfono / WhatsApp", "tel", "tel"],
  ["email", "Email", "email", "email"],
] as const;

export function ProposalForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<Proposal>({ resolver: zodResolver(proposalSchema) });
  function submit(data: Proposal) {
    const href = proposalHref(data);
    if (href === "#contacto") {
      setError("root", { message: "WhatsApp no está disponible. Escribinos a " });
      return;
    }
    window.location.assign(href);
  }
  return (
    <form
      id="solicitar-propuesta"
      method="dialog"
      noValidate
      aria-labelledby="proposal-title"
      onSubmit={handleSubmit(submit)}
      className="rounded-xl bg-[#f8ecda] px-[6%] py-4 text-primary shadow-lg"
    >
      <h2
        id="proposal-title"
        className="font-sans text-[15px] font-extrabold uppercase tracking-[.07em]"
      >
        Recibí una propuesta comercial
      </h2>
      <p className="mb-3 mt-1 text-xs">Contanos sobre tu negocio. * Campo obligatorio.</p>
      <noscript>
        Para preparar el mensaje activá JavaScript o escribinos a{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </noscript>
      <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
        {fields.map(([key, label, type, autoComplete]) => {
          const error = errors[key];
          return (
            <div key={key} className={key === "email" ? "col-span-full" : "min-w-0"}>
              <label className="relative block">
                <Input
                  {...register(key)}
                  type={type}
                  required
                  autoComplete={autoComplete}
                  placeholder=" "
                  aria-invalid={!!error}
                  aria-describedby={error ? `error-${key}` : undefined}
                  className="peer h-11 bg-white/50 px-2 pt-4 pb-0 aria-invalid:border-red-800 md:h-9 md:text-xs"
                />
                <span className="pointer-events-none absolute left-2 top-1 text-[10px] leading-3 text-[#534636] peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-xs peer-focus:top-1 peer-focus:translate-y-0 peer-focus:text-[10px]">
                  {label}{" "}
                  <span aria-hidden className="text-red-800">
                    *
                  </span>
                </span>
              </label>
              {error && (
                <p id={`error-${key}`} className="text-xs text-red-800">
                  {error.message}
                </p>
              )}
            </div>
          );
        })}
        <label className="col-span-full rounded-md border border-input bg-white/50 px-2 pt-1 text-xs">
          Contanos tu necesidad
          <Textarea
            {...register("message")}
            maxLength={500}
            rows={2}
            className="min-h-8 resize-y border-none p-0 shadow-none md:text-xs"
          />
        </label>
      </div>
      <p className="my-2 text-[11px] leading-snug">
        WhatsApp recibirá tus datos. Revisá el mensaje antes de enviarlo.
      </p>
      {errors.root && (
        <p role="alert" className="mb-2 break-words text-sm">
          {errors.root.message}
          <a className="underline" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
        </p>
      )}
      <Button type="submit" className="min-h-11 w-full text-xs font-bold uppercase tracking-wider">
        <WhatsAppIcon />
        Solicitar propuesta
        <ArrowRight aria-hidden />
      </Button>
    </form>
  );
}
