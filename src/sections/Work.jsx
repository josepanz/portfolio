import React from "react";
import Carousel from "../components/Carousel.jsx";
import Nanduti from "../components/Nanduti.jsx";
import TechList from "../components/TechList.jsx";
import Watermark from "../components/Watermark.jsx";
import { work } from "../content/index.js";

const TONES = ["azul", "verde", "amarillo", "naranja"];
const LACES = ["guardian", "konnectere", "jarvis", "hsm", "hero"];

export default function Work({ lang, t }) {
  return (
    <section id="work" className="wash-azul section rounded work">
      <Watermark side="right" />
      <Carousel
        title={t.work.title}
        intro={t.work.intro}
        items={work.map((item) => ({ ...item, short: item.short[lang] }))}
        labels={t.carousel}
        renderItem={(item, active, index) => (
          <article key={item.id} className={`case ${active ? "is-active" : ""}`}>
            <div className={`panel ${TONES[index % TONES.length]}`}>
              <Nanduti pattern={LACES[index % LACES.length]} active={active} weight={1.2} className="case-lace" />
              <h3>{item.title[lang]}</h3>
              <p className="case-client">{item.client[lang]}</p>
              <p>{item.desc[lang]}</p>
              <TechList items={item.tech} en={lang === "en" ? item.techEn : undefined} />
            </div>
          </article>
        )}
      />
    </section>
  );
}
