import { error } from '@sveltejs/kit'

import { minutes, news } from '#lib/server/content.ts'

const readable = minutes.filter(({ legacyPdf }) => legacyPdf === undefined)

export const entries = () => readable.map(({ slug }) => ({ slug }))

export function load({ params }) {
  const record = readable.find(({ slug }) => slug === params.slug)
  if (record === undefined) error(404, 'Zápis neexistuje')
  return { minutes: record, post: news.find(({ event }) => event === record.event)?.slug }
}
