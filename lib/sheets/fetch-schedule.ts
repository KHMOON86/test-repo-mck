import type { ScheduleFetchResult } from "@/lib/schedule/types"

import { parseScheduleCsv } from "./parse-csv"

const DEFAULT_CSV_URL =
  "https://docs.google.com/spreadsheets/d/1uEOaHP4TMjvpUTFvW61_wNXUZNA5Y6SA4ELwwNBR7qo/export?format=csv&gid=0"

function getRevalidateSeconds(): number {
  const raw = process.env.SCHEDULE_REVALIDATE_SECONDS
  const parsed = raw ? Number.parseInt(raw, 10) : 300
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 300
}

export function getScheduleCsvUrl(): string {
  return process.env.SCHEDULE_CSV_URL ?? DEFAULT_CSV_URL
}

export function getScheduleSheetUrl(): string {
  return (
    process.env.SCHEDULE_SHEET_URL ??
    "https://docs.google.com/spreadsheets/d/1uEOaHP4TMjvpUTFvW61_wNXUZNA5Y6SA4ELwwNBR7qo/edit?gid=0"
  )
}

export async function getScheduleData(): Promise<ScheduleFetchResult> {
  const fetchedAt = new Date().toISOString()
  const url = getScheduleCsvUrl()
  const revalidate = getRevalidateSeconds()

  try {
    const response = await fetch(url, {
      next: { revalidate },
      headers: { Accept: "text/csv" },
    })

    if (!response.ok) {
      return {
        events: [],
        fetchedAt,
        error: `스프레드시트를 불러오지 못했습니다 (HTTP ${response.status}).`,
      }
    }

    const csvText = await response.text()
    const events = parseScheduleCsv(csvText)

    return { events, fetchedAt }
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error"
    return {
      events: [],
      fetchedAt,
      error: `스프레드시트 연결 오류: ${message}`,
    }
  }
}