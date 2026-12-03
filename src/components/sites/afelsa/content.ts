import categoriesJson from "./content/categories.json";
import legalJson from "./content/legal.json";
import postsJson from "./content/posts.json";
import productsJson from "./content/products.json";
import { htmlWithBase, withBase } from "./base";

export type CategoryFilter = { label: string; key: string };
export type CategoryItem = { name: string; image: string; keys: string[]; href: string };
export type Category = {
  slug: string;
  title: string;
  heading: string;
  filters: CategoryFilter[];
  items: CategoryItem[];
  text: string;
};

export type ProductBlock =
  | { type: "text"; html: string }
  | { type: "heading"; text: string }
  | { type: "gallery"; images: string[] };
export type Product = { slug: string; title: string; short: string; hero: string; blocks: ProductBlock[] };

export type HtmlPage = { slug: string; title: string; html: string };

export const categories = (categoriesJson as Category[]).map((c) => ({
  ...c,
  text: htmlWithBase(c.text),
  items: c.items.map((it) => ({ ...it, image: withBase(it.image), href: withBase(it.href) })),
}));
export const productPages = (productsJson as Product[]).map((p) => ({
  ...p,
  hero: withBase(p.hero),
  blocks: p.blocks.map((b): ProductBlock =>
    b.type === "text" ? { ...b, html: htmlWithBase(b.html) } : b.type === "gallery" ? { ...b, images: b.images.map(withBase) } : b,
  ),
}));
export const legalPages = (legalJson as HtmlPage[]).map((p) => ({ ...p, html: htmlWithBase(p.html) }));
export const blogPosts = (postsJson as (HtmlPage & { date: string })[]).map((p) => ({ ...p, html: htmlWithBase(p.html) }));

export const stores = [
  {
    name: "Santa Cruz de Tenerife",
    image: withBase("/sites/afelsa/up/2025/09/afelsa-tfee-150x150.webp"),
    address: "Avenida Tres de Mayo 18",
    phone: "(+34) 922 219 000",
    weekdays: ["9:00-13:30", "16:00-19:00"],
    saturday: ["10:00-13:30"],
  },
  {
    name: "Las Palmas de Gran Canaria",
    image: withBase("/sites/afelsa/up/2025/09/afelsa-GC-150x150.webp"),
    address: "Avenida Mesa y López 61",
    phone: "(+34) 928 221 450",
    weekdays: ["9:00-13:30", "16:00-19:00"],
    saturday: ["10:00-13:30"],
  },
  {
    name: "Santa Cruz de La Palma",
    image: withBase("/sites/afelsa/up/2025/09/Afelsa-La-Palma-150x150.webp"),
    address: "C. Abenguareme 3",
    phone: "(+34) 922 420 192",
    weekdays: ["8:00-13:00", "15:00-18:00"],
    saturday: ["8:00-13:00"],
  },
  {
    name: "Los Llanos de Aridane",
    image: withBase("/sites/afelsa/up/2025/09/EL-Bano-Barato-Los-Llanos-150x150.webp"),
    address: "Calle Las Rosas s/n",
    phone: "(+34) 922 401 311",
    weekdays: ["8:00-13:00", "15:00-18:00"],
    saturday: ["8:00-13:00"],
  },
] as const;
