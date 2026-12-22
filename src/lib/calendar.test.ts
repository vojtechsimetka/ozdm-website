import { describe, expect, it } from 'vitest'

import {
  dayLabel,
  isOnDay,
  monthGrid,
  monthLabel,
  monthOf,
  selectEvents,
  shiftMonth,
} from './calendar'
import type { EventSummary } from './events'

const event = (slug: string, start: string, rest: Partial<EventSummary> = {}): EventSummary => ({
  slug,
  kind: 'akce',
  title: slug,
  place: 'Opava',
  start,
  ...rest,
})

describe('monthGrid', () => {
  it('starts weeks on Monday', () => {
    // 1. 12. 2026 is a Tuesday
    const grid = monthGrid({ year: 2026, month: 12 })
    expect(grid.slice(0, 3)).toEqual([undefined, 1, 2])
    expect(grid.at(-1)).toBe(31)
  })

  it('handles leap years and months starting on Monday and Sunday', () => {
    expect(monthGrid({ year: 2028, month: 2 }).at(-1)).toBe(29)
    expect(monthGrid({ year: 2026, month: 6 })[0]).toBe(1)
    expect(monthGrid({ year: 2026, month: 11 }).indexOf(1)).toBe(6)
  })
})

describe('months', () => {
  it('moves over the turn of the year', () => {
    expect(shiftMonth({ year: 2026, month: 12 }, 1)).toEqual({ year: 2027, month: 1 })
    expect(shiftMonth({ year: 2027, month: 1 }, -1)).toEqual({ year: 2026, month: 12 })
  })

  it('has Czech labels', () => {
    expect(monthLabel(monthOf('2026-12-22T10:00'))).toBe('Prosinec 2026')
    expect(dayLabel({ year: 2026, month: 12 }, 3)).toBe('3. prosince')
  })
})

describe('selectEvents', () => {
  const december = { year: 2026, month: 12 }
  const events = [
    event('maraton', '2026-12-10T09:00'),
    event('zasedani', '2026-12-03T08:00', { kind: 'zasedani' }),
    event('leden', '2027-01-07T08:00', { kind: 'zasedani' }),
    event('pres-prelom', '2026-12-30T08:00', { end: '2027-01-02T12:00' }),
    event('kdysi', '2026-12-01T08:00', { dateLabel: 'Prosinec 2026' }),
  ]
  const slugs = (...args: Parameters<typeof selectEvents>) =>
    selectEvents(...args).map(({ slug }) => slug)

  it('returns the events of the month in order, without those lacking an exact day', () => {
    expect(slugs(events, december, 'vse')).toEqual(['zasedani', 'maraton', 'pres-prelom'])
  })

  it('filters by kind and day', () => {
    expect(slugs(events, december, 'zasedani')).toEqual(['zasedani'])
    expect(slugs(events, december, 'vse', 10)).toEqual(['maraton'])
    expect(slugs(events, december, 'zasedani', 10)).toEqual([])
  })

  it('shows events over several days on each of them', () => {
    expect(slugs(events, { year: 2027, month: 1 }, 'vse', 1)).toEqual(['pres-prelom'])
    expect(isOnDay(events[3], '2026-12-31')).toBe(true)
    expect(isOnDay(events[3], '2027-01-03')).toBe(false)
  })
})
