import { describe, expect, it } from 'vitest'

import { formatDate, formatDayMonth, formatTime, pragueNow, weekday, weekdayShort } from './dates'

describe('pragueNow', () => {
  it('converts to Prague time in winter and summer', () => {
    expect(pragueNow(new Date('2026-12-31T23:30:00Z'))).toBe('2027-01-01T00:30')
    expect(pragueNow(new Date('2026-07-01T10:05:00Z'))).toBe('2026-07-01T12:05')
  })
})

describe('formatting', () => {
  it('uses Czech date and time notation', () => {
    expect(formatDayMonth('2026-12-03T08:00')).toBe('3. 12.')
    expect(formatDate('2026-03-26')).toBe('26. 3. 2026')
    expect(formatTime('2026-03-26T08:05')).toBe('8:05')
  })

  it('names weekdays', () => {
    expect(weekday('2026-12-03T08:00')).toBe('Čtvrtek')
    expect(weekdayShort('2026-12-06')).toBe('ne')
  })
})
