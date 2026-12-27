import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { basename, dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';

/**
 * The browser version goes from build-web-app.mjs straight onto the public
 * site. What it checks and adds is tried here on a stand-in for what Expo
 * makes, a second's work; that Expo still makes what the stand-in looks like is
 * what CI finds out, which builds the real one with the same script.
 */

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SCRIPT = join(ROOT, 'scripts', 'build-web-app.mjs');

const PROJECT = 'https://abcdefghijklmnopqrst.supabase.co';
const VALUES = {
  EXPO_PUBLIC_SUPABASE_URL: PROJECT,
  EXPO_PUBLIC_SUPABASE_ANON_KEY: 'sb_publishable_hosted_project_key',
  EXPO_PUBLIC_CONTACT_URL: 'https://example.test/night-courier/',
  EXPO_PUBLIC_PRIVACY_POLICY_URL: 'https://example.test/night-courier/privacy-policy.de.html',
};

const BUNDLE = '_expo/static/js/web/entry-0123456789abcdef.js';
const HYDRATE = 'globalThis.__EXPO_ROUTER_HYDRATE__=true;';

/** A page as Expo writes one, with `extra` in its head. */
const page = (extra = '') =>
  '<!DOCTYPE html><html lang="en"><head><title data-rh="true">Night Courier</title>' +
  '<meta charSet="utf-8"/><meta name="viewport" content="width=device-width"/>' +
  '<link rel="manifest" href="/night-courier/app/manifest.webmanifest"/>' +
  `<style id="expo-reset">#root{display:flex}</style>${extra}` +
  `<script type="module">${HYDRATE}</script></head>` +
  '<body><div id="root"></div><noscript>Needs JavaScript.</noscript>' +
  `<script src="/night-courier/app/${BUNDLE}" defer></script>\n</body></html>`;

let scratch;
let exported;
let site;

/** Puts a file into what Expo made. */
function put(name, text) {
  mkdirSync(dirname(join(exported, name)), { recursive: true });
  writeFileSync(join(exported, name), text);
}

beforeEach(() => {
  scratch = mkdtempSync(join(tmpdir(), 'web-app-'));
  exported = join(scratch, 'exported');
  site = join(scratch, 'site');
  mkdirSync(join(site, 'night-courier'), { recursive: true });
  writeFileSync(join(site, 'night-courier', 'index.html'), 'the help page');
  for (const name of ['index.html', 'home.html', 'letters/index.html', 'letters/[id].html'])
    put(name, page());
  put('manifest.webmanifest', '{ "name": "Night Courier" }');
  put(BUNDLE, `const url = "${PROJECT}", key = "sb_publishable_hosted_project_key";`);
});

afterEach(() => rmSync(scratch, { recursive: true, force: true }));

/** Runs the script on the stand-in, with these values and nothing else of this shell's. */
function build({ values = VALUES, out = site } = {}) {
  const args = [SCRIPT, '--exported', exported, ...(out === null ? [] : ['--out', out])];
  const result = spawnSync(process.execPath, args, {
    cwd: ROOT,
    env: { PATH: process.env.PATH ?? '', ...values },
    encoding: 'utf8',
  });
  return { status: result.status, out: result.stdout, err: result.stderr };
}

/** Everything on the site: each file with what is in it. */
const onTheSite = () =>
  readdirSync(site, { recursive: true, withFileTypes: true })
    .map((entry) => {
      const path = join(entry.parentPath, entry.name);
      return [path, entry.isFile() ? readFileSync(path, 'utf8') : ''];
    })
    .sort(([a], [b]) => (a < b ? -1 : 1));

/** Builds, and expects to be refused with words like these, with nothing written. */
function refused(options, words) {
  const before = onTheSite();
  const { status, err } = build(options);
  assert.equal(status, 1, `not refused:\n${err}`);
  assert.match(err, words);
  assert.deepEqual(onTheSite(), before);
}

const published = (name) => readFileSync(join(site, 'night-courier', 'app', name), 'utf8');
const pagesOnSite = () => [
  readFileSync(join(site, '404.html'), 'utf8'),
  ...['index.html', 'home.html', 'letters/index.html', 'letters/[id].html'].map(published),
];
const policyOf = (html) =>
  /<meta http-equiv="Content-Security-Policy" content="([^"]*)"\/>/.exec(html)?.[1] ?? '';
const inlineScripts = (html) =>
  [...html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)].map(([, text]) => text);

