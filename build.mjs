// Builds docs/index.html (English) and docs/it/index.html (Italian).
// Usage: node build.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { projects, text, upcoming } from './src/content.mjs';
import { scenes } from './src/scenes.mjs';

const site = 'https://gxware.org';
const template = readFileSync(new URL('./src/template.html', import.meta.url), 'utf8');
const attr = s => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;');

function head(lang, t, root) {
  const url = site + t.path, image = `${site}/img/${t.image}`;
  const meta = (key, name, value) => `<meta ${key}="${name}" content="${attr(value)}">`;
  return [
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<title>${attr(t.title)}</title>`,
    meta('name', 'description', t.description),
    `<link rel="canonical" href="${url}">`,
    ...['en', 'it'].map(l => `<link rel="alternate" hreflang="${l}" href="${site}${text[l].path}">`),
    `<link rel="alternate" hreflang="x-default" href="${site}/">`,
    meta('name', 'theme-color', '#0b0f1f'),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', 'GxWare'),
    meta('property', 'og:locale', t.locale),
    meta('property', 'og:locale:alternate', text[t.other].locale),
    meta('property', 'og:url', url),
    meta('property', 'og:title', t.title),
    meta('property', 'og:description', t.description),
    meta('property', 'og:image', image),
    meta('property', 'og:image:type', 'image/png'),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', t.imageAlt),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', t.title),
    meta('name', 'twitter:description', t.description),
    meta('name', 'twitter:image', image),
    meta('name', 'twitter:image:alt', t.imageAlt),
    `<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">`,
    `<link rel="icon" href="${root}favicon.png" type="image/png" sizes="96x96">`,
    `<link rel="apple-touch-icon" href="${root}apple-touch-icon.png">`,
    ...['tektur-700', 'ubuntu-700'].map(f => `<link rel="preload" href="${root}fonts/${f}.woff2" as="font" type="font/woff2" crossorigin>`),
    `<script>document.documentElement.classList.add('js')</script>`,
  ].join('\n');
}

const deck = [...projects, ...upcoming];
const link = (p, lang) => typeof p.url === 'string' ? p.url : p.url[lang];

function card(p, i, lang, t, root) {
  const c = p[lang], a = i - (deck.length - 1) / 2, soon = i >= projects.length;
  return `<li${p.hot ? ' class="hot"' : soon ? ' class="soon"' : ''} style="--a:${a};--b:${Math.abs(a)};--k:${p.frame};--p:${p.paper}"><button class="card" aria-label="${attr(c.name)}"><span class="face front"><span class="nm">${c.name}</span>${p.hot ? `<span class="tag">${t.hot}</span>` : ''}`
    + `<svg class="art" viewBox="0 4 320 192" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${scenes[p.id]}</svg>`
    + `<span class="type"><span>${c.type}</span><span>${p.licence ?? ''}</span></span>`
    + `<span class="txt">${c.a.map(([b, s]) => `<span><b>${b}.</b> ${s}</span>`).join('')}<span class="riv"><b>${t.beats}</b> ${c.beats}.</span></span>`
    + `<span class="need"><span>${t.needs} ${c.needs}</span><span class="num">${String(i + 1).padStart(3, '0')}/${soon ? '???' : String(projects.length).padStart(3, '0')}</span></span><span class="shine"></span></span>`
    + `<span class="face back">${soon ? '' : `<img src="${root}img/cards/${p.id}.jpg" alt="" width="640" loading="lazy" draggable="false">`}</span></button></li>`;
}

for (const lang of ['en', 'it']) {
  const t = text[lang], langdir = t.path.slice(1), root = langdir ? '../' : './';
  const paragraphs = list => list.map(p => `<p>${p}</p>`).join('');
  const values = {
    ...t, lang, root, langdir,
    head: head(lang, t, root),
    otherhref: root + text[t.other].path.slice(1),
    'ui.deal': t.ui.deal, 'ui.go': t.ui.go, 'ui.flip': t.ui.flip,
    ui: JSON.stringify(t.ui),
    data: JSON.stringify(deck.map(p => ({ n: p[lang].name, u: link(p, lang), c: p.table, ...(p.gallery && { g: 1 }), ...(p.hot && { hot: 1 }), ...(upcoming.includes(p) && { s: 1 }) }))),
    cards: deck.map((p, i) => card(p, i, lang, t, root)).join('\n'),
    links: projects.map(p => `<li><a href="${link(p, lang)}">${p[lang].name}</a></li>`).join(''),
    aboutText: paragraphs(t.aboutText), legal: paragraphs(t.legal),
  };
  const html = template.replace(/\{\{([\w.]+)\}\}/g, (_, key) => {
    if (typeof values[key] !== 'string') throw new Error(`Missing text "${key}" (${lang})`);
    return values[key];
  });
  const dir = new URL(`./docs/${langdir}`, import.meta.url);
  mkdirSync(dir, { recursive: true });
  writeFileSync(new URL('index.html', dir), html);
  console.log(`docs/${langdir}index.html  ${(html.length / 1024).toFixed(0)} KB`);
}
