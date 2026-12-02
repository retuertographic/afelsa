# afelsa.es — homepage brief

Source: https://afelsa.es/ (WordPress + Elementor 3.31, theme Hello Biz). Measured at 1440×900 on 2026-11-24.

## Route map

| Source | Local route | Owner files |
| --- | --- | --- |
| `https://afelsa.es/` | `/` | `src/app/page.tsx`, `src/components/sites/afelsa/*` |

All other links (product category pages, blog posts, Sobre nosotros, Presupuesto, Contacto, legal pages) stay pointed at `https://afelsa.es/...` — they are out of scope for this clone.

## Fonts

- UI/system stack (header nav, hero): `-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, Noto Sans, sans-serif`
- Heebo 300 — intro paragraphs (28/42) and "Pedir presupuesto" button (20/20)
- Roboto 400/500/600 — category titles, Proyectos, blog
- Roboto Slab 400 — blog meta (12px)
- Poppins 300 — footer (16/24)

## Section order (desktop y / height)

1. Header (absolute, 0/92): logo 180×62 at x72 y14, centred mega menu (system 16px 500 white uppercase, item padding 8×16), social icons 18px at right (x1312, x1350). Border-bottom 1px #000. PRODUCTOS opens on hover a transparent full-width row (padding 0 288px) of Roboto 16px uppercase links with 13×20 padding and `|` dividers.
2. Hero (0/900, 100vh, min 400): 3 video slides, Swiper loop, no swipe, numbered bullets (26px, active has 1px white border) 56px from bottom. Video ends → next slide. Shutter (#181818 scaleX) during 600ms slide transition, non-active media blurred 16px/opacity .5, caption slides in from +80px. Overlay gradient rgba(16,22,29,.5) at opacity .62. Caption at left 6vw / top 68%, padding 32×46, h2 40/48 800 −2px, p 17.6/26.4.
3. Intro (900/264, pad 10, gap 20): Heebo 28/42 300 #1d1d1d centred (widget padding 30 50 10); button "Pedir presupuesto" white, 12×24, external-link icon, push animation on hover.
4. Categories (1164/1110): 3 grid rows, 3×460 cols, gap 20, padding 10, card 460×350 radius 6, title Roboto 23/34.5 white uppercase centred (content padding 35). Hover: bg zoom 1.5s.
5. Black statement (2274/265): bg #000, pad 40 0, Heebo 28/42 white (widget padding 25 50 20).
6. Gallery (2540/721): bg #000, 3 cols, gap 10, ratio 3:2, padding-bottom 80.
7. Statement (3261/264): boxed 1140, Heebo 28/42 black, padding 25 50 20, centred vertically.
8. Proyectos (3525/810): Ken Burns background slideshow (3 images, 5s, 500ms slide, zoom in). Label "PROYECTOS" Roboto 16 600, title Roboto 48/48 400 white, at x50, bottom ≈ 4285.
9. Blog (4335/1314, pad 50 30 30): "BLOG" Roboto 32 500, 1px #000 divider, 3-col cards 440 wide gap 30/35, shadow 0 0 10 rgba(0,0,0,.15), radius 3, thumb 308px, title Roboto 21/25.2 600 #54595f, excerpt 14/21 #777, meta Roboto Slab 12 #adadad with border-top #eaeaea.
10. Instagram (5649/902, pad 10): avatar 80, "afelsacanarias" 20px 500 #c36, bio 14px; 4×2 grid 348 squares gap 10; carousel/video badges; "Cargar más" (#333) and "Seguir en Instagram" (#408bd1) buttons 13px.
11. Footer (6581/60, margin-top 30): bg #020202, space-evenly; logo 100px, Poppins 300 16/24 copy (#c8d5dc), legal links (#b4c3da), email/phone (#a2b5d1), Facebook/Twitter icons #333.

## Mobile (≤767px)

Header 61px with hamburger → stacked centred menu with inline PRODUCTOS submenu. All grids collapse to 1 column (Instagram shows 4 posts). Hero caption padding 16×10, h2 1.3rem.

## Known source quirks not reproduced

- Horizontal overflow at desktop (page is 1480px wide at 1440 viewport) and mobile logo cut off at the left edge.
- Footer email/phone links point to `mailto:contact@mysite.com` / `tel:123-456-7890` placeholders; clone uses the visible address and number.
- Complianz cookie banner omitted (clone sets no cookies or trackers).

## Inner pages (second pass)

### Route map
| Source URL | Local route | Notes |
|---|---|---|
| `/<categoria>/` (9) | `src/app/[slug]/page.tsx` | Filterable gallery (Premium Addons) + heading/text |
| `/producto/<slug>/` (70) | `src/app/producto/[slug]/page.tsx` | Fixed hero, text, heading bar, 2-col gallery with lightbox |
| `/sobre-afelsa/` | `src/app/sobre-afelsa/page.tsx` | Merienda heading, two text blocks, divider |
| `/contacto/` | `src/app/contacto/page.tsx` | Banner, 4 store columns, WPForms look-alike |
| `/presupuesto/` | `src/app/presupuesto/page.tsx` | Banner, WPForms look-alike |
| `/aviso-legal/`, `/politica-privacidad/`, `/politica-de-cookies/` | `src/app/[slug]/page.tsx` | Hello theme typography |
| 4 blog posts | `src/app/[slug]/page.tsx` | Content only (Hello theme) |

`trailingSlash: true` is set so every URL matches the WordPress source.

### Content pipeline
1. Extraction dumps (Playwright + `wp-json` Store/REST APIs) → `scripts/build-afelsa-content.py docs/research/afelsa/extraction`
   writes `src/components/sites/afelsa/content/*.json` and `scripts/afelsa-images.txt`.
2. `python3 scripts/download-afelsa-images.py` downloads the 796 images into `public/sites/afelsa/up/`
   as WebP (max 1600px wide, q72), mirroring the `wp-content/uploads` paths (~56 MB).

### Measured specs (1440 / 390)
- Inner header: white, 92px (57px mobile), colour logo 180px (140px), nav #000, dropdown white with #7a7a7a links.
- Category: black section `30px 15px 40px`; items 50% / 100%, 520px tall with 10px padding; caption Heebo 80px/120px (28.8px mobile); hover scale 1.1 + rgba(0,0,0,.35).
- Product: hero min-height 287, padding-top 80, centred, overlay rgb(12,12,12)/.55; title Roboto 64/96 (20px, 8.5px tracking on mobile); text block 65px padding; heading bar #1b1b1b 92px; gallery #1f1f1f, 3:2 tiles, 6px gap (10px ≤1024px).
- Forms: system font, inputs 42px, 1px #666 border, radius 3; submit outlined #c36.
- The source footer element is 90px tall (30px blank + 60px bar); the clone uses a 30px top margin.

### Deliberate deviations
- Forms have no backend in this static clone: after client-side validation they open the visitor's mail app addressed to contacto@afelsa.es.
- Blog-post comment forms ("Deja una respuesta") and the cookie banner are omitted.
- WooCommerce cart/shop is not cloned (the source does not expose it in navigation).
- Images are re-encoded to WebP ≤1600px to keep the repository size reasonable.
