import { doc } from '../layout.mjs';
import { SITE } from '../site.mjs';
import { table } from '../ui.mjs';

export default {
  path: '/privacy/',
  title: 'Privacy Policy · Gentian',
  description: 'What Gentian does with your information: no account, no advertising, no analytics, no tracking. Your trips, notes, photos and visits stay on your device.',
  body: doc({
    title: 'Privacy Policy', lead: `Effective ${SITE.legalDate}. For the Gentian app on iPhone and iPad, and for this website.`,
    note: `<div class="note"><h2>In short</h2><ul>
      <li>No account, no advertising, no analytics and no tracking.</li>
      <li>Your trips, budget, notes, photos, visits and travel profile stay <strong>on your device</strong>.</li>
      <li>To show maps, timetables and weather, the app asks the providers listed below. They see your IP address and what was asked for.</li>
      <li>We run two small relays, for weather and for railway details. They keep no personal profile and we do not know who you are.</li></ul></div>`,
    sections: [
      ['who', '1. Who is responsible', `<p>Gentian is developed and published by Bülent İmat, an independent developer (“we”). For questions about privacy write to <a href="mailto:${SITE.support}">${SITE.support}</a>.</p>`],
      ['device', '2. What stays on your device', `${table('What stays on your device', ['Information', 'What it is for'], [
        ['Trips, starting points, hotel, budget, expenses, checklists and notes', 'Your travel plans'],
        ['Saved places, visits with their dates, stamps and lists', 'Your library and the Gentian Passport'],
        ['Photos you add to a visit', 'Your Passport. You choose them in the system’s photo picker, and Gentian keeps copies in the app. It sees no other photos and never uploads them.'],
        ['Travel profile: interests, dates, towns, pass types, needs', 'Suggestions, worked out on the device. You can leave it empty.'],
        ['Saved guides and map areas, recent answers from providers', 'Use without a connection and faster loading'],
        ['Settings and the last view of the map', 'Opening the app as you left it. A view centred on your own position is not kept.'],
      ])}<p>We receive none of this. It is part of your own device backup, which Apple handles under its privacy policy. <strong>Settings, Reset app data</strong> or deleting the app removes it.</p>`],
      ['location', '3. Your position', `<p>Gentian asks for your position only while you use the app, and never in the background. Everything apart from “near me” works without it. It is used like this:</p><ul>
        <li><strong>On the device:</strong> your dot on the map, distances, places nearby and the coordinates on the emergency page.</li>
        <li><strong>Weather near you:</strong> an approximate position, rounded to about 1 km, goes to our weather relay.</li>
        <li><strong>“Start from my location” in the planner:</strong> when you tap it, your position to about 10 m goes to swisstopo, to name the nearest address, and to the timetable service, to plan the walk to the stop. The point is saved with the plan on your device only.</li>
        <li><strong>Map pictures:</strong> when the map shows the area around you, the request for its pictures reveals the area on the screen.</li></ul>
        <p>You can withdraw the permission at any time in the settings of your device.</p>`],
      ['providers', '4. Who the app asks for data', `<p>Each request uses an encrypted connection. Like any website, a provider sees your IP address and the request, and handles them under its own privacy policy.</p>${table('Who the app asks for data', ['Provider', 'When', 'What is sent'], [
        ['swisstopo and geo.admin.ch (Swiss Confederation)', 'Maps; search for an address or place; name of a point', 'The map area shown; the text you type; the coordinates of a point you choose'],
        ['Terrain tiles in the open data programme of Amazon Web Services', 'Shading of the relief map', 'The map area shown'],
        ['transport.opendata.ch (open Swiss timetable)', 'Trip Planner, way back and stop search', 'Stops, dates and times; the text you type; coordinates of a start, hotel or point you choose. While a planned day with stops is open, its connections are looked up automatically.'],
        ['Gentian weather relay, which asks Open-Meteo', 'Forecasts', 'Coordinates and height of the places shown, or your approximate position. Open-Meteo sees the relay, not your IP address.'],
        ['Gentian railway relay, which asks opentransportdata.swiss', 'Details of a train, where offered', 'Station numbers, line, date, time and language. Never your position or your Passport.'],
        ['Federal Office for the Environment, Canton of Basel-Stadt, City of Geneva', 'Water temperatures and levels, free parking spaces, events', 'A request for the whole public list, without your position'],
      ])}
        <h3>Our two relays</h3><p>The relays run on Expo Hosting, which uses Cloudflare’s network. They add the access keys we need for the data and pass the question on. We store no personal data there. Answers for the same place or train are kept for a short time, for forecasts up to about an hour, so the same question is not asked twice. Expo records technical data about requests for operation and security, such as the time, the requested address with its coordinates or station number, the status, the region and the kind of app, and handles it under its own privacy policy.</p>`],
      ['share', '5. What you share or open yourself', `<ul>
        <li><strong>Sharing a place, a trip or your coordinates:</strong> the text goes to the app or person you choose. A shared trip names its starting point as shown.</li>
        <li><strong>Passport picture:</strong> it is drawn on the device and shows totals only. Places and dates appear only if you switch them on for that picture. Notes and coordinates are never included.</li>
        <li><strong>Save to Photos:</strong> Gentian asks only for permission to add a picture.</li>
        <li><strong>Emergency calls:</strong> your phone’s dialler opens, and your network handles the call.</li>
        <li><strong>Webcams, tickets and other links:</strong> they open in the browser when you tap them. Those websites have their own privacy policies.</li>
        <li><strong>Reminder of the last way back:</strong> your device shows it by itself. No server is involved.</li></ul>`],
      ['purchases', '6. App Store purchases', '<p>Apple handles payments and keeps the purchase records under its privacy policy. On your device, Gentian checks which product was bought, when, and whether it is still valid, to open Premium. We do not receive your card details, and this information is not sent to a server of ours. Resetting the app does not delete Apple’s records.</p>'],
      ['not', '7. What we do not collect', '<p>We do not collect your name, email address, contacts, photos, health data, payment data, advertising identifiers or statistics about your use, and we do not follow you across apps or websites. The app contains no third-party software for advertising, analytics or crash reports.</p>'],
      ['apple', '8. Apple', '<p>Apple distributes the app. If you have switched on Share With App Developers in the settings of your device, Apple may give us crash and usage reports that do not identify you. If you take part in a TestFlight test, Apple gives us what its TestFlight terms describe, such as your feedback. We use this only to fix problems.</p>'],
      ['contact', '9. If you write to us', '<p>We use your message and address only to answer you and to improve the app. Issues on GitHub are public and fall under GitHub’s privacy statement, so please do not post personal data there.</p>'],
      ['website', '10. This website', '<p>This website sets no cookies, uses no analytics and loads nothing from third parties. If you close the strip that offers the app, your browser remembers that on your device until you close the tab. It is hosted on GitHub Pages. GitHub handles technical data such as your IP address to deliver and protect the site, as described in its privacy statement.</p>'],
      ['rights', '11. Legal bases and your rights', '<p>Where the Swiss Data Protection Act (FADP) or the General Data Protection Regulation (GDPR) applies, the processing described here is based on providing the functions you ask for (Art. 6(1)(b) GDPR) and on our legitimate interest in a working and secure app (Art. 6(1)(f) GDPR). Your position is used only with your permission.</p><p>You have the right to information, correction, deletion and objection, and the right to complain to a supervisory authority. In Switzerland this is the Federal Data Protection and Information Commissioner (FDPIC). As your data stays on your device, you can delete it yourself at any time.</p>'],
      ['children', '12. Children', '<p>Gentian is a general travel app and not directed at children. It does not knowingly collect personal data from anyone.</p>'],
      ['earlier', '13. Earlier versions of the app', '<p>Versions 1.0 to 1.0.2 (“Gentian – Swiss Alps”) also contain GPX files and drawn routes, which stay on the device, and load the avalanche bulletin of the SLF, without a location, and official trail closures from geo.admin.ch for the map area shown. The rest of this policy applies to them as well.</p>'],
      ['changes', '14. Changes', '<p>When the app handles data differently, we update this policy before the change is released and change the date at the top.</p>'],
    ],
  }),
};
