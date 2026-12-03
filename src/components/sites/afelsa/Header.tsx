"use client";

import Image from "next/image";
import { useState } from "react";
import { withBase } from "./base";
import { LOGO, navLinks, products, social } from "./data";
import { CaretDown, CaretUp, Close, FacebookF, Instagram, MenuBar } from "./icons";

const LOGO_COLOR = withBase("/sites/afelsa/up/2025/07/logo-afelsa.webp");

type HeaderProps = {
  /** "overlay" sits over the homepage hero (white text); "solid" is the inner-page bar (dark text). */
  variant?: "overlay" | "solid";
};

export function Header({ variant = "overlay" }: HeaderProps) {
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProducts, setMobileProducts] = useState(false);

  return (
    <header className={`af-header${variant === "solid" ? " af-header--solid" : ""}`}>
      <a href={withBase("/")} className="af-header__logo" aria-label="Afelsa – inicio">
        <Image src={variant === "solid" ? LOGO_COLOR : LOGO} alt="Afelsa baños y cocinas" width={300} height={103} priority />
      </a>

      {/* Desktop mega menu */}
      <nav className="af-nav" aria-label="Menú">
        <ul className="af-nav__list">
          <li
            className="af-nav__item"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              className={`af-nav__title${productsOpen ? " is-active" : ""}`}
              aria-expanded={productsOpen}
              aria-controls="af-products"
              onClick={() => setProductsOpen((v) => !v)}
            >
              <span>PRODUCTOS</span>
              {productsOpen ? <CaretUp className="af-nav__caret" /> : <CaretDown className="af-nav__caret" />}
            </button>
            <div id="af-products" className="af-dropdown" hidden={!productsOpen}>
              <ul className="af-dropdown__list">
                {products.map((p) => (
                  <li key={p.href}>
                    <a href={p.href}>{p.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </li>
          {navLinks.map((l) => (
            <li key={l.href} className="af-nav__item">
              <a className="af-nav__title" href={l.href}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="af-header__social">
        <a href={social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
          <FacebookF />
        </a>
        <a href={social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <Instagram />
        </a>
      </div>

      {/* Mobile toggle + menu */}
      <button
        type="button"
        className="af-menu-toggle"
        aria-label="Alternar menú"
        aria-expanded={mobileOpen}
        aria-controls="af-mobile-menu"
        onClick={() => setMobileOpen((v) => !v)}
      >
        {mobileOpen ? <Close /> : <MenuBar />}
      </button>
      <nav id="af-mobile-menu" className="af-mobile-menu" hidden={!mobileOpen} aria-label="Menú móvil">
        <button
          type="button"
          className="af-mobile-menu__title"
          aria-expanded={mobileProducts}
          onClick={() => setMobileProducts((v) => !v)}
        >
          PRODUCTOS {mobileProducts ? <CaretUp className="af-nav__caret" /> : <CaretDown className="af-nav__caret" />}
        </button>
        {mobileProducts && (
          <ul className="af-mobile-menu__sub">
            {products.map((p) => (
              <li key={p.href}>
                <a href={p.href}>{p.label}</a>
              </li>
            ))}
          </ul>
        )}
        {navLinks.map((l) => (
          <a key={l.href} className="af-mobile-menu__title" href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
