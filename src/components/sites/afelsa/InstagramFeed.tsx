"use client";

import Image from "next/image";
import { useState } from "react";
import { instagramPosts, social } from "./data";
import { withBase } from "./base";
import { Clone, Instagram, Play } from "./icons";

export function InstagramFeed() {
  const [expanded, setExpanded] = useState(false);
  const profile = `${social.instagram}/`;

  const loadMore = () => {
    // The source loads further posts from Instagram's API; locally only the cached posts exist.
    // Reveal the posts hidden on small screens first, then continue on Instagram.
    if (!expanded && window.matchMedia("(max-width: 767px)").matches) {
      setExpanded(true);
      return;
    }
    window.open(profile, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="af-ig" aria-label="Instagram">
      <a className="af-ig__header" href={profile} target="_blank" rel="nofollow noopener noreferrer" title="@afelsacanarias">
        <span className="af-ig__avatar">
          <Image src={withBase("/sites/afelsa/instagram/avatar.webp")} alt="" width={80} height={80} />
          <span className="af-ig__avatar-hover">
            <Instagram />
          </span>
        </span>
        <span className="af-ig__header-text">
          <span className="af-ig__name">afelsacanarias</span>
          <span className="af-ig__bio">Especialistas en cerámica, baños y cocinas</span>
        </span>
      </a>

      <div className={`af-ig__grid${expanded ? " is-expanded" : ""}`}>
        {instagramPosts.map((p) => (
          <a key={p.href} className="af-ig__item" href={p.href} target="_blank" rel="noopener nofollow noreferrer">
            <Image src={p.image} alt="Publicación de Instagram de afelsacanarias" fill sizes="(max-width: 767px) 100vw, 25vw" />
            {p.type === "video" ? <Play className="af-ig__play" /> : <Clone className="af-ig__clone" />}
          </a>
        ))}
      </div>

      <div className="af-ig__footer">
        <button type="button" className="af-ig__load" onClick={loadMore}>
          Cargar más
        </button>
        <a className="af-ig__follow" href={profile} target="_blank" rel="nofollow noopener noreferrer">
          <Instagram />
          <span>Seguir en Instagram</span>
        </a>
      </div>
    </section>
  );
}
