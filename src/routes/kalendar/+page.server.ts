import { events, summarize } from '#lib/server/content.ts'

export function load() {
  return { events: events.map(summarize) }
}
