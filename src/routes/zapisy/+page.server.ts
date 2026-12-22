import { formatEventDate, meetingTopic } from '#lib/events.ts'
import { minutes } from '#lib/server/content.ts'

export function load() {
  const records = minutes.map(({ slug, meeting, legacyPdf, sample }) => ({
    slug,
    legacyPdf,
    sample,
    year: meeting.start.slice(0, 4),
    date: formatEventDate(meeting),
    topic: meetingTopic(meeting.title),
  }))
  // The minutes come newest first, so the years do too
  const years = [...new Set(records.map(({ year }) => year))]
  return {
    groups: years.map((year) => ({
      year,
      records: records.filter((record) => record.year === year),
    })),
  }
}
