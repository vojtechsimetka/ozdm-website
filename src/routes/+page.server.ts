import { news } from '#lib/server/content.ts'

export function load() {
  return {
    news: news.slice(0, 3).map(({ photos, body: _body, ...post }) => ({
      ...post,
      photo: photos.at(0),
    })),
  }
}
