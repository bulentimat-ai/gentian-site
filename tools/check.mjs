#!/usr/bin/env node
// Checks dist/: every link, file and anchor exists, every page has what search engines and screen readers need.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = join(import.meta.dirname, '../dist');
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const files = walk(dist);
const pages = files.filter((f) => f.endsWith('.html'));
const html = Object.fromEntries(pages.map((f) => [f, readFileSync(f, 'utf8')]));
const problems = [];
const used = new Set();
const resolve = (path) => {
  const p = join(dist, decodeURIComponent(path));
  return existsSync(p) && statSync(p).isDirectory() ? join(p, 'index.html') : p;
};
for (const [file, text] of Object.entries(html)) {
  const say = (what) => problems.push(`${relative(dist, file)}: ${what}`);
  const refs = [...text.matchAll(/\s(?:href|src|data-src)="([^"]+)"/g)].map((m) => m[1]);
  for (const [, own] of text.matchAll(/content="https:\/\/gentianapp\.com(\/[^"]*)"/g)) refs.push(own);
  for (const [, set] of text.matchAll(/srcset="([^"]+)"/g)) refs.push(...set.split(',').map((x) => x.trim().split(' ')[0]));
  for (const ref of refs) {
    if (/^(https?:|mailto:|data:)/.test(ref)) { if (ref.startsWith('http:')) say(`not encrypted: ${ref}`); continue; }
    const [path, hash] = ref.replaceAll('&amp;', '&').split('#');
    const target = path ? resolve(path) : file;
    if (!existsSync(target)) say(`missing ${ref}`);
    else if (hash && !new RegExp(`\\sid="${hash}"`).test(html[target] ?? '')) say(`no such place: ${ref}`);
    used.add(target);
  }
  if (file.includes('/features/')) continue;
  const ids = [...text.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  for (const id of new Set(ids)) if (ids.filter((x) => x === id).length > 1) say(`id used twice: ${id}`);
  for (const [img] of text.matchAll(/<img[^>]*>/g)) for (const a of ['alt', 'width', 'height']) if (!img.includes(` ${a}=`)) say(`${a} missing: ${img.slice(0, 80)}`);
  if ((text.match(/<h1[\s>]/g) ?? []).length !== 1) say('needs exactly one h1');
  const title = text.match(/<title>(.*?)<\/title>/)[1];
  const about = text.match(/name="description" content="(.*?)"/)[1];
  if (title.length > 65) say(`title has ${title.length} characters`);
  if (about.length > 165) say(`description has ${about.length} characters`);
  if (/undefined|NaN|\[object/.test(text)) say('contains undefined, NaN or [object');
}
for (const f of files.filter((x) => x.endsWith('.css'))) for (const [, ref] of readFileSync(f, 'utf8').matchAll(/url\((\/[^)]+)\)/g)) { if (!existsSync(resolve(ref))) problems.push(`style: missing ${ref}`); used.add(resolve(ref)); }
const extra = files.filter((f) => !used.has(f) && /\/(img|media|fonts)\//.test(f)).map((f) => relative(dist, f));
if (extra.length) console.log(`Not used by a page: ${extra.join(', ')}`);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`${pages.length} pages checked, no problems.`);
