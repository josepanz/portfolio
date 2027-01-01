// Geometría del ñandutí: cada banda del encaje se teje entre dos radios (0 a 1).
// Devuelve hilos como listas de puntos [x, y] en un círculo unitario.
const TAU = Math.PI * 2;
const polar = (r, a) => [Math.cos(a) * r, Math.sin(a) * r];

function segment(r0, a0, r1, a1, steps) {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    return polar(r0 + (r1 - r0) * t, a0 + (a1 - a0) * t);
  });
}

const bands = {
  ring: (n, r0) => [
    Array.from({ length: 121 }, (_, i) => polar(r0, (i / 120) * TAU)),
  ],
  spokes: (n, r0, r1) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * TAU;
      return segment(r0, a, r1, a, 10);
    }),
  petals: (n, r0, r1) => {
    const half = (TAU / n) * 0.42;
    return Array.from({ length: n }, (_, i) => {
      const a = (i / n) * TAU;
      return Array.from({ length: 25 }, (_, k) => {
        const t = k / 24;
        const r = r0 + (r1 - r0) * Math.sin(t * Math.PI);
        return polar(r, a + half * Math.sin(t * TAU));
      });
    });
  },
  zigzag: (n, r0, r1) => {
    const points = [];
    for (let i = 0; i < n * 2; i++) {
      const from = i % 2 ? r1 : r0;
      const to = i % 2 ? r0 : r1;
      const a = (i / (n * 2)) * TAU;
      points.push(...segment(from, a, to, a + TAU / (n * 2), 5));
    }
    return [points];
  },
  fans: (n, r0, r1) => {
    const threads = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU;
      for (let k = -3; k <= 3; k++) {
        threads.push(segment(r0, a, r1, a + (k / 7) * (TAU / n), 8));
      }
    }
    return threads;
  },
  // Hilos paralelos que se hunden entre un radio y otro, como la trama real.
  web: (n, r0, r1) =>
    Array.from({ length: 5 }, (_, k) => {
      const r = r0 + ((r1 - r0) * (k + 0.5)) / 5;
      return Array.from({ length: n * 8 + 1 }, (_, i) => {
        const t = i / (n * 8);
        const sag = Math.abs(Math.sin(t * n * Math.PI)) * (r1 - r0) * 0.16;
        return polar(r - sag, t * TAU);
      });
    }),
  scallop: (n, r0, r1) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * TAU;
      return Array.from({ length: 17 }, (_, k) => {
        const t = k / 16;
        return polar(r0 + (r1 - r0) * Math.sin(t * Math.PI), a + t * (TAU / n));
      });
    }),
};

export function weave(layers) {
  return layers.flatMap(([band, n, r0, r1, color = 0]) =>
    bands[band](n, r0, r1).map((points) => ({ points, color, start: r0 })),
  );
}

// Un encaje distinto por proyecto.
export const patterns = {
  hero: [
    ["spokes", 32, 0.1, 0.44, 0],
    ["web", 32, 0.14, 0.4, 0],
    ["ring", 1, 0.44, 0.44, 1],
    ["petals", 32, 0.44, 0.6, 1],
    ["ring", 1, 0.6, 0.6, 0],
    ["fans", 32, 0.6, 0.76, 0],
    ["ring", 1, 0.76, 0.76, 1],
    ["zigzag", 48, 0.76, 0.84, 1],
    ["ring", 1, 0.84, 0.84, 0],
    ["petals", 48, 0.84, 0.94, 0],
    ["scallop", 48, 0.94, 0.99, 1],
  ],
  guardian: [
    ["petals", 8, 0.04, 0.3, 1],
    ["ring", 1, 0.32, 0.32, 0],
    ["zigzag", 24, 0.32, 0.48, 0],
    ["ring", 1, 0.48, 0.48, 1],
    ["web", 24, 0.48, 0.72, 0],
    ["spokes", 24, 0.48, 0.74, 0],
    ["ring", 1, 0.74, 0.74, 1],
    ["petals", 24, 0.74, 0.92, 1],
    ["scallop", 24, 0.92, 0.99, 0],
  ],
  // Once radios: uno por cada repositorio de Konnectere.
  konnectere: [
    ["ring", 1, 0.12, 0.12, 0],
    ["spokes", 11, 0.12, 0.62, 0],
    ["web", 11, 0.14, 0.5, 1],
    ["fans", 11, 0.4, 0.68, 0],
    ["ring", 1, 0.68, 0.68, 1],
    ["petals", 22, 0.68, 0.88, 1],
    ["ring", 1, 0.88, 0.88, 0],
    ["scallop", 11, 0.88, 0.99, 0],
  ],
  // Diez pétalos: los dedos de las dos manos.
  jarvis: [
    ["petals", 20, 0.4, 0.66, 0],
    ["petals", 10, 0.05, 0.4, 1],
    ["web", 20, 0.42, 0.66, 1],
    ["ring", 1, 0.68, 0.68, 0],
    ["zigzag", 40, 0.68, 0.8, 1],
    ["ring", 1, 0.8, 0.8, 0],
    ["fans", 20, 0.8, 0.95, 0],
    ["scallop", 20, 0.95, 0.99, 1],
  ],
  hsm: [
    ["zigzag", 6, 0.08, 0.34, 1],
    ["spokes", 36, 0.34, 0.56, 0],
    ["ring", 1, 0.34, 0.34, 0],
    ["ring", 1, 0.56, 0.56, 1],
    ["zigzag", 18, 0.56, 0.74, 1],
    ["zigzag", 36, 0.56, 0.74, 0],
    ["ring", 1, 0.74, 0.74, 0],
    ["web", 36, 0.74, 0.9, 0],
    ["spokes", 36, 0.74, 0.92, 0],
    ["scallop", 36, 0.92, 0.99, 1],
  ],
  // Cinco pétalos: las cinco bandas de las imágenes multiespectrales.
  pest: [
    ["petals", 5, 0.05, 0.42, 1],
    ["petals", 10, 0.3, 0.56, 0],
    ["ring", 1, 0.56, 0.56, 1],
    ["fans", 20, 0.56, 0.74, 0],
    ["ring", 1, 0.74, 0.74, 0],
    ["petals", 30, 0.74, 0.92, 1],
    ["scallop", 30, 0.92, 0.99, 0],
  ],
  mark: [
    ["petals", 12, 0.1, 0.62, 0],
    ["ring", 1, 0.68, 0.68, 0],
    ["scallop", 12, 0.72, 0.96, 0],
  ],
};
