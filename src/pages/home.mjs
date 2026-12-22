import { badge } from '../layout.mjs';
import { SITE } from '../site.mjs';
import { checks, icon, phone, pic, PHOTOS } from '../ui.mjs';

const credit = (id) => {
  const p = PHOTOS.find((x) => x.id === id);
  return `Photo: ${p.author.replace(/ \(http.*\)/, '')} · ${p.license}`;
};

const hero = `
<section class="hero" aria-labelledby="hero-title">
  <picture class="hero-photo"><source media="(max-width: 700px)" type="image/avif" srcset="/img/hero-tall-600.avif 600w, /img/hero-tall-1000.avif 1000w" sizes="100vw"><source media="(max-width: 700px)" type="image/webp" srcset="/img/hero-tall-600.webp 600w, /img/hero-tall-1000.webp 1000w" sizes="100vw"><source type="image/avif" srcset="/img/hero-1280.avif 1280w, /img/hero-1920.avif 1920w, /img/hero-2224.avif 2224w" sizes="100vw"><img src="/img/hero-1920.webp" srcset="/img/hero-1280.webp 1280w, /img/hero-1920.webp 1920w, /img/hero-2224.webp 2224w" sizes="100vw" width="1920" height="1338" alt="Snow-topped mountains and green slopes mirrored in a still lake at Melchsee-Frutt" fetchpriority="high"></picture>
  <div class="wrap hero-row">
    <div class="hero-text">
      <p class="eyebrow">Gentian · Explore Switzerland</p>
      <h1 id="hero-title">Switzerland, place&nbsp;by&nbsp;place.</h1>
      <p class="lead">Lakes, old towns, mountain railways and quiet corners: 700&nbsp;places on one map, with ideas for your day and a stamp for every visit.</p>
      <div class="hero-cta">${badge()}<a class="btn btn-ghost" href="#features">See what is inside</a></div>
      <ul class="facts"><li>Free to download</li><li>iPhone and iPad</li><li>No account, no ads</li><li>14 languages</li></ul>
      <p class="rollout">These pages show the new version. It may reach your App Store a little later.</p>
    </div>
    <div class="hero-phones">${phone('passport', 'The Gentian Passport: 30 of 700 places visited, with recent stamps', { cls: 'phone-back', sizes: '260px' })}${phone('map', 'The Gentian map of the Bernese Oberland with places marked by collection', { eager: true, sizes: '(max-width: 700px) 60vw, 300px' })}</div>
  </div>
  <p class="photo-credit"><a href="/data-sources/#photos">Photo: Melchsee-Frutt · Stan45 · Public domain</a></p>
</section>`;

const intro = `
<section class="section intro" aria-labelledby="intro-title">
  <div class="wrap intro-row">
    <img class="intro-art" src="/img/art-town.svg" width="1120" height="1240" alt="" loading="lazy" data-reveal>
    <div data-reveal>
      <p class="eyebrow">Made for visitors</p>
      <h2 id="intro-title">One country. All&nbsp;of&nbsp;it.</h2>
      <p class="lead">Gentian is a travel guide for people who explore by train, by boat and on foot. Famous sights stand next to places that most visitors never hear about.</p>
      <dl class="stats">
        <div><dt>places to discover</dt><dd>700</dd></div>
        <div><dt>collections, 100 places each</dt><dd>7</dd></div>
        <div><dt>cantons, every one of them</dt><dd>26</dd></div>
        <div><dt>languages in the app</dt><dd>14</dd></div>
      </dl>
      <p class="small">Maps from <strong>swisstopo</strong>, timetables from <strong>opentransportdata.swiss</strong>, weather from <strong>Open-Meteo</strong>. <a href="/data-sources/">All data sources and licences</a></p>
    </div>
  </div>
</section>`;

