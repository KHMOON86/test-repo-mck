import type { ScheduleEvent } from "@/lib/schedule/types"

export type CompletionOverrides = Record<string, boolean>

const STORAGE_KEY = "schedule-dashboard-completion-overrides"

export function loadCompletionOverrides(): CompletionOverrides {
  if (typeof window === "undefined") return {}
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as unknown
    if (typeof parsed !== "object" || parsed === null) return {}
    return parsed as CompletionOverrides
  } catch {
    return {}
  }
}

export function saveCompletionOverrides(overrides: CompletionOverrides): void {
  if (typeof window === "undefined") return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides))
  } catch {
    // ignore quota / private mode
  }
}

export function applyCompletionOverrides(
  events: ScheduleEvent[],
  overrides: CompletionOverrides
): ScheduleEvent[] {
  if (Object.keys(overrides).length === 0) return events
  return events.map((event) => {
    const override = overrides[event.id]
    if (override === undefined) return event
    return { ...event, completed: override }
  })
}

export function mergeToggleOverride(
  overrides: CompletionOverrides,
  event: ScheduleEvent,
  sheetCompleted: boolean,
  nextCompleted: boolean
): CompletionOverrides {
  if (nextCompleted === sheetCompleted) {
    const { [event.id]: _removed, ...rest } = overrides
    return rest
  }
  return { ...overrides, [event.id]: nextCompleted }
}