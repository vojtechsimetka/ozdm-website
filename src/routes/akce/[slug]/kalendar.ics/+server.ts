import { error } from '@sveltejs/kit'

import { buildIcs } from '#lib/ics.ts'
import { events, summarize } from '#lib/server/content.ts'

export const prerender = true
export const trailingSlash = 'never'

export function GET({ params, url }) {
  const event = events.find(({ slug }) => slug === params.slug)
  if (event === undefined) error(404, 'Akce neexistuje')
  return new Response(
    buildIcs([{ ...summarize(event), url: new URL('.', url).href }], new Date()),
    {
      headers: { 'content-type': 'text/calendar; charset=utf-8' },
    },
  )
}
