/**
 * Builds the browser version of Night Courier, ready for GitHub Pages.
 *
 *   EXPO_PUBLIC_SUPABASE_URL='https://….supabase.co' \
 *   EXPO_PUBLIC_SUPABASE_ANON_KEY='sb_publishable_…' \
 *   EXPO_PUBLIC_CONTACT_URL='https://vnznznznz.github.io/night-courier/' \
 *   EXPO_PUBLIC_PRIVACY_POLICY_URL='https://vnznznznz.github.io/night-courier/privacy-policy.de.html' \
 *   npm run build:web-app -- --out ../vnznznznz.github.io
 *
 * --out is the site repository's checkout. The app goes into its folder
 * night-courier/app/, in place of whatever version was there, and the site's
 * 404 page is written beside it. Then commit and push there: that publishes it.
 * docs/GO-LIVE.md, "The browser version", has the whole procedure, and what has
 * to be true before anyone but the operator uses it.
 *
 * The values are the same four a build for the phones needs, from .env or from
 * the shell. The first two end up in what is published, and are meant to: the
 * project's address and its publishable key open nothing that the database's
 * rules do not. A secret key would, and is refused.
 *
 * Why there is a 404 page. GitHub Pages serves files, and a screen such as
 * /night-courier/app/letters/<id> has none: opened again there - a phone does
 * that by itself with a page left in the background - GitHub answers with the
 * site's 404.html, and only with the one at its root. So that page is two
 * things: below night-courier/app/ it is the app, which opens the screen the
 * address names, and everywhere else it says that there is nothing here.
 *
 * Every page also gets a content security policy, as an element, because GitHub
 * Pages sends no headers of our choosing: scripts only from here, and requests
 * only to the Supabase project. The session lies in the browser's storage,
 * where any script on the page could read it, so what counts is that none runs
 * there but the app's. The rule for requests is a second barrier and not a wall:
 * no policy keeps a script from leading the page itself to another address.
 *
 * Refuses to build into this repository, and into anything but the site, which
 * it knows by its help page, night-courier/index.html; when one of the four
 * values is missing or is a secret key, or the project's address is not that of
 * the hosted one alone; when what Expo made is not what is expected here - no
 * start page, a page without a title, without the app's script or with something
 * from another site, a bundle that does not name the Supabase project it was
 * built for, a secret key anywhere in it; and to clear a folder that is not an
 * earlier build of this script.
 *
 * --exported <folder> takes what `expo export` made from there instead of
 * running it. The tests use it.
 */

import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

import { isInThisRepository, ROOT } from './site-folder.mjs';

const { buildEnv, checkBuildEnv, HOW_TO_FIX } = createRequire(import.meta.url)(
  './check-build-env.js',
);

/** Where the app is on the site: the folder in its checkout, and the path of its address. */
const FOLDER = '/night-courier/app';

function fail(message) {
  console.error(`build-web-app: ${message}`);
  process.exit(1);
}

const option = (name) => {
  const index = process.argv.indexOf(name);
  return index === -1 ? undefined : process.argv[index + 1];
};

const outArg = option('--out');
if (!outArg) fail('pass --out <the site repository checkout>');
const OUT = resolve(outArg);
if (isInThisRepository(OUT))
  fail(
    `--out ${outArg} is inside this repository, which is public, and does not name the ` +
      'Supabase project. Pass the checkout of the site repository, outside this one',
  );
// Known by its help page, which has been there from the start. One folder too
// deep, or a name with a slip in it, and all would be built and nothing said:
// the app would lie where no address leads to it.
if (!existsSync(join(OUT, 'night-courier', 'index.html')))
  fail(
    `${OUT} is not the checkout of the site: there is no night-courier/index.html, its help ` +
      'page, in it. Pass the folder the site repository is in, and not one inside it',
  );

const env = buildEnv(ROOT);
const { errors } = checkBuildEnv(env, { forOthers: true });
if (errors.length > 0)
  fail(
    `these values are not complete:\n${errors.map((error) => `  - ${error}\n`).join('')}${HOW_TO_FIX}`,
  );
