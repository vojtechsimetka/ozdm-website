import { describe, expect, it } from 'vitest'

import { buildIcs } from './ics'

const event = {
  slug: '2026-03-26-breznove-zasedani',
  kind: 'zasedani' as const,
  title: 'Březnové zasedání: Evropa, a vše kolem ní',
  start: '2026-03-26T08:00',
  end: '2026-03-26T12:30',
  place: 'Hláska; Horní náměstí 69',
  url: 'https://ozdm.cz/akce/2026-03-26-breznove-zasedani/',
}
const now = new Date('2026-01-02T03:04:05Z')
const build = (rest: Partial<Parameters<typeof buildIcs>[0][number]> = {}) =>
  buildIcs([{ ...event, ...rest }], now)
const unfold = (ics: string) => ics.replaceAll('\r\n ', '')

describe('buildIcs', () => {
  it('writes times in the Prague time zone with a stable UID', () => {
    const ics = build()
    expect(ics).toContain('BEGIN:VTIMEZONE\r\nTZID:Europe/Prague\r\n')
    expect(ics).toContain('UID:2026-03-26-breznove-zasedani@ozdm.cz\r\n')
    expect(ics).toContain('DTSTAMP:20260102T030405Z\r\n')
    expect(ics).toContain('DTSTART;TZID=Europe/Prague:20260326T080000\r\n')
    expect(ics).toContain('DTEND;TZID=Europe/Prague:20260326T123000\r\n')
  })

  it('writes an all-day event while the time is not known', () => {
    const ics = build({ start: '2026-12-31T08:00', end: undefined, timeUnknown: true })
    expect(ics).toContain('DTSTART;VALUE=DATE:20261231\r\nDTEND;VALUE=DATE:20270101\r\n')
  })

  it('escapes special characters', () => {
    const ics = unfold(build({ summary: 'První řádek\ndruhý \\ řádek' }))
    expect(ics).toContain('SUMMARY:Březnové zasedání: Evropa\\, a vše kolem ní\r\n')
    expect(ics).toContain('LOCATION:Hláska\\; Horní náměstí 69\r\n')
    expect(ics).toContain('DESCRIPTION:První řádek\\ndruhý \\\\ řádek\r\n')
  })

  it('folds lines to 75 bytes without losing characters', () => {
    const title = 'Příliš žluťoučký kůň úpěl ďábelské ódy '.repeat(5).trim()
    const ics = build({ title })
    const encoder = new TextEncoder()
    expect(ics.split('\r\n').every((line) => encoder.encode(line).length <= 75)).toBe(true)
    expect(unfold(ics)).toContain(`SUMMARY:${title}\r\n`)
  })

  it('leaves out events without an exact day and marks samples', () => {
    expect(build({ dateLabel: 'Březen 2026' })).not.toContain('BEGIN:VEVENT')
    expect(unfold(build({ sample: true }))).toContain('SUMMARY:[UKÁZKA] Březnové')
  })
})
