import React, { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { motionOn } from "../lib/motion.js";

const icons = {
  light: "M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9ZM12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8",
  dark: "M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z",
  system: "M3 4.5h18v12H3zM8.5 20.5h7M12 16.5v4",
};
const media = (query) => window.matchMedia(query);
const systemIsDark = () => media("(prefers-color-scheme: dark)").matches;

function savedChoice() {
  try {
    const saved = localStorage.getItem("theme");
    return saved in icons ? saved : "system";
  } catch {
    return "system";
  }
}

export default function ThemeSwitch({ labels, children }) {
  const [choice, setChoice] = useState(savedChoice);
  const root = useRef(document.documentElement);

  useEffect(() => {
    const apply = () => {
      root.current.dataset.theme = choice === "system" ? (systemIsDark() ? "dark" : "light") : choice;
    };
    apply();
    try {
      localStorage.setItem("theme", choice);
    } catch {
      // Sin almacenamiento disponible: el tema dura lo que la visita.
    }
    if (choice !== "system") return undefined;
    const query = media("(prefers-color-scheme: dark)");
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, [choice]);

  const pick = (next, event) => {
    const target = next === "system" ? (systemIsDark() ? "dark" : "light") : next;
    const changes = target !== root.current.dataset.theme;
    if (!changes || !document.startViewTransition || !motionOn()) {
      setChoice(next);
      return;
    }
    const box = event.currentTarget.getBoundingClientRect();
    root.current.style.setProperty("--x", `${box.left + box.width / 2}px`);
    root.current.style.setProperty("--y", `${box.top + box.height / 2}px`);
    document.startViewTransition(() => {
      flushSync(() => setChoice(next));
      root.current.dataset.theme = target;
    });
  };

  return (
    <div className="theme-switch" role="group" aria-label={labels.label}>
      {Object.entries(icons).map(([id, d]) => (
        <button
          key={id}
          type="button"
          aria-pressed={choice === id}
          aria-label={labels[id]}
          title={labels[id]}
          onClick={(event) => pick(id, event)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={d} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      ))}
      {children}
    </div>
  );
}
