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
  const current = records.filter(({ legacyPdf }) => legacyPdf === undefined)
  const archive = records.filter(({ legacyPdf }) => legacyPdf !== undefined)
  const years = [...new Set(current.map(({ year }) => year))]
  return {
    groups: [
      ...years.map((year) => ({
        id: `rok-${year}`,
        chip: year,
        title: year,
        records: current.filter((record) => record.year === year),
      })),
      { id: 'archiv', chip: 'Starší', title: 'Archiv', records: archive },
    ].filter(({ records }) => records.length > 0),
  }
}
