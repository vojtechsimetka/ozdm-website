import { error } from '@sveltejs/kit'
import { marked } from 'marked'

import { minutes, news } from '#lib/server/content.ts'

export const entries = () => news.map(({ slug }) => ({ slug }))

export async function load({ params }) {
  const post = news.find(({ slug }) => slug === params.slug)
  if (post === undefined) error(404, 'Reportáž neexistuje')
  const { body, ...rest } = post
  return {
    post: rest,
    bodyHtml: body === undefined ? undefined : await marked.parse(body),
    minutes: minutes.find(({ event, legacyPdf }) => event === post.event && legacyPdf === undefined)
      ?.slug,
  }
}
