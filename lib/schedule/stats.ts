import { addDays, parseISO } from "date-fns"

import type { ScheduleEvent } from "@/lib/schedule/types"

export interface ScheduleStats {
  totalInMonth: number
  completed: number
  pending: number
  pendingNext7Days: number
}

export function computeScheduleStats(
  events: ScheduleEvent[],
  referenceDateIso: string
): ScheduleStats {
  const ref = parseISO(referenceDateIso)
  const month = ref.getMonth()
  const year = ref.getFullYear()
  const weekEnd = addDays(ref, 7)

  let totalInMonth = 0
  let completed = 0
  let pending = 0
  let pendingNext7Days = 0

  for (const event of events) {
    const d = parseISO(event.date)
    const inMonth = d.getMonth() === month && d.getFullYear() === year
    if (inMonth) {
      totalInMonth++
      if (event.completed) completed++
      else pending++
    }

    if (!event.completed && d >= ref && d <= weekEnd) {
      pendingNext7Days++
    }
  }

  return { totalInMonth, completed, pending, pendingNext7Days }
}

export function countByDepartment(events: ScheduleEvent[]): { department: string; count: number }[] {
  const map = new Map<string, number>()
  for (const event of events) {
    map.set(event.department, (map.get(event.department) ?? 0) + 1)
  }
  return Array.from(map.entries())
    .map(([department, count]) => ({ department, count }))
    .sort((a, b) => b.count - a.count)
}