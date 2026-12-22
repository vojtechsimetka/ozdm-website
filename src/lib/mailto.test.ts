import { expect, it } from 'vitest'

import { joinMailto, mailto } from './mailto'

const body = (url: string) => new URL(url).searchParams.get('body')

it('encodes the subject and body', () => {
  expect(mailto('a@b.cz', 'Přijdu & těším se')).toBe(
    'mailto:a@b.cz?subject=P%C5%99ijdu%20%26%20t%C4%9B%C5%A1%C3%ADm%20se',
  )
})

it('puts all fields of the join form in the message', () => {
  const message = { name: 'Eva', email: 'eva@example.com', message: 'Ahoj\nchci přijít' }
  expect(body(joinMailto('a@b.cz', { ...message, school: 'Gymnázium' }))).toBe(
    'Ahoj\r\nchci přijít\r\n\r\nEva\r\neva@example.com\r\nŠkola: Gymnázium',
  )
  expect(body(joinMailto('a@b.cz', { ...message, school: '' }))).not.toContain('Škola')
})
