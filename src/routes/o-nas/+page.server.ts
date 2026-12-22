import { settings } from '#lib/server/content.ts'

export function load() {
  return { people: settings.people, timeline: settings.timeline }
}
