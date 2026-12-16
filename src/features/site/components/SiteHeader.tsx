import { useEffect, useState } from "react";
import { Menu, Instagram, Mail } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
  SheetDescription,
} from "@/components/ui/sheet";
import { CommercialLink } from "@/features/contact/components/CommercialLink";
import { Logo } from "@/features/brand/Logo";
import { NAV_ITEMS, SITE, navigationHref } from "@/features/site/data/site.content";
import { cn } from "@/lib/utils";

function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string>("inicio");
  useEffect(() => {
    function update() {
      const atBottom =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      if (atBottom && document.getElementById("contacto")) {
        setActive("contacto");
        return;
      }
      const current = ids
        .map((id) => ({
          id,
          top: document.getElementById(id)?.getBoundingClientRect().top ?? Infinity,
        }))
        .filter((section) => section.top <= 88)
        .sort((a, b) => b.top - a.top)[0];
      setActive(current?.id ?? "inicio");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ids]);
  return active;
}

const ids = NAV_ITEMS.map((n) => n.id);

export function SiteHeader({ gastronomy = false }: { gastronomy?: boolean }) {
  const section = useActiveSection(ids);
  const active = gastronomy ? "gastronomia" : section;
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-primary text-white">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-[4%]">
        <a
          href={navigationHref("inicio", gastronomy)}
          className="inline-flex min-h-11 items-center gap-2.5 text-primary-foreground"
          aria-label="VÉRTICE, ir al inicio"
        >
          <Logo imgClassName="h-14 rounded-sm bg-[#f5e1c6] p-1" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl lg:text-2xl xl:text-3xl font-semibold tracking-[0.16em]">
              VÉRTICE
            </span>
            <span className="mt-1 text-[0.52rem] xl:text-[0.65rem] font-semibold tracking-[0.22em] text-primary-foreground/75">
              CAFÉ DE ESPECIALIDAD
            </span>
          </span>
        </a>

        <nav aria-label="Principal" className="hidden lg:block border-l border-white/40 pl-4">
          <ul className="flex items-center gap-[1vw]">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={navigationHref(item.id, gastronomy)}
                  aria-current={active === item.id ? "true" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center px-2 text-[11px] xl:text-xs font-bold uppercase tracking-wide transition-colors hover:text-gold-light",
                    active === item.id
                      ? "text-primary-foreground underline decoration-gold-light decoration-2 underline-offset-8"
                      : "text-white",
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden sm:flex items-center gap-2">
          {gastronomy && (
            <div className="hidden min-[1120px]:flex border-l border-white/40 pl-2">
              <a
                href={SITE.instagramUrl}
                aria-label="Instagram de Vértice"
                className="grid size-11 place-items-center"
              >
                <Instagram size={19} />
              </a>
              <a
                href={`mailto:${SITE.email}`}
                aria-label="Correo de Vértice"
                className="grid size-11 place-items-center"
              >
                <Mail size={19} />
              </a>
            </div>
          )}
          <CommercialLink proposal={gastronomy} header />
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm text-primary-foreground lg:hidden"
              aria-label="Abrir menú de navegación"
            >
              <Menu className="size-6" aria-hidden="true" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-background p-6">
            <SheetTitle className="font-display text-2xl">Menú</SheetTitle>
            <SheetDescription className="sr-only">
              Navegación por las secciones del sitio
            </SheetDescription>
            <nav aria-label="Principal móvil" className="mt-6">
              <ul className="flex flex-col">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={navigationHref(item.id, gastronomy)}
                      onClick={() => setOpen(false)}
                      aria-current={active === item.id ? "true" : undefined}
                      className={cn(
                        "flex min-h-12 items-center border-b border-border font-display text-2xl",
                        active === item.id ? "text-gold-ink" : "text-foreground",
                      )}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <CommercialLink proposal={gastronomy} header onClick={() => setOpen(false)} />
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
