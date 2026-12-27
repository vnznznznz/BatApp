import { ScrollViewStyleReset } from 'expo-router/html';
import type { PropsWithChildren } from 'react';

import { Colors, Radius } from '@/constants/theme';

/**
 * The page the browser version is drawn into. Rendered once, in Node, while the
 * web build is made; it is not part of the app on a phone.
 *
 * Expo's own page has a character set, a width and little else. What it lacks
 * shows on a phone, where this page stands in for the app: a white edge around
 * a night sky, no icon on the home screen, nothing at all to see until the app
 * has been fetched.
 */
export default function Page({ children }: PropsWithChildren) {
  return (
    // Not for the browser's translator: it puts elements of its own around the
    // words, React does not know them, and the next change to those words then
    // stops the whole app.
    <html lang="en" translate="no">
      <head>
        <meta charSet="utf-8" />
        {/* The last part makes the page end where the keyboard begins, in the
            browsers that know it. iOS moves the page up to the field instead. */}
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, shrink-to-fit=no, interactive-widget=resizes-content"
        />
        <meta name="google" content="notranslate" />
        <meta name="description" content="Slow letters between friends, each carried by a bat." />
        {/* A version for trying the app is not one for search engines to send people to. */}
        <meta name="robots" content="noindex" />
        {/* A page's address names letters and couriers by their ids: not for the
            pages a link leads to. */}
        <meta name="referrer" content="no-referrer" />
        {/* Numbers in a letter are not telephone numbers to be underlined. */}
        <meta name="format-detection" content="telephone=no" />

        <meta name="color-scheme" content="dark" />
        <meta name="theme-color" content={Colors.background} />

        {/* On the home screen, where it opens like an app, without the browser around it. */}
        <link rel="manifest" href={`${FOLDER}/manifest.webmanifest`} />
        <link rel="apple-touch-icon" href={`${FOLDER}/apple-touch-icon.png`} />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-title" content="Night Courier" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black" />

        <ScrollViewStyleReset />
        <style dangerouslySetInnerHTML={{ __html: NIGHT }} />
        <script dangerouslySetInnerHTML={{ __html: UNFETCHED }} />
      </head>
      <body>
        {children}
        <div id="unfetched" role="alert">
          <p>Night Courier could not be loaded. Check your connection, then try again.</p>
          <button type="button" id="again">
            Try again
          </button>
        </div>
        <noscript>Night Courier needs JavaScript, which is switched off in this browser.</noscript>
      </body>
    </html>
  );
}

/** Where the files in public/ are: the folder the app is published in, or the site's root. */
const FOLDER = process.env.EXPO_BASE_URL ?? '';

/** The bat of the app's launch screen, as wide as app.json has it there. */
const { uri: BAT } = require('@/assets/images/splash-icon.png') as { uri: string };

/**
 * The night behind everything, from the first moment and past every edge the
 * page is dragged beyond. The bat stands on it like the launch screen of a
 * phone, until the first screen, which is opaque, is drawn over it. Only for the
 * words at the bottom it makes room in a small window, which large text makes of
 * any: they reached up to it there, and are as light as it is. (Found in review.)
 */
const NIGHT = `
html { background: ${Colors.background}; }
body { background: ${Colors.background} url("${BAT}") center / 180px no-repeat; }
noscript, #unfetched { position: absolute; inset: auto 0 0; padding: 24px; color: ${Colors.text}; font: 16px/1.5 system-ui, sans-serif; text-align: center; }
#unfetched { display: none; }
.unfetched #unfetched { display: block; }
@media (max-width: 300px), (max-height: 300px) { .unfetched body { background-image: none; } }
#again { min-height: 50px; padding: 0 24px; border: 0; border-radius: ${Radius.md}px; background: ${Colors.accent}; color: ${Colors.onAccent}; font: inherit; font-weight: 600; }
`;

/**
 * What the page does when its script, which is the whole app, does not come: the
 * connection went while it was on its way, or a page the browser had kept from
 * before an update asks for a file that is no longer there. The night stayed as
 * it was then, without a word, and on the home screen there is not even a button
 * to load it again. (Found in review.) Only the app's own script counts: one that
 * an extension of the browser's adds, and this page's policy refuses, is no
 * reason to say so over an app that works.
 *
 * Loading again is not a link: a browser may answer one with the same kept page.
 */
const UNFETCHED = `
addEventListener('error', function (event) {
  var failed = event.target;
  if (failed.tagName === 'SCRIPT' && failed.src.indexOf('/_expo/') > 0)
    document.documentElement.classList.add('unfetched');
}, true);
addEventListener('click', function (event) {
  if (event.target.id === 'again') location.reload();
});
`;
