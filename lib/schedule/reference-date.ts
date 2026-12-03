import { parseISO } from "date-fns"

export function getReferenceDateIso(): string {
  const override = process.env.TODAY_OVERRIDE?.trim()
  if (override) {
    const parsed = parseISO(override)
    if (!Number.isNaN(parsed.getTime())) {
      return override.slice(0, 10)
    }
  }
  return new Date().toISOString().slice(0, 10)
}