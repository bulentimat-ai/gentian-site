import { doc } from '../layout.mjs';
import { SITE } from '../site.mjs';

export default {
  path: '/contact/',
  title: 'Contact · Gentian',
  description: 'How to reach the developer of Gentian with questions, corrections and bug reports.',
  body: doc({
    title: 'Contact', lead: 'Questions, corrections and bug reports are welcome.',
    sections: [
      ['email', 'Email', `<div class="contact-cards"><div><h3>Help with the app</h3><p><a href="mailto:${SITE.support}">${SITE.support}</a></p></div><div><h3>Everything else</h3><p><a href="mailto:${SITE.info}">${SITE.info}</a></p></div></div>
        <p>For a problem in the app, please tell us your device, its iOS or iPadOS version, the Gentian version (at the bottom of Settings) and the page or place concerned. Please leave out personal data that is not needed.</p>`],
      ['corrections', 'Corrections', `<p>Is a description, a season, a link or a webcam wrong? Tell us which place it is and what you saw. We check corrections before they go into an app update.</p>`],
      ['photographs', 'Photographs', `<p>Did you take one of the photographs and want its credit changed, or the picture removed? Write to <a href="mailto:${SITE.info}">${SITE.info}</a>. All credits for this website are on <a href="/data-sources/#photos">Data sources and photo credits</a>.</p>`],
      ['public', 'Public reports', `<p>You can also open an issue on <a href="${SITE.issues}" rel="noopener">GitHub</a>. Issues are public, so please do not post personal data or your location there.</p>`],
      ['who', 'Who makes Gentian', `<p>Gentian is developed and published by Bülent İmat, an independent developer. There are no customer accounts and there is no call centre.</p>`],
    ],
  }),
};
