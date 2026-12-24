import React, { useEffect, useMemo, useRef } from "react";
import { motionOn } from "../lib/motion.js";
import { patterns, weave } from "../lib/nandutiPattern.js";

const WEAVE_MS = 1800;
const easeOut = (t) => 1 - (1 - t) ** 3;

/** Encaje que se teje al entrar en pantalla y cede bajo el puntero. */
export default function Nanduti({ pattern, active, weight = 1.4, className = "" }) {
  const ref = useRef(null);
  const reweave = useRef(null);
  const threads = useMemo(() => weave(patterns[pattern]), [pattern]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext?.("2d");
    if (!ctx) return undefined;

    let strokes = [];
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, force: 0, target: 0 };
    let size = 0;
    let started = null;
    let frame = 0;

    const draw = (now) => {
      frame = 0;
      const elapsed = started === null ? 0 : (now - started) / WEAVE_MS;
      const progress = Math.min(1, elapsed);
      pointer.x += (pointer.tx - pointer.x) * 0.16;
      pointer.y += (pointer.ty - pointer.y) * 0.16;
      pointer.force += (pointer.target - pointer.force) * 0.1;

      const half = size / 2;
      ctx.clearRect(0, 0, size, size);
      ctx.lineWidth = weight;
      ctx.lineJoin = "round";

      for (const { points, color, start } of threads) {
        // El tejido avanza del centro hacia el borde.
        const local = easeOut(Math.max(0, Math.min(1, progress * 1.8 - start * 0.8)));
        const count = Math.ceil(local * points.length);
        if (count < 2) continue;
        ctx.strokeStyle = strokes[color % strokes.length];
        ctx.beginPath();
        for (let i = 0; i < count; i++) {
          let [x, y] = points[i];
          if (pointer.force > 0.004) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const pull = pointer.force * 0.9 * Math.exp(-(dx * dx + dy * dy) / 0.035);
            x += dx * pull;
            y += dy * pull;
          }
          ctx.lineTo(half + x * half, half + y * half);
        }
        ctx.stroke();
      }

      const settling =
        Math.abs(pointer.target - pointer.force) > 0.004 ||
        Math.hypot(pointer.tx - pointer.x, pointer.ty - pointer.y) > 0.002;
      if ((started !== null && progress < 1) || settling) request();
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    // Los hilos toman los colores del bloque, que cambian con el tema.
    const readColors = () => {
      const style = getComputedStyle(canvas);
      strokes = [style.getPropertyValue("--thread-a"), style.getPropertyValue("--thread-b")];
      request();
    };
    readColors();
    const themer = new MutationObserver(readColors);
    themer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const resize = () => {
      size = canvas.clientWidth;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.height = Math.round(size * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      request();
    };

    const onMove = (event) => {
      if (!motionOn()) return;
      const box = canvas.getBoundingClientRect();
      const x = ((event.clientX - box.left) / box.width) * 2 - 1;
      const y = ((event.clientY - box.top) / box.height) * 2 - 1;
      const inside = Math.hypot(x, y) < 1.05;
      if (!inside && pointer.target === 0) return;
      pointer.target = inside ? 1 : 0;
      if (inside) {
        pointer.tx = x;
        pointer.ty = y;
      }
      request();
    };

    const resizer = new ResizeObserver(resize);
    resizer.observe(canvas);
    reweave.current = () => {
      if (!motionOn() || started === null) return;
      started = performance.now();
      request();
    };
    const viewer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started !== null) return;
        started = motionOn() ? performance.now() : -Infinity;
        request();
      },
      { threshold: 0.25 },
    );
    viewer.observe(canvas);

    const hover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (hover) window.addEventListener("pointermove", onMove, { passive: true });

    const onMotionChange = () => reweave.current();
    window.addEventListener("motionchange", onMotionChange);

    return () => {
      window.removeEventListener("motionchange", onMotionChange);
      cancelAnimationFrame(frame);
      themer.disconnect();
      resizer.disconnect();
      viewer.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [threads, weight]);

  useEffect(() => {
    if (active) reweave.current?.();
  }, [active]);

  return <canvas ref={ref} className={`nanduti ${className}`} aria-hidden="true" />;
}

/** Versión estática en SVG para la marca y los nudos de la línea de tiempo. */
export function NandutiMark({ className = "" }) {
  const d = useMemo(
    () =>
      weave(patterns.mark)
        .map(({ points }) => `M${points.map((p) => p.map((v) => (v * 50).toFixed(1)).join(" ")).join("L")}`)
        .join(""),
    [],
  );
  return (
    <svg className={className} viewBox="-52 -52 104 104" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
    </svg>
  );
}
