export interface ScheduleEvent {
  id: string
  date: string
  weekday: string
  time: string
  isAllDay: boolean
  title: string
  department: string
  completed: boolean
  notes: string
}

export interface ScheduleFetchResult {
  events: ScheduleEvent[]
  fetchedAt: string
  error?: string
}

export type CompletionFilter = "all" | "completed" | "pending"