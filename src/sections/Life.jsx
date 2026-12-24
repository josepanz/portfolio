import React from "react";
import Guitar from "../components/Guitar.jsx";
import Watermark from "../components/Watermark.jsx";

export default function Life({ lang, t }) {
  return (
    <section id="life" className="wash-amarillo section rounded">
      <Watermark />
      <div className="wrap life-grid">
        <div>
          <h2>{t.life.title}</h2>
          <p className="lead">{t.life.intro}</p>
          <ul className="hobbies">
            {t.life.hobbies.map(([name, desc]) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{desc}</p>
              </li>
            ))}
          </ul>
        </div>
        <Guitar t={t.life} lang={lang} />
      </div>
    </section>
  );
}
