import { Colors, Radius, Spacing, Typography } from '@/constants/theme';

/**
 * A question or a notice drawn into the page: what `Alert` is on a phone, for
 * the browser version.
 *
 * The browser's own `confirm()` stood here before. On an iPhone, by public
 * reports, Safari does not show it once someone has used its own Back, and
 * answers "no" by itself: Delete my account, Block, Remove and every move to
 * another city would do nothing, without a word. (Found in review.) It also puts
 * the page's address above the question, and calls its buttons OK and Cancel
 * whatever they do.
 */
export type PageButton = {
  label: string;
  kind: 'primary' | 'secondary' | 'danger';
  /** Runs once the dialog is gone. Without it the button only closes. */
  onPress?: () => void;
};

let shown = 0;

/**
 * Shows it, over everything else and with nothing else to be reached, until a
 * button is pressed. Escape, and Back on an Android phone, close it as the last
 * button does. That one changes nothing, and has the focus from the start.
 *
 * @returns whether it could be shown: a browser from before 2022 may not know
 * how to.
 */
export function showPageDialog(title: string, message: string, buttons: PageButton[]): boolean {
  const page = globalThis.document;
  const dialog = page?.createElement('dialog');
  if (!page?.body || typeof dialog?.showModal !== 'function') return false;

  const id = `night-courier-dialog-${++shown}`;
  dialog.setAttribute('role', 'alertdialog');
  dialog.setAttribute('aria-labelledby', `${id}-title`);
  dialog.setAttribute('aria-describedby', `${id}-message`);
  Object.assign(dialog.style, SCRIM);

  const heading = page.createElement('h2');
  heading.id = `${id}-title`;
  heading.textContent = title;
  Object.assign(heading.style, typeset('heading'), { margin: '0', color: Colors.text });

  const words = page.createElement('p');
  words.id = `${id}-message`;
  words.textContent = message;
  Object.assign(words.style, typeset('body'), { margin: '0', color: Colors.textSecondary });

  // Closed once, by whichever comes first: a button, the browser, or the
  // courier leaving the screen the question was about.
  let open = true;
  function close(then?: () => void) {
    if (!open) return;
    open = false;
    globalThis.removeEventListener('popstate', leave);
    // Gives the focus back to the button that asked.
    dialog?.close();
    dialog?.remove();
    then?.();
  }
  const leave = () => close();

  const controls = buttons.map(({ label, kind, onPress }) => {
    const button = page.createElement('button');
    button.type = 'button';
    button.textContent = label;
    Object.assign(button.style, typeset('label'), BUTTON, KINDS[kind]);
    button.addEventListener('click', () => close(onPress));
    return button;
  });

  const card = page.createElement('div');
  Object.assign(card.style, CARD);
  card.append(heading, words, ...controls);
  dialog.append(card);
  page.body.append(dialog);

  dialog.addEventListener('close', leave);
  globalThis.addEventListener('popstate', leave);
  dialog.showModal();
  // Without going there: in a low window the question is to be read from its
  // beginning, and not from its buttons.
  controls.at(-1)?.focus({ preventScroll: true });
  card.scrollTop = 0;
  return true;
}

/** An entry of the type scale, in a stylesheet's words. */
function typeset(variant: 'heading' | 'body' | 'label') {
  const { fontFamily, fontSize, lineHeight, ...rest } = Typography[variant];
  return { fontFamily, fontSize: `${fontSize}px`, lineHeight: `${lineHeight}px`, ...rest };
}

// Set on the elements themselves, so that nothing of it has to be found in a
// stylesheet that another build of the page might not have. The dialog is the
// whole window, with the card in its middle.
const SCRIM = {
  position: 'fixed',
  inset: '0',
  width: '100%',
  height: '100%',
  maxWidth: 'none',
  maxHeight: 'none',
  boxSizing: 'border-box',
  margin: '0',
  padding: `${Spacing.lg}px`,
  border: '0',
  background: Colors.scrim,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const CARD = {
  width: '100%',
  maxWidth: '400px',
  // Deleting an account takes many words: in a low window they scroll.
  maxHeight: '100%',
  overflow: 'auto',
  boxSizing: 'border-box',
  padding: `${Spacing.lg}px`,
  border: `1px solid ${Colors.borderStrong}`,
  borderRadius: `${Radius.lg}px`,
  background: Colors.surface,
  display: 'flex',
  flexDirection: 'column',
  gap: `${Spacing.md}px`,
};

const BUTTON = {
  flexShrink: '0',
  minHeight: '50px',
  padding: `0 ${Spacing.lg}px`,
  border: '1px solid transparent',
  borderRadius: `${Radius.md}px`,
  cursor: 'pointer',
  touchAction: 'manipulation',
};

/** As the app's own buttons are drawn (src/components/button.tsx). */
const KINDS = {
  primary: { background: Colors.accent, color: Colors.onAccent },
  secondary: {
    background: Colors.surfaceRaised,
    borderColor: Colors.border,
    color: Colors.text,
  },
  danger: { background: 'transparent', borderColor: Colors.danger, color: Colors.danger },
};
