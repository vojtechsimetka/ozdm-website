/**
 * Central registry of external URLs used across the site. Contacts and social networks are
 * content, so editors change them in `src/content/settings.json` through the CMS.
 *
 * The `svelte/no-navigation-without-resolve` ESLint rule flags raw `href` attributes because it
 * expects `resolve()` for internal routes. When linking out from a bare `<a>`, suppress it inline.
 */
export default {
  /** Map search for a place in Opava. */
  mapSearch: (place: string) =>
    `https://mapy.com/cs/zakladni?q=${encodeURIComponent(`${place}, Opava`)}`,
} as const
