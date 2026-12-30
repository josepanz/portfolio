import React from "react";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import App from "../app/App.jsx";
import { career, education, methods, projects, repos, roles, security, work } from "../content/index.js";

let systemDark = false;
const listeners = new Set();

beforeEach(() => {
  systemDark = false;
  listeners.clear();
  window.matchMedia = (query) => ({
    get matches() {
      return query.includes("color-scheme: dark") && systemDark;
    },
    addEventListener: (_, fn) => listeners.add(fn),
    removeEventListener: (_, fn) => listeners.delete(fn),
  });
  localStorage.clear();
  document.documentElement.dataset.motion = "off";
  // jsdom no dibuja: el encaje debe tolerar la falta de contexto 2D.
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
});
afterEach(cleanup);

test("cambia de idioma y lo recuerda", () => {
  render(<App />);
  expect(screen.getByText("Tech Lead, backend y pagos")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "English" }));
  expect(screen.getByText("Tech Lead, backend and payments")).toBeInTheDocument();
  expect(document.documentElement.lang).toBe("en");
  expect(localStorage.getItem("lang")).toBe("en");
});

test("el carrusel avanza con las flechas y se detiene en el final", () => {
  render(<App />);
  const [carousel] = screen.getAllByRole("group", { name: "Proyectos propios" });
  const next = within(carousel).getByRole("button", { name: "Siguiente" });
  expect(within(carousel).getByRole("button", { name: "Anterior" })).toBeDisabled();
  projects.slice(1).forEach(() => fireEvent.click(next));
  expect(next).toBeDisabled();
  expect(within(carousel).getByRole("button", { name: "HSM Thales" })).toHaveAttribute("aria-current", "true");
});

test("solo la diapositiva elegida queda activa", () => {
  const { container } = render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Adquirencia" }));
  const active = container.querySelectorAll(".case.is-active");
  expect(active).toHaveLength(1);
  expect(active[0]).toHaveTextContent("Sistemas de adquirencia");
});

test("las animaciones se activan en el sitio aunque el dispositivo las tenga apagadas", () => {
  render(<App />);
  const root = document.documentElement;
  fireEvent.click(screen.getByRole("button", { name: "Activar animaciones" }));
  expect(root.dataset.motion).toBe("on");
  expect(localStorage.getItem("motion")).toBe("on");
  expect(screen.queryByRole("button", { name: "Activar animaciones" })).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Animaciones" }));
  expect(root.dataset.motion).toBe("off");
});

test("filtra los repositorios por lenguaje", () => {
  const { container } = render(<App />);
  const count = () => container.querySelectorAll(".repo-list li").length;
  expect(count()).toBe(9);
  fireEvent.click(screen.getByRole("button", { name: `Mostrar los ${repos.length}` }));
  expect(count()).toBe(repos.length);
  fireEvent.click(screen.getByRole("button", { name: "Python" }));
  expect(count()).toBe(repos.filter((r) => r.language === "Python").length);
});

test("aplica y recuerda el tema elegido; sistema sigue al dispositivo", () => {
  render(<App />);
  const root = document.documentElement;
  fireEvent.click(screen.getByRole("button", { name: "Oscuro" }));
  expect(root.dataset.theme).toBe("dark");
  expect(localStorage.getItem("theme")).toBe("dark");
  fireEvent.click(screen.getByRole("button", { name: "Según el sistema" }));
  expect(root.dataset.theme).toBe("light");
  systemDark = true;
  act(() => listeners.forEach((fn) => fn()));
  expect(root.dataset.theme).toBe("dark");
});

test("todo texto traducible existe en ambos idiomas", () => {
  const check = (value) => {
    if (!value || typeof value !== "object") return;
    if ("es" in value || "en" in value) {
      expect(value.es, JSON.stringify(value)).toBeTruthy();
      expect(value.en, JSON.stringify(value)).toBeTruthy();
    } else Object.values(value).forEach(check);
  };
  [career, education, methods, projects, repos, roles, security, work].forEach(check);
});

test("la guitarra usa la afinación estándar y permite marcar trastes", () => {
  render(<App />);
  const strings = screen.getAllByRole("slider");
  expect(strings.map((s) => s.getAttribute("aria-label").split(", ")[1])).toEqual(["Mi", "Si", "Sol", "Re", "La", "Mi"]);
  const second = strings[1];
  expect(second).toHaveAttribute("aria-valuetext", "al aire");
  fireEvent.keyDown(second, { key: "ArrowRight" });
  expect(second).toHaveAttribute("aria-valuetext", "Traste 1");
  fireEvent.click(screen.getByRole("button", { name: "Soltar trastes" }));
  strings.forEach((s) => expect(s).toHaveAttribute("aria-valuenow", "0"));
});

test("los repositorios de Konnectere y TekoApp enlazan a su organización", () => {
  repos.forEach(({ name, url }) => {
    const owner = name.startsWith("konnectere-") ? "konnectere" : /^teko(app)?-/i.test(name) ? "tekoapp" : "josepanz";
    expect(url).toBe(`https://github.com/${owner}/${name}`);
  });
});
