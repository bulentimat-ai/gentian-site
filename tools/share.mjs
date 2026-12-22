#!/usr/bin/env node
// Takes the picture shown when the site is shared (1200 × 630). usage: node tools/share.mjs, after a build, with Playwright installed.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(import.meta.dirname, '..');
const data = (f, t) => `data:${t};base64,${readFileSync(join(root, 'static', f)).toString('base64')}`;
const { phone } = await import('../src/ui.mjs');
const css = readFileSync(join(root, 'src/site.css'), 'utf8').replace(/url\(\/(fonts\/[^)]+)\)/g, (_, f) => `url(${data(f, 'font/woff2')})`);
const shot = (id, cls = '') => phone(id, '', { cls }).replace(/<source[^>]*>/g, '').replace(/srcset="[^"]*"/, '').replace(/src="[^"]*"/, `src="${data(`img/screen-${id}-720.webp`, 'image/webp')}"`).replace('loading="lazy"', '');
const html = `<!doctype html><meta charset="utf-8"><style>${css}
body{width:1200px;height:630px;overflow:hidden;color:#fff;background:#173564}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 78%}
.shade{position:absolute;inset:0;background:linear-gradient(90deg,#0a1f36c4,#0a1f3666 52%,#0a1f3600 75%)}
.t{position:absolute;left:72px;top:0;height:100%;width:640px;display:flex;flex-direction:column;justify-content:center}
.b{display:flex;align-items:center;gap:18px;font:600 34px/1 var(--display);margin-bottom:34px}.b img{width:64px}
h1{font-size:88px;line-height:.98}p{font-size:27px;line-height:1.4;margin-top:26px}
.phone{position:absolute;max-width:none}</style>
<body><img class="bg" src="${data('img/hero-1920.webp', 'image/webp')}"><div class="shade"></div>
<div class="t"><div class="b"><img src="${data('img/icon-192.png', 'image/png')}">Gentian</div><h1>Switzerland, place&nbsp;by&nbsp;place.</h1><p>The travel guide for iPhone and iPad.<br>700 places on one map.</p></div>
<div style="position:absolute;left:760px;top:150px;width:236px">${shot('passport')}</div><div style="position:absolute;left:886px;top:56px;width:262px">${shot('map')}</div></body>`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);
await page.screenshot({ path: join(root, 'static/img/share.jpg'), type: 'jpeg', quality: 86 });
await browser.close();
