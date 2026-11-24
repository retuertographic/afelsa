"use client";

import { useEffect, useState } from "react";
import { projectSlides } from "./data";

const DURATION = 5000;

export function Projects() {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);

  useEffect(() => {
    const t = window.setInterval(() => {
      setActive((a) => {
        setPrev(a);
        return (a + 1) % projectSlides.length;
      });
    }, DURATION);
    return () => window.clearInterval(t);
  }, []);

  return (
    <section className="af-projects" aria-label="Proyectos">
      <div className="af-projects__slideshow" aria-hidden="true">
        {projectSlides.map((src, i) => (
          <div
            key={src}
            className={`af-projects__slide${i === active ? " is-active" : ""}${i === prev ? " is-leaving" : ""}`}
          >
            <div className="af-projects__image" style={{ backgroundImage: `url(${src})` }} />
          </div>
        ))}
      </div>
      <div className="af-projects__text">
        <div className="af-projects__label">PROYECTOS</div>
        <div className="af-projects__title">Descubre nuestros proyectos</div>
      </div>
    </section>
  );
}