const TOUR = [
  ['guides', 'book', 'Complete guides', 'guide', 'A full guide for every place.', 'Highlights, how to get there, the best season, how long to stay and what is nearby. Written for visitors, for all 700 places. Ten guides in each collection are free.', 'The guide to Oeschinensee with altitude, visiting time, season and today’s conditions'],
  ['programmes', 'calendar', 'Ready-made trips', 'programmes', 'Trips, ready to go.', 'Choose one of 16 themes, from a first visit to scenic trains, and one to fourteen days. Gentian lays out the days, and you can change every stop. The first day of each trip is free to read.', 'A ready-made five-day trip for a first visit, starting in Zürich'],
  ['planner', 'route', 'Trip Planner', 'plan', 'Your days, connected.', 'Put places on your days and see the trains, buses, boats and cable cars between them. Checklist, budget and notes stay with the trip, and a reminder tells you about the last way back.', 'A five-day trip called Lakes and mountains with preparation, passes, budget and notes'],
  ['weather', 'sun', 'Weather ideas', 'ideas', 'Follow the sun.', 'Pick a day and see where the sky should be clear, which summits may stand above the clouds and where to go when it rains.', 'Places sorted by clear hours on Saturday, led by Zermatt and St. Moritz'],
  ['towns', 'town', 'City tours', 'towns', 'An hour or a day in ten towns.', 'Walks through Zürich, Lucerne, Bern, Geneva and six more towns: short or long, for rain, with children, for culture or for photographs.', 'A tour of Zürich for two to three hours with its stops in order'],
  ['offline', 'download', 'Offline', 'offline', 'Packed for no signal.', 'Save guides and map areas before you leave the hotel. They open on the train, in the tunnel and at the top.', 'The library with seven guides saved for offline use'],
];

const tour = `
<section class="tour" id="premium" aria-labelledby="tour-title">
  <div class="dusk" aria-hidden="true"><img class="dusk-sky" src="/img/art-dusk.svg" width="2400" height="760" alt="" loading="lazy"><img class="dusk-train" src="/img/art-train.svg" width="1380" height="214" alt="" loading="lazy" data-train></div>
  <div class="wrap">
    <div class="head" data-reveal>
      <p class="eyebrow">Gentian Premium</p>
      <h2 id="tour-title">Plan less. See&nbsp;more.</h2>
      <p class="lead">Gentian is free to download. Premium opens every guide and does the planning with you. Choose a feature to see it in the app.</p>
    </div>
    <div class="tabs" data-tabs>
      <div class="tab-list">${TOUR.map(([id, i, label], n) => `<a class="tab" id="tab-${id}" href="#panel-${id}" data-tab${n ? '' : ' data-first'}><span class="tab-icon">${icon(i)}</span>${label}</a>`).join('')}</div>
      <div class="panels">${TOUR.map(([id, , label, screen, title, text, alt]) => `
        <div class="panel" id="panel-${id}" data-panel><div class="panel-text"><p class="eyebrow">${label}</p><h3>${title}</h3><p>${text}</p></div>${phone(screen, alt, { sizes: '(max-width: 700px) 62vw, 290px' })}</div>`).join('')}</div>
    </div>
    <p class="tour-more"><a class="btn btn-sun" href="#compare">Compare Free and Premium</a><span>One payment. No automatic renewal.</span></p>
  </div>
</section>`;

