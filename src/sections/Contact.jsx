import React from "react";
import { links } from "../content/index.js";
import { asset, external } from "../lib/site.js";

export default function Contact({ t }) {
  return (
    <section id="contact" className="azul section contact">
      <div className="wrap">
        <h2>{t.contact.title}</h2>
        <p className="lead">{t.contact.sub}</p>
        <a className="contact-email" href={`mailto:${links.email}`}>
          {links.email}
        </a>
        <div className="actions">
          <a className="button solid" href={asset("Jose_Panza_CV.pdf")} download>
            {t.hero.cv}
          </a>
          <a className="button" href={links.linkedin} {...external}>
            LinkedIn
          </a>
          <a className="button" href={links.github} {...external}>
            GitHub
          </a>
        </div>
      </div>
      <footer className="wrap">{t.footer}</footer>
    </section>
  );
}
