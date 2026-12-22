import { asset } from '$app/paths'

/** The URL of a file uploaded through the CMS (`/uploads/…` in the content), or an external one. */
export function uploadUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path
  // Editors add files at any time, so they cannot be checked against the generated asset types
  return asset(path.slice(1) as Parameters<typeof asset>[0])
}
