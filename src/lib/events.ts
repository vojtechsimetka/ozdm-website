import { formatDate, formatDayMonth, formatTime, parseDate, weekday } from './dates'

export type EventKind = 'zasedani' | 'akce'

export type EventDate = {
  start: string
  end?: string
  /** Only the day is known so far; the time part of `start` is not shown. */
  timeUnknown?: boolean
  /** The exact day is not known: shown instead of the date, e.g. "Prosinec 2025". */
  dateLabel?: string
}

export type EventSummary = EventDate & {
  slug: string
  kind: EventKind
  title: string
  place: string
  summary?: string
  sample?: boolean
}

export const KIND_LABELS: Record<EventKind, string> = { zasedani: 'Zasedání', akce: 'Akce' }

/** The last moment at which the event still counts as upcoming. */
export function eventEnd(event: EventDate): string {
  if (event.dateLabel !== undefined) return `${event.start.slice(0, 7)}-31T23:59`
  if (event.end !== undefined && !event.timeUnknown) return event.end
  return `${(event.end ?? event.start).slice(0, 10)}T23:59`
}

export const isPast = (event: EventDate, now: string): boolean => eventEnd(event) < now

/** The nearest meeting that has not ended yet. */
export function nextMeeting<T extends EventDate & { kind: EventKind }>(
  events: T[],
  now: string,
): T | undefined {
  return events
    .filter((event) => event.kind === 'zasedani' && !isPast(event, now))
    .sort((a, b) => a.start.localeCompare(b.start))
    .at(0)
}

/** "Březnové zasedání: Evropa a vše kolem ní" → "Evropa a vše kolem ní" */
export function meetingTopic(title: string): string {
  const separator = title.indexOf(': ')
  return separator === -1 ? title : title.slice(separator + 2)
}

/** `8:00–12:30`, or undefined while the time is not known. */
export function formatEventTime(event: EventDate): string | undefined {
  if (event.timeUnknown || event.dateLabel !== undefined) return undefined
  const sameDay = event.end?.slice(0, 10) === event.start.slice(0, 10)
  return event.end !== undefined && sameDay
    ? `${formatTime(event.start)}–${formatTime(event.end)}`
    : formatTime(event.start)
}

/** `26. 3. 2026`, `5.–6. 12. 2026` style ranges, or the label of an event without an exact day. */
export function formatEventDate(event: EventDate): string {
  if (event.dateLabel !== undefined) return event.dateLabel
  if (event.end !== undefined && event.end.slice(0, 10) !== event.start.slice(0, 10)) {
    const sameYear = parseDate(event.start).year === parseDate(event.end).year
    return `${sameYear ? formatDayMonth(event.start) : formatDate(event.start)} – ${formatDate(event.end)}`
  }
  return formatDate(event.start)
}

/** `Čtvrtek 26. 3. 2026, 8:00–12:30` */
export function formatEventWhen(event: EventDate, now: string): string {
  if (event.dateLabel !== undefined) return event.dateLabel
  const date = `${weekday(event.start)} ${formatEventDate(event)}`
  const time = formatEventTime(event)
  if (time !== undefined) return `${date}, ${time}`
  return isPast(event, now) ? date : `${date}, čas upřesníme`
}
