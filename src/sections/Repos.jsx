import React, { useState } from "react";
import Watermark from "../components/Watermark.jsx";
import { links, repos } from "../content/index.js";
import { external } from "../lib/site.js";

const REPOS_SHOWN = 9;

export default function Repos({ lang, t }) {
  const [language, setLanguage] = useState(null);
  const languages = [...new Set(repos.map((r) => r.language))];
  const [expanded, setExpanded] = useState(false);
  const matching = repos.filter((r) => !language || r.language === language);
  const shown = expanded ? matching : matching.slice(0, REPOS_SHOWN);
  return (
    <section id="repos" className="wash-azul section rounded">
      <Watermark side="left" />
      <div className="wrap">
        <h2>{t.repos.title}</h2>
        <div className="filters" role="group" aria-label={t.repos.filter}>
          {[null, ...languages].map((item) => (
            <button key={item ?? "all"} type="button" aria-pressed={language === item} onClick={() => setLanguage(item)}>
              {item ?? t.repos.all}
            </button>
          ))}
        </div>
        <ul className="repo-list" key={`${language}-${expanded}`}>
          {shown.map((r, i) => (
            <li key={r.name} style={{ "--order": i % REPOS_SHOWN }}>
              <a href={r.url} {...external}>
                <strong>{r.name}</strong>
                <span>{r.desc[lang]}</span>
                <em>{r.language}</em>
              </a>
            </li>
          ))}
        </ul>
        <div className="actions">
          {matching.length > REPOS_SHOWN && (
            <button type="button" className="button solid" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
              {expanded ? t.repos.less : `${t.repos.more} ${matching.length}`}
            </button>
          )}
          <a className="button" href={`${links.github}?tab=repositories`} {...external}>
            {t.repos.github}
          </a>
        </div>
      </div>
    </section>
  );
}
