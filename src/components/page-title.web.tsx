import Head from 'expo-router/head';

/**
 * The name in the browser's tab, history and bookmarks.
 *
 * Not in the page's frame (+html.tsx), where a title belongs: Expo puts an empty
 * one in front of it, a browser goes by the first, and the tab then showed the
 * page's address. (Found in the browser.)
 */
export function PageTitle() {
  return (
    <Head>
      <title>Night Courier</title>
    </Head>
  );
}
