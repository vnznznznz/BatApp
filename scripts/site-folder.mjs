/**
 * Where the two scripts that build for the site's repository may write.
 *
 * What they make goes into the checkout of the site, vnznznznz.github.io, and
 * never into this repository, which is public and does not carry it: the pages
 * have the operator's name, address and email on them, and the browser version
 * has the Supabase project's address in it. Built anywhere inside here - "--out ."
 * for the site's checkout, mistyped - they are one `git add -A` from being
 * published with the code.
 */

import { existsSync, realpathSync } from 'node:fs';
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

/** This repository. */
export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

/**
 * The folder `path` names as the file system has it: through every link, as
 * far as the folders exist, and the rest as written.
 */
function realFolder(path) {
  const rest = [];
  let existing = resolve(path);
  while (!existsSync(existing)) {
    rest.unshift(basename(existing));
    existing = dirname(existing);
  }
  return join(realpathSync.native(existing), ...rest);
}

/**
 * Whether `path` is this repository or a folder in it, by any way there. A
 * folder beside it whose name begins as its own does is outside it.
 */
export function isInThisRepository(path) {
  const fromRoot = relative(realFolder(ROOT), realFolder(path));
  return !(fromRoot === '..' || fromRoot.startsWith(`..${sep}`) || isAbsolute(fromRoot));
}