const PROJECT = new URL(env.EXPO_PUBLIC_SUPABASE_URL.trim()).origin;

const APP = join(OUT, ...FOLDER.split('/').filter(Boolean));
if (existsSync(APP) && readdirSync(APP).length > 0 && !existsSync(join(APP, '_expo')))
  fail(`${APP} is not an earlier build of the browser version, and is not cleared for one`);

const scratch = mkdtempSync(join(tmpdir(), 'night-courier-web-'));
process.on('exit', () => rmSync(scratch, { recursive: true, force: true }));

const EXPORTED = option('--exported') ? resolve(option('--exported')) : join(scratch, 'export');
if (!option('--exported')) {
  // Expo's own command, as `npx expo` would start it, with this one's Node. The
  // folder reaches it through app.config.js.
  const { status } = spawnSync(
    process.execPath,
    [
      join(ROOT, 'node_modules', 'expo', 'bin', 'cli'),
      'export',
      '--platform',
      'web',
      '--output-dir',
      EXPORTED,
    ],
    {
      cwd: ROOT,
      env: { EXPO_NO_TELEMETRY: '1', ...process.env, NIGHT_COURIER_WEB_FOLDER: FOLDER },
      stdio: 'inherit',
    },
  );
  if (status !== 0) fail('Expo could not build the app; what it says is above');
}

/** Every file in what Expo made, by its path from there. */
const files = readdirSync(EXPORTED, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => join(entry.parentPath, entry.name).slice(EXPORTED.length + 1));
const pages = files.filter((name) => name.endsWith('.html'));
if (!pages.includes('index.html')) fail('Expo made no start page (index.html)');

/* -------------------------------------------------------------------------- */
/* What must not be in it, and what must                                        */
/* -------------------------------------------------------------------------- */

const TEXT = /\.(html|js|css|json|map|txt|webmanifest)$/;
/** A Supabase secret key, a personal access token, and any JSON Web Token. */
const SECRET = /\bsb_secret_[\w-]+|\bsbp_[0-9a-f]{40}\b/;
const TOKEN = /\beyJ[\w-]+\.(eyJ[\w-]+)\.[\w-]+/g;

let namesTheProject = false;
for (const name of files.filter((file) => TEXT.test(file))) {
  const text = readFileSync(join(EXPORTED, name), 'utf8');
  if (SECRET.test(text)) fail(`${name} has a secret key in it, which must never be published`);
  for (const [, payload] of text.matchAll(TOKEN)) {
    if (/"role"\s*:\s*"service_role"/.test(Buffer.from(payload, 'base64url').toString('utf8')))
      fail(`${name} has a service_role key in it, which must never be published`);
  }
  if (name.endsWith('.js') && text.includes(new URL(PROJECT).host)) namesTheProject = true;
}
if (!namesTheProject)
  fail(`no script in the build names ${PROJECT}: it would not talk to the project it is for`);

/** Everything a page loads or runs, apart from what stands in the page itself. */
const ADDRESSES = /<(?!a\s)[a-z]+\s[^>]*?\b(?:src|href)="([^"]*)"/g;
/** The app itself, as Expo asks for it on every page. */
const APP_SCRIPT = /<script src="([^"]+)" defer><\/script>/;

for (const name of pages) {
  const html = readFileSync(join(EXPORTED, name), 'utf8');
  const script = APP_SCRIPT.exec(html);
  if (!script) fail(`${name} does not load the app`);
  if (!/<title[^>]*>[^<]+<\/title>/.test(html))
    fail(`${name} has no title (src/components/page-title.web.tsx)`);
  for (const [, address] of html.matchAll(ADDRESSES)) {
    if (!address.startsWith(`${FOLDER}/`)) fail(`${name} loads ${address}, which is not the app's`);
    if (!files.includes(address.slice(FOLDER.length + 1)))
      fail(`${name} loads ${address}, and Expo made no such file`);
  }
}

/* -------------------------------------------------------------------------- */
/* The pages as they are published                                              */
/* -------------------------------------------------------------------------- */

