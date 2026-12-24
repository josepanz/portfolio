import React from "react";
import { NandutiMark } from "../components/Nanduti.jsx";
import Watermark from "../components/Watermark.jsx";
import { career, education } from "../content/index.js";

export default function Path({ lang, t }) {
  return (
    <section id="path" className="wash-amarillo section rounded">
      <Watermark side="left" />
      <div className="wrap path-grid">
        <h2>{t.path.title}</h2>
        <div>
          <ol className="timeline">
            {career.map((job) => (
              <li key={job.period.en}>
                <NandutiMark className="knot" />
                <h3>{job.role[lang]}</h3>
                <p className="job-meta">
                  <strong>{job.company}</strong> <span>{job.period[lang]}</span>
                </p>
                <p>{job.desc[lang]}</p>
              </li>
            ))}
          </ol>
          <div className="education">
            <h3>{t.path.education}</h3>
            {education.map((item) => (
              <div key={item.school}>
                <h4>{item.title[lang]}</h4>
                <p>{item.school}</p>
                {item.desc && <p>{item.desc[lang]}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
