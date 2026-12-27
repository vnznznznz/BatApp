import { Alert, Platform } from 'react-native';

import { confirmAction, notify } from '@/lib/confirm';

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
  focus() {
    this.page.focused = this;
  }
  /** This and everything in it. */
  all(): FakeElement[] {
    return [this, ...this.children.flatMap((child) => child.all())];
  }
}

class FakePage {
  focused: FakeElement | null = null;
  constructor(readonly knowsDialogs = true) {}
  body = new FakeElement(this, 'body');
  createElement = (tag: string) => new FakeElement(this, tag);

  dialog = () => this.body.children.at(-1);
  buttons = () => (this.dialog()?.all() ?? []).filter((el) => el.tag === 'button');
  press = (label: string) => {
    const button = this.buttons().find((el) => el.textContent === label);
    if (!button) throw new Error(`No button "${label}"`);
    button.listeners.click?.();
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
    web.addEventListener = (name: string, listener: () => void) =>
      name === 'popstate' && leaving.add(listener);
    web.removeEventListener = (_: string, listener: () => void) => leaving.delete(listener);
    return page;
  }

  afterEach(() => {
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
    expect(onConfirm).not.toHaveBeenCalled();

    page.press('Delete');

    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(web.confirm).not.toHaveBeenCalled();
    expect(leaving.size).toBe(0);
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
    page.press('OK');
    expect(page.dialog()).toBeUndefined();
    expect(web.alert).not.toHaveBeenCalled();
  });
});
