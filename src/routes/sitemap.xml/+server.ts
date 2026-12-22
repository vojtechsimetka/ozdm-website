import { events, minutes, news } from '#lib/server/content.ts'

export const prerender = true
export const trailingSlash = 'never'

export function GET({ url }) {
  const paths = [
    './',
    'o-nas/',
    'kalendar/',
    'co-se-delo/',
    'zapisy/',
    'pridej-se/',
    ...events.map(({ slug }) => `akce/${slug}/`),
    ...news.map(({ slug }) => `co-se-delo/${slug}/`),
    ...minutes
      .filter(({ legacyPdf }) => legacyPdf === undefined)
      .map(({ slug }) => `zapisy/${slug}/`),
  ]
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${new URL(path, url).href}</loc></url>`).join('\n')}
</urlset>
`
  return new Response(body, { headers: { 'content-type': 'application/xml' } })
}
