import { buildIcs } from '#lib/ics.ts'
import { events, summarize } from '#lib/server/content.ts'

export const prerender = true
export const trailingSlash = 'never'

export function GET({ url }) {
  const items = events.map((event) => ({
    ...summarize(event),
    url: new URL(`akce/${event.slug}/`, url).href,
  }))
  return new Response(buildIcs(items, new Date()), {
    headers: { 'content-type': 'text/calendar; charset=utf-8' },
  })
}
