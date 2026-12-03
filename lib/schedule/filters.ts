import type { CompletionFilter, ScheduleEvent } from "@/lib/schedule/types"

export interface ScheduleFilterState {
  query: string
  department: string
  completion: CompletionFilter
}

export function getUniqueDepartments(events: ScheduleEvent[]): string[] {
  const set = new Set(events.map((e) => e.department).filter(Boolean))
  return Array.from(set).sort((a, b) => a.localeCompare(b, "ko"))
}

export function filterScheduleEvents(
  events: ScheduleEvent[],
  filters: ScheduleFilterState
): ScheduleEvent[] {
  const q = filters.query.trim().toLowerCase()

  return events.filter((event) => {
    if (filters.department !== "all" && event.department !== filters.department) {
      return false
    }

    if (filters.completion === "completed" && !event.completed) return false
    if (filters.completion === "pending" && event.completed) return false

    if (!q) return true

    const haystack = [event.title, event.notes, event.department, event.time]
      .join(" ")
      .toLowerCase()
    return haystack.includes(q)
  })
}