/**
 * Dates in the content are Prague wall-clock strings (`YYYY-MM-DDTHH:mm`), without an offset.
 * They sort and compare as plain strings, so no visitor's time zone can shift them.
 */

const WEEKDAYS = ['Neděle', 'Pondělí', 'Úterý', 'Středa', 'Čtvrtek', 'Pátek', 'Sobota']
const WEEKDAYS_SHORT = ['ne', 'po', 'út', 'st', 'čt', 'pá', 'so']

export type DateParts = { year: number; month: number; day: number }

export function parseDate(value: string): DateParts {
  const [year, month, day] = value.slice(0, 10).split('-').map(Number)
  return { year, month, day }
}

/** The current time in Prague in the same format as the content. */
export function pragueNow(now: Date = new Date()): string {
  // The Swedish locale formats as `YYYY-MM-DD HH:mm`
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Prague',
    dateStyle: 'short',
    timeStyle: 'short',
  })
    .format(now)
    .replace(' ', 'T')
}

function weekdayIndex(value: string): number {
  const { year, month, day } = parseDate(value)
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay()
}

export const weekday = (value: string): string => WEEKDAYS[weekdayIndex(value)]
export const weekdayShort = (value: string): string => WEEKDAYS_SHORT[weekdayIndex(value)]

/** `3. 12.` */
export function formatDayMonth(value: string): string {
  const { month, day } = parseDate(value)
  return `${day}. ${month}.`
}

/** `3. 12. 2026` */
export function formatDate(value: string): string {
  return `${formatDayMonth(value)} ${parseDate(value).year}`
}

/** `8:00` */
export function formatTime(value: string): string {
  const [hours, minutes] = value.slice(11, 16).split(':')
  return `${Number(hours)}:${minutes}`
}
