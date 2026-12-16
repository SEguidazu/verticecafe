/** Static institutional copy. Future source: Sanity "siteSettings" + section documents. */
export const SITE = {
  name: "VÉRTICE",
  domain: "www.verticecafe.com.ar",
  email: "contacto@verticecafe.com.ar",
  instagramUrl: "https://www.instagram.com/vertice.cafearg/",
  instagramHandle: "@vertice.cafearg",
};

export const NAV_ITEMS = [
  { id: "inicio", label: "Inicio" },
  { id: "vertice", label: "Vértice" },
  { id: "cafes", label: "Nuestros cafés" },
  { id: "gastronomia", label: "Para gastronomía" },
  { id: "contacto", label: "Contacto" },
] as const;

export const ESSENCE = [
  {
    title: "Origen",
    text: "Cafés seleccionados por su procedencia y por el carácter que expresan en taza.",
  },
  {
    title: "Calidad",
    text: "Información técnica clara para elegir con criterio y servir con confianza.",
  },
  {
    title: "Gastronomía",
    text: "Una propuesta pensada para acompañar experiencias de café en cada barra.",
  },
];

export const READING_GUIDE = [
  {
    n: "01",
    title: "Procedencia",
    text: "País, región y altura indican dónde y en qué condiciones creció el café. La altura suele influir en la densidad del grano y en su acidez.",
  },
  {
    n: "02",
    title: "Proceso",
    text: "Es cómo se separa el grano del fruto. Un natural tiende a más cuerpo y dulzor; un lavado, a una taza más limpia y definida.",
  },
  {
    n: "03",
    title: "Perfil sensorial",
    text: "Las notas describen aromas y sabores que el café puede expresar. Son una guía de lectura, no un saborizante añadido.",
  },
];

export const PROFESSIONAL_PILLARS = [
  {
    title: "Calidad consistente",
    text: "Cafés seleccionados para sostener una experiencia cuidada en cada servicio.",
  },
  {
    title: "Información clara",
    text: "Datos técnicos confirmados para comunicar cada origen con precisión.",
  },
  {
    title: "Atención comercial",
    text: "Un canal directo para conversar sobre la propuesta adecuada para tu negocio.",
  },
];

export function navigationHref(id: (typeof NAV_ITEMS)[number]["id"], gastronomy = false) {
  if (id === "gastronomia") return "/gastronomia";
  return gastronomy && id !== "contacto" ? "/#" + id : "#" + id;
}
