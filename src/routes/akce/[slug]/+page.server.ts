import { error } from '@sveltejs/kit'

import { events, minutes, news } from '#lib/server/content.ts'

export const entries = () => events.map(({ slug }) => ({ slug }))

export function load({ params }) {
  const event = events.find(({ slug }) => slug === params.slug)
  if (event === undefined) error(404, 'Akce neexistuje')
  const record = minutes.find((item) => item.event === event.slug)
  return {
    event,
    minutes: record && { slug: record.slug, legacyPdf: record.legacyPdf },
    post: news.find((item) => item.event === event.slug)?.slug,
  }
}
