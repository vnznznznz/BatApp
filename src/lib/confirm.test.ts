import { Alert, Platform } from 'react-native';

import { Colors } from '@/constants/theme';
import { confirmAction, notify } from '@/lib/confirm';
import { closeQuestions } from '@/lib/page-dialog';
import { QUIET_MS } from '@/lib/quiet';

/**
 * Just enough of a page for the web branch, as in announce.test.ts: React
 * Native's test environment has no DOM. An element knows what it holds, what it
 * was told and who listens to it.
 */
class FakeElement {
  id = '';
  type = '';
  textContent = '';
  style: Record<string, string> = {};
  children: FakeElement[] = [];
  parent: FakeElement | null = null;
  attributes: Record<string, string> = {};
  listeners: Record<string, () => void> = {};
  open = false;

  constructor(
    readonly page: FakePage,
    readonly tag: string,
  ) {
    // A browser from before 2022 has no such thing, and then no method either.
    if (tag === 'dialog' && page.knowsDialogs) this.showModal = () => void (this.open = true);
  }

  showModal?: () => void;
  close() {
    this.open = false;
  }
  setAttribute(name: string, value: string) {
    this.attributes[name] = value;
  }
  addEventListener(name: string, listener: () => void) {
    this.listeners[name] = listener;
  }
  append(...children: FakeElement[]) {
    this.children.push(...children);
    for (const child of children) child.parent = this;
  }
  remove() {
    if (this.parent) this.parent.children = this.parent.children.filter((el) => el !== this);
  }
  focus(options?: { preventScroll?: boolean }) {
    this.page.focused = this;
    // Where a browser goes with the focus, unless it is told not to.
    if (!options?.preventScroll) this.page.scrolledTo = this;
  }
  /** This and everything in it. */
  all(): FakeElement[] {
    return [this, ...this.children.flatMap((child) => child.all())];
  }
}

class FakePage {
  focused: FakeElement | null = null;
  scrolledTo: FakeElement | null = null;
  constructor(readonly knowsDialogs = true) {}
  body = new FakeElement(this, 'body');
  createElement = (tag: string) => new FakeElement(this, tag);

  /** Who hears of a click before anything in the page does. */
  first = new Set<(event: object) => void>();

  dialog = () => this.body.children.at(-1);
  buttons = () => (this.dialog()?.all() ?? []).filter((el) => el.tag === 'button');
  /** A click, and whether what is under it hears of it, and a link there is followed. */
  click = (hears?: () => void) => {
    const click = { heard: true, followed: true };
    const event = {
      stopPropagation: () => void (click.heard = false),
      preventDefault: () => void (click.followed = false),
    };
    this.first.forEach((listener) => listener(event));
    if (click.heard) hears?.();
    return click;
  };
  press = (label: string) => {
    const button = this.buttons().find((el) => el.textContent === label);
    if (!button) throw new Error(`No button "${label}"`);
    this.click(button.listeners.click);
  };
  /** What a screen reader is given for the dialog, by the ids it points to. */
  readAloud = () => {
    const dialog = this.dialog();
    const named = (attribute: string) =>
      dialog?.all().find((el) => el.id && el.id === dialog.attributes[attribute])?.textContent;
    return [
      dialog?.attributes.role,
      named('aria-labelledby'),
      named('aria-describedby'),
      this.focused?.textContent,
    ];
  };
}

type Web = {
  document?: unknown;
  confirm?: unknown;
  alert?: unknown;
  addEventListener?: unknown;
  removeEventListener?: unknown;
};

