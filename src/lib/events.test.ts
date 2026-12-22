import { describe, expect, it } from 'vitest'

import {
  type EventKind,
  formatEventDate,
  formatEventTime,
  formatEventWhen,
  isPast,
  meetingTopic,
  nextMeeting,
} from './events'

const at = (start: string, kind: EventKind = 'zasedani') => ({ start, kind })

describe('nextMeeting', () => {
  const events = [
    at('2027-02-04T08:00'),
    at('2026-12-03T08:00'),
    at('2027-01-05T08:00', 'akce'),
    at('2027-01-07T08:00'),
  ]

  it('returns the nearest future meeting and skips other events', () => {
    expect(nextMeeting(events, '2026-12-22T10:00')?.start).toBe('2027-01-07T08:00')
  })

  it('keeps a meeting until it ends', () => {
    expect(nextMeeting(events, '2026-12-03T15:00')?.start).toBe('2026-12-03T08:00')
    expect(nextMeeting(events, '2026-12-04T00:00')?.start).toBe('2027-01-07T08:00')
  })

  it('returns undefined when none is planned', () => {
    expect(nextMeeting(events, '2028-01-01T00:00')).toBeUndefined()
  })
})

describe('isPast', () => {
  it('respects the end time only when the time is known', () => {
    const event = { start: '2026-03-26T08:00', end: '2026-03-26T12:30' }
    expect(isPast(event, '2026-03-26T12:30')).toBe(false)
    expect(isPast(event, '2026-03-26T12:31')).toBe(true)
    expect(isPast({ ...event, timeUnknown: true }, '2026-03-26T12:31')).toBe(false)
  })

  it('waits for the end of the month when the day is not known', () => {
    const event = { start: '2025-12-01T09:00', dateLabel: 'Prosinec 2025' }
    expect(isPast(event, '2025-12-30T10:00')).toBe(false)
    expect(isPast(event, '2026-01-01T00:00')).toBe(true)
  })
})

describe('formatting', () => {
  const event = { start: '2026-03-26T08:00', end: '2026-03-26T12:30' }

  it('formats the date and time range', () => {
    expect(formatEventTime(event)).toBe('8:00–12:30')
    expect(formatEventWhen(event, '2026-01-01T00:00')).toBe('Čtvrtek 26. 3. 2026, 8:00–12:30')
  })

  it('promises the missing time only before the event', () => {
    const unknown = { start: '2027-01-07T08:00', timeUnknown: true }
    expect(formatEventWhen(unknown, '2026-12-22T00:00')).toBe('Čtvrtek 7. 1. 2027, čas upřesníme')
    expect(formatEventWhen(unknown, '2027-02-01T00:00')).toBe('Čtvrtek 7. 1. 2027')
  })

  it('formats events over several days and without an exact day', () => {
    expect(formatEventDate({ start: '2026-12-05T09:00', end: '2026-12-06T18:00' })).toBe(
      '5. 12. – 6. 12. 2026',
    )
    expect(formatEventDate({ start: '2025-12-01T09:00', dateLabel: 'Prosinec 2025' })).toBe(
      'Prosinec 2025',
    )
  })

  it('takes the topic from the part after the colon', () => {
    expect(meetingTopic('Březnové zasedání: Evropa a vše kolem ní')).toBe('Evropa a vše kolem ní')
    expect(meetingTopic('Zasedání OZDM')).toBe('Zasedání OZDM')
  })
})
