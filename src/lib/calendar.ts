import type { EventKind, EventSummary } from './events'

const MONTHS = [
  'Leden',
  'Únor',
  'Březen',
  'Duben',
  'Květen',
  'Červen',
  'Červenec',
  'Srpen',
  'Září',
  'Říjen',
  'Listopad',
  'Prosinec',
]
const MONTHS_GENITIVE = [
  'ledna',
  'února',
  'března',
  'dubna',
  'května',
  'června',
  'července',
  'srpna',
  'září',
  'října',
  'listopadu',
  'prosince',
]

/** `month` is 1–12. */
export type Month = { year: number; month: number }
export type KindFilter = 'vse' | EventKind

export function monthOf(date: string): Month {
  return { year: Number(date.slice(0, 4)), month: Number(date.slice(5, 7)) }
}

export function shiftMonth({ year, month }: Month, by: number): Month {
  const index = year * 12 + (month - 1) + by
  return { year: Math.floor(index / 12), month: (((index % 12) + 12) % 12) + 1 }
}

export const monthLabel = ({ year, month }: Month): string => `${MONTHS[month - 1]} ${year}`

/** `3. prosince`, for screen readers. */
export const dayLabel = ({ month }: Month, day: number): string =>
  `${day}. ${MONTHS_GENITIVE[month - 1]}`

/** Cells of a Monday-first month grid; `undefined` pads the days before the 1st. */
export function monthGrid({ year, month }: Month): (number | undefined)[] {
  const offset = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7
  const count = new Date(Date.UTC(year, month, 0)).getUTCDate()
  return [
    ...Array.from({ length: offset }, () => undefined),
    ...Array.from({ length: count }, (_, index) => index + 1),
  ]
}

export function dateString({ year, month }: Month, day: number): string {
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

/** Whether the event takes place on the day; events lasting several days match each of them. */
export function isOnDay(event: EventSummary, date: string): boolean {
  if (event.dateLabel !== undefined) return false
  return event.start.slice(0, 10) <= date && date <= (event.end ?? event.start).slice(0, 10)
}

/** Events of the month that pass the filter, or only those on `day` when one is selected. */
export function selectEvents<T extends EventSummary>(
  events: T[],
  month: Month,
  filter: KindFilter,
  day?: number,
): T[] {
  const from = dateString(month, day ?? 1)
  const to = dateString(month, day ?? 31)
  return events
    .filter((event) => event.dateLabel === undefined)
    .filter((event) => filter === 'vse' || event.kind === filter)
    .filter(
      (event) => event.start.slice(0, 10) <= to && (event.end ?? event.start).slice(0, 10) >= from,
    )
    .sort((a, b) => a.start.localeCompare(b.start))
}
