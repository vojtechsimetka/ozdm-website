import { expect, it } from 'vitest'

import { formatAttendance, formatVotes } from './minutes'

it('formats only the recorded votes', () => {
  expect(formatVotes({ votesFor: 12, votesAgainst: 0, abstained: 2 })).toBe(
    'pro 12, proti 0, zdrželo se 2',
  )
  expect(formatVotes({ votesFor: 12 })).toBe('pro 12')
  expect(formatVotes({})).toBeUndefined()
})

it('inflects the attendance', () => {
  expect(formatAttendance(24, 2)).toBe('24 členů, 2 hosté')
  expect(formatAttendance(1, 0)).toBe('1 člen, 0 hostů')
  expect(formatAttendance(undefined, 5)).toBe('5 hostů')
  expect(formatAttendance()).toBeUndefined()
})
