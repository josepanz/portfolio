// Genera public/Jose_Panza_CV.pdf con los mismos datos del sitio (src/content/).
// Usa Chrome instalado; si está en otra ruta: CHROME_PATH=/ruta npm run cv
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { career, education, links, methods, packages, projects, roles, security, ui, work } from "../src/content/index.js";

const lang = "es";
const chrome =
  process.env.CHROME_PATH ??
  {
    win32: "C:/Program Files/Google/Chrome/Application/chrome.exe",
    darwin: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  }[process.platform] ??
  "google-chrome";

const fonts = (family, axis) => {
  const dir = resolve(`node_modules/@fontsource-variable/${family}/files`);
  const file = readdirSync(dir).find((f) => f.includes(`-latin-${axis}-normal`));
  return pathToFileURL(join(dir, file)).href;
};
const esc = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const url = (href) => `<a href="${href}">${href.replace(/^https:\/\/(www\.)?|\/$/g, "")}</a>`;

const html = `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>Jose Panza, CV</title><style>
@font-face{font-family:T;src:url("${fonts("hanken-grotesk", "wght")}");font-weight:100 900}
@page{size:A4;margin:11mm 14mm}
*{box-sizing:border-box;margin:0}
body{font:400 8.8pt/1.3 T;color:#17303d}
a{color:inherit}
h1{font-size:28pt;font-weight:720;line-height:1;letter-spacing:-.035em}
h2{font-size:13pt;font-weight:700;line-height:1.1;margin:3.2mm 0 1.3mm;color:#1f5f80;break-after:avoid}
h3{font-size:10.2pt;font-weight:750;line-height:1.3}
.role{font-size:13pt;font-weight:750;margin:2mm 0 1mm}
.contact{margin-top:2mm;display:flex;flex-wrap:wrap;gap:0 6mm;font-weight:600}
.item{break-inside:avoid;margin-bottom:1.4mm}
.meta{font-weight:600}
.three{display:grid;grid-template-columns:repeat(3,1fr);gap:0 6mm}
.two{display:grid;grid-template-columns:1fr 1fr;gap:0 8mm}
</style><body>
<h1>Jose Panza</h1>
<p class="role">${ui[lang].hero.role}</p>
<p>${ui[lang].hero.sub}</p>
<p class="contact"><span>Limpio, Paraguay</span><a href="mailto:${links.email}">${links.email}</a>${url(links.linkedin)}${url(links.github)}${url("https://josepanz.github.io/portfolio/")}</p>
<h2>Experiencia</h2>
${career.map((j) => `<div class="item"><h3>${esc(j.role[lang])}, ${esc(j.company)}</h3><p class="meta">${j.period[lang]}</p><p>${esc(j.desc[lang])}</p></div>`).join("")}
<h2>Formación</h2>
<div class="two">${education.map((e) => `<div class="item"><h3>${esc(e.title[lang])}</h3><p class="meta">${esc(e.school)}</p>${e.desc ? `<p>${esc(e.desc[lang])}</p>` : ""}</div>`).join("")}</div>
<h2>Sistemas en producción</h2>
<div class="two">${work.map((w) => `<div class="item"><h3>${esc(w.title[lang])} (${esc(w.client[lang])})</h3><p>${esc(w.desc[lang])}</p></div>`).join("")}</div>
<h2>Especialidades</h2>
<div class="two">${roles.map((r) => `<div class="item"><h3>${esc(r.title[lang])}</h3><p>${r.tech.join(", ")}</p></div>`).join("")}</div>
<h2>Red, blue y purple team</h2>
<div class="three">${security.map((s) => `<div class="item"><h3>${s.title}</h3><p>${esc(s.desc[lang])}</p></div>`).join("")}</div>
<h2>${ui[lang].methods}</h2>
<div class="two">${methods.map((m) => `<div class="item"><h3>${esc(m.title[lang])}</h3><p>${esc(m.desc[lang])}</p></div>`).join("")}</div>
<h2>Proyectos propios</h2>
<div class="two">${projects.map((p) => `<div class="item"><h3>${esc(p.title)}</h3><p>${esc(p.summary[lang])}. ${p.tech.join(", ")}.</p><p>${url(p.links[0][1])}</p></div>`).join("")}</div>
<h2>${ui[lang].packages.title}</h2>
<div class="three">${packages.map((p) => `<div class="item"><h3>${p.title[lang]}</h3><p>${p.items.join(", ")}</p><p>${url(p.url)}</p></div>`).join("")}</div>
</body></html>`;

const workDir = mkdtempSync(join(tmpdir(), "cv-"));
try {
  const page = join(workDir, "cv.html");
  writeFileSync(page, html);
  const out = resolve("public/Jose_Panza_CV.pdf");
  execFileSync(chrome, [
    "--headless",
    "--disable-gpu",
    "--allow-file-access-from-files",
    `--user-data-dir=${join(workDir, "profile")}`,
    "--no-pdf-header-footer",
    `--print-to-pdf=${out}`,
    pathToFileURL(page).href,
  ], { stdio: "ignore", timeout: 60_000 });
  console.log(`CV generado: ${out}`);
} finally {
  rmSync(workDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