/**
 * The page with its content security policy, first thing after its character
 * set, since a policy covers only what comes after it.
 *
 * A script that stands in the page itself runs only if the policy names it, by
 * its hash. Styles are free to stand there: React Native Web writes the app's
 * while it runs. Not in here: which sites may show the app in a frame of
 * theirs, which can only be said in a header.
 */
function withPolicy(html) {
  const inline = [...html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)].map(
    ([, script]) => `'sha256-${createHash('sha256').update(script, 'utf8').digest('base64')}'`,
  );
  const policy = [
    "default-src 'none'",
    `script-src 'self' ${[...new Set(inline)].join(' ')}`.trimEnd(),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "manifest-src 'self'",
    `connect-src ${PROJECT}`,
    "base-uri 'none'",
    "form-action 'none'",
  ].join('; ');
  const charset = /<meta charset="utf-8"\s*\/?>/i;
  if (!charset.test(html)) fail('a page has no character set for the policy to stand behind');
  return html.replace(
    charset,
    (found) => `${found}<meta http-equiv="Content-Security-Policy" content="${policy}"/>`,
  );
}

/**
 * The site's 404 page, made from the app's start page: every page Expo makes is
 * the same, an empty frame the app fills once it knows the address.
 */
function notFound(start) {
  const [tag, app] = APP_SCRIPT.exec(start);
  const decide = `if (location.pathname.startsWith(${JSON.stringify(`${FOLDER}/`)})) {
  document.documentElement.classList.add('app');
  document.addEventListener('DOMContentLoaded', function () {
    var app = document.createElement('script');
    app.src = ${JSON.stringify(app)};
    document.body.appendChild(app);
  });
} else {
  document.title = 'Nothing here - Night Courier';
}`;
  const style = `
#nowhere { display: none; padding: 24px; font: 17px/1.6 system-ui, sans-serif; color: #E9EFFA; }
#nowhere a { color: #F6EFDB; }
html:not(.app) body { background-image: none; }
html:not(.app) #nowhere { display: block; }
html:not(.app) #root, html:not(.app) noscript { display: none; }
`;
  return start
    .replace(tag, '')
    .replace('</head>', () => `<style>${style}</style><script>${decide}</script></head>`)
    .replace(
      '<body>',
      () =>
        '<body><main id="nowhere"><p>There is nothing at this address.</p>' +
        '<p><a href="/night-courier/">Night Courier – help, contact and privacy</a></p></main>',
    );
}

const start = readFileSync(join(EXPORTED, 'index.html'), 'utf8');
if (!start.includes('</head>') || !start.includes('<body>'))
  fail('the start page is not put together as expected: the 404 page cannot be made from it');

// Every page is made before anything on the site is touched: a build that is
// refused leaves the version that is there as it was.
const made = [
  ...pages.map((name) => [join(APP, name), withPolicy(readFileSync(join(EXPORTED, name), 'utf8'))]),
  [join(OUT, '404.html'), withPolicy(notFound(start))],
];

rmSync(APP, { recursive: true, force: true });
mkdirSync(APP, { recursive: true });
cpSync(EXPORTED, APP, { recursive: true });
for (const [path, html] of made) writeFileSync(path, html);
// Without it GitHub's own page builder leaves out every folder whose name
// begins with an underscore: _expo/, where the app is.
writeFileSync(join(OUT, '.nojekyll'), '');

const size = files.reduce((sum, name) => sum + statSync(join(EXPORTED, name)).size, 0);
const git = (...args) =>
  spawnSync('git', args, { cwd: ROOT, encoding: 'utf8' }).stdout?.trim() ?? '';
const commit = git('rev-parse', '--short', 'HEAD');
console.log(
  `Built the browser version for ${PROJECT} into ${APP}: ${files.length} files, ` +
    `${(size / 1e6).toFixed(1)} MB${commit ? `, from ${commit}` : ''}` +
    `${git('status', '--porcelain') ? ' with changes that are not committed' : ''}.\n` +
    `The site's 404.html is written with it. Commit and push in ${OUT} to publish both.`,
);
