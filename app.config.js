/**
 * The app's settings are in app.json. This adds one to them, and only where it is
 * asked for: the folder of the site the browser version is published in, which
 * Expo writes into its links and into the way it reads a page's address.
 *
 * scripts/build-web-app.mjs asks for it. Every other build - the phone apps,
 * `npm run web`, the tests - gets app.json as it is: on a phone a folder means
 * nothing, and there Expo would take it out of every link that opens the app.
 *
 * Expo has no other way to be told: neither a flag nor a variable of its own.
 * With this file beside it, app.json is still written to by `eas init`, for the
 * project's id: it looks whether what it wrote comes out of this file, and it
 * does, because this file starts from `config`. `npx expo install` is stricter.
 * A package that brings a plugin is installed, and then the command ends with an
 * error and prints the lines: they go into app.json by hand.
 */
module.exports = ({ config }) => {
  const folder = process.env.NIGHT_COURIER_WEB_FOLDER;
  if (!folder) return config;
  if (!/^(\/[a-z0-9-]+)+$/.test(folder))
    throw new Error(
      `NIGHT_COURIER_WEB_FOLDER must be a path such as /night-courier/app, got "${folder}"`,
    );
  return { ...config, experiments: { ...config.experiments, baseUrl: folder } };
};
