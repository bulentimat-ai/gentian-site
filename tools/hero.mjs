#!/usr/bin/env node
// The opening picture: Melchsee-Frutt by Stan45 (public domain), with its blue sky continued upwards so the words
// stand on sky. Nothing in the landscape is changed. Also makes the icons.
// usage: node tools/hero.mjs <melchsee-frutt.jpg> <gentian/lens.png> <folder with node_modules/sharp> [icons]
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';

const [src, mark, npm, only] = process.argv.slice(2);
const sharp = createRequire(resolve(npm, 'x.js'))('sharp');
const out = (f) => join(import.meta.dirname, '../static', f);

/** A piece of the photograph `left`…`left + width` wide, with `sky` more pixels above it. */
async function withSky(left, width, sky) {
  const meta = await sharp(src).metadata();
  const piece = await sharp(src).extract({ left, top: 0, width, height: meta.height }).toBuffer();
  // The first rows of sky, blurred along the picture, are the colours the new sky starts from.
  const { data, info } = await sharp(piece).extract({ left: 0, top: 0, width, height: 40 }).resize(width, 1, { fit: 'fill' }).blur(60).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const top = [22, 46, 92];
  const H = sky + 60;
  const buf = Buffer.alloc(width * H * 4);
  for (let y = 0; y < H; y++) {
    const t = Math.max(0, 1 - y / sky) ** 1.15;
    const a = y < sky ? 255 : Math.round(255 * (1 - (y - sky) / 60));
    for (let x = 0; x < width; x++) {
      const o = (y * width + x) * 4;
      const grain = (Math.random() - 0.5) * 5;
      for (let c = 0; c < 3; c++) buf[o + c] = Math.max(0, Math.min(255, data[x * info.channels + c] * (1 - t) + top[c] * t + grain));
      buf[o + 3] = a;
    }
  }
  return sharp({ create: { width, height: meta.height + sky, channels: 3, background: '#163' } })
    .composite([{ input: piece, left: 0, top: sky }, { input: buf, raw: { width, height: H, channels: 4 }, left: 0, top: 0 }]).png().toBuffer();
}

const all = !only;
if (all) {
const wide = await withSky(300, 2224, 650);
for (const w of [1280, 1920, 2224]) {
  await sharp(wide).resize({ width: w }).avif({ quality: 55, effort: 4 }).toFile(out(`img/hero-${w}.avif`));
  await sharp(wide).resize({ width: w }).webp({ quality: 76 }).toFile(out(`img/hero-${w}.webp`));
}
}
if (all || only === 'tall') {
const tall = await withSky(1400, 1000, 1450);
for (const w of [600, 1000]) {
  await sharp(tall).resize({ width: w }).avif({ quality: 52, effort: 4 }).toFile(out(`img/hero-tall-${w}.avif`));
  await sharp(tall).resize({ width: w }).webp({ quality: 74 }).toFile(out(`img/hero-tall-${w}.webp`));
}
}
// The app's own mark has round corners already; a touch icon must be opaque, so its corners get the mark's colour.
const icon = (w) => sharp(mark).resize(w, w);
for (const w of [96, 192]) await icon(w).png({ compressionLevel: 9 }).toFile(out(`img/icon-${w}.png`));
await icon(180).flatten({ background: '#5B5EC9' }).png({ compressionLevel: 9 }).toFile(out('img/apple-touch-icon.png'));
const small = await icon(32).png().toBuffer();
const head = Buffer.alloc(22);
head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4); head[6] = 32; head[7] = 32; head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12); head.writeUInt32LE(small.length, 14); head.writeUInt32LE(22, 18);
writeFileSync(out('favicon.ico'), Buffer.concat([head, small]));
