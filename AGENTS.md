# AGENTS.md

Guidance for AI agents working in this repository. See `README.md` for commands, structure and
deployment, `docs/ZADANI.md` for the brief and `docs/navrh/` for the designs.

- SvelteKit 3 without `svelte.config.js`: options go to the `sveltekit(...)` plugin in
  `vite.config.ts`. Import from `#lib/...` with the full file name; relative imports omit `.ts`.
- Every page is prerendered with a trailing slash. Link with `resolve('zapisy/')` or
  ``resolve(`akce/${slug}/`)``, never with a raw path. The site runs under a base path.
- Dates in the content are Prague wall-clock strings and are compared as strings
  (`src/lib/dates.ts`). Anything that depends on today uses `useNow()`, so that it stays correct
  between builds.
- A content field lives in three places: `src/lib/content-schema.ts`, `static/admin/config.yml` and
  the page that shows it.
- Never `null` (only `undefined`), never `any`. File names are kebab-case.
- Red (`accent`) is only for text, icons, dots and outlines, never a filled surface. Mobile first;
  the `desk:` variant (900 px) switches to the desktop design.
- User-facing text is Czech and informal (tykání). Code and comments are English.
- Logic without UI has unit tests next to it. Before committing run `pnpm format` and
  `pnpm check:all`. Use conventional commits.
