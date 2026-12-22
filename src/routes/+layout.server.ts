import { pragueNow } from '#lib/dates.ts'
import { isPast } from '#lib/events.ts'
import { events, settings, summarize } from '#lib/server/content.ts'

export function load() {
  const builtAt = pragueNow()
  const { email, instagram, facebook, address, demo } = settings
  return {
    builtAt,
    demo,
    contacts: { email, instagram, facebook, address },
    // All of them, so that the browser can move on to the next one without a new build
    upcomingMeetings: events
      .filter((event) => event.kind === 'zasedani' && !isPast(event, builtAt))
      .map(summarize),
  }
}