describe('a question before something that cannot be undone', () => {
  const realOS = Platform.OS;
  const web = globalThis as Web;
  const leaving = new Set<() => void>();

  const question = (onConfirm: () => void) => ({
    title: 'Delete your account?',
    message: 'This cannot be undone.',
    confirmLabel: 'Delete',
    cancelLabel: 'Keep my account',
    destructive: true,
    onConfirm,
  });

  function inBrowser({ knowsDialogs = true } = {}) {
    Platform.OS = 'web';
    const page = new FakePage(knowsDialogs);
    web.document = page;
    // Safari on an iPhone after its own Back: nothing on the screen, and "no".
    web.confirm = jest.fn(() => false);
    web.alert = jest.fn();
    web.addEventListener = (name: string, listener: () => void, capture?: boolean) => {
      if (name === 'popstate') leaving.add(listener);
      if (name === 'click' && capture) page.first.add(listener);
    };
    web.removeEventListener = (name: string, listener: () => void, capture?: boolean) => {
      if (name === 'popstate') leaving.delete(listener);
      if (name === 'click' && capture) page.first.delete(listener);
    };
    return page;
  }

  /** Lets the time go by in which it cannot have been read, and takes no answer. */
  const read = () => jest.advanceTimersByTime(QUIET_MS);

  beforeEach(() => jest.useFakeTimers());

  afterEach(() => {
    closeQuestions();
    jest.useRealTimers();
    Platform.OS = realOS;
    leaving.clear();
    delete web.document;
    delete web.confirm;
    delete web.alert;
    delete web.addEventListener;
    delete web.removeEventListener;
    jest.restoreAllMocks();
  });

  it('is an alert on a phone, with the words on its buttons', () => {
    const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    const onConfirm = jest.fn();

    confirmAction(question(onConfirm));

    expect(alert).toHaveBeenCalledWith('Delete your account?', 'This cannot be undone.', [
      { text: 'Keep my account', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: onConfirm },
    ]);
  });

  /**
   * On an iPhone, by public reports, Safari's `confirm()` says no by itself once
   * someone has used its own Back, and shows nothing: Delete my account and
   * Block would do nothing there. (Found in review.)
   */
  it('is a dialog of the page’s own in a browser, and not the browser’s', () => {
    const page = inBrowser();
    const onConfirm = jest.fn(() => expect(page.dialog()).toBeUndefined());

    confirmAction(question(onConfirm));

    expect(page.dialog()?.open).toBe(true);
    expect(page.buttons().map((el) => el.textContent)).toEqual(['Delete', 'Keep my account']);
    // The focus is on the button that changes nothing.
    expect(page.readAloud()).toEqual([
      'alertdialog',
      'Delete your account?',
      'This cannot be undone.',
      'Keep my account',
    ]);
    // And it is read from its beginning.
    expect(page.scrolledTo).toBeNull();
    expect(onConfirm).not.toHaveBeenCalled();
    const dialog = page.dialog();

    read();
    page.press('Delete');

    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(web.confirm).not.toHaveBeenCalled();
    expect(leaving.size).toBe(0);
    // Closed before it was taken away, which gives the focus back.
    expect(dialog?.open).toBe(false);
  });

  /**
   * It can come up with a button right under the finger that asked for it. On an
   * iPhone's screen the second of two quick taps on Delete my account pressed
   * Delete, and the account was gone; and where half a second was waited, the
   * fourth of a few. (Both found in review.)
   */
  it.each(['Delete', 'Keep my account'])(
    'takes no answer until the tapping has stopped (%s)',
    (label) => {
      const page = inBrowser();
      const onConfirm = jest.fn();
      confirmAction(question(onConfirm));

      for (let tap = 0; tap < 5; tap += 1) {
        jest.advanceTimersByTime(QUIET_MS - 1);
        page.press(label);
      }
      expect(page.dialog()?.open).toBe(true);
      expect(onConfirm).not.toHaveBeenCalled();

      jest.advanceTimersByTime(QUIET_MS);
      page.press(label);
      expect(page.dialog()).toBeUndefined();
      expect(onConfirm).toHaveBeenCalledTimes(label === 'Delete' ? 1 : 0);
    },
  );

  /**
   * And it goes from under the finger that answers: two quick taps on Keep my
   * account signed the courier out, where Sign out was behind it, and two on
   * Keep declined somebody's request. (Found in review.)
   */
  it.each(['Delete', 'Keep my account'])(
    'keeps the taps that follow its answer from the screen behind (%s)',
    (label) => {
      const page = inBrowser();
      confirmAction(question(() => {}));
      read();
      page.press(label);
      expect(page.dialog()).toBeUndefined();

      for (let tap = 0; tap < 5; tap += 1) {
        jest.advanceTimersByTime(QUIET_MS - 1);
        expect(page.click()).toEqual({ heard: false, followed: false });
      }

      jest.advanceTimersByTime(QUIET_MS);
      expect(page.click()).toEqual({ heard: true, followed: true });
    },
  );

  /**
   * A question goes when the account does it was asked of. A notice does not: a
   * deletion that ended with the session over told of it for 24 ms, and the
   * courier stood on the welcome screen without a word. (Found in review.)
   */
  it('goes with the account it was asked of, as a no, and a notice stays', () => {
    const page = inBrowser();
    const onConfirm = jest.fn();
    confirmAction(question(onConfirm));
    const [yes] = page.buttons();
    notify('Deleting your account', 'You were signed out before it was done.');
    read();

    closeQuestions();

    expect(page.body.children).toHaveLength(1);
    expect(page.readAloud()[1]).toBe('Deleting your account');
    page.press('OK');
    expect(page.body.children).toHaveLength(0);
    expect(leaving.size).toBe(0);
    yes?.listeners.click?.();
    expect(onConfirm).not.toHaveBeenCalled();
  });

  /** With text at 200%, half of "Block @maximilianefriederik?" was cut off. (Found in review.) */
  it('goes on with a long username on the next line', () => {
    const page = inBrowser();

    confirmAction(question(() => {}));

    expect(page.dialog()?.children[0]?.style.overflowWrap).toBe('anywhere');
  });

  it('marks the button that destroys something, and only that', () => {
    const page = inBrowser();

    confirmAction(question(() => {}));
    expect(page.buttons()[0]?.style.color).toBe(Colors.danger);

    confirmAction({ ...question(() => {}), destructive: false });
    expect(page.buttons()[0]?.style.color).toBe(Colors.onAccent);
  });

  it.each([
    ['the other button', (page: FakePage) => page.press('Keep my account')],
    ['Escape', (page: FakePage) => page.dialog()?.listeners.close?.()],
    ['Back, which leaves the screen it was about', () => leaving.forEach((leave) => leave())],
  ])('is taken for a no by %s', (_, answer) => {
    const page = inBrowser();
    const onConfirm = jest.fn();
    confirmAction(question(onConfirm));
    const [yes] = page.buttons();
    read();

    answer(page);

    expect(page.dialog()).toBeUndefined();
    expect(leaving.size).toBe(0);
    // And that is the answer: the button that is gone does nothing any more.
    yes?.listeners.click?.();
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('is the browser’s own where a browser knows no dialogs in a page', () => {
    const page = inBrowser({ knowsDialogs: false });
    const onConfirm = jest.fn();

    confirmAction(question(onConfirm));
    expect(web.confirm).toHaveBeenCalledWith('Delete your account?\n\nThis cannot be undone.');
    expect(onConfirm).not.toHaveBeenCalled();

    web.confirm = () => true;
    confirmAction(question(onConfirm));
    expect(onConfirm).toHaveBeenCalledTimes(1);

    notify('Could not sign out', 'Please try again.');
    expect(web.alert).toHaveBeenCalledWith('Could not sign out\n\nPlease try again.');
    expect(page.body.children).toEqual([]);
  });

  it('tells of a failure in the same way, with one button', () => {
    const page = inBrowser();

    notify('Could not sign out', 'Please try again.');

    expect(page.readAloud()).toEqual([
      'alertdialog',
      'Could not sign out',
      'Please try again.',
      'OK',
    ]);
    read();
    page.press('OK');
    expect(page.dialog()).toBeUndefined();
    expect(web.alert).not.toHaveBeenCalled();
  });
});
