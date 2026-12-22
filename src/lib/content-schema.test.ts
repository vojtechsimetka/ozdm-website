import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { parse } from 'yaml'

import {
  dropEmpty,
  eventSchema,
  minutesSchema,
  newsSchema,
  parseContent,
  settingsSchema,
} from './content-schema'

const event = { kind: 'zasedani', title: 'Zasedání', start: '2026-03-26T08:00' }
const minutes = { event: 'zasedani', published: true }
const point = { title: 'Bod', text: 'Text' }

describe('dropEmpty', () => {
  it('turns values emptied in the CMS into missing ones', () => {
    expect(dropEmpty({ a: '', b: null, c: ' x ', d: [{ e: null }, ''], f: 0, g: false })).toEqual({
      c: 'x',
      d: [{}],
      f: 0,
      g: false,
    })
  })
})

describe('parseContent', () => {
  it('fills in defaults and drops seconds', () => {
    const parsed = parseContent(eventSchema, 'a.json', { ...event, start: '2026-03-26T08:00:00' })
    expect(parsed.start).toBe('2026-03-26T08:00')
    expect(parsed.place).toContain('Hláska')
    expect(parsed.program).toEqual([])
  })

  it('names the file in the error', () => {
    expect(() => parseContent(eventSchema, 'a.json', { ...event, start: 'zítra' })).toThrow(
      /a\.json[\s\S]*Datum a čas/,
    )
    expect(() =>
      parseContent(eventSchema, 'a.json', { ...event, end: '2026-03-26T07:00' }),
    ).toThrow(/Konec je dřív/)
  })

  it('requires a point only in published minutes without an old PDF', () => {
    const parseMinutes = (rest: object) =>
      parseContent(minutesSchema, 'm.json', { ...minutes, ...rest })
    expect(() => parseMinutes({})).toThrow(/aspoň jeden bod/)
    expect(() => parseMinutes({ points: [point] })).not.toThrow()
    expect(() => parseMinutes({ published: false })).not.toThrow()
    expect(() => parseMinutes({ legacyPdf: '/uploads/zapis.pdf' })).not.toThrow()
  })
})

describe('CMS configuration', () => {
  type Field = { name: string }
  const config: {
    collections: { name: string; fields: Field[] }[]
    singletons: { name: string; fields: Field[] }[]
  } = parse(readFileSync('static/admin/config.yml', 'utf8'))

  it.each([
    ['events', eventSchema],
    ['news', newsSchema],
    ['minutes', minutesSchema],
    ['settings', settingsSchema],
  ])('has the same fields as the %s schema', (name, schema) => {
    const collection = [...config.collections, ...config.singletons].find(
      (item) => item.name === name,
    )
    expect(collection?.fields.map((field) => field.name).sort()).toEqual(
      Object.keys(schema.shape).sort(),
    )
  })
})
