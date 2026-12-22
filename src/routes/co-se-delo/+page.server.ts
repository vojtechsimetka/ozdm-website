import { news } from '#lib/server/content.ts'

export function load() {
  return {
    news: news.map(({ photos, body: _body, ...post }) => ({ ...post, photo: photos.at(0) })),
  }
}
