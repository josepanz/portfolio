import React, { useRef, useState } from "react";
import { motionOn } from "../lib/motion.js";
import { NandutiMark } from "./Nanduti.jsx";

// Afinación estándar, de la primera cuerda (la más aguda, arriba) a la sexta.
const STRINGS = [
  { es: "Mi", en: "E", hz: 329.63 },
  { es: "Si", en: "B", hz: 246.94 },
  { es: "Sol", en: "G", hz: 196.0 },
  { es: "Re", en: "D", hz: 146.83 },
  { es: "La", en: "A", hz: 110.0 },
  { es: "Mi", en: "E", hz: 82.41 },
];
const FRETS = 4;
const FRET_WIDTH = 18; // % del diapasón; lo que queda a la derecha es la zona de rasgueo.
const G_MAJOR = [3, 0, 0, 0, 2, 3];
const SWING = [1, -0.85, 0.7, -0.56, 0.44, -0.33, 0.24, -0.16, 0.1, -0.05, 0];

/** Cuerda pulsada (Karplus-Strong): ruido que se suaviza en cada vuelta. */
function pluckedString(context, hz) {
  const rate = context.sampleRate;
  const period = Math.round(rate / hz);
  const buffer = context.createBuffer(1, Math.round(rate * 2.4), rate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    data[i] =
      i < period
        ? Math.random() * 2 - 1
        : 0.4975 * (data[i - period] + data[Math.max(0, i - period - 1)]);
  }
  // Se apaga hacia el final para que no corte de golpe.
  const tail = Math.round(rate * 0.4);
  for (let i = 0; i < tail; i++) data[data.length - 1 - i] *= i / tail;
  return buffer;
}

export default function Guitar({ t, lang }) {
  const audio = useRef(null);
  const swings = useRef([]);
  const lastRow = useRef(null);
  const [frets, setFrets] = useState(G_MAJOR);

  const pluck = (index, { fret = frets[index], delay = 0 } = {}) => {
    const Context = window.AudioContext ?? window.webkitAudioContext;
    if (Context) {
      if (!audio.current) {
        const context = new Context();
        audio.current = { context, sounding: [], buffers: STRINGS.map(({ hz }) => pluckedString(context, hz)) };
      }
      const { context, buffers, sounding } = audio.current;
      context.resume();
      const start = context.currentTime + delay;
      // Una cuerda da una sola nota a la vez.
      sounding[index]?.stop(start);
      const source = context.createBufferSource();
      const volume = context.createGain();
      volume.gain.value = 0.26;
      source.buffer = buffers[index];
      source.playbackRate.value = 2 ** (fret / 12);
      source.connect(volume).connect(context.destination);
      source.start(start);
      sounding[index] = source;
    }
    if (motionOn()) {
      swings.current[index]?.animate?.(
        SWING.map((y) => ({ transform: `scaleY(${y})` })),
        { duration: 650 + index * 90, delay: delay * 1000, easing: "ease-out" },
      );
    }
  };

  const press = (index, fret) => {
    setFrets((current) => current.map((value, i) => (i === index ? fret : value)));
    pluck(index, { fret });
  };

  const onNeckClick = (event, index) => {
    const box = event.currentTarget.getBoundingClientRect();
    const fret = Math.min(FRETS, Math.floor((((event.clientX - box.left) / box.width) * 100) / FRET_WIDTH) + 1);
    // Tocar el dedo ya puesto lo levanta.
    press(index, fret === frets[index] ? 0 : fret);
  };

  const onKeyDown = (event, index) => {
    const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key];
    if (step) press(index, Math.max(0, Math.min(FRETS, frets[index] + step)));
    else if (event.key === "Enter" || event.key === " ") pluck(index);
    else return;
    event.preventDefault();
  };

  const rowAt = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    const row = Math.floor(((event.clientY - box.top) / box.height) * STRINGS.length);
    return Math.max(0, Math.min(STRINGS.length - 1, row));
  };
  const onStrumStart = (event) => {
    event.currentTarget.setPointerCapture?.(event.pointerId);
    lastRow.current = rowAt(event);
    pluck(lastRow.current);
  };
  // Un gesto rápido saltea cuerdas entre dos eventos: suenan todas las que cruzó.
  const onStrumMove = (event) => {
    if (lastRow.current === null) return;
    const row = rowAt(event);
    const step = Math.sign(row - lastRow.current);
    for (let n = 0; lastRow.current !== row; n++) {
      lastRow.current += step;
      pluck(lastRow.current, { delay: n * 0.012 });
    }
  };
  const onStrumEnd = () => {
    lastRow.current = null;
  };

  // De la sexta a la primera, como al rasguear hacia abajo.
  const strum = () => STRINGS.forEach((_, i) => pluck(i, { delay: (STRINGS.length - 1 - i) * 0.045 }));

  return (
    <div className="strings verde">
      <h3>{t.play}</h3>
      <p>{t.hint}</p>
      <div className="guitar">
        <div className="open-notes">
          {STRINGS.map((string, i) => (
            <button
              key={string.hz}
              type="button"
              tabIndex={-1}
              aria-label={`${t.string} ${i + 1}, ${string[lang]}, ${t.open}`}
              onClick={() => press(i, 0)}
            >
              {string[lang]}
            </button>
          ))}
        </div>
        <div className="fretboard">
          <div className="neck" aria-hidden="true">
            {Array.from({ length: FRETS }, (_, i) => (
              <i key={i} className="fret" style={{ left: `${((i + 1) * 100) / FRETS}%` }} />
            ))}
            <i className="inlay" style={{ left: `${(2.5 * 100) / FRETS}%` }} />
          </div>
          <NandutiMark className="rosette" />
          {STRINGS.map((string, i) => {
            const from = frets[i] * FRET_WIDTH;
            const strokeWidth = 1.2 + i * 0.4;
            return (
              <div
                key={string.hz}
                className="string"
                role="slider"
                tabIndex={0}
                aria-label={`${t.string} ${i + 1}, ${string[lang]}`}
                aria-valuemin={0}
                aria-valuemax={FRETS}
                aria-valuenow={frets[i]}
                aria-valuetext={frets[i] ? `${t.fret} ${frets[i]}` : t.open}
                onClick={(event) => onNeckClick(event, i)}
                onKeyDown={(event) => onKeyDown(event, i)}
              >
                <svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 10H100" style={{ strokeWidth }} />
                  <path
                    ref={(el) => {
                      swings.current[i] = el;
                    }}
                    className="swing"
                    d={`M${from} 10Q${(from + 100) / 2} 22 100 10`}
                    style={{ strokeWidth }}
                  />
                </svg>
                {frets[i] > 0 && <span className="finger" style={{ left: `${from - FRET_WIDTH / 2}%` }} />}
              </div>
            );
          })}
          <div
            className="strum-zone"
            aria-hidden="true"
            onPointerDown={onStrumStart}
            onPointerMove={onStrumMove}
            onPointerUp={onStrumEnd}
            onPointerCancel={onStrumEnd}
          />
        </div>
        <div className="fret-numbers" aria-hidden="true">
          {Array.from({ length: FRETS }, (_, i) => (
            <span key={i}>{i + 1}</span>
          ))}
        </div>
      </div>
      <div className="actions">
        <button type="button" className="button solid" onClick={strum}>
          {t.strum}
        </button>
        <button type="button" className="button" onClick={() => setFrets(STRINGS.map(() => 0))}>
          {t.clear}
        </button>
      </div>
    </div>
  );
}
