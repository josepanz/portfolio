import React, { useEffect, useState } from "react";
import Carousel from "./Carousel.jsx";
import Nanduti, { NandutiMark } from "./Nanduti.jsx";
import MotionToggle, { useMotion } from "./MotionToggle.jsx";
import Strings from "./Strings.jsx";
import ThemeSwitch from "./ThemeSwitch.jsx";
import { glideAnchors, revealOnScroll, setMotion } from "./motion.js";
import { career, education, links, methods, packages, projects, repos, roles, security, ui, work } from "./content.js";

const asset = (path) => `${import.meta.env.BASE_URL}${path}`;
const external = { target: "_blank", rel: "noreferrer" };
const REPOS_SHOWN = 9;
const TONES = ["azul", "verde", "amarillo", "naranja"];
const LACES = ["guardian", "konnectere", "jarvis", "hsm", "hero"];

function initialLang() {
  try {
    return localStorage.getItem("lang") === "en" ? "en" : "es";
  } catch {
    return "es";
  }
}

/** Encaje enorme y tenue que gira al fondo de la sección mientras se baja. */
function Watermark({ side = "right" }) {
  return (
    <div className={`watermark ${side}`} aria-hidden="true">
      <NandutiMark />
    </div>
  );
}

function TechList({ items }) {
  return (
    <ul className="tech">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Header({ t, onSwitch }) {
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

function Hero({ t }) {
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

function Repos({ lang, t }) {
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

export default function JosePanzaPortfolio() {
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
                  <TechList items={item.tech} />
                </div>
              </article>
            )}
          />
        </section>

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
                  <TechList items={role.tech.map((item) => (lang === "en" && role.techEn?.[item]) || item)} />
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

        <Repos lang={lang} t={t} />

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
            <Strings t={t.life} lang={lang} />
          </div>
        </section>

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
      </main>
    </>
  );
}
