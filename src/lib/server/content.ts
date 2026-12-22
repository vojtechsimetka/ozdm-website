import type { z } from 'zod'

import {
  eventSchema,
  minutesSchema,
  newsSchema,
  parseContent,
  settingsSchema,
} from '../content-schema'
import type { EventSummary } from '../events'

type RawFiles = Record<string, unknown>

function parseFiles<T extends z.ZodType>(files: RawFiles, schema: T) {
  return Object.entries(files).map(([path, raw]) => ({
    ...(parseContent(schema, path, raw) as z.output<T> & object),
    slug: path.slice(path.lastIndexOf('/') + 1, -'.json'.length),
  }))
}

// `import.meta.glob` needs relative paths (no `#lib`) and literal options.

/** All events, oldest first. */
export const events = parseFiles(
  import.meta.glob('../../content/events/*.json', { eager: true, import: 'default' }),
  eventSchema,
).sort((a, b) => a.start.localeCompare(b.start))

/** All posts, newest first. */
export const news = parseFiles(
  import.meta.glob('../../content/news/*.json', { eager: true, import: 'default' }),
  newsSchema,
).sort((a, b) => b.date.localeCompare(a.date))

type ContentEvent = (typeof events)[number]

function requireEvent(slug: string, usedIn: string): ContentEvent {
  const event = events.find((item) => item.slug === slug)
  if (event === undefined) throw new Error(`Chyba v obsahu ${usedIn}: akce „${slug}“ neexistuje`)
  return event
}

for (const post of news) {
  if (post.event !== undefined) requireEvent(post.event, `news/${post.slug}.json`)
}

/** Published minutes with their meeting, newest first. Drafts never leave this module. */
export const minutes = parseFiles(
  import.meta.glob('../../content/minutes/*.json', { eager: true, import: 'default' }),
  minutesSchema,
)
  .filter(({ published }) => published)
  .map((item) => ({ ...item, meeting: requireEvent(item.event, `minutes/${item.slug}.json`) }))
  .sort((a, b) => b.meeting.start.localeCompare(a.meeting.start))

const [settingsFile] = Object.entries(
  import.meta.glob('../../content/settings.json', { eager: true, import: 'default' }),
)
export const settings = parseContent(settingsSchema, ...settingsFile)

/** The part of an event that lists, cards and the calendar need. */
export function summarize(event: ContentEvent): EventSummary {
  const { slug, kind, title, start, end, timeUnknown, dateLabel, place, summary, sample } = event
  return { slug, kind, title, start, end, timeUnknown, dateLabel, place, summary, sample }
}
