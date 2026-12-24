import React from "react";
import { useMotion } from "../components/MotionToggle.jsx";
import Nanduti from "../components/Nanduti.jsx";
import { links } from "../content/index.js";
import { setMotion } from "../lib/motion.js";
import { asset } from "../lib/site.js";

export default function Hero({ t }) {
  const motion = useMotion();
  return (
    <section className="hero azul" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>
            <span><b>Jose</b></span> <span><b>Panza</b></span>
          </h1>
          <p className="hero-role">{t.hero.role}</p>
          <p className="hero-sub">{t.hero.sub}</p>
          <ul className="facts">
            {t.hero.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <div className="actions">
            <a className="button solid" href={asset("Jose_Panza_CV.pdf")} download>
              {t.hero.cv}
            </a>
            <a className="button" href="#path">
              {t.hero.path}
            </a>
            <a className="button" href={`mailto:${links.email}`}>
              {t.hero.contact}
            </a>
          </div>
          {!motion && (
            <button type="button" className="enable-motion" onClick={() => setMotion(true, true)}>
              {t.enableMotion}
            </button>
          )}
        </div>
        <div className="hero-portrait">
          <Nanduti pattern="hero" />
          <img src={asset("jose-panza.webp")} alt={t.hero.photo} width="944" height="911" fetchPriority="high" />
        </div>
      </div>
    </section>
  );
}
