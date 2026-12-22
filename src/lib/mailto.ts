export type JoinMessage = { name: string; email: string; school?: string; message: string }

/** A `mailto:` link with a prefilled subject and body. */
export function mailto(to: string, subject: string, body?: string): string {
  const params = [`subject=${encodeURIComponent(subject)}`]
  // Mail clients expect CRLF line breaks
  if (body !== undefined) params.push(`body=${encodeURIComponent(body.replace(/\r?\n/g, '\r\n'))}`)
  return `mailto:${to}?${params.join('&')}`
}

export function joinMailto(to: string, { name, email, school, message }: JoinMessage): string {
  const signature = [name, email, ...(school ? [`Škola: ${school}`] : [])].join('\n')
  return mailto(to, `Chci se přidat: ${name}`, `${message}\n\n${signature}`)
}
