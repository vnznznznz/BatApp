/**
 * What may stand in the address of a screen.
 *
 * In the browser version a route's parameters are the page's address: they stay
 * in the browser's history, and are sent to the server the page comes from each
 * time it is loaded again. That server is GitHub's. So a route carries ids and
 * nothing else; a name, a username or an email address is handed over beside it
 * (src/lib/handover.ts).
 *
 * This reads the source, because no single screen's test can say that of all of
 * them, and the next parameter is added by someone who has not read this.
 */

// Node built-ins, typed by hand, as in env.test.ts: the project's tsconfig
// deliberately leaves out Node's types.
declare const __dirname: string;
const { readdirSync, readFileSync } = jest.requireActual<{
  readdirSync: (path: string, options: { recursive: true }) => string[];
  readFileSync: (path: string, encoding: 'utf8') => string;
}>('fs');
const { join } = jest.requireActual<{ join: (...parts: string[]) => string }>('path');

const SOURCE = join(__dirname, '..');

const files = readdirSync(SOURCE, { recursive: true })
  .filter((name) => /\.tsx?$/.test(name) && !/\.test\.tsx?$/.test(name))
  .map((name) => ({ name, text: readFileSync(join(SOURCE, name), 'utf8') }));

/** Every parameter given to a route, as "file: name". */
const given = files.flatMap(({ name, text }) =>
  [...text.matchAll(/(?:\bparams:\s*|\bsetParams\()\{([^{}]*)\}/g)].flatMap(([, inside]) =>
    (inside ?? '')
      .split(',')
      .map((part) => part.split(':')[0]?.trim() ?? '')
      .filter((key) => key !== '')
      .map((key) => `${name}: ${key}`),
  ),
);

/** Ids, and one flag: "blocked already". */
const ALLOWED = ['blocked', 'courier', 'id', 'letter', 'to'];

describe('the address of a screen', () => {
  it('carries ids, and nothing a person would recognise somebody by', () => {
    // Nothing found would mean this looks for the wrong thing, not that all is well.
    expect(given.length).toBeGreaterThan(5);
    expect(given.filter((entry) => !ALLOWED.includes(entry.split(': ')[1] ?? ''))).toEqual([]);
  });

  it('is never put together by hand, where a word could slip in', () => {
    const byHand = files.flatMap(({ name, text }) =>
      [
        ...text.matchAll(
          /\brouter\.(?:push|replace|navigate|dismissTo)\(\s*(`|'[^']*\?|"[^"]*\?)/g,
        ),
      ].map(([found]) => `${name}: ${found}`),
    );
    expect(byHand).toEqual([]);
  });

  /**
   * What the two above cannot read, they pass over without a word: an object
   * with another in it, `params` from a variable, a name under an id's key, a
   * <Link>. So every way to another screen is written out where it is taken, in
   * one of the shapes read here.
   */
  it('is written out where a screen is opened: a plain path, or a path and ids', () => {
    const id = String.raw`\w+: (?:[\w.!]+\.(?:id|messageId)|'1')`;
    const ids = String.raw`\{ ${id}(?:, ${id})*,? \}`;
    const written = new RegExp(
      String.raw`^(?:'[^'?]*'|${ids}|\{ pathname: '[^'?]*', params: ${ids},? \})\)`,
    );
    const opened = files.flatMap(({ name, text }) => {
      const line = text.replace(/\s+/g, ' ');
      return [
        ...line.matchAll(
          /\b(?:router|navigation)\.(?:push|replace|navigate|dismissTo|prefetch|setParams)\(\s*/g,
        ),
      ].map((call) => ({ name, to: line.slice(call.index + call[0].length) }));
    });
    const unread = opened.filter(({ to }) => !written.test(to));

    expect(opened.length).toBeGreaterThan(30);
    expect(unread.map(({ name, to }) => `${name}: ${to.slice(0, 40)}`)).toEqual([
      // One of three plain paths, from the root layout's own table of them.
      expect.stringMatching(/^app.{1,2}_layout\.tsx: holdOn\);/),
    ]);
  });

  it('is given in no other way: by a router taken apart, or a <Link>', () => {
    const others = files.flatMap(({ name, text }) =>
      [
        ...text.matchAll(
          /\{[^{}]*\}\s*=\s*(?:useRouter|useNavigation|router|navigation)\b|<(?:Link|Redirect)\b[^>]*?\shref=(?!"[^"?]*")/g,
        ),
      ].map(([found]) => `${name}: ${found}`),
    );
    expect(others).toEqual([]);
  });
});
