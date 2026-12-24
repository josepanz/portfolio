import React, { useEffect, useState } from "react";
import { ui } from "../content/index.js";
import { glideAnchors, revealOnScroll } from "../lib/motion.js";
import Contact from "../sections/Contact.jsx";
import Header from "../sections/Header.jsx";
import Hero from "../sections/Hero.jsx";
import Life from "../sections/Life.jsx";
import Path from "../sections/Path.jsx";
import Projects from "../sections/Projects.jsx";
import Repos from "../sections/Repos.jsx";
import Roles from "../sections/Roles.jsx";
import Work from "../sections/Work.jsx";

function initialLang() {
  try {
    return localStorage.getItem("lang") === "en" ? "en" : "es";
  } catch {
    return "es";
  }
}

export default function App() {
  const [lang, setLang] = useState(initialLang);
  const t = ui[lang];

  useEffect(() => {
    const stops = [glideAnchors(), revealOnScroll()];
    return () => stops.forEach((stop) => stop());
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("lang", lang);
    } catch {
      // Sin almacenamiento disponible: el idioma dura lo que la visita.
    }
  }, [lang]);

  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <Header t={t} onSwitch={() => setLang(lang === "es" ? "en" : "es")} />
      <main id="main">
        <Hero t={t} />
        <Path lang={lang} t={t} />
        <Work lang={lang} t={t} />
        <Roles lang={lang} t={t} />
        <Projects lang={lang} t={t} />
        <Repos lang={lang} t={t} />
        <Life lang={lang} t={t} />
        <Contact t={t} />
      </main>
    </>
  );
}
