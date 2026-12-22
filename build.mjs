#!/usr/bin/env node
// Builds the website into dist/. No packages needed. usage: node build.mjs
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

import { layout } from './src/layout.mjs';
import contact from './src/pages/contact.mjs';
import dataSources from './src/pages/data-sources.mjs';
import home from './src/pages/home.mjs';
import notFound from './src/pages/not-found.mjs';
import privacy from './src/pages/privacy.mjs';
import support from './src/pages/support.mjs';
import terms from './src/pages/terms.mjs';
import { SITE } from './src/site.mjs';

const root = import.meta.dirname;
const dist = join(root, 'dist');
const put = (file, text) => {
  mkdirSync(dirname(join(dist, file)), { recursive: true });
  writeFileSync(join(dist, file), text);
};

rmSync(dist, { recursive: true, force: true });
cpSync(join(root, 'static'), dist, { recursive: true });

/** Styles and script carry a fingerprint, so a new version is never mixed with an old copy in the browser. */
const asset = (name, tidy) => {
  const text = tidy(readFileSync(join(root, 'src', name), 'utf8'));
  const [base, ext] = name.split('.');
  const file = `assets/${base}.${createHash('sha256').update(text).digest('hex').slice(0, 10)}.${ext}`;
  put(file, text);
  return `/${file}`;
};
const css = asset('site.css', (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, ' ').replace(/ ?([{};,]) ?/g, '$1').trim());
const js = asset('site.js', (s) => s);

const pages = [home, support, contact, privacy, terms, dataSources];
for (const page of pages) put(`${page.path.slice(1)}index.html`, layout(page, { css, js }));
put('404.html', layout(notFound, { css, js }));
// Addresses of the earlier site that no longer have a page of their own.
put('features/index.html', `<!doctype html><html lang="en"><meta charset="utf-8"><title>Features · ${SITE.name}</title><link rel="canonical" href="${SITE.url}/"><meta http-equiv="refresh" content="0; url=/#features"><a href="/#features">Features</a></html>\n`);
put('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`);
put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${SITE.url}${p.path}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`Built ${pages.length + 2} pages into dist/`);