const features = `
<section class="section" id="features" aria-labelledby="features-title">
  <div class="wrap">
    <div class="head" data-reveal>
      <p class="eyebrow">Free for everyone</p>
      <h2 id="features-title">A good day starts with a&nbsp;good&nbsp;idea.</h2>
      <p class="lead">The map, the Passport, the weather, travel tips and every safety page are free.</p>
    </div>
    <div class="bento">
      <article class="tile tile-wide tile-map" data-reveal>
        <div class="tile-text"><p class="eyebrow">Gentian Relief</p><h3>All of Switzerland on one&nbsp;map.</h3>
        <p>A relief map drawn for travellers, with the seven collections in their own colours.</p>
        ${checks(['Filter by collection, canton, visiting time and places you have been', 'Search 700 places, or start from a suggestion such as castles or lakes', 'Switch to the national map or aerial pictures from swisstopo'])}</div>
        <div class="duo">${phone('map', 'Places on the relief map around Lake Thun and Lake Brienz')}${phone('guides', 'The Guides page with tools, safety and travel topics', { cls: 'phone-low' })}</div>
      </article>
      <article class="tile tile-half tile-today" data-reveal>
        <div class="tile-text"><p class="eyebrow">Discover</p><h3>A suggestion for today.</h3><p>Every day one place that fits the season, the weather and what you like. Short on time? Filter by half a day, indoors or by public transport.</p></div>
        ${phone('home', 'Discover with the suggestion of the day and quick filters', { light: true, cls: 'phone-cut' })}
      </article>
      <article class="tile tile-half tile-passport" data-reveal>
        <div class="tile-text"><p class="eyebrow">Gentian Passport</p><h3>Every visit earns a&nbsp;stamp.</h3><p>Mark a place as visited and its stamp lands in your Passport, with your date, your notes and your own photos. Collect cantons, regions and 18 badges.</p></div>
        ${phone('passport', 'The Passport with four recent stamps', { cls: 'phone-cut' })}
      </article>
      <article class="tile tile-wide tile-pad" data-reveal>
        <div class="tile-text"><p class="eyebrow">iPhone and iPad</p><h3>Plan on the big screen.</h3><p>On iPad the map and its places stand side by side. Spread out the country at breakfast, then take the iPhone along.</p></div>
        <div class="pad"><div class="pad-screen">${pic('pad-map', { alt: 'Gentian on iPad: a list of places next to the map of central Switzerland', sizes: '(max-width: 900px) 92vw, 760px' })}</div></div>
      </article>
      <article class="tile tile-half tile-weather" data-reveal>
        <div class="tile-text"><p class="eyebrow">Weather</p><h3>The weather up there, not down here.</h3><p>Forecasts for the height of each place, the next seven days, and webcams from the operators at 71 places.</p></div>
        ${phone('weather', 'Weather for Oeschinensee at 1,578 metres with a note about ice and snow', { cls: 'phone-cut' })}
      </article>
      <article class="tile tile-half tile-tips" data-reveal>
        <div class="tile-text"><p class="eyebrow">Good to know</p><h3>Tickets, luggage, first&nbsp;words.</h3><p>Seventeen short guides answer what visitors ask: which ticket to buy, where to leave the bag, what to tip and how to say hello.</p>
        ${checks(['Compare travel passes with the prices you enter', 'First words in German, French and Italian', 'Travelling with children or a dog'])}</div>
        <img class="tile-art" src="/img/art-meadow.svg" width="900" height="560" alt="" loading="lazy">
      </article>
    </div>
  </div>
</section>`;

const COLLECTIONS = [
  ['nature', 'Natural Wonders', 'lauterbrunnen', 'Lauterbrunnen Valley', 'Lakes, gorges, glaciers and waterfalls.', 'The Lauterbrunnen valley between steep cliffs with snowy peaks behind'],
  ['heritage', 'Culture & Heritage', 'chillon', 'Château de Chillon', 'Castles, abbeys and old bridges.', 'Chillon castle on Lake Geneva at dusk'],
  ['towns', 'Scenic Towns & Villages', 'town-thun', 'Thun', 'Old streets, squares and lakefronts.', 'The old town and castle of Thun above the river Aare'],
  ['journeys', 'Scenic Trains & Panoramic Journeys', 'bernina-express', 'Bernina Express', 'Railways, boats, cable cars and passes.', 'A red Bernina train beside the pale water of Lago Bianco'],
  ['museums', 'Museums & Unique Experiences', 'visit-landes', 'Swiss National Museum', 'From fine art to glass blowing.', 'The castle-like courtyard of the Swiss National Museum in Zürich'],
  ['food', 'Swiss Food & Culinary Experiences', 'taste-fribourg', 'Cuchaule, the saffron bread of Fribourg', 'Markets, cheese dairies and chocolate.', 'A large golden-brown cuchaule loaf beside heart-cut biscuits on a market stall'],
  ['gems', 'Hidden Gems', 'hg-talalpsee', 'Talalpsee', 'Quiet places away from the crowds.', 'Green slopes mirrored in the small lake Talalpsee'],
];

