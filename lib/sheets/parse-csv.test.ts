import { describe, expect, it } from "vitest"

import { parseKoreanSheetDate, parseScheduleCsv } from "./parse-csv"

const SAMPLE_CSV = `날짜,요일,시간,주요 일정/내용,담당 부서,진행 상태 (완료 여부),비고
2025. 12. 1,월요일,10:00,회의,경영 기획팀,TRUE,비고1
2025. 12. 25,목요일,종일,휴무,-,TRUE,
2025. 12. 9,화요일,16:30,교육,인사 총무팀,FALSE,진행중`

describe("parseKoreanSheetDate", () => {
  it("parses spaced Korean sheet dates", () => {
    expect(parseKoreanSheetDate("2025. 12. 1")).toBe("2025-12-01")
    expect(parseKoreanSheetDate("2025.12.10")).toBe("2025-12-10")
  })
})

describe("parseScheduleCsv", () => {
  it("parses rows with all-day and boolean status", () => {
    const events = parseScheduleCsv(SAMPLE_CSV)
    expect(events).toHaveLength(3)

    const allDay = events.find((e) => e.title === "휴무")
    expect(allDay?.isAllDay).toBe(true)
    expect(allDay?.time).toBe("종일")

    const pending = events.find((e) => e.title === "교육")
    expect(pending?.completed).toBe(false)

    const meeting = events.find((e) => e.title === "회의")
    expect(meeting?.completed).toBe(true)
    expect(meeting?.date).toBe("2025-12-01")
  })

  it("sorts by date then all-day then time", () => {
    const events = parseScheduleCsv(SAMPLE_CSV)
    expect(events[0]?.date).toBe("2025-12-01")
    expect(events[events.length - 1]?.date).toBe("2025-12-25")
  })
})