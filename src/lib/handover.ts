import { supabase } from '@/lib/supabase';

/**
 * What one screen tells the next that must not stand in an address.
 *
 * In the browser version a screen's parameters are the page's address. They
 * stand in the address bar and stay in the browser's history, and each time the
 * page is loaded again - which a phone does by itself with a page that was left
 * in the background - they are sent to the server the page comes from. That
 * server is GitHub's, and whom somebody writes to, or the email address they
 * sign in with, is no business of its. So a route carries ids and nothing else,
 * and the words that go with them are handed over here.
 *
 * In memory only, like everything else the app keeps about an account
 * (drafts.ts): a page loaded again finds nothing here, and every screen that
 * asks has to get along without. Forgotten the moment anyone signs out.
 */
export type Handed =
  /** The email address typed on the form "I forgot my password" was pressed on. */
  | 'address'
  /** What a courier is called where a letter to them was begun. */
  | 'name'
  /** The username of a courier who is being reported. */
  | 'username';

const handed = new Map<string, string>();
let listening = false;

/**
 * Asks the client, once, to say when someone signs out. Not done on import: a
 * module that only holds words should not reach for the session until there is
 * a word to forget.
 */
function forgetOnSignOut() {
  if (listening) return;
  listening = true;
  supabase.auth.onAuthStateChange((event) => {
    if (event === 'SIGNED_OUT') forgetHandedOver();
  });
}

const entry = (what: Handed, whose: string) => `${what} ${whose}`;

/** For the screen about to open. `whose` is the id of the courier the words are about. */
export function handOver(what: Handed, words: string, whose = ''): void {
  forgetOnSignOut();
  handed.set(entry(what, whose), words);
}

/** What was handed over, or null: nothing was, or the page has been loaded again since. */
export function handedOver(what: Handed, whose = ''): string | null {
  return handed.get(entry(what, whose)) ?? null;
}

/** Everything: at a sign-out, and for tests, each a freshly opened app. */
export function forgetHandedOver(): void {
  handed.clear();
}
