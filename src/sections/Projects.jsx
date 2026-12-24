import React from "react";
import Carousel from "../components/Carousel.jsx";
import Nanduti from "../components/Nanduti.jsx";
import TechList from "../components/TechList.jsx";
import Watermark from "../components/Watermark.jsx";
import { packages, projects } from "../content/index.js";
import { asset, external } from "../lib/site.js";

function ProjectSlide({ project, active, lang, t }) {
  return (
    <article className={`slide ${active ? "is-active" : ""}`} aria-label={project.title}>
      <div className={`panel slide-grid ${project.theme}`}>
        <div className="slide-copy">
          <h3>{project.title}</h3>
          <p className="slide-summary">{project.summary[lang]}</p>
          <dl>
            <div>
              <dt>{t.projects.problem}</dt>
              <dd>{project.problem[lang]}</dd>
            </div>
            <div>
              <dt>{t.projects.solution}</dt>
              <dd>{project.solution[lang]}</dd>
            </div>
          </dl>
          <TechList items={project.tech} />
          <div className="actions">
            {project.links.map(([kind, url], i) => (
              <a
                key={kind}
                className={i === project.links.length - 1 ? "button solid" : "button"}
                href={url}
                aria-label={`${t.projects[kind]}: ${project.title}`}
                {...external}
              >
                {t.projects[kind]}
              </a>
            ))}
          </div>
        </div>
        {project.shot ? (
          <figure className="slide-shot">
            <img src={asset(project.shot)} alt={project.shotAlt[lang]} loading="lazy" draggable="false" />
            <figcaption>{project.caption[lang]}</figcaption>
          </figure>
        ) : (
          <Nanduti pattern={project.id} active={active} className="slide-lace" />
        )}
      </div>
    </article>
  );
}

export default function Projects({ lang, t }) {
  return (
    <section id="projects" className="wash-naranja section rounded projects">
      <Watermark side="left" />
      <Carousel
        title={t.projects.title}
        intro={t.projects.intro}
        items={projects}
        labels={t.carousel}
        renderItem={(project, active) => (
          <ProjectSlide key={project.id} project={project} active={active} lang={lang} t={t} />
        )}
      />
      <div id="packages" className="wrap packages">
        <h3>{t.packages.title}</h3>
        <p>{t.packages.intro}</p>
        <div className="tiles">
          {packages.map((registry) => (
            <div key={registry.id} className={`tile ${registry.theme}`}>
              <h4>{registry.title[lang]}</h4>
              <code>{registry.install}</code>
              <TechList items={registry.items} />
              <a className="button" href={registry.url} aria-label={`${registry.title[lang]}: ${t.packages.link} ${registry.registry}`} {...external}>
                {t.packages.link} {registry.registry}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
