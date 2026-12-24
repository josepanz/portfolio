import React from "react";
import { NandutiMark } from "../components/Nanduti.jsx";
import TechList from "../components/TechList.jsx";
import Watermark from "../components/Watermark.jsx";
import { methods, roles, security } from "../content/index.js";

export default function Roles({ lang, t }) {
  return (
    <section id="roles" className="wash-verde section rounded">
      <Watermark side="right" />
      <div className="wrap">
        <h2>{t.roles}</h2>
        <div className="roles">
          {roles.map((role) => (
            <div key={role.id} className="role">
              <NandutiMark className="role-mark" />
              <h3>{role.title[lang]}</h3>
              <p>{role.desc[lang]}</p>
              <TechList items={role.tech} en={lang === "en" ? role.techEn : undefined} />
            </div>
          ))}
        </div>
        <div className="security">
          <h3>{t.security.title}</h3>
          <p>{t.security.intro}</p>
          <div className="tiles">
            {security.map((team) => (
              <div key={team.id} className={`tile ${team.theme}`}>
                <NandutiMark className="tile-mark" />
                <h4>{team.title}</h4>
                <p>{team.desc[lang]}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="methods">
          <h3>{t.methods}</h3>
          <dl>
            {methods.map((method) => (
              <div key={method.id}>
                <dt>{method.title[lang]}</dt>
                <dd>{method.desc[lang]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
