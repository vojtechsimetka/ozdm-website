import type { EventSummary } from './events'

type IcsEvent = EventSummary & { url: string }

// Rules valid since 1996; the calendar holds no older events.
const PRAGUE_TIMEZONE = [
  'BEGIN:VTIMEZONE',
  'TZID:Europe/Prague',
  'BEGIN:DAYLIGHT',
  'TZOFFSETFROM:+0100',
  'TZOFFSETTO:+0200',
  'TZNAME:CEST',
  'DTSTART:19960331T020000',
  'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU',
  'END:DAYLIGHT',
  'BEGIN:STANDARD',
  'TZOFFSETFROM:+0200',
  'TZOFFSETTO:+0100',
  'TZNAME:CET',
  'DTSTART:19961027T030000',
  'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU',
  'END:STANDARD',
  'END:VTIMEZONE',
]

const escapeText = (text: string): string =>
  text.replace(/[\\;,]/g, '\\$&').replace(/\r?\n/g, '\\n')

/** Lines may have at most 75 bytes; longer ones continue on the next line after a space. */
function fold(line: string): string {
  const encoder = new TextEncoder()
  let result = ''
  let length = 0
  for (const char of line) {
    const size = encoder.encode(char).length
    if (length + size > 75) {
      result += '\r\n '
      length = 1
    }
    result += char
    length += size
  }
  return result
}

const compactDate = (value: string): string => value.slice(0, 10).replaceAll('-', '')
const compactTime = (value: string): string =>
  `${compactDate(value)}T${value.slice(11, 16).replace(':', '')}00`

function dayAfter(value: string): string {
  const date = new Date(`${value.slice(0, 10)}T00:00:00Z`)
  date.setUTCDate(date.getUTCDate() + 1)
  return compactDate(date.toISOString())
}

function eventLines(event: IcsEvent, stamp: string): string[] {
  const lines = ['BEGIN:VEVENT', `UID:${event.slug}@ozdm.cz`, `DTSTAMP:${stamp}`]
  if (event.timeUnknown) {
    lines.push(
      `DTSTART;VALUE=DATE:${compactDate(event.start)}`,
      `DTEND;VALUE=DATE:${dayAfter(event.end ?? event.start)}`,
    )
  } else {
    lines.push(`DTSTART;TZID=Europe/Prague:${compactTime(event.start)}`)
    if (event.end !== undefined) lines.push(`DTEND;TZID=Europe/Prague:${compactTime(event.end)}`)
  }
  const title = event.sample ? `[UKÁZKA] ${event.title}` : event.title
  lines.push(`SUMMARY:${escapeText(title)}`, `LOCATION:${escapeText(event.place)}`)
  if (event.summary !== undefined) lines.push(`DESCRIPTION:${escapeText(event.summary)}`)
  lines.push(`URL:${event.url}`, 'END:VEVENT')
  return lines
}

/** An iCalendar file. Events without an exact day are left out. */
export function buildIcs(events: IcsEvent[], now: Date): string {
  const stamp = `${now.toISOString().slice(0, 19).replace(/[-:]/g, '')}Z`
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//OZDM//ozdm-website//CS',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:OZDM – zasedání a akce',
    'X-WR-TIMEZONE:Europe/Prague',
    'REFRESH-INTERVAL;VALUE=DURATION:P1D',
    'X-PUBLISHED-TTL:P1D',
    ...PRAGUE_TIMEZONE,
    ...events
      .filter((event) => event.dateLabel === undefined)
      .flatMap((event) => eventLines(event, stamp)),
    'END:VCALENDAR',
  ]
  return lines.map((line) => `${fold(line)}\r\n`).join('')
}
