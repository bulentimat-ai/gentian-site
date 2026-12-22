#!/usr/bin/env node
// Draws the site's poster scenes as SVG from the app's own artwork (drawn in code for Gentian; no photograph).
// usage: node tools/art.mjs <gentian-app checkout>
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const { at, gentian, INK: C, meadow, steamer, suitcase, sun, town, train, trainWidth, viaduct, water } = await import(pathToFileURL(resolve(process.argv[2], 'app-store-assets/source/art.mjs')));
const out = join(import.meta.dirname, '../static/img');
mkdirSync(out, { recursive: true });

const scene = (name, w, h, body, recolour = {}) => {
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
  for (const [from, to] of Object.entries(recolour)) svg = svg.replaceAll(`"${from}"`, `"${to}"`);
  svg = svg.replace(/\s*\n\s*/g, '').replace(/(\d+\.\d{2})\d+/g, '$1');
  writeFileSync(join(out, `${name}.svg`), svg);
  console.log(name, svg.length);
};
const hill = (w, d, fill) => `<path d="${d}" fill="${fill}"/>`;

// A lake town under the morning sun.
scene('art-town', 1120, 1240, `<rect width="1120" height="1240" fill="#FFE2A0"/>` + at(610, 470, sun(190, '#FFEDC4')) +
  hill(1120, 'M0 800Q240 640 520 730T1120 640V1240H0Z', C.hill) + hill(1120, 'M620 860Q860 700 1120 730V1240H620Z', C.deepHill) +
  at(330, 905, town(), 0.66) + at(0, 1240, water(1120, 350, 0.55)) + at(70, 1030, steamer(), 0.62) +
  `<g transform="translate(700 960)">${meadow(420, 280, [[110, 70, 0.72], [300, -10, 0.95], [220, 120, 0.6]])}</g>`);

// Dusk over the viaduct. The lower edge is the colour of the section below it.
const NIGHT = { [C.stone]: '#5B6796', [C.deepStone]: '#47537F', [C.night]: '#0B1B36', [C.hill]: '#21396B', [C.deepHill]: '#182E58' };
scene('art-dusk', 2400, 760, `<rect width="2400" height="760" fill="#243C78"/>` + at(1560, 330, sun(120, '#2D4787')) +
  hill(2400, 'M0 470L180 330 300 400 520 180 640 300 760 240 980 430 1180 300 1330 390 1560 540V760H0Z', '#1C3264') +
  `<path d="M520 180L455 239 500 262 528 236 566 268 598 262Z" fill="#DCE6FA"/><path d="M180 330L143 359 172 371 196 350 226 362Z" fill="#C6D4F2"/>` +
  hill(2400, 'M1240 520L1460 380 1640 460 1880 210 2060 370 2180 310 2400 450V760H1240Z', '#1C3264') +
  `<path d="M1880 210L1812 281 1858 306 1890 274 1930 306 1966 286Z" fill="#DCE6FA"/>` +
  hill(2400, 'M0 560Q420 440 900 540T1700 520T2400 540V760H0Z', C.hill) + at(-60, 760, viaduct(2520, 250, 210)) +
  `<path d="M0 700Q500 640 1100 706T2400 680V760H0Z" fill="#0E2A47"/>`, NIGHT);
scene('art-train', trainWidth(3) + 10, 214, at(0, 212, train(3)));

// The closing picture: the steamer leaves over a blue evening lake.
scene('art-lake', 2400, 900, at(1400, 560, sun(150, '#3150D2')) +
  hill(2400, 'M640 700Q1160 540 1560 590T2400 480V900H640Z', '#1D37A3') + hill(2400, 'M1340 700Q1900 540 2400 590V900H1340Z', '#19308F') +
  at(0, 900, water(2400, 230, 0.7)) + at(1560, 738, steamer(), 0.72), { [C.lake]: '#1B4FB4', [C.deepLake]: '#163E96', [C.foam]: '#9DB4FF' });

// Everything stays in the traveller's own case.
scene('art-case', 1200, 860, `<ellipse cx="600" cy="808" rx="540" ry="26" fill="#0E2A47" opacity=".14"/>` + at(80, 800, suitcase(), 0.93));
scene('art-meadow', 900, 560, at(0, 140, meadow(900, 420, [[130, 170, 1], [330, 100, 1.25], [560, 70, 1.05], [770, 20, 1.35]])));
scene('mark-gentian', 220, 220, at(110, 116, gentian()));
