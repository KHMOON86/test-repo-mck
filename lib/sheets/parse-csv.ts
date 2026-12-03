import { parse } from "papaparse"

import type { ScheduleEvent } from "@/lib/schedule/types"

const HEADER_MAP = {
  date: "날짜",
  weekday: "요일",
  time: "시간",
  title: "주요 일정/내용",
  department: "담당 부서",
  completed: "진행 상태 (완료 여부)",
  notes: "비고",
} as const

export function parseKoreanSheetDate(raw: string): string {
  const normalized = raw.replace(/\s+/g, " ").trim()
  const match = normalized.match(/(\d{4})\.\s*(\d{1,2})\.\s*(\d{1,2})/)
  if (!match) {
    throw new Error(`Invalid date: ${raw}`)
  }
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const iso = `${year.toString().padStart(4, "0")}-${month.toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`
  return iso
}

function parseCompleted(raw: string): boolean {
  const value = raw.trim().toUpperCase()
  return value === "TRUE" || value === "Y" || value === "1" || value === "완료"
}

function parseTime(raw: string): { time: string; isAllDay: boolean } {
  const trimmed = raw.trim()
  if (trimmed === "종일" || trimmed === "") {
    return { time: "종일", isAllDay: true }
  }
  return { time: trimmed, isAllDay: false }
}

function timeSortKey(time: string, isAllDay: boolean): string {
  if (isAllDay) return "00:00"
  const match = time.match(/(\d{1,2}):(\d{2})/)
  if (!match) return "99:99"
  return `${match[1].padStart(2, "0")}:${match[2]}`
}

export function sortScheduleEvents(events: ScheduleEvent[]): ScheduleEvent[] {
  return [...events].sort((a, b) => {
    if (a.date !== b.date) return a.date.localeCompare(b.date)
    if (a.isAllDay !== b.isAllDay) return a.isAllDay ? -1 : 1
    const aKey = timeSortKey(a.time, a.isAllDay)
    const bKey = timeSortKey(b.time, b.isAllDay)
    return aKey.localeCompare(bKey)
  })
}

export function parseScheduleCsv(csvText: string): ScheduleEvent[] {
  const { data, errors } = parse<Record<string, string>>(csvText, {
    header: true,
    skipEmptyLines: true,
  })

  if (errors.length > 0) {
    throw new Error(errors[0]?.message ?? "CSV parse error")
  }

  const events: ScheduleEvent[] = []

  for (let index = 0; index < data.length; index++) {
    const row = data[index]
    if (!row) continue

    const dateRaw = row[HEADER_MAP.date]?.trim()
    const title = row[HEADER_MAP.title]?.trim()
    if (!dateRaw || !title) continue

    let date: string
    try {
      date = parseKoreanSheetDate(dateRaw)
    } catch {
      continue
    }

    const { time, isAllDay } = parseTime(row[HEADER_MAP.time] ?? "")

    events.push({
      id: `${date}-${index}-${title.slice(0, 24)}`,
      date,
      weekday: row[HEADER_MAP.weekday]?.trim() ?? "",
      time,
      isAllDay,
      title,
      department: row[HEADER_MAP.department]?.trim() || "-",
      completed: parseCompleted(row[HEADER_MAP.completed] ?? ""),
      notes: row[HEADER_MAP.notes]?.trim() ?? "",
    })
  }

  return sortScheduleEvents(events)
}