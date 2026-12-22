import { doc } from '../layout.mjs';
import { SITE } from '../site.mjs';

const faq = (items) => items.map(([q, a]) => `<details class="faq"><summary>${q}</summary><div>${a}</div></details>`).join('');

export default {
  path: '/support/',
  title: 'Support and FAQ · Gentian',
  description: 'Help with Gentian: Premium and restoring purchases, offline use, location, timetables, weather, webcams, languages and deleting your data.',
  body: doc({
    title: 'Support', lead: 'Answers to common questions, and how to reach us.',
    note: `<div class="note"><h2>Need help?</h2><p>Write to <a href="mailto:${SITE.support}">${SITE.support}</a>. Please tell us your device, its iOS or iPadOS version, the Gentian version (at the bottom of Settings) and the page concerned.</p></div>`,
    sections: [
      ['start', 'Getting started', faq([
        ['Which devices does Gentian run on?', '<p>Gentian is made for iPhone and iPad. The App Store page shows which iOS and iPadOS versions are supported.</p>'],
        ['Which languages does it speak?', '<p>English, German, French, Italian, Spanish, Portuguese (Brazil), Dutch, Turkish, Russian, Arabic, Hindi, Japanese, Korean and Simplified Chinese. Gentian follows your device. You can choose another language in Settings.</p>'],
        ['Is Gentian a hiking or cycling navigation app?', '<p>No. Gentian is a travel guide. It helps you choose places and plan the way by train, bus, boat and cable car. It does not record tracks and gives no turn-by-turn directions.</p>'],
        ['Where are the features of the earlier version?', '<p>Gentian has changed from a guide to the Swiss Alps into a guide to all of Switzerland. Route drawing, GPX files, the avalanche bulletin and trail closures are no longer part of the app.</p>'],
      ])],
      ['premium', 'Premium', faq([
        ['What is free and what is Premium?', '<p>The map with all places, the Passport, the weather, practical guides, the comparison of travel passes and all safety pages are free, as are 70 complete guides. Premium adds all other guides, the Trip Planner, complete ready-made trips, city tours, weather ideas and offline use. See the <a href="/#compare">full comparison</a>.</p>'],
        ['Is Premium a subscription that renews?', '<p>No. You choose 7, 14 or 365 days, or lifetime access, and Apple charges you once. Passes end by themselves. There is no automatic renewal to cancel.</p>'],
        ['When does a pass start?', '<p>At the moment of purchase. It then lasts 7, 14 or 365 times 24 hours.</p>'],
        ['How do I restore a purchase?', '<p>Open Settings, then Premium, and tap <strong>Restore purchases</strong>. Use the Apple Account you bought with. Restoring gives back lifetime access or the time that is left. It does not start a pass again.</p>'],
        ['How do I get a refund?', '<p>Apple handles payments and refunds. Ask for a refund at <a href="https://reportaproblem.apple.com/" rel="noopener">reportaproblem.apple.com</a>.</p>'],
        ['What happens to my trips when a pass ends?', '<p>Nothing is deleted. Your visits, stamps, notes, trips and saved guides stay on your device.</p>'],
        ['Does Premium include train tickets?', '<p>No. Gentian sells no tickets and makes no bookings. Links open the operators’ own websites.</p>'],
      ])],
      ['travel', 'On the way', faq([
        ['What works without a connection?', '<p>Descriptions, photographs, practical guides, your Passport and the emergency numbers are on your device. With Premium you can also save guides with their conditions, and areas of the map. Timetables, forecasts and webcams need a connection. Saved conditions carry their date and are not live.</p>'],
        ['A saved map area has disappeared', '<p>iOS can delete saved map areas when storage is low. Save the area again while you have a connection.</p>'],
        ['Gentian cannot find my position', '<ul><li>Allow it in the iPhone Settings under Privacy &amp; Security, Location Services, Gentian: While Using the App.</li><li>Satellite positioning needs a clear view of the sky. In valleys, forests and buildings it can be inaccurate.</li><li>Everything apart from “near me” works without your position.</li></ul>'],
        ['The planner shows no connections', '<ul><li>Check your connection and try again. The timetable comes from an open service that can be slow or unavailable at times.</li><li>Some lifts, boats and railways run only in season.</li><li>Always confirm departures and the last way back with the operator on the day.</li></ul>'],
        ['The forecast differs from what I see', '<p>A forecast is a calculation for a point and a height, and mountain weather changes quickly. Gentian’s own notes about ice, wind or storms are derived from the forecast. Official warnings come from <a href="https://www.meteoswiss.admin.ch/" rel="noopener">MeteoSwiss</a>.</p>'],
        ['A webcam does not open', '<p>Webcam pages belong to their operators. They can be offline, seasonal or replaced. Please tell us if a link stays broken.</p>'],
      ])],
      ['data', 'Your data', faq([
        ['Do I need an account?', '<p>No. There are no accounts, and we have no copy of your trips.</p>'],
        ['How do I delete my data?', '<p>Open Settings and choose <strong>Reset app data</strong>, or delete the app. Apple keeps the record of purchases.</p>'],
        ['How do I move to a new phone?', '<p>Your data is part of the backup of your device. Restore that backup on the new phone. Purchases come back with Restore purchases.</p>'],
      ])],
      ['safety', 'Safety', '<p>In an emergency in Switzerland call <strong>112</strong>, or <strong>1414</strong> for Rega, the Swiss air rescue (from a foreign phone +41 333 333 333). The emergency page in Gentian helps you call and read out your position. It cannot call without coverage and alerts nobody by itself. Please also read the <a href="/terms/">Terms of Use and safety information</a>.</p>'],
    ],
  }),
};
