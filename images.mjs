// Renders the social images and the PNG icons with headless Chrome.
// Run it after build.mjs when a card, the artwork or the headline changes.
// Usage: node images.mjs   (set CHROME to use another Chromium binary)
import { execFile } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { text } from './src/content.mjs';

const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const docs = fileURLToPath(new URL('./docs/', import.meta.url));
const tmp = mkdtempSync(join(tmpdir(), 'gxware-'));

const shoot = (name, html, w, h) => new Promise((done, fail) => {
  const page = join(tmp, name.replace(/\W/g, '-') + '.html');
  writeFileSync(page, html);
  execFile(chrome, ['--headless=new', `--user-data-dir=${page}-profile`, '--allow-file-access-from-files', '--hide-scrollbars', '--default-background-color=00000000',
    '--force-device-scale-factor=1', '--virtual-time-budget=3000', `--window-size=${w},${h}`, `--screenshot=${join(docs, name)}`, pathToFileURL(page).href],
  { timeout: 40000 }, error => error ? fail(error) : (console.log(`docs/${name}  ${w}x${h}`), done()));
});

function social(lang) {
  const t = text[lang], css = `<style>
html{overflow:hidden}*{animation:none!important;transition:none!important}
:root{--w:178px;--big:1.2;--shift:292px}
.stage{width:1200px;height:630px;min-height:0}
.scene,.fan{transform:translateX(var(--shift))}
header,.deck,.all,.say,.row,footer,.toys,.far,.far2,.rack,.scene:not(.nerd){display:none!important}
.og{position:absolute;inset:44px auto 40px 56px;width:480px;z-index:9;display:flex;flex-direction:column}
.og .logo{font-size:44px}.og h2{font:700 54px/1.12 Ubuntu,sans-serif;margin:auto 0 26px;letter-spacing:-.015em}.og h2 span{color:#ffd35c;display:block}
.og ul{list-style:none;padding:0;font:400 23px/1.3 Ubuntu,sans-serif}.og li+li{margin-top:13px}.og li{padding-left:28px;position:relative}
.og li::before{content:"";position:absolute;left:0;top:.33em;width:11px;height:15px;border-radius:2px;background:#ffd35c;rotate:12deg}
.og p{font:500 25px/1 Ubuntu,sans-serif;margin-top:auto}</style>`;
  const panel = `<div class="og"><span class="logo">GxWare</span><h2>${t.og.headline}<span>${t.og.accent}</span></h2><ul>${t.og.points.map(p => `<li>${p}</li>`).join('')}</ul><p>gxware.org${lang === 'it' ? '/it' : ''}</p></div>`;
  // five cards in hand, Tikka Masala in front
  const pose = `hand=[0,1,3,4,7];pick(3);pile();document.body.style.setProperty('--gx','72%');`;
  let html = readFileSync(join(docs, t.path, 'index.html'), 'utf8');
  html = html.replace('<head>', `<head><base href="${pathToFileURL(join(docs, t.path, 'x')).href}">`).replace('</head>', css + '</head>').replace('<div class="stage">', '<div class="stage">' + panel);
  html = html.replace('if(!calm)setTimeout(roll,2500);', pose);
  return shoot(`img/${t.image}`, html, 1200, 630);
}

const svg = readFileSync(join(docs, 'favicon.svg'), 'utf8');
const icon = (name, size, square) => shoot(name, `<body style="margin:0">${(square ? svg.replace('rx="56"', '') : svg).replace('<svg ', `<svg width="${size}" height="${size}" style="display:block" `)}`, size, size);

await Promise.all([social('en'), social('it')]);
await Promise.all([icon('favicon.png', 96), icon('apple-touch-icon.png', 180, true)]);
