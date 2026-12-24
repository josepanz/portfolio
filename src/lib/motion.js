// Estado de las animaciones. Por defecto sigue al dispositivo; el botón del
// encabezado permite cambiarlo solo en este sitio.
const root = () => document.documentElement;

export const motionOn = () => root().dataset.motion === "on";

export function setMotion(on, remember = false) {
  root().dataset.motion = on ? "on" : "off";
  if (remember) {
    try {
      localStorage.setItem("motion", on ? "on" : "off");
    } catch {
      // La elección dura lo que la visita.
    }
  }
  window.dispatchEvent(new Event("motionchange"));
}

const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * Desplazamiento animado propio: Chrome anula el nativo cuando el sistema tiene
 * las animaciones apagadas, aunque la persona las active en el sitio.
 */
export function glide(read, write, to, { ms = 650, done } = {}) {
  const from = read();
  if (!motionOn() || Math.abs(to - from) < 2) {
    write(to);
    done?.();
    return () => {};
  }
  const start = performance.now();
  let frame = requestAnimationFrame(function step(now) {
    const t = Math.min(1, Math.max(0, (now - start) / ms));
    write(from + (to - from) * ease(t));
    if (t < 1) frame = requestAnimationFrame(step);
    else done?.();
  });
  return () => {
    cancelAnimationFrame(frame);
    done?.();
  };
}

/** Enlaces internos: viaja hasta la sección y se detiene si la persona interviene. */
export function glideAnchors() {
  let cancel = () => {};
  const stop = () => cancel();
  const onClick = (event) => {
    const link = event.target.closest?.('a[href^="#"]');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || !motionOn()) return;
    const id = link.hash.slice(1);
    const target = document.getElementById(id);
    if (!target || link.classList.contains("skip")) return;
    event.preventDefault();
    cancel();
    const header = document.querySelector(".site-header").offsetHeight;
    const top = id === "top" ? 0 : target.getBoundingClientRect().top + window.scrollY - header;
    const limit = root().scrollHeight - window.innerHeight;
    history.pushState(null, "", link.hash);
    cancel = glide(() => window.scrollY, (y) => window.scrollTo({ top: y, behavior: "instant" }), Math.min(top, limit), {
      ms: 900,
      done: () => {
        cancel = () => {};
      },
    });
  };
  document.addEventListener("click", onClick);
  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchstart", stop, { passive: true });
  return () => {
    stop();
    document.removeEventListener("click", onClick);
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchstart", stop);
  };
}

const REVEAL =
  "main h2, .role, .tile, .timeline li, .education > div, .methods dl > div, .security > h3, .packages > h3, .methods > h3, .hobbies li, .strings, .contact-email";

/** Marca los bloques cuando entran en pantalla; el CSS decide cómo aparecen. */
export function revealOnScroll() {
  if (!("IntersectionObserver" in window)) return () => {};
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.dataset.seen = "";
        observer.unobserve(entry.target);
      }),
    { rootMargin: "0px 0px -12% 0px" },
  );
  document.querySelectorAll(REVEAL).forEach((el) => {
    const siblings = [...el.parentElement.children].filter((other) => other.tagName === el.tagName);
    el.style.setProperty("--order", siblings.indexOf(el) % 4);
    el.dataset.reveal = "";
    observer.observe(el);
  });
  return () => observer.disconnect();
}
