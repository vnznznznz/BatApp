type Theme = typeof import('@/constants/theme');
type Os = 'ios' | 'android' | 'web';

/**
 * The theme as it is on `os`: the fonts are chosen once, while the module is
 * read, so it is read again here with a Platform that says `os`.
 */
function themeOn(os: Os): Theme {
  let theme: Theme | undefined;
  jest.isolateModules(() => {
    const { Platform } = jest.requireActual<typeof import('react-native')>('react-native');
    Platform.select = ((choices: Partial<Record<Os | 'native' | 'default', unknown>>) =>
      choices[os] ??
      (os === 'web' ? undefined : choices.native) ??
      choices.default) as typeof Platform.select;
    theme = jest.requireActual<Theme>('@/constants/theme');
  });
  if (!theme) throw new Error('The theme was not loaded.');
  return theme;
}

const families = (os: Os) =>
  Object.values(themeOn(os).Typography).map((style) => style.fontFamily as string);

/** The names CSS keeps for "whatever this device has of the kind". */
const GENERIC = ['sans-serif', 'serif', 'monospace'];

describe('the fonts', () => {
  /**
   * "normal", which Android takes for its own sans, is no font in a browser: the
   * whole app was set in Times there. (Found in the browser.)
   */
  it('end, in the browser, in a name every browser knows', () => {
    for (const family of families('web')) {
      const names = family.split(',').map((name) => name.trim());
      expect(GENERIC).toContain(names.at(-1));
      expect(names).not.toContain('normal');
    }
  });

  it('keep letters and functions apart in the browser as on a phone', () => {
    const { Typography } = themeOn('web');
    expect(Typography.title.fontFamily).toMatch(/, serif$/);
    expect(Typography.body.fontFamily).toMatch(/, sans-serif$/);
    expect(Typography.mono.fontFamily).toMatch(/, monospace$/);
  });

  it('are the phones’ own on phones', () => {
    expect(new Set(families('ios'))).toEqual(new Set(['ui-serif', 'system-ui', 'ui-monospace']));
    expect(new Set(families('android'))).toEqual(new Set(['serif', 'normal', 'monospace']));
  });
});
