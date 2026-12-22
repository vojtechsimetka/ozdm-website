import staticAdapter from '@sveltejs/adapter-static'
import { sveltekit } from '@sveltejs/kit/vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      adapter: staticAdapter({ fallback: '404.html' }),
      paths: {
        // GitHub Pages serve the site from /ozdm-website, PR previews from /ozdm-website/pr-{num}
        base: (process.env.VITE_BASE_URL ?? '') as '' | `/${string}`,
        // For absolute URLs: canonical links, Open Graph, the sitemap and the calendar
        origin: process.env.VITE_SITE_ORIGIN ?? 'https://vojtechsimetka.github.io',
      },
      prerender: {
        entries: ['*', '/sitemap.xml', '/kalendar.ics'],
      },
    }),
  ],
  test: {
    include: ['src/**/*.{test,spec}.{js,ts}'],
  },
})