const collections = `
<section class="section collections" id="collections" aria-labelledby="collections-title">
  <div class="wrap head" data-reveal>
    <p class="eyebrow">Seven collections</p>
    <h2 id="collections-title">What do you travel for?</h2>
    <p class="lead">Each collection holds 100 places, chosen and ranked by us. It is an independent selection, not an official list.</p>
  </div>
  <ul class="gallery" data-gallery aria-label="Collections">${COLLECTIONS.map(([id, name, photo, place, text, alt], n) => `
    <li class="card${n === 0 ? ' is-open' : ''}" data-card style="--c:var(--c-${id})">${pic(`c-${id}`, { alt, sizes: '(max-width: 900px) 78vw, 560px' })}
      <div class="card-text"><h3>${name.replace('&', '&amp;')}</h3><div class="card-more"><p>${text}</p><p class="card-place">Pictured: ${place}<br>${credit(photo)}</p></div></div></li>`).join('')}
  </ul>
</section>`;

const before = `
<section class="before" id="before-you-go" aria-labelledby="before-title">
  <div class="wrap">
    <div class="head" data-reveal>
      <p class="eyebrow">Before you go</p>
      <h2 id="before-title">Calm, also when it&nbsp;matters.</h2>
      <p class="lead">Emergency numbers, your position and safety information are free and always one tap away.</p>
    </div>
    <div class="before-grid">
      <div class="note-card" data-reveal><h3>Help is one tap away</h3>
        <dl class="numbers"><div><dt>112</dt><dd>European emergency number</dd></div><div><dt>1414</dt><dd>Rega, Swiss Air-Rescue</dd></div><div><dt>144</dt><dd>Ambulance</dd></div><div><dt>117</dt><dd>Police</dd></div></dl>
        <p>The emergency page shows your position as coordinates, ready to read out or share. It opens your phone’s dialler. It never calls for you.</p></div>
      <div class="note-card" data-reveal><h3>Good to remember</h3>
        <ul class="dots"><li>Timetables, weather and opening times come from others and can change at short notice.</li><li>Check departures and the last way back with the operator on the day.</li><li>Gentian is a travel guide. It has no turn-by-turn navigation for hiking or cycling.</li><li>Official weather warnings are published by MeteoSwiss. The app links to them.</li></ul>
        <p><a href="/terms/">Terms of Use and safety information</a></p></div>
      <div class="before-phone" data-reveal>${phone('sos', 'The emergency page with the numbers 112 and 1414 and the current position', { light: true })}</div>
    </div>
  </div>
</section>`;

const privacy = `
<section class="section privacy" aria-labelledby="privacy-title">
  <div class="wrap privacy-row">
    <div data-reveal>
      <p class="eyebrow">Private by design</p>
      <h2 id="privacy-title">Your trip stays in&nbsp;your&nbsp;case.</h2>
      ${checks(['No account, no advertising, no tracking and no analytics.', 'Trips, notes, photos and visits stay on your iPhone or iPad.', 'Your position is used only when you allow it, and only while the app is open.'])}
      <p><a class="more" href="/privacy/">Read the Privacy Policy ${icon('arrow')}</a></p>
    </div>
    <img src="/img/art-case.svg" width="1200" height="860" alt="" loading="lazy" data-reveal>
  </div>
</section>`;

