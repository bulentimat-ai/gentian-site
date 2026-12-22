#!/usr/bin/env node
// Makes the pictures in static/img from the app's screenshots and photographs. Run by hand when a source changes; the
// results are committed, so the site itself builds without any package.
// usage: node tools/images.mjs <folder with captures> <gentian-app checkout> <folder with node_modules/sharp> [names]
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';

const [cap, app, npm, only] = process.argv.slice(2);
const sharp = createRequire(resolve(npm, 'x.js'))('sharp');
const out = join(import.meta.dirname, '../static/img');
mkdirSync(out, { recursive: true });
const wanted = (name) => !only || only.split(',').some((x) => name.startsWith(x));

/** name → [source, widths, crop as { width, height, position }] */
const phone = (id) => [join(cap, `phone-${id}.png`), [320, 480, 720]];
const photo = (id, w = 900, h = 1100, position = 'centre') => [join(app, `assets/photos/${id}.jpg`), [480, 900], { width: w, height: h, position }];
const jobs = {
  ...Object.fromEntries(['map', 'home', 'guide', 'programmes', 'towns', 'plan', 'ideas', 'weather', 'offline', 'passport', 'guides', 'sos'].map((id) => [`screen-${id}`, phone(id)])),
  'pad-map': [join(cap, 'pad-map.png'), [720, 1200, 1800]],
  'c-nature': photo('lauterbrunnen'),
  'c-heritage': photo('chillon'),
  'c-towns': photo('town-thun'),
  'c-journeys': photo('bernina-express', 900, 1100, 'right'),
  'c-museums': photo('visit-landes'),
  'c-food': photo('taste-fribourg'),
  'c-gems': photo('hg-talalpsee'),
};

const sizes = {};
for (const [name, [src, widths, crop]] of Object.entries(jobs)) {
  if (!wanted(name)) continue;
  let base = sharp(src);
  if (crop) {
    // As large a piece of the source as this shape allows: nothing is enlarged.
    const m = await base.metadata();
    const k = Math.min(1, m.width / crop.width, m.height / crop.height);
    base = sharp(await base.resize({ ...crop, width: Math.round(crop.width * k), height: Math.round(crop.height * k), fit: 'cover' }).png().toBuffer());
  }
  const { width, height } = await base.metadata();
  const use = widths.filter((w) => w <= width);
  for (const w of use) {
    const one = base.clone().resize({ width: w });
    await one.clone().avif({ quality: crop ? 52 : 58, effort: 5 }).toFile(join(out, `${name}-${w}.avif`));
    await one.clone().webp({ quality: crop ? 74 : 82 }).toFile(join(out, `${name}-${w}.webp`));
  }
  sizes[name] = { w: width, h: height, widths: use };
}
const list = join(import.meta.dirname, '../src/images.json');
mkdirSync(join(import.meta.dirname, '../src'), { recursive: true });
let known = {};
try { known = JSON.parse(readFileSync(list, 'utf8')); } catch { /* first run */ }
writeFileSync(list, JSON.stringify(Object.fromEntries(Object.entries({ ...known, ...sizes }).sort()), null, 1) + '\n');
console.log(Object.keys(sizes).join(' '));
