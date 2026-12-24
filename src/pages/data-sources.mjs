import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { doc } from '../layout.mjs';
import { SITE } from '../site.mjs';
import { esc, PHOTOS, table } from '../ui.mjs';

const MORE = JSON.parse(readFileSync(join(import.meta.dirname, '../sources.json'), 'utf8'));
const link = (url, text) => `<a href="${esc(url)}" rel="noopener">${text}</a>`;

const licence = (p) => (p.licenseUrl ? link(p.licenseUrl, p.license) : p.license);
const photo = (p) => p.author
  ? [link(p.sourceUrl, esc(p.file.replace(/\.(jpe?g|png|tiff?)$/i, '').replaceAll('_', ' '))), esc(p.author.replace(/ \(http.*\)/, '')), licence(p), p.where.join(', ')]
  : ['Oeschinensee', 'Provided by the photographer for Gentian', 'Used with permission', p.where.join(', ')];

export default {
  path: '/data-sources/',
  title: 'About & sources · Gentian',
  description: 'Who makes Gentian, and where its maps, timetables, forecasts, public data and photographs come from, with their licences.',
  body: doc({
    title: 'About &amp; sources', lead: 'Who makes Gentian, and where its information and pictures come from.',
    sections: [
      ['about', 'About Gentian', `<p>Gentian is a travel guide to Switzerland for iPhone and iPad, made for visitors who explore by train, by boat and on foot. It is developed and published by Bülent İmat, an independent developer.</p>
        <ul><li><strong>The places:</strong> we choose and rank the 700 places ourselves. No place, operator or tourism organisation pays to be listed.</li><li><strong>The business:</strong> the app is free to download and paid for by optional Premium. It has no advertising.</li><li><strong>The limits:</strong> it is a guide, not a navigation device and not an official source. Check times and conditions on site.</li></ul>
        <p>See also the <a href="/privacy/">Privacy Policy</a>, the <a href="/terms/">Terms of Use</a> and <a href="/contact/">Contact</a>.</p>`],
      ['maps', 'Maps, timetables and weather', `<p>Gentian is independent. None of the organisations on this page has commissioned, checked or endorsed it. Their data stays under their own terms.</p>${table('Main data sources', ['Source', 'Used for', 'Licence and credit'], [
        [link('https://www.geo.admin.ch/en/general-terms-of-use-fsdi', 'swisstopo, Federal Office of Topography'), 'Maps, aerial pictures, the base of Gentian Relief, borders, search for addresses and places', 'Free use with credit: © swisstopo'],
        [link('https://transport.opendata.ch', 'opentransportdata.swiss via transport.opendata.ch'), 'Connections, stops and named places', 'Open data. Timetable data: opentransportdata.swiss'],
        [link('https://open-meteo.com/en/terms', 'Open-Meteo'), 'Weather forecasts, through the Gentian weather relay and with a commercial subscription', 'Data CC BY 4.0. Weather data by Open-Meteo.com'],
        [link('https://github.com/tilezen/joerd/blob/master/docs/attribution.md', 'Terrain Tiles, Mapzen (Tilezen Joerd)'), 'Heights behind the shading of Gentian Relief', 'Open data. Mapzen, EU-DEM © Copernicus and others, listed by the project'],
        [link('https://commons.wikimedia.org', 'Wikimedia Commons'), 'Photographs of places', 'A licence for each picture: public domain, CC0, CC BY or CC BY-SA'],
      ])}`],
      ['public', 'Further public data', `<p>Smaller parts of the app use these sources. The app shows each source where its data appears.</p>${table('Further public data', ['Source', 'Used for', 'Licence and credit'], MORE.map((s) => [link(s.url, esc(s.name)), esc(s.use), esc(s.licence)]))}`],
      ['photos', 'Photographs on this website and the App Store', `<p>These photographs appear on this website, in the pictured app screens, in the film, or in Gentian’s pictures and films on the App Store. They are resized and cropped and otherwise unchanged. The sky of the opening photograph has been continued upwards to make room for the words; the landscape is unchanged. Pictures under a CC BY-SA licence stay under that licence.</p>${table('Photographs on this website and the App Store', ['Photograph', 'Author', 'Licence', 'Where'], PHOTOS.map(photo))}<p>The app lists the credits of all its photographs under Settings, Photo credits. Is a credit wrong? Please write to <a href="mailto:${SITE.info}">${SITE.info}</a>.</p>`],
      ['art', 'Illustrations and marks', '<p>The town, train, steamer, suitcase and flowers on this website are drawn for Gentian in code. The stamps and the Passport design belong to Gentian. App Store, iPhone, iPad and Apple are trademarks of Apple Inc.</p>'],
      ['software', 'Software and typefaces', '<p>The app is built with open-source software, among it React Native and Expo (MIT), Leaflet (BSD-2-Clause) and Lucide icons (ISC). The full list is in the app under Settings, Open-source licences.</p><p>This website uses the typefaces <a href="/fonts/Jost-OFL.txt">Jost</a> and <a href="/fonts/Inter-OFL.txt">Inter</a> (both SIL Open Font License 1.1) and Lucide icons (ISC).</p>'],
    ],
  }),
};
