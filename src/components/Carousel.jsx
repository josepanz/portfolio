import React, { useEffect, useRef, useState } from "react";
import { glide } from "../lib/motion.js";

function Arrow({ flip }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M4 12h15M13 5.5 19.5 12 13 18.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}

/**
 * Carrusel sobre scroll nativo con snap: el dedo y el trackpad los resuelve el
 * navegador; acá se agregan flechas, teclado, arrastre con mouse y pestañas.
 */
export default function Carousel({ title, intro, items, labels, renderItem, className = "" }) {
  const track = useRef(null);
  const names = useRef(null);
  const travelling = useRef(false);
  const cancelGlide = useRef(() => {});
  const [active, setActive] = useState(0);

  // En pantallas chicas las pestañas van en una sola fila: la activa se mantiene centrada.
  useEffect(() => {
    const row = names.current;
    const tab = row.children[active];
    const to = tab.offsetLeft - row.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2;
    return glide(() => row.scrollLeft, (x) => (row.scrollLeft = x), Math.max(0, Math.min(to, row.scrollWidth - row.clientWidth)));
  }, [active]);

  const offsetOf = (index) => {
    const el = track.current;
    return el.children[index].offsetLeft - el.children[0].offsetLeft;
  };

  const nearest = () => {
    const el = track.current;
    if (el.scrollLeft > 0 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 2) return items.length - 1;
    let best = 0;
    for (let i = 1; i < items.length; i++) {
      if (Math.abs(offsetOf(i) - el.scrollLeft) < Math.abs(offsetOf(best) - el.scrollLeft)) best = i;
    }
    return best;
  };

  const goTo = (index) => {
    const next = Math.max(0, Math.min(items.length - 1, index));
    const el = track.current;
    cancelGlide.current();
    travelling.current = true;
    // Sin snap durante el viaje, para que no pelee con la animación.
    el.classList.add("is-gliding");
    cancelGlide.current = glide(
      () => el.scrollLeft,
      (x) => {
        el.scrollLeft = x;
      },
      offsetOf(next),
      {
        done: () => {
          el.classList.remove("is-gliding");
          cancelGlide.current = () => {};
        },
      },
    );
    setActive(next);
  };

  useEffect(() => {
    const el = track.current;
    let timer;
    const onScroll = () => {
      // En un salto pedido por botón se ignoran las diapositivas intermedias.
      if (!travelling.current) setActive(nearest());
      clearTimeout(timer);
      timer = setTimeout(() => {
        travelling.current = false;
        setActive(nearest());
      }, 140);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      el.removeEventListener("scroll", onScroll);
    };
  });

  const onKeyDown = (event) => {
    if (event.target !== track.current) return;
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    goTo(active + step);
  };

  const onPointerDown = (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0 || event.target.closest("a, button")) return;
    const el = track.current;
    cancelGlide.current();
    travelling.current = false;
    const from = { x: event.clientX, left: el.scrollLeft, index: active };
    let dragging = false;

    const move = (e) => {
      const dx = e.clientX - from.x;
      if (!dragging && Math.abs(dx) < 6) return;
      dragging = true;
      el.classList.add("is-dragging");
      el.scrollLeft = from.left - dx;
    };
    const up = (e) => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      if (!dragging) return;
      const dx = e.clientX - from.x;
      const landed = nearest();
      goTo(landed === from.index && Math.abs(dx) > 70 ? landed - Math.sign(dx) : landed);
      el.classList.remove("is-dragging");
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  return (
    <div className={`carousel ${className}`} role="group" aria-roledescription={labels.carousel} aria-label={title}>
      <div className="carousel-head wrap">
        <div>
          <h2>{title}</h2>
          {intro && <p className="lead">{intro}</p>}
        </div>
        <div className="carousel-arrows">
          <button type="button" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label={labels.prev}>
            <Arrow flip />
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            disabled={active === items.length - 1}
            aria-label={labels.next}
          >
            <Arrow />
          </button>
        </div>
        <div className="carousel-names" ref={names}>
          {items.map((item, i) => (
            <button key={item.id} type="button" aria-current={i === active} onClick={() => goTo(i)}>
              {item.short ?? item.title}
            </button>
          ))}
        </div>
      </div>
      <div
        ref={track}
        className="carousel-track"
        tabIndex={0}
        role="group"
        aria-label={title}
        onKeyDown={onKeyDown}
        onWheel={() => cancelGlide.current()}
        onTouchStart={() => cancelGlide.current()}
        onPointerDown={onPointerDown}
      >
        {items.map((item, i) => renderItem(item, i === active, i))}
      </div>
    </div>
  );
}
