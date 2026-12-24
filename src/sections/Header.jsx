import React, { useState } from "react";
import MotionToggle from "../components/MotionToggle.jsx";
import { NandutiMark } from "../components/Nanduti.jsx";
import ThemeSwitch from "../components/ThemeSwitch.jsx";

export default function Header({ t, onSwitch }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="brand" href="#top" aria-label="Jose Panza">
          <NandutiMark />
          <span>Jose Panza</span>
        </a>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {t.menu}
        </button>
        <nav id="site-nav" className={open ? "is-open" : ""}>
          {Object.entries(t.nav).map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <ThemeSwitch labels={t.theme}>
          <MotionToggle label={t.motion} />
        </ThemeSwitch>
        <button type="button" className="lang-button" onClick={onSwitch} aria-label={t.switchLang}>
          <span className="lang-long">{t.switchLang}</span>
          <span className="lang-short">{t.switchLang.slice(0, 2).toUpperCase()}</span>
        </button>
      </div>
    </header>
  );
}
