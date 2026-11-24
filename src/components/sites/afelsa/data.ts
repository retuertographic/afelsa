export const SOURCE = "https://afelsa.es";
const A = "/sites/afelsa";

export const products = [
  { label: "Cerámica / Pavimentos y Revestimientos", href: `${SOURCE}/ceramica-pavimentos-revestimientos/`, image: `${A}/img/cat-ceramica.webp` },
  { label: "Platos de ducha", href: `${SOURCE}/platos-de-ducha/`, image: `${A}/img/cat-platos-ducha.jpg` },
  { label: "Grifería", href: `${SOURCE}/griferia/`, image: `${A}/img/cat-griferia.jpg`, titleColor: "#dfdddd" },
  { label: "Sanitarios", href: `${SOURCE}/sanitarios/`, image: `${A}/img/cat-sanitarios.jpg` },
  { label: "Muebles de Baño", href: `${SOURCE}/muebles-de-bano/`, image: `${A}/img/cat-muebles-bano.jpg` },
  { label: "Mamparas ROCA", href: `${SOURCE}/mamparas-roca/`, image: `${A}/img/cat-mamparas-roca.jpg` },
  { label: "Mamparas DUSCHOLUX", href: `${SOURCE}/mamparas-duscholux/`, image: `${A}/img/cat-mamparas-duscholux.jpg` },
  { label: "Cocinas DELTA", href: `${SOURCE}/cocinas-delta/`, image: `${A}/img/cat-cocinas-delta.png` },
  { label: "Cocinas ROCA", href: `${SOURCE}/cocinas-roca/`, image: `${A}/img/cat-cocinas-roca.jpeg` },
] as const;

export const navLinks = [
  { label: "SOBRE NOSOTROS", href: `${SOURCE}/sobre-afelsa/` },
  { label: "PRESUPUESTO", href: `${SOURCE}/presupuesto/` },
  { label: "CONTACTO", href: `${SOURCE}/contacto/` },
] as const;

export const social = {
  facebook: "https://www.facebook.com/afelsacanarias",
  instagram: "https://www.instagram.com/afelsacanarias",
};

export const heroSlides = [
  {
    video: `${A}/video/revestimientos-y-pav.mp4`,
    title: "Descubre las últimas tendencias",
    text: "En Afelsa nuestro catálogo evoluciona al ritmo del diseño y las exigencias del mercado actual",
  },
  {
    video: `${A}/video/web-afelsa-banos.mp4`,
    title: "Siempre a la vanguardia del estilismo",
    text: "Descubre las novedades de baño",
  },
  {
    video: `${A}/video/web-afelsa-exterior.mp4`,
    title: "Pavimentos para exterior",
    text: "Aptos para cualquier tipo de superficie",
  },
] as const;

export const gallery = [
  `${A}/img/gal-bano-hall-4.webp`,
  `${A}/img/cat-ceramica.webp`,
  `${A}/img/gal-cocina.webp`,
  `${A}/img/gal-banner-afelsa2.png`,
  `${A}/img/gal-bano1.webp`,
  `${A}/img/gal-bano-hall-8.webp`,
];

export const projectSlides = [
  `${A}/img/proy-hdez-denia.jpg`,
  `${A}/img/gal-banner-afelsa2.png`,
  `${A}/img/proy-romeral-house.jpg`,
];

export const posts = [
  {
    title: "¿Qué son las encimeras y lavabos Solid Surface?",
    excerpt: "Una encimera Solid Surface, al igual que otro elemento del baño como el lavabo, consiste en un producto fabricado en un material sólido y uniforme",
    date: "5 de agosto de 2025",
    href: `${SOURCE}/que-son-las-encimeras-y-lavabos-solid-surface/`,
    image: `${A}/img/blog-solid-surface.jpeg`,
  },
  {
    title: "Tipos de grifos para cocina",
    excerpt: "Cuando estamos por decorar nuestro hogar queremos cuidar cada detalle en cada espacio, y al ser tantos elementos los necesarios puede ser que tomemos algunos",
    date: "5 de agosto de 2025",
    href: `${SOURCE}/tipos-de-grifos-para-cocina/`,
    image: `${A}/img/blog-grifos-cocina.jpg`,
  },
  {
    title: "Soluciones de iluminación para tu baño",
    excerpt: "Para obtener una mejor estética, elegancia y confort, la iluminación es esencial en cada espacio. Muchas personas se enfocan en los cuartos, salas y cocinas,",
    date: "5 de agosto de 2025",
    href: `${SOURCE}/soluciones-de-iluminacion-para-tu-bano/`,
    image: `${A}/img/blog-iluminacion.jpg`,
  },
  {
    title: "Mamparas de Baño: Características y Tipos para tu Espacio de Baño",
    excerpt: "Si estás buscando mejorar la funcionalidad y estética de tu baño, las mamparas son una excelente opción. Las mamparas de baño no solo brindan privacidad,",
    date: "28 de julio de 2025",
    href: `${SOURCE}/mamparas-de-bano-caracteristicas-y-tipos-para-tu-espacio-de-bano/`,
    image: `${A}/img/cat-mamparas-roca.jpg`,
  },
] as const;

export type InstagramPost = { href: string; image: string; type: "carousel" | "video" };

export const instagramPosts: InstagramPost[] = [
  { href: "https://www.instagram.com/p/Df9bDJVoHbW/", image: `${A}/instagram/916053600.webp`, type: "carousel" },
  { href: "https://www.instagram.com/reel/DfrvD3Tu8b4/", image: `${A}/instagram/891095424.webp`, type: "video" },
  { href: "https://www.instagram.com/p/DfZiCXvjufh/", image: `${A}/instagram/884845059.webp`, type: "carousel" },
  { href: "https://www.instagram.com/p/DfHURhNjnOE/", image: `${A}/instagram/880105412.webp`, type: "carousel" },
  { href: "https://www.instagram.com/reel/De1WgC-uGRn/", image: `${A}/instagram/865107437.webp`, type: "video" },
  { href: "https://www.instagram.com/p/DejNF4hjvkk/", image: `${A}/instagram/842235198.webp`, type: "carousel" },
  { href: "https://www.instagram.com/p/DeRT_AdDuPw/", image: `${A}/instagram/838442813.webp`, type: "carousel" },
  { href: "https://www.instagram.com/p/Dd_V-LCjvH1/", image: `${A}/instagram/828626959.webp`, type: "carousel" },
];

export const legalLinks = [
  { label: "Aviso Legal", href: `${SOURCE}/aviso-legal/` },
  { label: "Política de privacidad", href: `${SOURCE}/politica-privacidad/` },
  { label: "Política de Cookies", href: `${SOURCE}/politica-de-cookies/` },
] as const;

export const LOGO = `${A}/img/logo-afelsa-white.png`;
