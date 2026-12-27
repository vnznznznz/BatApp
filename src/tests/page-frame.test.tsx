import type { ReactElement } from 'react';

import Page from '@/app/+html';
import { Colors } from '@/constants/theme';

/**
 * The page the browser version is drawn into. It is rendered once, in Node,
 * while the build is made, and no other test sees it: what is missing from it
 * shows only on a phone. The build script looks at what a page loads, not at
 * this.
 */
const { renderToStaticMarkup } = jest.requireActual<{
  renderToStaticMarkup: (element: ReactElement) => string;
}>('react-dom/server');
const { runInNewContext } = jest.requireActual<{
  runInNewContext: (code: string, context: object) => unknown;
}>('node:vm');

const html = renderToStaticMarkup(
  <Page>
    <div id="root" />
  </Page>,
);

describe('the page around the browser version', () => {
  /** Without the reset the app is there and nothing of it is seen: its root is 0 high. */
  it('has the app in it, as wide as the phone and as high', () => {
    expect(html).toContain('<div id="root"></div>');
    expect(html).toMatch(/<meta name="viewport" content="width=device-width, initial-scale=1/);
    expect(html).toMatch(/<style id="expo-reset">[^<]*#root/);
  });

  it('is night to its edges', () => {
    expect(html).toContain(`html { background: ${Colors.background}; }`);
  });

  it('can go on the home screen, with its name and its picture', () => {
    expect(html).toContain('<link rel="manifest" href="/manifest.webmanifest"/>');
    expect(html).toContain('<link rel="apple-touch-icon" href="/apple-touch-icon.png"/>');
    expect(html).toContain('<meta name="apple-mobile-web-app-title" content="Night Courier"/>');
  });

  it('is not for translators, for search engines, or for the pages a link leads to', () => {
    expect(html).toMatch(/^<html lang="en" translate="no">/);
    expect(html).toContain('<meta name="google" content="notranslate"/>');
    expect(html).toContain('<meta name="robots" content="noindex"/>');
    expect(html).toContain('<meta name="referrer" content="no-referrer"/>');
  });
});

/**
 * What stands in the page works without the app, and has to: it is what is left
 * when the app does not come.
 */
describe('a page whose script does not come', () => {
  /** The page's own script, run with stand-ins for the parts of a browser it uses. */
  function opened() {
    const listeners: Record<string, (event: { target: unknown }) => void> = {};
    const captures: Record<string, boolean | undefined> = {};
    const classes: string[] = [];
    const reload = jest.fn();
    for (const [, script] of html.matchAll(/<script>([\s\S]*?)<\/script>/g))
      runInNewContext(script ?? '', {
        addEventListener: (
          name: string,
          listener: (event: { target: unknown }) => void,
          capture?: boolean,
        ) => {
          listeners[name] = listener;
          captures[name] = capture;
        },
        document: { documentElement: { classList: { add: (name: string) => classes.push(name) } } },
        location: { reload },
      });
    return { listeners, captures, classes, reload };
  }

  it('says so, with a way to try again', () => {
    const { listeners, captures, classes, reload } = opened();

    // An element's error does not travel up to the window: it is caught on the way down.
    expect(captures.error).toBe(true);
    const src = 'https://site.test/night-courier/app/_expo/static/js/web/entry-0b1c.js';
    listeners.error?.({ target: { tagName: 'SCRIPT', src } });
    expect(classes).toEqual(['unfetched']);
    expect(html).toMatch(/could not be loaded\. Check your connection, then try again\./);

    const again = /<button[^>]*\bid="([^"]+)"[^>]*>Try again<\/button>/.exec(html)?.[1];
    listeners.click?.({ target: { id: again } });
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it('says nothing of it while all is well', () => {
    const { listeners, classes, reload } = opened();

    // An error in the app itself, a picture that is missing, a script that is not
    // the app's: one an extension adds, which the page's policy refuses.
    listeners.error?.({ target: {} });
    listeners.error?.({ target: { tagName: 'IMG', src: 'https://site.test/_expo/bat.png' } });
    listeners.error?.({ target: { tagName: 'SCRIPT', src: 'chrome-extension://abc/x.js' } });
    // A tap on anything else.
    listeners.click?.({ target: { id: 'root' } });

    expect(classes).toEqual([]);
    expect(reload).not.toHaveBeenCalled();
    expect(html).toContain('#unfetched { display: none; }');
    expect(html).toContain('.unfetched #unfetched { display: block; }');
    // The bat makes room where the words would reach up to it, and nowhere else.
    expect(html).toContain(
      '@media (max-width: 300px), (max-height: 300px) ' +
        '{ .unfetched body { background-image: none; } }',
    );
  });
});
