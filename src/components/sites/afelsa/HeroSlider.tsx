"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { heroSlides } from "./data";

const SPEED = 600;
const n = heroSlides.length;
// Loop track like Swiper: [clone of last, ...slides, clone of first]
const track = [heroSlides[n - 1], ...heroSlides, heroSlides[0]];

export function HeroSlider() {
  const [pos, setPos] = useState(1);
  const [animate, setAnimate] = useState(true);
  const [shutter, setShutter] = useState(false);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const moving = useRef(false);

  const playAt = useCallback((p: number) => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === p) {
        v.currentTime = 0;
        v.play().catch(() => {});
      } else {
        v.pause();
        v.currentTime = 0;
      }
    });
  }, []);

  const go = useCallback((next: number) => {
    if (moving.current) return;
    moving.current = true;
    setAnimate(true);
    setShutter(true);
    setPos(next);
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => playAt(1), SPEED);
    return () => window.clearTimeout(t);
  }, [playAt]);

  const onTransitionEnd = (e: React.TransitionEvent) => {
    if (e.target !== e.currentTarget || e.propertyName !== "transform") return;
    let p = pos;
    if (pos === 0) p = n;
    if (pos === n + 1) p = 1;
    if (p !== pos) {
      setAnimate(false);
      setPos(p);
    }
    setShutter(false);
    moving.current = false;
    playAt(p);
  };

  // Re-enable transitions after a silent loop jump.
  useEffect(() => {
    if (animate) return;
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
    return () => cancelAnimationFrame(id);
  }, [animate]);

  const realIndex = (pos - 1 + n) % n;

  return (
    <section className="af-hero" aria-roledescription="carrusel" aria-label="Novedades">
      <div
        className="af-hero__track"
        style={{
          transform: `translate3d(${-pos * 100}%,0,0)`,
          transition: animate ? `transform ${SPEED}ms ease` : "none",
        }}
        onTransitionEnd={onTransitionEnd}
      >
        {track.map((s, i) => (
          <div
            key={i}
            className={`af-hero__slide${i === pos ? " is-active" : ""}${shutter ? " shutter-active" : ""}`}
            aria-hidden={i !== pos}
            role="group"
            aria-label={`${((i - 1 + n) % n) + 1} / ${n}`}
          >
            <video
              ref={(el) => {
                videos.current[i] = el;
              }}
              className="af-hero__media"
              src={s.video}
              muted
              playsInline
              preload={i === 1 ? "auto" : "metadata"}
              onEnded={() => {
                if (i === pos) go(pos + 1);
              }}
            />
            <div className="af-hero__shutter" />
            <div className="af-hero__overlay" />
            <div className="af-hero__content">
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="af-hero__pagination">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`af-hero__bullet${i === realIndex ? " is-active" : ""}`}
            aria-label={`Ir a la diapositiva ${i + 1}`}
            aria-current={i === realIndex}
            onClick={() => i !== realIndex && go(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </section>
  );
}