const SCREENS = [
  ['map', 'The map', 'Map of the Bernese Oberland with places'],
  ['guide', 'A guide', 'Guide to Oeschinensee'],
  ['home', 'Discover', 'Discover page with today’s suggestion', true],
  ['programmes', 'Ready-made trips', 'A five-day trip for a first visit'],
  ['plan', 'Your trip', 'Plan page with a five-day trip'],
  ['weather', 'Weather', 'Weather for Oeschinensee'],
  ['passport', 'Passport', 'Passport with recent stamps'],
  ['offline', 'Offline library', 'Library of saved guides'],
];
const inside = `
<section class="section inside" id="inside" aria-labelledby="inside-title">
  <div class="wrap inside-head">
    <div class="head" data-reveal><p class="eyebrow">App screens</p><h2 id="inside-title">Inside Gentian</h2><p class="lead">The new version, captured in December 2026 with live weather.</p></div>
    <div class="inside-tools"><button class="btn btn-line" type="button" data-film hidden>${icon('play')}Watch the film</button><div class="arrows" data-arrows hidden><button type="button" data-prev aria-label="Previous screens">${icon('left')}</button><button type="button" data-next aria-label="Next screens">${icon('right')}</button></div></div>
  </div>
  <ul class="rail" data-rail tabindex="0" aria-label="App screens, scroll sideways">${SCREENS.map(([id, label, alt, light]) => `<li>${phone(id, alt, { light, sizes: '260px' })}<p>${label}</p></li>`).join('')}</ul>
  <noscript><p class="wrap"><a href="/media/gentian-film-en.mp4">Watch the film (27 seconds, with music)</a></p></noscript>
  <dialog class="film" data-dialog aria-label="Gentian film"><form method="dialog"><button type="submit" aria-label="Close the film">${icon('close')}</button></form><video controls playsinline preload="none" width="720" height="1560" data-src="/media/gentian-film-en.mp4"></video></dialog>
</section>`;

const compare = `
<section class="section compare" id="compare" aria-labelledby="compare-title">
  <div class="wrap">
    <div class="head" data-reveal><p class="eyebrow">Free and Premium</p><h2 id="compare-title">Free to explore. Premium when you&nbsp;plan.</h2></div>
    <div class="plans">
      <div class="plan" data-reveal><h3>Always free</h3><p>Everything you need for a spontaneous day.</p>
        ${checks(['Gentian Relief with all 700 places and every filter', '70 complete guides, ten in each collection', 'The first day of every ready-made trip and one city tour', 'One suggestion a day', 'Weather now, seven days and webcams', 'Passport with stamps, badges and your year in review', 'Travel pass comparison and practical guides', 'Emergency numbers and safety information'])}</div>
      <div class="plan plan-dark" data-reveal><h3>With Premium</h3><p>For the whole holiday, or for every holiday.</p>
        ${checks(['All 700 complete guides', 'Trip Planner with Swiss timetables, other plans for bad weather, budget and checklist', 'Every day of all 16 ready-made trips', 'City tours in ten towns', 'All suggestions for today', 'Weather ideas and the days ahead on the map', 'Guides and map areas saved for offline use'])}
        <div class="passes"><span>7 days</span><span>14 days</span><span>365 days</span><span>Lifetime</span></div>
        <p class="small">All four options open the same features. Apple charges you once. Passes end by themselves, without renewal. Prices are shown in the App Store before you buy. Transport tickets are not included.</p></div>
    </div>
  </div>
</section>`;

const close = `
<section class="section close" aria-labelledby="close-title">
  <div class="wrap"><div class="close-card" data-reveal><img class="close-art" src="/img/art-lake.svg" width="2400" height="900" alt="" loading="lazy">
    <div class="close-text"><h2 id="close-title">Where will you go&nbsp;first?</h2><p>Open the map, pick a place and collect your first stamp. Gentian is free to download, with optional Premium.</p>${badge()}</div></div></div>
</section>`;

const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${SITE.url}/#site`, url: `${SITE.url}/`, name: SITE.name, alternateName: SITE.full, inLanguage: 'en' },
    { '@type': 'MobileApplication', name: SITE.full, url: `${SITE.url}/`, operatingSystem: 'iOS, iPadOS', applicationCategory: 'TravelApplication', installUrl: SITE.appStore, image: `${SITE.url}/img/share.jpg`, description: 'An independent travel guide to Switzerland with 700 places, a relief map, trip ideas and a travel passport.', offers: { '@type': 'Offer', price: '0', priceCurrency: 'CHF' }, author: { '@type': 'Person', name: 'Bülent İmat' } },
  ],
};

export default {
  path: '/',
  home: true,
  title: 'Gentian · Explore Switzerland: map, trips and travel passport',
  description: 'A calm, independent travel guide to Switzerland for iPhone and iPad: 700 places on one relief map, ready-made trips, weather ideas and a stamp for every visit.',
  head: `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n`,
  body: [hero, intro, tour, features, collections, before, privacy, inside, compare, close].join('\n'),
};
