import { createHash } from 'node:crypto';

import { NAV, SITE } from './site.mjs';
import { esc, icon } from './ui.mjs';

export const badge = (cls = '') => `<a class="store${cls ? ` ${cls}` : ''}" href="${SITE.appStore}" target="_blank" rel="noopener"><img src="/img/app-store.svg" width="180" height="60" alt="Download Gentian on the App Store (opens in a new tab)"></a>`;

const brand = (tag = '') => `<a class="brand" href="/"${tag}><img src="/img/icon-96.png" width="36" height="36" alt="">${SITE.name}<span class="sr">, home</span></a>`;

/**
 * The strip above the header that offers the app, on iPhone and iPad only: there is no app for other devices.
 * It is decided before the page is drawn, so nothing jumps. Closing it lasts until the tab is closed.
 */
const EARLY = `(function(){try{var n=navigator,i=/iPhone|iPad|iPod/.test(n.userAgent)||/Macintosh/.test(n.userAgent)&&n.maxTouchPoints>1;if(i&&!sessionStorage.getItem('get-app-closed'))document.documentElement.classList.add('get-app')}catch(e){}})()`;
const EARLY_HASH = createHash('sha256').update(EARLY).digest('base64');
const getApp = `<aside class="get" data-get aria-label="Get the app">
  <button type="button" class="get-close" data-get-close aria-label="Close">${icon('close')}</button>
  <img src="/img/icon-96.png" width="52" height="52" alt="">
  <p><strong>${SITE.name}</strong><span>Free on the App Store</span></p>
  <a href="${SITE.appStore}">Get app</a>
</aside>`;

const links = (path) => NAV.map(([href, label]) => `<li><a href="${href}"${href === path ? ' aria-current="page"' : ''}>${label}</a></li>`).join('');

/** One whole page. `path` ends with a slash; `404` has none and is not indexed. */
export function layout({ path, title, description, body, home = false, head = '' }, { css, js }) {
  const url = SITE.url + path;
  const share = `${SITE.url}/img/share.jpg`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'sha256-${EARLY_HASH}'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; form-action 'none'">
<script>${EARLY}</script>
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${path === '/404' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta name="theme-color" content="#0E2A47">
<meta name="color-scheme" content="light">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE.full}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
${path === '/404' ? '' : `<meta property="og:url" content="${url}">`}
<meta property="og:image" content="${share}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Gentian on an iPhone beside a mountain lake, with the words: Switzerland, place by place">
<meta property="og:locale" content="en_GB">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" type="image/png" sizes="96x96" href="/img/icon-96.png">
<link rel="icon" type="image/png" sizes="192x192" href="/img/icon-192.png">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<link rel="preload" href="/fonts/jost-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${css}">
${head}<script type="module" src="${js}"></script>
</head>
<body class="${home ? 'home' : 'inner'}">
<a class="skip" href="#main">Skip to content</a>
${getApp}
<header class="top" data-top>
  <div class="wrap top-row">
    ${brand(home ? ' aria-current="page"' : '')}
    <nav class="nav" aria-label="Main"><ul>${links(path)}</ul></nav>
    <a class="btn btn-small" href="${SITE.appStore}" target="_blank" rel="noopener">Download<span class="sr"> on the App Store (opens in a new tab)</span></a>
    <details class="menu" data-menu><summary><span class="sr">Menu</span>${icon('menu', 'menu-open')}${icon('close', 'menu-close')}</summary>
      <nav aria-label="Menu"><ul>${links(path)}<li><a href="/privacy/">Privacy</a></li><li><a href="/terms/">Terms</a></li></ul></nav></details>
  </div>
</header>
<main id="main" tabindex="-1">
${body}
</main>
<footer class="foot">
  <div class="wrap foot-row">
    <div class="foot-about">${brand()}
      <p>An independent travel guide to Switzerland for iPhone and iPad.</p>
      <p>Not affiliated with SBB, swisstopo, MeteoSwiss, Rega, Switzerland Tourism or any operator.</p></div>
    <nav aria-label="App"><h2>App</h2><ul><li><a href="/#premium">Premium</a></li><li><a href="/#features">Features</a></li><li><a href="/#inside">App screens</a></li><li><a href="/support/">Support and FAQ</a></li><li><a href="/contact/">Contact</a></li></ul></nav>
    <nav aria-label="Legal"><h2>Legal</h2><ul><li><a href="/privacy/">Privacy Policy</a></li><li><a href="/terms/">Terms of Use</a></li><li><a href="/data-sources/">Data sources and photo credits</a></li></ul></nav>
  </div>
  <div class="wrap foot-small"><p>© 2026 Bülent İmat. Map data © swisstopo. Opening photograph: Stan45, public domain. App Store, iPhone and iPad are trademarks of Apple Inc.</p></div>
</footer>
</body>
</html>
`;
}

/** A page of text with its contents beside it. `sections`: [id, title, html]. */
export const doc = ({ title, lead, note = '', sections }) => `
<div class="page-head"><div class="wrap"><h1>${title}</h1><p>${lead}</p></div></div>
<div class="wrap doc">
  <nav class="toc" aria-label="On this page"><h2>On this page</h2><ul>${sections.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ul></nav>
  <div class="prose">${note}${sections.map(([id, t, html]) => `<section id="${id}"><h2>${t}</h2>${html}</section>`).join('\n')}</div>
</div>`;
