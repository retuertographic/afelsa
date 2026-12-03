import { withBase } from "./base";
import Image from "next/image";
import { Fragment } from "react";
import { LOGO, gallery, legalLinks, posts, products } from "./data";
import { ExternalLink } from "./icons";

function Lines({ lines }: { lines: string[] }) {
  return (
    <p>
      {lines.map((l, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {l}
        </Fragment>
      ))}
    </p>
  );
}

export function Intro() {
  return (
    <section className="af-intro">
      <div className="af-statement af-statement--intro">
        <Lines
          lines={[
            "La cerámica se convierte en arte cuando diseño e ",
            "innovación se encuentran. AFELSA crea superficies",
            "que definen espacios únicos.",
          ]}
        />
      </div>
      <div className="af-intro__cta">
        <a className="af-button" href={withBase("/presupuesto/")}>
          <ExternalLink className="af-button__icon" />
          <span>Pedir presupuesto</span>
        </a>
      </div>
    </section>
  );
}

export function Categories() {
  return (
    <section className="af-categories" aria-label="Productos">
      {products.map((p) => (
        <a key={p.href} className="af-cta" href={p.href}>
          <span className="af-cta__bg-wrapper">
            <Image className="af-cta__bg" src={p.image} alt="" fill sizes="(max-width: 767px) 100vw, 33vw" />
          </span>
          <span className="af-cta__content">
            <span className="af-cta__title" style={"titleColor" in p ? { color: p.titleColor } : undefined}>
              {p.label.toUpperCase()}
            </span>
          </span>
        </a>
      ))}
    </section>
  );
}

export function DarkStatement() {
  return (
    <section className="af-dark">
      <div className="af-statement af-statement--dark">
        <Lines
          lines={[
            "En cada detalle, una posibilidad. Explora ",
            "un mundo donde cada elemento cobra vida,",
            "ofreciendo infinitas formas de diseño.",
          ]}
        />
      </div>
    </section>
  );
}

export function Gallery() {
  return (
    <section className="af-gallery" aria-label="Galería">
      <div className="af-gallery__grid">
        {gallery.map((src) => (
          <div key={src} className="af-gallery__item">
            <Image src={src} alt="" fill sizes="(max-width: 767px) 100vw, 33vw" />
          </div>
        ))}
      </div>
    </section>
  );
}

export function Statement() {
  return (
    <section className="af-boxed-statement">
      <div className="af-statement af-statement--boxed">
        <Lines
          lines={[
            "AFELSA es calidad, vanguardia y estilo. ",
            "Aquí, la cerámica no solo cubre superficies; transforma",
            "ambientes y cuenta historias.",
          ]}
        />
      </div>
    </section>
  );
}

export function Blog() {
  return (
    <section className="af-blog" aria-labelledby="af-blog-title">
      <h2 id="af-blog-title" className="af-blog__title">
        BLOG
      </h2>
      <div className="af-blog__divider" />
      <div className="af-blog__grid">
        {posts.map((p) => (
          <article key={p.href} className="af-post">
            <a className="af-post__thumb" href={p.href} tabIndex={-1} aria-hidden="true">
              <Image src={p.image} alt="" fill sizes="(max-width: 767px) 100vw, 33vw" />
            </a>
            <div className="af-post__text">
              <h3 className="af-post__title">
                <a href={p.href}>{p.title}</a>
              </h3>
              <div className="af-post__excerpt">
                <p>{p.excerpt}</p>
              </div>
            </div>
            <div className="af-post__meta">
              <span>{p.date}</span>
              <span className="af-post__sep">•</span>
              <span>No hay comentarios</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="af-footer">
      <Image className="af-footer__logo" src={LOGO} alt="Afelsa baños y cocinas" width={300} height={103} />
      <p className="af-footer__copy">© All Rights Reserved.</p>
      <nav className="af-footer__nav" aria-label="Legal">
        {legalLinks.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>
      <ul className="af-footer__contact">
        <li>
          <a href="mailto:contacto@afelsa.es">Email: contacto@afelsa.es</a>
        </li>
        <li>
          <a href="tel:+34922219000">Tel: +34 922 219 000</a>
        </li>
      </ul>
      <div className="af-footer__spacer" aria-hidden="true" />
    </footer>
  );
}
