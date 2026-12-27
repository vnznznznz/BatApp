import type { ImperativeRouter } from 'expo-router';

/**
 * Back to the screen this one was opened from, or to the start.
 *
 * A screen opened straight from a link has nothing behind it, and neither has
 * one that a browser has loaded again, which a phone does by itself with a page
 * left in the background. There a Back that only went back did nothing at all,
 * and the version on an iPhone's home screen has no button of the browser's to
 * leave by instead. (Found in review.)
 */
export function goBack(router: Pick<ImperativeRouter, 'back' | 'canGoBack' | 'replace'>): void {
  if (router.canGoBack()) router.back();
  else router.replace('/');
}
