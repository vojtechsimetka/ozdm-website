type Votes = { votesFor?: number; votesAgainst?: number; abstained?: number }

/** `pro 12, proti 1, zdrželo se 2`; counts that were not recorded are left out. */
export function formatVotes({ votesFor, votesAgainst, abstained }: Votes): string | undefined {
  const parts = [
    votesFor === undefined ? undefined : `pro ${votesFor}`,
    votesAgainst === undefined ? undefined : `proti ${votesAgainst}`,
    abstained === undefined ? undefined : `zdrželo se ${abstained}`,
  ].filter((part) => part !== undefined)
  return parts.length > 0 ? parts.join(', ') : undefined
}

function plural(count: number, one: string, few: string, many: string): string {
  if (count === 1) return `${count} ${one}`
  return `${count} ${count >= 2 && count <= 4 ? few : many}`
}

/** `24 členů, 2 hosté` */
export function formatAttendance(attendees?: number, guests?: number): string | undefined {
  const parts = [
    attendees === undefined ? undefined : plural(attendees, 'člen', 'členové', 'členů'),
    guests === undefined ? undefined : plural(guests, 'host', 'hosté', 'hostů'),
  ].filter((part) => part !== undefined)
  return parts.length > 0 ? parts.join(', ') : undefined
}
