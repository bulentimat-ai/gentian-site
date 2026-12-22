import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const IMAGES = JSON.parse(readFileSync(join(import.meta.dirname, 'images.json'), 'utf8'));
export const PHOTOS = JSON.parse(readFileSync(join(import.meta.dirname, 'photos.json'), 'utf8'));
export const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

/** A picture in AVIF with WebP behind it, at the sizes tools/images.mjs made. */
export function pic(name, { alt, sizes, eager = false, cls = '' }) {
  const i = IMAGES[name];
  if (!i) throw new Error(`No picture called ${name}`);
  if (alt === undefined) throw new Error(`${name} needs alt text (empty when it is decoration)`);
  const set = (t) => i.widths.map((w) => `/img/${name}-${w}.${t} ${w}w`).join(', ');
  const mid = i.widths[Math.min(1, i.widths.length - 1)];
  return `<picture${cls ? ` class="${cls}"` : ''}><source type="image/avif" srcset="${set('avif')}" sizes="${sizes}"><img src="/img/${name}-${mid}.webp" srcset="${set('webp')}" sizes="${sizes}" width="${i.w}" height="${i.h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"></picture>`;
}

const STATUS = `<svg viewBox="0 0 66 12" aria-hidden="true"><path d="M0 8h3v4H0zM5 6h3v6H5zM10 3h3v9h-3zM15 0h3v12h-3zM31.500 2.200c2.300 0 4.400.9 6 2.400l1.200-1.300A10.300 10.300 0 0 0 31.500.4c-2.800 0-5.300 1.100-7.200 2.900l1.200 1.300a8.600 8.600 0 0 1 6-2.400zm0 3.700c1.300 0 2.500.5 3.400 1.300l1.200-1.300a6.700 6.700 0 0 0-9.200 0l1.200 1.300c.9-.8 2.100-1.300 3.400-1.300zm2 2.900-2 2.200-2-2.200a2.900 2.900 0 0 1 4 0z"/><rect x="44.600" y=".6" width="18" height="10.800" rx="3" fill="none" stroke="currentColor" stroke-opacity=".5"/><path d="M64 4v4c.8-.3 1.300-1.100 1.300-2S64.800 4.300 64 4z" opacity=".5"/><rect x="46.200" y="2.200" width="14.800" height="7.600" rx="1.600"/></svg>`;

/** The app's screen in a phone. `light`: white status bar, for screens that start with a photograph or a red band. */
export const phone = (screen, alt, { sizes = '(max-width: 700px) 62vw, 300px', eager, light, cls = '' } = {}) =>
  `<div class="phone${light ? ' phone-light' : ''}${cls ? ` ${cls}` : ''}"><div class="phone-screen">${pic(`screen-${screen}`, { alt, sizes, eager })}<div class="phone-status" aria-hidden="true"><b>9:41</b><i></i>${STATUS}</div></div></div>`;

const PATHS = {
  // Lucide icons (ISC licence), the set the app uses.
  check: '<path d="M20 6 9 17l-5-5"/>',
  arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  right: '<path d="m9 18 6-6-6-6"/>',
  play: '<path d="M7 4.500v15l12-7.500z" fill="currentColor"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  book: '<path d="M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.500a3.500 3.500 0 0 0 0-7h-11a3.500 3.500 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
  calendar: '<path d="M8 2v4M16 2v4M3 10h18"/><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>',
  sun: '<path d="M12 2v2M4.930 4.930l1.410 1.410M20 12h2M19.070 4.930l-1.410 1.410M15.950 12.650a4 4 0 0 0-5.930-4.130M13 22H7a5 5 0 1 1 4.900-6H13a3 3 0 0 1 0 6z"/>',
  town: '<path d="M10 12h4M10 8h4M14 21v-3a2 2 0 0 0-4 0v3M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/>',
  download: '<path d="M12 17V3M6 11l6 6 6-6M19 21H5"/>',
  phone: '<path d="M22 16.920v3a2 2 0 0 1-2.180 2 19.790 19.790 0 0 1-8.630-3.070 19.500 19.500 0 0 1-6-6A19.790 19.790 0 0 1 2.120 4.180 2 2 0 0 1 4.110 2h3a2 2 0 0 1 2 1.720c.127.960.361 1.903.7 2.810a2 2 0 0 1-.45 2.110L8.090 9.910a16 16 0 0 0 6 6l1.270-1.270a2 2 0 0 1 2.110-.45c.907.339 1.850.573 2.810.7A2 2 0 0 1 22 16.920z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
};
export const icon = (name, cls = '') => `<svg class="icon${cls ? ` ${cls}` : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS[name]}</svg>`;

export const checks = (items) => `<ul class="checks">${items.map((x) => `<li>${icon('check')}<span>${x}</span></li>`).join('')}</ul>`;

/** A table that turns into cards on a phone. The first cell of a row is its heading. */
export const table = (label, head, rows) => `<div class="scroll" role="region" aria-label="${label}" tabindex="0"><table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([a, ...r]) => `<tr><th scope="row">${a}</th>${r.map((x, i) => `<td data-label="${head[i + 1]}">${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
