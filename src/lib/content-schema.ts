import { z } from 'zod'

/**
 * The CMS writes emptied optional fields as null, an empty string or an empty list.
 * Dropping them lets the rest of the site see a missing value only as `undefined`.
 */
export function dropEmpty(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(dropEmpty).filter((item) => item !== undefined)
  if (typeof value === 'string') return value.trim() === '' ? undefined : value.trim()
  if (value === null) return undefined
  if (typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value)
        .map(([key, item]) => [key, dropEmpty(item)] as const)
        .filter(([, item]) => item !== undefined),
    )
  }
  return value
}

const date = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}/, 'Datum musí být ve tvaru RRRR-MM-DD')
  .transform((value) => value.slice(0, 10))

const dateTime = z
  .string()
  .regex(
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/,
    'Datum a čas musí být ve tvaru RRRR-MM-DDTHH:MM',
  )
  .transform((value) => value.slice(0, 16))

const file = z
  .string()
  .regex(/^(\/uploads\/|https?:\/\/)/, 'Soubor musí být nahraný (/uploads/…) nebo celá adresa')

const count = z.number().int().nonnegative()

export const eventSchema = z
  .object({
    sample: z.boolean().optional(),
    kind: z.enum(['zasedani', 'akce']),
    title: z.string(),
    start: dateTime,
    end: dateTime.optional(),
    timeUnknown: z.boolean().optional(),
    dateLabel: z.string().optional(),
    place: z.string().default('Zasedací místnost rady města, Hláska, Horní náměstí 69'),
    audience: z.string().optional(),
    summary: z.string().optional(),
    program: z.array(z.string()).default([]),
    guests: z.string().optional(),
    directions: z.string().optional(),
  })
  .refine(({ start, end }) => end === undefined || end >= start, 'Konec je dřív než začátek')

export const newsSchema = z.object({
  sample: z.boolean().optional(),
  title: z.string(),
  date,
  dateLabel: z.string().optional(),
  summary: z.string(),
  body: z.string().optional(),
  photos: z.array(z.object({ src: file, alt: z.string() })).default([]),
  event: z.string().optional(),
})

export const minutesSchema = z
  .object({
    sample: z.boolean().optional(),
    event: z.string(),
    published: z.boolean().default(false),
    chairedBy: z.string().optional(),
    recordedBy: z.string().optional(),
    attendeeCount: count.optional(),
    guestCount: count.optional(),
    points: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
    resolutions: z
      .array(
        z.object({
          text: z.string(),
          votesFor: count.optional(),
          votesAgainst: count.optional(),
          abstained: count.optional(),
        }),
      )
      .default([]),
    tasks: z
      .array(z.object({ what: z.string(), who: z.string(), due: date.optional() }))
      .default([]),
    attachments: z.array(z.object({ label: z.string(), file })).default([]),
    legacyPdf: file.optional(),
  })
  .refine(
    ({ published, points, legacyPdf }) =>
      !published || points.length > 0 || legacyPdf !== undefined,
    'Zveřejněný zápis musí mít aspoň jeden bod programu nebo staré PDF',
  )

export const settingsSchema = z.object({
  demo: z.boolean().default(false),
  email: z.email(),
  instagram: z.url(),
  facebook: z.url(),
  address: z.array(z.string()),
  people: z
    .array(
      z.object({
        sample: z.boolean().optional(),
        name: z.string(),
        role: z.string(),
        photo: file.optional(),
      }),
    )
    .default([]),
  timeline: z.array(z.object({ year: z.number().int(), text: z.string() })).default([]),
})

/** Validates one content file; the error names the file so that an editor can find it. */
export function parseContent<T extends z.ZodType>(
  schema: T,
  path: string,
  raw: unknown,
): z.output<T> {
  const result = schema.safeParse(dropEmpty(raw))
  if (!result.success) {
    throw new Error(`Chyba v obsahu ${path}:\n${z.prettifyError(result.error)}`)
  }
  return result.data
}
