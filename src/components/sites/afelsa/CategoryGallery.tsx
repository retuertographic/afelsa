"use client";

import Image from "next/image";
import { useState } from "react";
import type { Category } from "./content";

export function CategoryGallery({ category }: { category: Category }) {
  const [active, setActive] = useState("*");

  return (
    <section className="af-cat">
      <ul className="af-cat__filters" role="tablist" aria-label="Filtrar colecciones">
        {category.filters.map((f) => (
          <li key={f.key}>
            <button
              type="button"
              role="tab"
              aria-selected={active === f.key}
              className={active === f.key ? "is-active" : undefined}
              onClick={() => setActive(f.key)}
            >
              {f.label}
            </button>
          </li>
        ))}
      </ul>
      <div className="af-cat__grid">
        {category.items.map((it, i) => {
          const visible = active === "*" || it.keys.includes(active);
          return (
            <a key={it.href + i} href={it.href} className="af-cat__item" hidden={!visible}>
              <span className="af-cat__media">
                <Image src={it.image} alt={it.name} fill sizes="(max-width: 767px) 100vw, 50vw" priority={i < 2} />
                <span className="af-cat__name">{it.name}</span>
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