describe('the browser version, built for the site', () => {
  it('goes into its folder, whole, and leaves the rest of the site alone', () => {
    const { status, out, err } = build();
    assert.equal(status, 0, err);
    assert.match(out, /Built the browser version for https:\/\/abcdefghijklmnopqrst\.supabase\.co/);

    assert.equal(published('manifest.webmanifest'), '{ "name": "Night Courier" }');
    assert.match(published(BUNDLE), /sb_publishable_hosted_project_key/);
    assert.equal(readFileSync(join(site, 'night-courier', 'index.html'), 'utf8'), 'the help page');
    // GitHub's own page builder leaves out every folder beginning with an underscore.
    assert.ok(existsSync(join(site, '.nojekyll')));
  });

  it('takes the place of the version that was there, with nothing of it left', () => {
    assert.equal(build().status, 0);
    const old = join(site, 'night-courier', 'app', '_expo/static/js/web/entry-of-last-time.js');
    writeFileSync(old, '');

    assert.equal(build().status, 0);

    assert.equal(existsSync(old), false);
    assert.match(published('index.html'), /entry-0123456789abcdef/);
  });

  describe('the policy on every page', () => {
    it('lets the page talk to the Supabase project and to nobody else', () => {
      assert.equal(build().status, 0);
      for (const html of pagesOnSite()) {
        const rules = policyOf(html).split('; ');
        assert.ok(rules.includes(`connect-src ${PROJECT}`), html);
        assert.ok(rules.includes("default-src 'none'"), html);
        assert.doesNotMatch(policyOf(html), /https:\/\/(?!abcdefghijklmnopqrst\.supabase\.co)/);
      }
    });

    /**
     * The rest of it, word for word. Too little, and the app comes up without
     * its styles or its pictures; too much, and a picture's or a form's address
     * is a way to send the session somewhere.
     */
    it('says what else a page may load, and that it sends nothing anywhere else', () => {
      assert.equal(build().status, 0);
      for (const html of pagesOnSite())
        assert.deepEqual(
          policyOf(html)
            .split('; ')
            .filter((rule) => !rule.startsWith('script-src ')),
          [
            "default-src 'none'",
            "style-src 'self' 'unsafe-inline'",
            "img-src 'self' data:",
            "font-src 'self'",
            "manifest-src 'self'",
            `connect-src ${PROJECT}`,
            "base-uri 'none'",
            "form-action 'none'",
          ],
        );
    });

    /** Unsafe-inline or unsafe-eval would let run whatever found a way into the page. */
    it('lets run what is on the page by its hash, and nothing merely because it is there', () => {
      assert.equal(build().status, 0);
      for (const html of pagesOnSite()) {
        const allowed = policyOf(html)
          .split('; ')
          .find((rule) => rule.startsWith('script-src '));
        const hashes = inlineScripts(html).map(
          (text) => `'sha256-${createHash('sha256').update(text, 'utf8').digest('base64')}'`,
        );
        assert.ok(hashes.length > 0);
        assert.deepEqual(allowed?.split(' ').slice(1).sort(), ["'self'", ...hashes].sort());
      }
    });

    it('stands before everything it is to cover', () => {
      assert.equal(build().status, 0);
      for (const html of pagesOnSite()) {
        const at = html.indexOf('<meta http-equiv="Content-Security-Policy"');
        assert.ok(at > 0);
        for (const later of ['<script', '<style', '<link', '<body'])
          assert.ok(html.indexOf(later) > at, `${later} comes before the policy`);
      }
    });
  });

  /**
   * GitHub answers every address that has no file with the site's 404.html: a
   * letter opened again in the app, and anything mistyped anywhere on the site.
   */
  describe('the page for addresses without a file', () => {
    /** What the page does when it is opened at `pathname`. */
    function openedAt(pathname) {
      assert.equal(build().status, 0);
      const html = readFileSync(join(site, '404.html'), 'utf8');
      const loaded = [];
      const classes = [];
      const whenRead = [];
      const document = {
        title: 'Night Courier',
        documentElement: { classList: { add: (name) => classes.push(name) } },
        addEventListener: (event, run) => event === 'DOMContentLoaded' && whenRead.push(run),
        createElement: (tag) => ({ tag }),
        // These scripts stand in the head: when they run there is no body yet.
        body: null,
      };
      for (const text of inlineScripts(html))
        runInNewContext(text, { location: { pathname }, document });
      document.body = { appendChild: (element) => loaded.push(element) };
      for (const run of whenRead) run();
      return { html, loaded, classes, title: document.title };
    }

    it('is the app, below the app’s folder', () => {
      const { loaded, classes, title } = openedAt('/night-courier/app/letters/0b1c');
      assert.deepEqual(
        loaded.map(({ tag, src }) => [tag, src]),
        [['script', `/night-courier/app/${BUNDLE}`]],
      );
      assert.deepEqual(classes, ['app']);
      assert.equal(title, 'Night Courier');
    });

    for (const elsewhere of ['/anything', '/night-courier/privacy', '/night-courier/application'])
      it(`says there is nothing at ${elsewhere}, and does not load the app`, () => {
        const { html, loaded, classes, title } = openedAt(elsewhere);
        assert.deepEqual(loaded, []);
        assert.deepEqual(classes, []);
        assert.match(title, /Nothing here/);
        assert.match(html, /There is nothing at this address\./);
        assert.match(html, /<a href="\/night-courier\/">/);
        assert.doesNotMatch(html, /<script src=/);
      });

    /** Both stand in the page, the app's empty frame and these words; the class says which is seen. */
    it('shows the app or these words, never both and never neither', () => {
      const { html } = openedAt('/anything');
      assert.match(html, /\n#nowhere \{ display: none;/);
      assert.match(html, /\nhtml:not\(\.app\) #nowhere \{ display: block; \}/);
      assert.match(html, /\nhtml:not\(\.app\) #root, [^{}]* \{ display: none; \}/);
    });
  });
});

describe('what is refused', () => {
  it('to build without being told where to', () => {
    refused({ out: null }, /pass --out/);
  });

  /**
   * This repository is public and does not name the Supabase project; built into
   * it, the project's address is one `git add -A` from being published with it.
   */
  it('to build into this repository, by any way there', () => {
    const link = join(scratch, 'a-link-to-the-repository');
    symlinkSync(ROOT, link);
    for (const out of ['.', ROOT, join(ROOT, 'dist'), join(link, 'site')])
      refused({ out }, /inside this repository/);
  });

  it('to build into a repository beside this one is not refused for its name', () => {
    const beside = join(scratch, `${basename(ROOT)}-site`);
    mkdirSync(join(beside, 'night-courier'), { recursive: true });
    writeFileSync(join(beside, 'night-courier', 'index.html'), 'the help page');
    assert.equal(build({ out: beside }).status, 0);
    assert.ok(existsSync(join(beside, 'night-courier', 'app', 'index.html')));
  });

  // Each was built into without a word, with "Commit and push in ..." at the
  // end: the app lay where no address leads to it, and in a folder that is no
  // site at all a 404.html of its own was replaced. (Found in review.)
  it('to build anywhere but into the site itself', () => {
    for (const out of [
      join(site, 'night-courier'),
      join(site, 'night-courier', 'app'),
      join(scratch, 'siet'),
    ])
      refused({ out }, /is not the checkout of the site/);
    assert.equal(existsSync(join(scratch, 'siet')), false);
  });

  // The values come from .env, where a developer has the stack on their own
  // machine. On a phone that address is the phone. (Found in review.)
  it('a project the reader’s phone cannot reach, or an address with a path in it', () => {
    for (const url of [
      'http://127.0.0.1:54321',
      'http://192.168.1.20:54321',
      `${PROJECT}/rest/v1/`,
      'https://supabase.com/dashboard/project/abcdefghijklmnopqrst',
    ])
      refused({ values: { ...VALUES, EXPO_PUBLIC_SUPABASE_URL: url } }, /by its address alone/);
  });

  for (const name of Object.keys(VALUES))
    it(`a build without ${name}`, () => {
      refused({ values: { ...VALUES, [name]: '' } }, new RegExp(name));
    });

  it('a secret key where the publishable one belongs', () => {
    refused(
      { values: { ...VALUES, EXPO_PUBLIC_SUPABASE_ANON_KEY: 'sb_secret_of_the_project' } },
      /these values are not complete/,
    );
  });

  it('a secret key anywhere in what is published', () => {
    put('notes.txt', 'sb_secret_of_the_project');
    refused({}, /notes\.txt has a secret key in it/);
  });

  // Put together here: written out, GitHub would take it for a real one and refuse the push.
  it("an access token of the operator's in what is published", () => {
    put('notes.txt', `sbp_${'0123456789'.repeat(4)}`);
    refused({}, /notes\.txt has a secret key in it/);
  });

  it('the older kind of secret key too', () => {
    const part = (value) => Buffer.from(JSON.stringify(value)).toString('base64url');
    const key = `${part({ alg: 'HS256' })}.${part({ role: 'service_role' })}.c2lnbmF0dXJl`;
    put(BUNDLE, `const url = "${PROJECT}", key = "${key}";`);
    refused({}, /has a service_role key in it/);
  });

  it('a bundle that was built for another project', () => {
    put(BUNDLE, 'const url = "http://127.0.0.1:54321";');
    refused({}, /no script in the build names https:\/\/abcdefghijklmnopqrst\.supabase\.co/);
  });

  it('a page that loads something from another site', () => {
    put('home.html', page('<link rel="stylesheet" href="https://fonts.example/css"/>'));
    refused({}, /home\.html loads https:\/\/fonts\.example\/css, which is not the app's/);
  });

  it('a page that runs a script from another site', () => {
    put('home.html', page('<script src="https://cdn.example/a.js" async></script>'));
    refused({}, /home\.html loads https:\/\/cdn\.example\/a\.js, which is not the app's/);
  });

  /** Built without the folder, every link would lead to the root of the site. */
  it('a build made for another folder', () => {
    put('home.html', page().replaceAll('/night-courier/app/', '/'));
    refused({}, /home\.html loads \/manifest\.webmanifest, which is not the app's/);
  });

  it('a page that asks for a file that is not there', () => {
    put('home.html', page('<link rel="icon" href="/night-courier/app/no-such.ico"/>'));
    refused({}, /home\.html loads \/night-courier\/app\/no-such\.ico, and Expo made no such file/);
  });

  it('a page without the app in it', () => {
    put(
      'home.html',
      '<!DOCTYPE html><html><head><meta charSet="utf-8"/></head><body></body></html>',
    );
    refused({}, /home\.html does not load the app/);
  });

  // The policy covers only what comes after it, and it goes after the character
  // set. Found out one page at a time, this left the site with half an app: the
  // folder had been cleared by then.
  it('a page with nowhere to put the policy, and leaves the version that is there', () => {
    assert.equal(build().status, 0);
    put('home.html', page().replace('<meta charSet="utf-8"/>', ''));
    refused({}, /no character set/);
  });

  it('a start page the 404 page cannot be made from', () => {
    put('index.html', page().replace('<body>', '<body class="night">'));
    refused({}, /the 404 page cannot be made from it/);
  });

  /** Expo puts an empty one on a page that names none, and the browser shows the address instead. */
  it('a page without a title', () => {
    put('home.html', page().replace('>Night Courier</title>', '></title>'));
    refused({}, /home\.html has no title/);
  });

  it('a build without a start page', () => {
    rmSync(join(exported, 'index.html'));
    refused({}, /no start page/);
  });

  it('to clear a folder that is not an earlier build', () => {
    mkdirSync(join(site, 'night-courier', 'app'));
    writeFileSync(join(site, 'night-courier', 'app', 'holiday.jpg'), '');
    refused({}, /not an earlier build of the browser version/);
  });
});

/**
 * app.config.js adds one thing to app.json, for the script above. For every
 * other build it has to be as if it were not there: the phone apps are made from
 * these settings.
 */
describe('app.config.js', () => {
  const config = { name: 'Night Courier', experiments: { typedRoutes: true } };
  const settings = createRequire(import.meta.url)('../app.config.js');
  const withFolder = (folder) => {
    if (folder === undefined) delete process.env.NIGHT_COURIER_WEB_FOLDER;
    else process.env.NIGHT_COURIER_WEB_FOLDER = folder;
    return settings({ config });
  };
  afterEach(() => delete process.env.NIGHT_COURIER_WEB_FOLDER);

  it('leaves the settings as they are when no folder is asked for', () => {
    assert.equal(withFolder(undefined), config);
    assert.equal(withFolder(''), config);
  });

  it('adds the folder, and nothing else, when it is', () => {
    assert.deepEqual(withFolder('/night-courier/app'), {
      name: 'Night Courier',
      experiments: { typedRoutes: true, baseUrl: '/night-courier/app' },
    });
  });

  it('refuses what is not a path from the root of a site', () => {
    for (const folder of [
      'night-courier/app',
      '/night-courier/app/',
      '/',
      '/a b',
      'https://x.test',
    ])
      assert.throws(() => withFolder(folder), /must be a path such as/);
  });
});
